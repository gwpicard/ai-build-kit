import { randomBytes } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { mkdtempSync, rmSync, writeFileSync, chmodSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

class ImageCheckFailure extends Error {
  constructor({ role, stage }, reason) {
    super(`${role} ${stage} failed (${reason}); diagnostics withheld because they may contain connection data`);
  }
}

// Ubuntu's hosted runner supplies a per-program RootlessKit AppArmor profile.
// Its kernel restricts user namespaces for processes labelled "unconfined".
export function builderAppArmorProfile(env = process.env, read = readFileSync) {
  if (env.RUNNER_ENVIRONMENT !== 'github-hosted' || env.RUNNER_OS !== 'Linux') return 'unconfined';
  try {
    return read('/proc/sys/kernel/apparmor_restrict_unprivileged_userns', 'utf8').trim() === '1'
      ? 'rootlesskit' : 'unconfined';
  } catch (error) {
    if (error.code === 'ENOENT') return 'unconfined';
    throw error;
  }
}

// BuildKit keeps intermediate layers inside this daemon's state volume. The
// outer docker-run.sh removes both by their labels, even if Node is interrupted.
export function buildCheckImage(docker, labels, image, setStage = () => {}) {
  setStage('builder volume');
  const state = docker(['volume', 'create', ...labels]);
  setStage('builder start');
  const daemon = docker(['run', '-d', ...labels,
    '--mount', `type=volume,source=${state},target=/home/user/.local/share/buildkit`,
    '--security-opt', 'seccomp=unconfined', '--security-opt', `apparmor=${builderAppArmorProfile()}`,
    '--security-opt', 'systempaths=unconfined',
    'moby/buildkit:v0.35.1-rootless@sha256:7d02292556e66feea6d2d89b7ec143503b57e4f59a4efc6b7ece8547e4d3e5be']);
  setStage('builder readiness');
  docker(['exec', daemon, 'sh', '-ec', `
    for attempt in $(seq 1 45); do
      if buildctl debug workers >/dev/null 2>&1; then exit 0; fi
      sleep 1
    done
    exit 1
  `], {}, 60_000);
  setStage('builder connection');
  const builder = docker(['buildx', 'create', '--driver', 'remote', `docker-container://${daemon}`]);
  setStage('build');
  docker(['buildx', 'build', '--builder', builder, '--load', '--provenance=false', ...labels, '-t', image, '.'], {}, 20 * 60_000);
}

export async function checkImage({ spawn = spawnSync, request = fetch, sleep = delay, waitMs = 180_000,
  image: suppliedImage, report = console.log } = {}) {

  if (!process.env.ABK_DOCKER_SCOPE || !process.env.CODEX_RUN_ID) throw new Error('Run through scripts/docker-run.sh');
  const id = `handover-image-${randomBytes(6).toString('hex')}`;
  const scratch = mkdtempSync(join(process.env.ABK_DOCKER_TMPDIR || tmpdir(), id));
  const image = suppliedImage ?? `${id}:test`;
  const env = { ...process.env, BUILDX_CONFIG: join(scratch, 'buildx') };
  const labels = ['--label', `ai-build-kit.run=${env.CODEX_RUN_ID}`,
    '--label', `ai-build-kit.scope=${env.ABK_DOCKER_SCOPE}`];
  let context = { role: 'web/worker/migrate', stage: 'build' };
  let stderr = '';
  function at(role, stage) { context = { role, stage }; }
  function run(command, args, extra = {}, timeout = 600_000) {
    const result = spawn(command, args, { env: { ...env, ...extra }, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, timeout });
    stderr = result.stderr ?? '';
    if (result.status !== 0) {
      const reason = result.error?.code === 'ETIMEDOUT' ? `timeout after ${timeout / 1000}s`
        : Number.isInteger(result.status) ? `exit code ${result.status}` : 'check exit code 1';
      throw new ImageCheckFailure(context, reason);
    }
    return result.stdout.trim();
  }
  function docker(args, extra, timeout) { return run('docker', args, extra, timeout); }
  async function until(action) {
    const deadline = performance.now() + waitMs;
    do {
      try { if (await action()) return; } catch { /* Retry until readiness or the deadline. */ }
      await sleep(500);
    } while (performance.now() < deadline);
    throw new ImageCheckFailure(context, `timeout after ${waitMs / 1000}s`);
  }
  try {
    if (!suppliedImage) buildCheckImage(docker, labels, image, stage => at('web/worker/migrate', stage));
    at('migrate', 'start');
    docker(['network', 'create', ...labels, id]);
    const password = randomBytes(24).toString('hex');
    const db = `${id}-db`;
    at('migrate', 'start');
    docker(['run', ...labels, '-d', '--name', db, '--network', id, '--network-alias', 'database',
      '--tmpfs', '/var/lib/postgresql/data', '-p', '127.0.0.1::5432',
      '-e', 'POSTGRES_PASSWORD', '-e', 'POSTGRES_DB=tool_test', 'postgres:17.6-alpine'], { POSTGRES_PASSWORD: password });
    // The entrypoint's temporary server accepts sockets before TCP is available.
    await until(() => { docker(['exec', db, 'pg_isready', '-h', '127.0.0.1', '-U', 'postgres', '-d', 'tool_test']); return true; });
    const port = docker(['port', db, '5432/tcp']).split(':').at(-1);
    const url = (role, host) => `postgresql://${role}:${password}@${host}/tool_test`;
    at('migrate', 'bootstrap');
    run(process.execPath, ['scripts/bootstrap.mjs'], { NODE_ENV: 'test',
      ADMIN_DATABASE_URL: url('postgres', `127.0.0.1:${port}`),
      AUTH_DATABASE_URL: url('tool_auth', `127.0.0.1:${port}`),
      MIGRATION_DATABASE_URL: url('tool_owner', `127.0.0.1:${port}`), DATABASE_URL: url('tool_app', `127.0.0.1:${port}`) });
    const migration = { MIGRATION_DATABASE_URL: url('tool_owner', 'database:5432') };
    at('migrate', 'readiness');
    await until(() => {
      docker(['run', ...labels, '--rm', '--network', id, '-e', 'MIGRATION_DATABASE_URL',
        '--entrypoint', 'node', image, '--input-type=module', '-e', `
          import pg from 'pg';
          const client = new pg.Client({ connectionString: process.env.MIGRATION_DATABASE_URL,
            connectionTimeoutMillis: 1000, query_timeout: 1000 });
          try {
            await client.connect();
            const result = await client.query('SELECT current_user AS name');
            if (result.rows[0].name !== 'tool_owner') throw new Error('Unexpected migration role');
          } finally { await client.end(); }
        `], migration);
      return true;
    });
    for (let i = 0; i < 2; i++) {
      at('migrate', 'migrate');
      docker(['run', ...labels, '--rm', '--network', id, '-e', 'MIGRATION_DATABASE_URL', image, 'migrate'], migration);
    }
    report('Passed: the image migrates and repeats migration');
    const secretPath = join(scratch, 'sign-in-secret');
    writeFileSync(secretPath, password);
    chmodSync(scratch, 0o755); chmodSync(secretPath, 0o644);
    const mounts = ['--mount', `type=bind,source=${secretPath},target=/run/secrets/sign-in,readonly`];
    const runtime = { AUTH_BASE_URL: 'https://tool.example.test', STAFF_PROVIDER: 'none',
      AUTH_SECRET_FILE: '/run/secrets/sign-in', AUTH_DATABASE_URL: url('tool_auth', 'database:5432'),
      SMTP_FROM: 'sign-in@example.test', SMTP_PASSWORD_FILE: '/run/secrets/sign-in',
      DATABASE_URL: url('tool_app', 'database:5432'), JOBS_MODE: 'worker',
      FILES_S3_BUCKET: 'private-files', FILES_S3_REGION: 'local', AWS_ACCESS_KEY_ID: password, AWS_SECRET_ACCESS_KEY: password,
      SMTP_HOST: 'smtp.example.test', SMTP_PORT: '587', SMTP_USER: 'fixture', SMTP_PASSWORD: password,
      MAIL_FROM: 'tool@example.test', SOURCE_COMMIT: 'a'.repeat(40) };
    const options = Object.keys(runtime).flatMap(name => ['-e', name]);
    const web = `${id}-web`;
    at('web', 'start');
    docker(['run', ...labels, '-d', '--name', web, '--network', id, '-p', '127.0.0.1::3000', ...mounts, ...options, image, 'web'], runtime);
    at('web', 'permissions');
    docker(['exec', web, 'node', '--input-type=module', '-e', `
      import { access, stat } from 'node:fs/promises';
      import { constants } from 'node:fs';
      if (process.getuid() === 0) throw new Error('The image must run as an unprivileged user');
      for (const name of ['public', 'scripts', 'db/migrations', 'dist', '.next/static', 'server.js',
        'scripts/entrypoint.sh', 'scripts/docker-resources.py', 'scripts/docker-run.sh', 'db/migrations/001_records.sql', 'dist/worker.mjs']) {
        const file = await stat(name);
        if (file.uid !== 0 || (file.mode & 0o022)) throw new Error('Runtime ownership or permissions changed');
        await access(name, constants.R_OK | (file.isDirectory() || name.startsWith('scripts/') ? constants.X_OK : 0));
        if (name.endsWith('.sql') && (file.mode & 0o111)) throw new Error('Ordinary SQL files must not be executable');
      }
    `]);
    report('Passed: the non-root runtime can read its root-owned files with the intended executable bits');
    const webPort = docker(['port', web, '3000/tcp']).split(':').at(-1);
    const health = () => request(`http://127.0.0.1:${webPort}/api/health`, { signal: AbortSignal.timeout(10_000) });
    at('web', 'health');
    await until(async () => (await health()).status === 503);
    assert.equal((await (await health()).json()).database, 'ok');
    const worker = `${id}-worker`;
    at('worker', 'start');
    docker(['run', ...labels, '-d', '--name', worker, '--network', id, ...options, image, 'worker'], runtime);
    at('worker', 'heartbeat');
    await until(async () => (await health()).status === 200);
    assert.equal((await (await health()).json()).commit, 'a'.repeat(40));
    docker(['stop', worker]);
    await until(async () => (await health()).status === 503);
    report('Passed: health detects absent, running and stopped worker heartbeats');
    // Health must detect database loss even when the app still has a pooled connection.
    at('web', 'health');
    docker(['stop', db]);
    await until(async () => (await (await health()).json()).database === 'unavailable');
    report('Passed: health detects database failure');
    for (const name of [web, worker]) {
      at(name === web ? 'web' : 'worker', 'logs');
      const logs = docker(['logs', name]);
      assert.equal(stderr, '');
      assert.ok(logs.trim());
      for (const line of logs.split('\n').filter(Boolean)) assert.equal(typeof JSON.parse(line).event, 'string');
      assert.ok(!logs.includes(password));
    }
    report('Passed: web and worker emit JSON events without credentials');
  } catch (error) {
    throw error instanceof ImageCheckFailure ? error : new ImageCheckFailure(context, 'check exit code 1');
  } finally {
    rmSync(scratch, { recursive: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { await checkImage({ image: process.argv[2] }); }
  catch (error) {
    console.error(error instanceof ImageCheckFailure ? error.message : 'Image check failed (check exit code 1); diagnostics withheld because they may contain connection data');
    process.exitCode = 1;
  }
}
