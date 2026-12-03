// Read one request and the result returned for that invocation.
const { readFileSync } = require('node:fs');
const { duplicatePaths } = require('./host-record.cjs');

function readPair(requestText, resultText) {
  let request, result;
  try {
    request = JSON.parse(requestText);
    result = JSON.parse(resultText);
    if (duplicatePaths(requestText).length || duplicatePaths(resultText).length) {
      return { read: 'refused', reason: 'duplicate property' };
    }
  } catch {
    return { read: 'refused', reason: 'invalid JSON' };
  }
  let validate;
  try { validate = require('./request-result-validator.cjs'); }
  catch { return { read: 'could-not-read', reason: 'validator unavailable' }; }
  if (!validate([request, result])) return { read: 'refused', reason: 'record does not match the contract' };
  if (request.action !== result.action) return { read: 'refused', reason: 'action differs' };
  if (request.action === 'release' || request.action === 'preview') {
    if (request.commit !== result.commit) return { read: 'refused', reason: 'commit differs' };
    if ((request.migration ?? false) !== result.migration) return { read: 'refused', reason: 'migration differs' };
  }
  const outcome = { read: 'usable', action: result.action, status: result.status };
  if (result.rehearsal) outcome.rehearsal = result.rehearsal.status;
  if (result.status === 'held') outcome.reason = result.reason;
  return outcome;
}

const exchanges = require('./tool-exchange.cjs');
function readResult(requestText, resultText) {
  const outcome = readPair(requestText, resultText);
  if (outcome.read === 'usable' && ['health', 'logs', 'preview', 'release'].includes(outcome.action) &&
      JSON.parse(resultText).evidence.startsWith(exchanges.prefix)) {
    return { read: 'refused', reason: 'read the result from its prepared invocation' };
  }
  return outcome;
}
function readFiles(request, response) {
  const bound = exchanges.location(request, response);
  if (bound) return exchanges.readBound(bound.root, bound.exchange, readPair);
  if (exchanges.isExchangePath(request) || exchanges.isExchangePath(response)) {
    return { read: 'refused', reason: 'supply files from the same invocation' };
  }
  return readResult(readFileSync(request, 'utf8'), readFileSync(response, 'utf8'));
}

module.exports = { readResult };
if (require.main === module) {
  const paths = process.argv.slice(2);
  let outcome;
  try {
    if (paths[0] === 'prepare-health' && (paths.length === 2 || paths.length === 3)) {
      console.log(exchanges.prepare(paths[1], paths[2] ?? null));
      return;
    }
    if (paths[0] === 'prepare-logs' && paths.length === 3 && /^\d+$/.test(paths[2])) {
      console.log(exchanges.prepare(paths[1], null, 'logs', Number(paths[2])));
      return;
    }
    if (paths[0] === 'prepare-preview' && paths.length === 5 && ['true', 'false'].includes(paths[4])) {
      console.log(exchanges.prepare(paths[1], paths[3], 'preview', null, { branch: paths[2], migration: paths[4] === 'true' }));
      return;
    }
    if (paths[0] === 'prepare-release' && paths.length === 4 && ['true', 'false'].includes(paths[3])) {
      console.log(exchanges.prepare(paths[1], paths[2], 'release', null, { migration: paths[3] === 'true' }));
      return;
    }
    if (['read-health', 'read-logs', 'read-preview', 'read-release'].includes(paths[0]) && paths.length === 3) {
      outcome = exchanges.readBound(paths[1], paths[2], readPair, paths[0].slice(5));
    }
    else if (paths.length === 2) outcome = readFiles(...paths);
    else outcome = { read: 'could-not-read', reason: 'supply a request and its result or a prepared invocation' };
  } catch { outcome = { read: 'could-not-read', reason: 'unable to read or prepare this invocation' }; }
  console.log(JSON.stringify(outcome));
  if (outcome.read === 'usable' && outcome.checked_ms !== undefined) {
    process.exitCode = { passed: 0, failed: 1, 'could-not-check': 2, held: 3 }[outcome.status];
  } else {
    process.exitCode = { usable: 0, refused: 1, 'could-not-read': 2 }[outcome.read];
  }
}
