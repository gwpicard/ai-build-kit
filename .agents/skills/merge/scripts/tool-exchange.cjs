// Bind a schema 1.1 operational result to the original local caller.
const fs = require('node:fs');
const { join, resolve, dirname, sep } = require('node:path');
const { createHash, randomUUID } = require('node:crypto');
const { duplicatePaths } = require('./host-record.cjs');

const prefix = '.agents/tmp/host-requests/';
const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const commit = /^[0-9a-f]{40}$/;
const windowMs = 5 * 60 * 1000;
const digest = value => createHash('sha256').update(value).digest('hex');

function parse(text) {
  if (duplicatePaths(text).length) throw Error('duplicate property');
  return JSON.parse(text);
}
function checkedPath(path) {
  if (fs.realpathSync(path) !== path) throw Error('redirected exchange');
  return path;
}
function writeNew(path, text) {
  fs.writeFileSync(path, text, { flag: 'wx', mode: 0o600 });
}
function recordDigest(root) {
  const path = join(root, 'hosting/host-record.json');
  try { return digest(fs.readFileSync(checkedPath(path))); }
  catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
}
function prepare(project, expected, action = 'health', minutes = null, operation = null) {
  if (action === 'logs' && (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440)) throw Error('invalid log interval');
  if (['preview', 'release'].includes(action) && (!commit.test(expected) || typeof operation?.migration !== 'boolean' ||
      (action === 'preview' && (typeof operation.branch !== 'string' || operation.branch.includes('..') ||
        !/^[A-Za-z0-9_][A-Za-z0-9_./-]*$/.test(operation.branch))))) throw Error('invalid operation');
  const root = fs.realpathSync(project);
  if (expected !== null && !commit.test(expected)) throw Error('invalid expected commit');
  const handover = 'hosting/handover.json';
  const tool = parse(fs.readFileSync(checkedPath(join(root, handover)), 'utf8')).tool.name;
  if (typeof tool !== 'string' || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(tool)) throw Error('invalid tool name');
  const recordHash = recordDigest(root);
  const id = randomUUID();
  const exchange = prefix + id;
  let folder = root;
  for (const component of prefix.split('/').filter(Boolean)) {
    folder = join(folder, component);
    try { fs.mkdirSync(folder, { mode: 0o700 }); }
    catch (err) { if (err.code !== 'EEXIST') throw err; }
    checkedPath(folder);
  }
  fs.mkdirSync(join(root, exchange), { mode: 0o700 });
  const fields = { action, tool, handover };
  if (action === 'logs') fields.minutes = minutes;
  if (action === 'preview' || action === 'release') {
    fields.commit = expected;
    fields.migration = operation.migration;
    if (action === 'preview') fields.branch = operation.branch;
  }
  const request = JSON.stringify(fields, null, 2) + '\n';
  const invocation = { id, request_sha256: digest(request), expected_commit: expected,
    host_record_sha256: recordHash, created_ms: Date.now() };
  writeNew(join(root, exchange, 'request.json'), request);
  writeNew(join(root, exchange, 'invocation.json'), JSON.stringify(invocation, null, 2) + '\n');
  return exchange;
}

const logEvents = new Set(['mail.sent', 'mail.failed', 'migration.applied', 'migration.failed',
  'jobs.queue_error', 'jobs.worker_started', 'jobs.worker_stopped_with_error', 'jobs.attempt_failed',
  'database.connection_lost']);
function safeLogs(rows) {
  return Array.isArray(rows) && rows.length === 2 && rows.every((row, i) =>
    row && row.role === ['web', 'worker'][i] && Object.keys(row).sort().join(',') === 'entries,role,truncated,withheld' &&
    typeof row.truncated === 'boolean' && Number.isInteger(row.withheld) && row.withheld >= 0 &&
    Array.isArray(row.entries) && row.entries.length + row.withheld <= 32 &&
    row.entries.every(item => item && Object.keys(item).sort().join(',') === 'at,event' && logEvents.has(item.event) &&
      typeof item.at === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?Z$/.test(item.at)));
}

