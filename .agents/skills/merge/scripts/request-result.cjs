// Read one request and the result returned for that invocation.
const { readFileSync } = require('node:fs');
const { duplicatePaths } = require('./host-record.cjs');

function readResult(requestText, resultText) {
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

module.exports = { readResult };
if (require.main === module) {
  const paths = process.argv.slice(2);
  let outcome;
  if (paths.length === 2) {
    try { outcome = readResult(...paths.map(path => readFileSync(path, 'utf8'))); }
    catch { outcome = { read: 'could-not-read', reason: 'unable to read request and result' }; }
  } else outcome = { read: 'could-not-read', reason: 'supply a request file and its result file' };
  console.log(JSON.stringify(outcome));
  process.exitCode = { usable: 0, refused: 1, 'could-not-read': 2 }[outcome.read];
}
