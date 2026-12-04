import { randomBytes } from 'node:crypto';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test, vi, afterEach } from 'vitest';
import { builderAppArmorProfile, checkImage } from '../scripts/test-image.mjs';

afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks(); });

function fixture(fault, commandTimeout = false) {
  vi.stubEnv('CODEX_RUN_ID', 'image-diagnostics-test');
  vi.stubEnv('ABK_DOCKER_SCOPE', 'fixture');
  const canary = randomBytes(24).toString('hex');
  const connection = `postgresql://fixture:${canary}@database.invalid/tool`;
  const output = `container-specific failure\n${connection}\nPGPASS: ${canary}\n`;
  const calls = [], reports = [];
  let worker = false, stopped = false, database = true, password;
  const success = (stdout = '') => ({ status: 0, stdout, stderr: '' });
  function spawn(command, args, options) {
    calls.push({ command, args, options });
    const role = args.at(-1);
    if (args[0] === 'run' && ['web', 'worker'].includes(role)) password = options.env.SMTP_PASSWORD;
    if (fault === 'builder volume' && args[0] === 'volume'
      || fault === 'builder start' && args.includes('--security-opt')
      || fault === 'builder readiness' && args[0] === 'exec' && args[2] === 'sh'
      || fault === 'builder connection' && args[0] === 'buildx' && args[1] === 'create'
      || fault === 'build' && args[0] === 'buildx' && args[1] === 'build'
      || fault === 'network start' && args[0] === 'network' && args[1] === 'create'
      || fault === 'database start' && args[0] === 'run' && args.includes('postgres:17.6-alpine')
      || fault === `${role} start` && args[0] === 'run'
      || fault === 'file permissions' && args[0] === 'exec' && args.includes('--input-type=module')
      || fault === 'bootstrap' && command === process.execPath
      || fault === 'migrate' && role === 'migrate') {
      return { status: commandTimeout ? null : 23, stdout: output, stderr: output,
        error: commandTimeout ? Object.assign(new Error(output), { code: 'ETIMEDOUT' }) : undefined };
    }
    if (fault === 'database readiness' && args.includes('pg_isready')) return { status: 1, stdout: output, stderr: output };
    if (fault === 'migration readiness' && args.includes('--entrypoint')) return { status: 1, stdout: output, stderr: output };
    if (args[0] === 'port') return success('127.0.0.1:12345');
    if (args[0] === 'run' && role === 'worker') worker = true;
    if (args[0] === 'stop') {
      if (args[1].endsWith('-worker')) stopped = true;
      else database = false;
    }
    if (args[0] === 'logs') {
      if (fault === 'credentials') return success(JSON.stringify({ event: 'fixture.leak', value: password }));
      if (fault === 'logs' || fault === 'worker logs' && args[1].endsWith('-worker')) return success(output);
      if (fault === 'log stderr') return { status: 0, stdout: '{"event":"fixture.started"}', stderr: output };
      if (fault === 'log exit') return { status: 23, stdout: output, stderr: output };
      return success('{"event":"fixture.started"}\n');
    }
    return success();
  }
  async function request() {
    if (fault === 'health' || fault === 'heartbeat' && worker || fault === 'stopped heartbeat' && stopped
      || fault === 'database health' && !database) throw new Error(output);
    return { status: worker && !stopped ? 200 : 503,
      json: async () => ({ database: fault === 'health assertion' ? connection : database ? 'ok' : 'unavailable', commit: 'a'.repeat(40) }) };
  }
  return { canary, connection, calls, reports,
    options: { spawn, request, sleep: async () => {}, waitMs: 0, report: line => reports.push(line) } };
}

const commandFailures = [
  ...['builder volume', 'builder start', 'builder readiness', 'builder connection', 'build']
    .map(stage => [stage, 'web/worker/migrate', stage]), ['network start', 'migrate', 'start'],
  ['database start', 'migrate', 'start'], ['web start', 'web', 'start'], ['worker start', 'worker', 'start'],
  ['bootstrap', 'migrate', 'bootstrap'], ['migrate', 'migrate', 'migrate'], ['file permissions', 'web', 'permissions'],
];
const failures = [
  ...commandFailures.map(row => [...row, 'exit code 23']),
  ['database readiness', 'migrate', 'start', 'timeout after 0s'],
  ['migration readiness', 'migrate', 'readiness', 'timeout after 0s'],
  ['health', 'web', 'health', 'timeout after 0s'],
  ['heartbeat', 'worker', 'heartbeat', 'timeout after 0s'],
  ['stopped heartbeat', 'worker', 'heartbeat', 'timeout after 0s'],
  ['database health', 'web', 'health', 'timeout after 0s'],
  ['health assertion', 'web', 'health', 'check exit code 1'],
  ['logs', 'web', 'logs', 'check exit code 1'], ['worker logs', 'worker', 'logs', 'check exit code 1'],
  ['log stderr', 'web', 'logs', 'check exit code 1'], ['log exit', 'web', 'logs', 'exit code 23'],
  ['credentials', 'web', 'logs', 'check exit code 1'],
];