function readBound(project, exchange, readPair, expectedAction) {
  const root = fs.realpathSync(project);
  const id = exchange.slice(prefix.length);
  const refused = { read: 'refused', reason: 'result differs from the prepared invocation' };
  if (!exchange.startsWith(prefix) || !idPattern.test(id)) return refused;
  const folder = checkedPath(join(root, exchange));
  function read(name) { return fs.readFileSync(checkedPath(join(folder, name)), 'utf8'); }
  const requestText = read('request.json');
  const responseText = read('response.json');
  const outcome = readPair(requestText, responseText);
  if (outcome.read !== 'usable') return outcome;
  const request = parse(requestText), response = parse(responseText);
  const invocation = parse(read('invocation.json')), evidence = parse(read('evidence.json'));
  const handover = parse(fs.readFileSync(checkedPath(join(root, 'hosting/handover.json')), 'utf8'));
  const now = Date.now();
  if (!['health', 'logs', 'preview', 'release'].includes(request.action) || (expectedAction && request.action !== expectedAction) ||
      request.handover !== 'hosting/handover.json' || request.tool !== handover.tool.name ||
      response.evidence !== exchange + '/evidence.json' || evidence.tool !== request.tool ||
      invocation.id !== id || evidence.id !== id || invocation.request_sha256 !== digest(requestText) ||
      evidence.request_sha256 !== invocation.request_sha256 || evidence.expected_commit !== invocation.expected_commit ||
      evidence.host_record_sha256 !== invocation.host_record_sha256 || recordDigest(root) !== invocation.host_record_sha256 ||
      (invocation.expected_commit !== null && !commit.test(invocation.expected_commit)) ||
      evidence.status !== response.status ||
      !Number.isSafeInteger(invocation.created_ms) || !Number.isSafeInteger(evidence.checked_ms) ||
      evidence.checked_ms < invocation.created_ms || now < evidence.checked_ms || now - invocation.created_ms > windowMs ||
      (response.status === 'passed' && request.action !== 'preview' && invocation.host_record_sha256 === null)) return refused;
  if (['preview', 'release'].includes(request.action)) {
    if (request.commit !== invocation.expected_commit || evidence.commit !== request.commit ||
        evidence.migration !== request.migration || evidence.rehearsal !== response.rehearsal.status ||
        response.rehearsal.evidence !== response.evidence) return refused;
    if (request.action === 'release') {
      if (response.status === 'held') {
        if (response.reason !== evidence.reason || response.running_commit !== null) return refused;
        const held = { ...outcome, commit: request.commit, checked_ms: evidence.checked_ms };
        if (response.rehearsal.status === 'passed') {
          if (!request.migration || invocation.host_record_sha256 === null || evidence.mode !== 'fresh-live-copy' ||
              evidence.reason !== 'awaiting-approval' || typeof evidence.operation !== 'string' ||
              !/^[a-f0-9]{64}$/.test(evidence.operation) || !Number.isSafeInteger(evidence.migrations) ||
              evidence.migrations < 1) return refused;
          const host = parse(fs.readFileSync(checkedPath(join(root, 'hosting/host-record.json')), 'utf8'));
          if (host.tool !== request.tool) return refused;
          return { ...held, migrations: evidence.migrations };
        }
        return held;
      }
      const hostRecord = parse(fs.readFileSync(checkedPath(join(root, 'hosting/host-record.json')), 'utf8'));
      if (hostRecord.tool !== request.tool || request.migration || evidence.deploys_on_merge !== hostRecord.deploys_on_merge ||
          evidence.running_commit !== response.running_commit ||
          (response.status === 'passed' && response.running_commit !== request.commit)) return refused;
      const observed = { ...outcome, commit: request.commit, running_commit: response.running_commit, checked_ms: evidence.checked_ms };
      if (evidence.mode === 'observed-after-merge' && hostRecord.deploys_on_merge === true) {
        if (!Number.isSafeInteger(evidence.pull_request) || evidence.pull_request < 1 ||
            (response.status === 'passed' && (typeof evidence.pull_id !== 'string' || !/^[A-Za-z0-9_=-]{1,128}$/.test(evidence.pull_id)))) return refused;
        return { ...observed, pull_request: evidence.pull_request };
      }
      if (evidence.mode === 'observed-deployment' && hostRecord.deploys_on_merge === false &&
          (evidence.image_id === null && evidence.receipt_sha256 === null && response.status !== 'passed' ||
           typeof evidence.image_id === 'string' && /^sha256:[a-f0-9]{64}$/.test(evidence.image_id) &&
           typeof evidence.receipt_sha256 === 'string' && /^[a-f0-9]{64}$/.test(evidence.receipt_sha256))) {
        return { ...observed, image_id: evidence.image_id, receipt_sha256: evidence.receipt_sha256 };
      }
      return refused;
    }
    if (evidence.branch !== request.branch) return refused;
    if (response.status === 'passed') {
      if (response.location !== exchange + '/evidence.json' || evidence.running_commit !== request.commit ||
          !Number.isInteger(evidence.loopback_port) || evidence.loopback_port < 1 || evidence.loopback_port > 65535 ||
          fs.existsSync(join(folder, 'closed.json'))) return refused;
      return { ...outcome, commit: request.commit, branch: request.branch, migration: request.migration, address: 'http://127.0.0.1:' + evidence.loopback_port,
        checked_ms: evidence.checked_ms };
    }
    if (response.location !== undefined || evidence.loopback_port !== null) return refused;
    return { ...outcome, commit: request.commit, checked_ms: evidence.checked_ms };
  }
  if (request.action === 'logs') {
    if (invocation.expected_commit !== null || evidence.minutes !== request.minutes ||
        (response.status === 'passed' ? !safeLogs(evidence.logs) : evidence.logs !== null)) return refused;
    return { ...outcome, minutes: evidence.minutes, logs: evidence.logs, checked_ms: evidence.checked_ms };
  }
  if (response.running_commit !== evidence.running_commit || (response.status === 'passed' &&
      (!commit.test(response.running_commit) || (invocation.expected_commit !== null &&
        response.running_commit !== invocation.expected_commit)))) return refused;
  return { ...outcome, running_commit: response.running_commit, checked_ms: evidence.checked_ms };
}

// Keep the historical two-file CLI usable for first-party files in their original exchange.
function location(requestPath, responsePath) {
  const pattern = /^(.*)\/(\.agents\/tmp\/host-requests\/[^/]+)\/request\.json$/;
  const match = pattern.exec(resolve(requestPath).split(sep).join('/'));
  if (!match || resolve(responsePath) !== join(dirname(resolve(requestPath)), 'response.json')) return null;
  return { root: match[1], exchange: match[2] };
}

function isExchangePath(path) {
  return resolve(path).split(sep).join('/').includes('/' + prefix);
}

module.exports = { prepare, readBound, location, isExchangePath, prefix };
