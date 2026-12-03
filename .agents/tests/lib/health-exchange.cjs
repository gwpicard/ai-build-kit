const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const { join, resolve } = require('node:path');
const { spawnSync } = require('node:child_process');

const reader = resolve(__dirname, '../../skills/merge/scripts/request-result.cjs');
const root = fs.mkdtempSync(join(os.tmpdir(), 'build-health-'));
const running = 'a'.repeat(40);
function cli(...args) {
  const cmd = spawnSync(process.execPath, [reader, ...args], { encoding: 'utf8' });
  assert.ifError(cmd.error);
  return cmd;
}
function json(path) { return JSON.parse(fs.readFileSync(path, 'utf8')); }
function write(path, value) { fs.writeFileSync(path, JSON.stringify(value)); }
function create() {
  const result = cli('prepare-health', root, running);
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.trim();
}
function respond(exchange, status, commit) {
  const file = name => join(root, exchange, name);
  const invocation = json(file('invocation.json'));
  write(file('evidence.json'), { ...invocation, tool: 'team-tool', checked_ms: invocation.created_ms,
    status, running_commit: commit });
  write(file('response.json'), { action: 'health', status, running_commit: commit, evidence: exchange + '/evidence.json' });
}
function read(exchange) { return JSON.parse(cli('read-health', root, exchange).stdout); }
try {
  const hosting = join(root, 'hosting');
  fs.mkdirSync(hosting);
  write(join(hosting, 'handover.json'), { tool: { name: 'team-tool' } });
  write(join(hosting, 'host-record.json'), { tool: 'team-tool' });
  const a = create(), b = create();
  assert.notEqual(a, b);
  assert.equal(read(a).read, 'could-not-read');
  respond(a, 'passed', running);
  respond(b, 'could-not-check', null);
  assert.equal(read(a).status, 'passed');
  assert.equal(read(b).status, 'could-not-check');
  assert.equal(read(b).running_commit, null);
  assert.equal(cli('read-health', root, b).status, 2);
  const file = (id, name) => join(root, id, name);
  assert.equal(cli(file(a, 'request.json'), file(a, 'response.json')).status, 0);
  assert.equal(cli(file(a, 'request.json'), file(b, 'response.json')).status, 1);
  const raw = join(root, 'copied-response.json');
  write(raw, { action: 'health', status: 'passed', running_commit: running, evidence: 'checks/health.json' });
  assert.equal(cli(file(a, 'request.json'), raw).status, 1);
  fs.copyFileSync(file(a, 'response.json'), file(b, 'response.json'));
  fs.copyFileSync(file(a, 'evidence.json'), file(b, 'evidence.json'));
  assert.equal(read(b).read, 'refused');
  respond(a, 'failed', 'b'.repeat(40));
  assert.equal(read(a).status, 'failed');
  assert.equal(cli('read-health', root, a).status, 1);
  respond(a, 'passed', 'b'.repeat(40));
  assert.equal(read(a).read, 'refused');
  respond(a, 'passed', running);
  write(join(hosting, 'host-record.json'), { tool: 'other' });
  assert.equal(read(a).read, 'refused');
  write(join(hosting, 'host-record.json'), { tool: 'team-tool' });
  write(join(hosting, 'handover.json'), { tool: { name: 'other' } });
  assert.equal(read(a).read, 'refused');
  write(join(hosting, 'handover.json'), { tool: { name: 'team-tool' } });
  const invocation = json(file(a, 'invocation.json'));
  write(file(a, 'invocation.json'), { ...invocation, created_ms: Date.now() - 300001 });
  assert.equal(read(a).read, 'refused');
  // The actual logs reader checks the requested period even for another logs invocation.
  function logExchange(minutes) {
    const prep = cli('prepare-logs', root, String(minutes));
    assert.equal(prep.status, 0);
    return prep.stdout.trim();
  }
  assert.notEqual(cli('prepare-logs', root, '0').status, 0);
  assert.notEqual(cli('prepare-logs', root, '1441').status, 0);
  const logs = logExchange(15), later = logExchange(10);
  const logFile = name => file(logs, name);
  const call = json(logFile('invocation.json'));
  const entry = { at: '2026-01-01T10:00:00Z', event: 'mail.failed' };
  const rows = ['web', 'worker'].map(role => ({ role, truncated: false, withheld: 1, entries: [entry] }));
  function writeLogs(status, report) {
    write(logFile('evidence.json'), { ...call, tool: 'team-tool', checked_ms: call.created_ms,
      status, logs: report, minutes: 15 });
    write(logFile('response.json'), { action: 'logs', status, evidence: logs + '/evidence.json' });
  }
  writeLogs('passed', rows);
  const seen = cli('read-logs', root, logs);
  assert.equal(seen.status, 0);
  assert.deepEqual(JSON.parse(seen.stdout).logs, rows);
  assert.equal(cli('read-health', root, logs).status, 1);
  assert.equal(cli('read-logs', root, a).status, 1);
  assert.equal(cli(file(later, 'request.json'), logFile('response.json')).status, 1);
  fs.copyFileSync(logFile('response.json'), file(later, 'response.json'));
  fs.copyFileSync(logFile('evidence.json'), file(later, 'evidence.json'));
  assert.equal(cli('read-logs', root, later).status, 1);
  entry.body = 'synthetic-private-log-value';
  writeLogs('passed', rows);
  const privateValue = cli('read-logs', root, logs);
  assert.equal(privateValue.status, 1);
  assert.ok(!privateValue.stdout.includes(entry.body));
  writeLogs('failed', null);
  assert.equal(cli('read-logs', root, logs).status, 1);
  writeLogs('could-not-check', null);
  assert.equal(cli('read-logs', root, logs).status, 2);
  console.log('Verified health and logs exchanges, target and invocation binding, freshness, private field refusal and all three outcomes.');
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