for (const [fault, role, stage, reason] of failures) test(`names a planted ${fault} failure and withholds all output`, async () => {
  const f = fixture(fault);
  let message;
  try { await checkImage(f.options); } catch (error) { message = error.message; }
  expect(message).toBe(`${role} ${stage} failed (${reason}); diagnostics withheld because they may contain connection data`);
  const printed = [...f.reports, message].join('\n');
  expect(printed).not.toContain(f.canary);
  expect(printed).not.toContain(f.connection);
  expect(printed).not.toContain('container-specific failure');
  for (const call of f.calls) {
    if (call.options.env.SMTP_PASSWORD) expect(printed).not.toContain(call.options.env.SMTP_PASSWORD);
  }
  expect(f.calls.some(call => call.args.includes('--tail'))).toBe(false);
  if (fault === 'migration readiness') {
    expect(f.calls.filter(call => call.args.at(-1) === 'migrate')).toHaveLength(0);
  }
  if (fault === 'migrate') {
    expect(f.calls.filter(call => call.args.at(-1) === 'migrate')).toHaveLength(1);
  }
});

for (const [fault, role, stage] of commandFailures) test(`reports a ${fault} command timeout without its error text`, async () => {
  const f = fixture(fault, true);
  const seconds = fault === 'build' ? 1200 : fault === 'builder readiness' ? 60 : 600;
  await expect(checkImage(f.options)).rejects.toThrow(
    `${role} ${stage} failed (timeout after ${seconds}s); diagnostics withheld because they may contain connection data`);
});

test('keeps every image assertion and labels resources for the wrapper', async () => {
  const f = fixture();
  await checkImage(f.options);
  expect(f.reports).toEqual([
    'Passed: the image migrates and repeats migration',
    'Passed: the non-root runtime can read its root-owned files with the intended executable bits',
    'Passed: health detects absent, running and stopped worker heartbeats',
    'Passed: health detects database failure',
    'Passed: web and worker emit JSON events without credentials',
  ]);
  expect(f.calls.filter(call => call.args[0] === 'run' && call.args.at(-1) === 'migrate')).toHaveLength(2);
  for (const { args } of f.calls.filter(call => call.args[0] === 'run' || call.args[0] === 'buildx' && call.args[1] === 'build'
    || ['volume', 'network'].includes(call.args[0]) && call.args[1] === 'create')) {
    expect(args).toContain('ai-build-kit.run=image-diagnostics-test');
    expect(args).toContain('ai-build-kit.scope=fixture');
  }
});

test('uses the Ubuntu RootlessKit profile only on restricted hosted Linux runners', () => {
  const linux = { RUNNER_OS: 'Linux', RUNNER_ENVIRONMENT: 'github-hosted' };
  const enabled = vi.fn(() => '1\n');
  expect(builderAppArmorProfile(linux, enabled)).toBe('rootlesskit');
  expect(enabled).toHaveBeenCalledWith('/proc/sys/kernel/apparmor_restrict_unprivileged_userns', 'utf8');
  expect(builderAppArmorProfile(linux, () => '0\n')).toBe('unconfined');
  expect(builderAppArmorProfile(linux, () => { throw Object.assign(new Error(), { code: 'ENOENT' }); })).toBe('unconfined');
  for (const env of [{}, { ...linux, RUNNER_ENVIRONMENT: 'self-hosted' }, { ...linux, RUNNER_OS: 'macOS' }]) {
    expect(builderAppArmorProfile(env, () => { throw new Error('unexpected kernel read'); })).toBe('unconfined');
  }
});

test('allows twenty minutes only for the Docker build and load', async () => {
  const f = fixture();
  await checkImage(f.options);
  const builds = f.calls.filter(({ args }) => args[0] === 'buildx' && args[1] === 'build');
  expect(builds).toHaveLength(1);
  expect(builds[0].args).toContain('--load');
  for (const call of f.calls) {
    const readiness = call.args[0] === 'exec' && call.args[2] === 'sh';
    expect(call.options.timeout).toBe(call === builds[0] ? 1_200_000 : readiness ? 60_000 : 600_000);
  }
});

