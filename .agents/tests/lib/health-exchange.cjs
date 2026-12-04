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
  const prep = cli('prepare-preview', root, 'feature/report', running, 'true');
  assert.equal(prep.status, 0);
  assert.notEqual(cli('prepare-preview', root, 'feature/../report', running, 'true').status, 0);
  const preview = prep.stdout.trim();
  const prepared = json(file(preview, 'invocation.json'));
  const ref = preview + '/evidence.json';
  const reply = { action: 'preview', commit: running, status: 'passed', migration: true, evidence: ref,
    rehearsal: { status: 'passed', evidence: ref }, location: ref };
  const report = { ...prepared, tool: 'team-tool', status: 'passed', commit: running, migration: true,
    rehearsal: 'passed', checked_ms: prepared.created_ms, branch: 'feature/report', running_commit: running, loopback_port: 34100 };
  write(file(preview, 'evidence.json'), report);
  write(file(preview, 'response.json'), reply);
  assert.equal(JSON.parse(cli('read-preview', root, preview).stdout).address, 'http://127.0.0.1:34100');
  for (const [field, value] of [['branch', 'other'], ['running_commit', 'b'.repeat(40)], ['loopback_port', 65536]]) {
    write(file(preview, 'evidence.json'), { ...report, [field]: value });
    assert.equal(cli('read-preview', root, preview).status, 1);
  }
  write(file(preview, 'evidence.json'), report);
  const release = cli('prepare-release', root, running, 'true').stdout.trim();
  const intent = json(file(release, 'invocation.json')), releaseRef = release + '/evidence.json';
  write(file(release, 'response.json'), { action: 'release', commit: running, status: 'held', migration: true,
    running_commit: null, reason: 'awaiting-approval', evidence: releaseRef, rehearsal: { status: 'passed', evidence: releaseRef } });
  write(file(release, 'evidence.json'), { ...intent, tool: 'team-tool', status: 'held', reason: 'awaiting-approval',
    commit: running, migration: true, checked_ms: intent.created_ms, rehearsal: 'passed',
    mode:'fresh-live-copy',operation:'a'.repeat(64),migrations:2 });
  const rehearsed = cli('read-release',root,release);
  assert.equal(rehearsed.status,3);
  assert.equal(JSON.parse(rehearsed.stdout).migrations,2);
  assert.equal(cli('read-preview', root, release).status, 1);
  const copyProof=json(file(release,'evidence.json'));
  for (const change of [{mode:'empty-preview'}, {operation:null}, {migrations:0}]) {
    write(file(release,'evidence.json'),{...copyProof,...change});
    assert.equal(JSON.parse(cli('read-release',root,release).stdout).read,'refused');
  }

  write(join(hosting, 'host-record.json'), {tool: 'team-tool', deploys_on_merge: true});
  const merged = cli('prepare-release', root, running, 'false').stdout.trim();
  const receipt = json(file(merged, 'invocation.json')), mergedRef = merged + '/evidence.json';
  const observation = { action: 'release', commit: running, status: 'passed', migration: false, running_commit: running,
    evidence: mergedRef, rehearsal: { status: 'not-needed', evidence: mergedRef } };
  const confirmation = { ...receipt, tool: 'team-tool', mode: 'observed-after-merge', status: 'passed', commit: running,
    running_commit: running, migration: false, rehearsal: 'not-needed', checked_ms: receipt.created_ms,
    deploys_on_merge: true, pull_request: 14, pull_id: 'PR_test' };
  for (const [status, code, observed] of [['passed',0,running], ['failed',1,'b'.repeat(40)], ['could-not-check',2,null]]) {
    write(file(merged, 'response.json'), { ...observation, status, running_commit: observed });
    write(file(merged, 'evidence.json'), { ...confirmation, status, running_commit: observed });
    const answer = cli('read-release',root,merged);
    assert.equal(answer.status, code, answer.stdout);
    assert.equal(JSON.parse(answer.stdout).read, 'usable');
  }
  write(file(merged, 'response.json'), observation);
  for (const fault of [{pull_id:null},{deploys_on_merge:false},{mode:'other'},{pull_request:0},{running_commit:'c'.repeat(40)}]) {
    write(file(merged, 'evidence.json'), { ...confirmation, ...fault });
    assert.equal(JSON.parse(cli('read-release',root,merged).stdout).read, 'refused');
  }
  write(join(hosting, 'host-record.json'), {tool:'team-tool', deploys_on_merge:false});
  const manual = cli('prepare-release',root,running,'false').stdout.trim();
  const manualRef = manual + '/evidence.json', manualIntent = json(file(manual,'invocation.json'));
  write(file(manual,'response.json'), { ...observation, evidence:manualRef,rehearsal:{status:'not-needed',evidence:manualRef} });
  const verified = { ...confirmation, ...manualIntent, checked_ms:manualIntent.created_ms, mode:'observed-deployment',
    deploys_on_merge:false, receipt_sha256:'1'.repeat(64), image_id:'sha256:'+'2'.repeat(64) };
  delete verified.pull_id;
  delete verified.pull_request;
  write(file(manual,'evidence.json'),verified);
  assert.equal(JSON.parse(cli('read-release',root,manual).stdout).image_id,verified.image_id);
  for (const change of [{mode:'observed-after-merge'}, {deploys_on_merge:true}, {receipt_sha256:null}, {image_id:null},
                        {image_id:[verified.image_id]}, {receipt_sha256:[verified.receipt_sha256]}, {id:confirmation.id}]) {
    write(file(manual,'evidence.json'),{ ...verified, ...change });
    assert.equal(JSON.parse(cli('read-release',root,manual).stdout).read,'refused');
  }
  write(file(preview, 'closed.json'), { closed: true });
  assert.equal(cli('read-preview', root, preview).status, 1);
  console.log('Verified health, logs, local preview and held release exchanges, binding, freshness, closure and private field refusal.');
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
