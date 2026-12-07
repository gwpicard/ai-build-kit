#!/usr/bin/env sh
# older-handover.sh: draft older database-only apps, reject schema gaps and preserve an existing handover.
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
node - "$ROOT" <<'JS'
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const root = process.argv[2];
const writer = path.join(root, '.agents/skills/maintain/scripts/draft-handover.cjs');
const validate = require(path.join(root, '.agents/skills/merge/scripts/handover-validator.cjs'));
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'older-handover-'));
try {
  for (const host of ['coolify', 'vercel']) {
    const project = path.join(work, host);
    fs.mkdirSync(path.join(project, 'supabase/migrations'), {recursive:true});
    // Reuse the older-project records used by the existing upkeep tests.
    fs.copyFileSync(path.join(root, '.agents/tests/fixtures/upgrade-v0.20.3/masterplan.md.txt'), path.join(project, 'masterplan.md'));
    fs.copyFileSync(path.join(root, '.agents/tests/fixtures/upgrade-v0.20.3/AGENTS.md.txt'), path.join(project, 'AGENTS.md'));
    fs.appendFileSync(path.join(project, 'AGENTS.md'), `\nRecipe: nextjs-supabase-on-${host}.md\n`);
    fs.writeFileSync(path.join(project, 'package.json'), JSON.stringify({name:'older-tool', scripts:{start:'next start -p 4100',migrate:'node scripts/migrate.mjs'},dependencies:{'@supabase/supabase-js':'2.0.0'}}));
    fs.writeFileSync(path.join(project, 'supabase/config.toml'), '[db]\nmajor_version = 15\n[auth]\nenabled = false\n');
    fs.writeFileSync(path.join(project, 'supabase/migrations/001.sql'), 'CREATE EXTENSION IF NOT EXISTS pgcrypto;\nCREATE TABLE records (id integer primary key);\n');
    fs.writeFileSync(path.join(project,'Dockerfile'),'FROM node:22-alpine\n');
    fs.mkdirSync(path.join(project, 'src'));
    fs.writeFileSync(path.join(project,'src/config.ts'),'export const database = process.env.DATABASE_URL;\n');
    fs.mkdirSync(path.join(project, 'credentials'));
    fs.symlinkSync('/dev/null', path.join(project, 'credentials/config.toml'));
    fs.mkdirSync(path.join(project, 'hosting'));
    fs.writeFileSync(path.join(project, 'hosting/environment-names.txt'), 'DATABASE_URL\n');
    // A values file must never be opened, even when it is a link to an unreadable target.
    fs.symlinkSync('/nonexistent/credentials', path.join(project, '.env.local'));
    const run = (...args) => spawnSync('node', [writer, ...args, project], {encoding:'utf8'});
    const first = run();
    assert.equal(first.status, 1, first.stderr);
    const observed = JSON.parse(first.stdout);
    assert.equal(observed.status, 'review-needed');
    assert.equal(observed.answers.tool.value.name, 'older-tool');
    assert.equal(observed.answers.processes.value.web.port, 4100);
    assert.equal(observed.answers.processes.value.migrate.when, null);
    assert.equal(observed.answers.postgres.value.min_major, 15);
    assert.deepEqual(observed.answers.postgres.value.extensions, ['pgcrypto']);
    assert.equal(observed.answers.config.value[0].name, 'DATABASE_URL');
    assert.equal(observed.answers.config.value[0].phase, null);
    assert.equal(fs.existsSync(path.join(project, 'hosting/handover.json')),false);
    const candidate = JSON.parse(fs.readFileSync(path.join(root,'templates/nextjs-postgres/hosting/handover.json')));
    candidate.tool = {name:'older-tool',owner:'Fixture owner'};
    candidate.sign_in = {staff:null, outsiders:'none'};
    delete candidate.files; delete candidate.email; delete candidate.jobs;
    // Confirmed requirements for a new deployment, rather than invented old-host facts.
    const answers = path.join(project,'answers.json');
    fs.writeFileSync(answers,JSON.stringify(candidate));
    const draft = run('--answers',answers);
    assert.equal(draft.status,0,draft.stdout + draft.stderr);
    assert.equal(validate(JSON.parse(draft.stdout).draft),true,JSON.stringify(validate.errors));
    assert.equal(JSON.parse(draft.stdout).answers.postgres.explanation.includes('database'),true);
    assert.equal(fs.existsSync(path.join(project, 'hosting/handover.json')),false);
    for (const limit of ['max_data_loss_hours','max_restore_hours']) {
      const overflowing = structuredClone(candidate);
      overflowing.recovery[limit] = 'overflow';
      fs.writeFileSync(answers,JSON.stringify(overflowing).replace('"overflow"','1e999'));
      const refused = run('--apply','--answers',answers);
      assert.equal(refused.status,1,`${limit}: non-finite numbers must not be saved`);
      assert.equal(JSON.parse(refused.stdout).status,'review-needed');
      assert.equal(fs.existsSync(path.join(project,'hosting/handover.json')),false);
    }
    fs.writeFileSync(answers,JSON.stringify(candidate));
    const capabilities = {
      email: {transport:'smtp',sender_domain:'example.org',inbound:false},
      files: {port:'s3',buckets:[{name:'uploads',private:true,link_minutes:5}]},
      jobs: {library:'bullmq',runner:'worker',longest_job_seconds:60,schedules:[]},
    };
    for (const [capability, source, environment] of [
      ['email', 'export const mail = process.env.SMTP_HOST;', 'SMTP_HOST'],
      ['files', "import { S3Client } from '@aws-sdk/client-s3';", null],
      ['jobs', "import { Queue } from 'bullmq';", null],
    ]) {
      const evidence = path.join(project,'src/capability.ts');
      fs.writeFileSync(evidence,source);
      const reviewed = structuredClone(candidate);
      if (environment) reviewed.config.push({name:environment,kind:'setting',phase:'runtime',source:'host',description:'Mail server name'});
      fs.writeFileSync(answers,JSON.stringify(reviewed));
      const unanswered = run('--apply','--answers',answers);
      assert.equal(unanswered.status,1,`${capability}: an evidenced capability must need review: ${unanswered.stdout}`);
      const report = JSON.parse(unanswered.stdout);
      assert.equal(report.status,'review-needed');
      assert.equal(report.answers[capability].value,null);
      assert.ok(report.sources.includes('src/capability.ts'));
      assert.equal(fs.existsSync(path.join(project,'hosting/handover.json')),false);
      reviewed[capability] = capabilities[capability];
      fs.writeFileSync(answers,JSON.stringify(reviewed));
      assert.equal(run('--apply','--answers',answers).status,0,capability);
      assert.equal(validate(JSON.parse(fs.readFileSync(path.join(project,'hosting/handover.json')))),true);
      fs.unlinkSync(path.join(project,'hosting/handover.json'));
      fs.unlinkSync(evidence);
    }
    fs.writeFileSync(answers,JSON.stringify(candidate));
    const absent = JSON.parse(run('--answers',answers).stdout);
    for (const capability of Object.keys(capabilities)) {
      assert.equal(absent.optional_capabilities[capability],'not-found');
      assert.equal(Object.hasOwn(absent.draft,capability),false);
    }
    const saved = run('--apply','--answers',answers);
    assert.equal(saved.status,0,saved.stderr);
    const target = path.join(project,'hosting/handover.json');
    assert.equal(validate(JSON.parse(fs.readFileSync(target))),true);
    const before = fs.readFileSync(target);
    assert.equal(run('--apply').status,0);
    assert.deepEqual(fs.readFileSync(target),before);
    fs.writeFileSync(target,'A locally edited handover, even if invalid.');
    assert.equal(run('--apply').status,0);
    assert.equal(fs.readFileSync(target,'utf8'),'A locally edited handover, even if invalid.');
    fs.unlinkSync(target);
    fs.writeFileSync(path.join(project,'supabase/config.toml'),'[auth]\nenabled = true\n');
    const stopped = run('--apply','--answers',answers);
    assert.equal(stopped.status,1);
    assert.match(stopped.stdout,/staff.provider accepts only entra, google or oidc/);
    assert.equal(fs.existsSync(target),false);
    fs.writeFileSync(path.join(project,'supabase/config.toml'),'[auth] # current sign-in\nenabled = true\n[storage]\nenabled = true\n');
    fs.writeFileSync(path.join(project,'supabase/migrations/002.sql'),'CREATE POLICY own ON records USING (auth.uid() = id);\nCREATE TABLE storage.objects(id integer);');
    const unsupported = run('--answers',answers);
    assert.match(unsupported.stdout,/auth.uid/);
    assert.match(unsupported.stdout,/only s3 or azure-blob/);
    assert.match(unsupported.stdout,/configured storage service/);
    assert.match(unsupported.stdout,/configured authentication service/);
    fs.unlinkSync(path.join(project,'supabase/config.toml'));
    const withoutConfig = run('--apply','--answers',answers);
    assert.equal(withoutConfig.status,1);
    assert.match(withoutConfig.stdout,/auth.uid/);
    assert.equal(fs.existsSync(target),false);
    console.log(`${host}: valid reviewed draft, identical second run, retained local edit, and exact sign-in, row-rule and storage gaps.`);
  }
  // Exercise the actual normal offer and its apply route; removing the writer breaks this check.
  const project = path.join(work,'offered');fs.mkdirSync(project);
  fs.writeFileSync(path.join(project,'masterplan.md'),'# Older application\n');
  fs.writeFileSync(path.join(project,'package.json'),'{}');
  const upgrade = path.join(root,'.agents/skills/maintain/scripts/upgrade-check.py');
  const result = spawnSync('python3',[upgrade,project],{encoding:'utf8'});
  assert.match(result.stdout,/^handover\t/m);
  const applied = spawnSync('python3',[upgrade,'--apply','handover',project],{encoding:'utf8'});
  assert.equal(applied.status,1,applied.stderr);
  assert.equal(JSON.parse(applied.stdout).status,'review-needed');
} finally {fs.rmSync(work,{recursive:true,force:true});}
JS