test('checks a supplied image without starting a builder or deleting the input', async () => {
  const f = fixture();
  await checkImage({ ...f.options, image: 'already-built:test' });
  expect(f.calls.some(({ args }) => ['volume', 'buildx', 'image'].includes(args[0]))).toBe(false);
  expect(f.calls.some(({ args }) => args.includes('already-built:test') && args.at(-1) === 'migrate')).toBe(true);
});

test('waits past the socket-only temporary server and migration login failures', async () => {
  const f = fixture();
  let elapsed = 0, tcpAttempts = 0, loginAttempts = 0, bootstrapped = false;
  vi.spyOn(performance, 'now').mockImplementation(() => elapsed);
  await checkImage({ ...f.options, waitMs: undefined, sleep: async ms => { elapsed += ms; },
    spawn: (command, args, options) => {
      if (args[0] === 'exec' && args.includes('pg_isready')) {
        // A socket probe succeeds throughout initialisation, while TCP refuses.
        if (args.includes('-h') && tcpAttempts++ < 2) return { status: 1, stdout: '', stderr: '' };
      }
      if (command === process.execPath) {
        expect(tcpAttempts).toBe(3);
        bootstrapped = true;
      }
      if (args.includes('--entrypoint')) {
        expect(bootstrapped).toBe(true);
        expect(options.env.MIGRATION_DATABASE_URL).toMatch(/^postgresql:\/\/tool_owner:.*@database:5432\/tool_test$/);
        expect(args).toContain('--network');
        if (loginAttempts++ < 2) return { status: 1, stdout: '', stderr: '' };
      }
      if (args.at(-1) === 'migrate') expect(loginAttempts).toBe(3);
      return f.options.spawn(command, args, options);
    },
  });
  expect(elapsed).toBe(2000);
  expect(f.calls.filter(call => call.args.at(-1) === 'migrate')).toHaveLength(2);
});

for (const readiness of ['database', 'web']) test(`waits for ${readiness} readiness beyond the old 45-second limit`, async () => {
  const f = fixture();
  let attempts = 0, elapsed = 0;
  vi.spyOn(performance, 'now').mockImplementation(() => elapsed);
  const timeout = vi.spyOn(AbortSignal, 'timeout');
  await checkImage({ ...f.options, waitMs: undefined, sleep: async ms => { elapsed += ms; },
    spawn: (...args) => {
      if (readiness === 'database' && args[1].includes('pg_isready') && attempts++ < 100) return { status: 1, stdout: '', stderr: '' };
      return f.options.spawn(...args);
    },
    request: async (...args) => {
      if (readiness === 'web' && attempts++ < 100) throw new Error('not listening yet');
      return f.options.request(...args);
    },
  });
  expect(elapsed).toBe(50_000);
  expect(timeout.mock.calls.every(([ms]) => ms === 10_000)).toBe(true);
});

test('stops polling at the readiness deadline and withholds the last error', async () => {
  const f = fixture('health');
  let elapsed = 0;
  vi.spyOn(performance, 'now').mockImplementation(() => elapsed);
  await expect(checkImage({ ...f.options, waitMs: undefined, sleep: async ms => { elapsed += ms; } }))
    .rejects.toThrow('web health failed (timeout after 180s); diagnostics withheld because they may contain connection data');
  expect(elapsed).toBe(180_000);
});

test('the command line withholds builder setup output', () => {
  vi.stubEnv('CODEX_RUN_ID', 'image-diagnostics-test');
  vi.stubEnv('ABK_DOCKER_SCOPE', 'fixture');
  const work = mkdtempSync(join(tmpdir(), 'image-output-'));
  const canary = randomBytes(24).toString('hex');
  try {
    writeFileSync(join(work, 'docker'), `#!/bin/sh\nprintf '%s\\n' '${canary}'\nprintf '%s\\n' '${canary}' >&2\nexit 23\n`, { mode: 0o700 });
    const result = spawnSync(process.execPath, ['scripts/test-image.mjs'], {
      encoding: 'utf8', env: { ...process.env, PATH: `${work}:${process.env.PATH}` },
    });
    expect(result.status).toBe(1);
    expect(result.stdout).toBe('');
    expect(result.stderr).toBe('web/worker/migrate builder volume failed (exit code 23); diagnostics withheld because they may contain connection data\n');
    expect(result.stderr).not.toContain(canary);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
});
