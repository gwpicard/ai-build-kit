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
  console.log('Passed health invocation, paired files, substituted target, commit, evidence, loss of freshness and unavailable health.');
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
