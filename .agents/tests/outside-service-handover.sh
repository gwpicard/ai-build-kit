#!/usr/bin/env sh
# outside-service-handover.sh: retain older Supabase services, enforce contract safety and record Free-plan answers without provider access.
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
node - "$ROOT" <<'JS'
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const root = process.argv[2];
const writer = path.join(root,'.agents/skills/maintain/scripts/draft-handover.cjs');
const validate = require(path.join(root,'.agents/skills/merge/scripts/handover-validator.cjs'));
const work = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'outside-service-handover-'));
try {
  const project = path.join(work,'older-copy');
  const write = (rel,text) => {const target=path.join(project,rel);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,text);};
  for (const name of ['AGENTS.md','masterplan.md']) write(name,fs.readFileSync(path.join(root,'.agents/tests/fixtures/upgrade-v0.20.3',name+'.txt')));
  fs.appendFileSync(path.join(project,'AGENTS.md'),'\nRecipe: nextjs-supabase-on-coolify.md\n');
  write('package.json',JSON.stringify({name:'older-copy',scripts:{start:'next start -p 3000'},dependencies:{'@supabase/ssr':'0.5.0'}}));
  write('Dockerfile','FROM node:22-alpine\n');
  write('supabase/config.toml','[db]\nmajor_version = 15\n[auth]\nenabled = true\n[storage]\nenabled = true\n');
  write('supabase/migrations/001.sql',"CREATE POLICY mine ON notes USING (owner = auth.uid());\nSELECT * FROM storage.objects;\nCREATE EXTENSION pg_cron;\nSELECT pgmq.create('reminders');\n");
  write('scripts/migrate.sh','#!/bin/sh\nsupabase db push --linked\n');
  write('src/lib/client.ts',"export const client = [process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, process.env.SUPABASE_SECRET_KEY];\n");
  write('src/app/api/health/route.ts',"export function GET() { return Response.json({commit: process.env.SOURCE_COMMIT, database: 'ok'}); }\n");
  // The child process refuses values-file reads, including files beneath src.
  write('.env.local','PRIVATE_TEST_VALUE=synthetic-fixture-only\n');
  fs.symlinkSync('/nonexistent/values',path.join(project,'src/.env.local'));
  const guard=path.join(work,'refuse-values.cjs');
  fs.writeFileSync(guard,`const fs=require('node:fs'),path=require('node:path'),read=fs.readFileSync;
fs.readFileSync=function(file,...args) {
  if(typeof file==='string' && path.basename(file).startsWith('.env')) throw new Error('A values file was opened');
  return read.call(this,file,...args);
};`);
  const run = (...args) => spawnSync('node',['--require',guard,writer,...args,project],{encoding:'utf8'});
  const initial = JSON.parse(run().stdout);
  assert.ok(initial.routes.some(route=>route.name==='keep-supabase'));
  assert.ok(initial.gaps.some(gap=>gap.includes('sign_in')));
  const instructionsPath=path.join(project,'AGENTS.md'), originalInstructions=fs.readFileSync(instructionsPath);
  fs.writeFileSync(instructionsPath,'Recipe: nextjs-supabase-on-coolify.md\n');
  fs.renameSync(path.join(project,'supabase'),path.join(project,'database-copy'));
  assert.ok(JSON.parse(run().stdout).routes.some(route=>route.name==='keep-supabase'));
  fs.renameSync(path.join(project,'database-copy'),path.join(project,'supabase'));
  fs.writeFileSync(instructionsPath,originalInstructions);
  const answers = JSON.parse(fs.readFileSync(path.join(root,'templates/nextjs-postgres/hosting/handover.json')));
  for (const field of ['schema_version','postgres','sign_in','files','jobs','email','config','health','previews']) delete answers[field];
  answers.tool = {name:'older-copy',owner:'Copy owner'};
  answers.processes = {web:{command:'npm run start',port:3000}};
  answers.route = 'keep-supabase';
  answers.supabase = {region:'eu-central-1',sign_in_redirect_paths:['/auth/callback'],plan:'free'};
  answers.config = [
    {name:'NEXT_PUBLIC_SUPABASE_URL',kind:'setting',phase:'build',source:'person'},
    {name:'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',kind:'setting',phase:'build',source:'person'},
    {name:'SUPABASE_SECRET_KEY',kind:'secret',phase:'runtime',source:'person'},
    {name:'SOURCE_COMMIT',kind:'setting',phase:'runtime',source:'host'}
  ];
  const answerPath=path.join(work,'answers.json');
  const review = (apply=false) => {fs.writeFileSync(answerPath,JSON.stringify(answers));return run(...(apply?['--apply']:[]),'--answers',answerPath);};
  let result=review();
  assert.equal(result.status,0,result.stdout+result.stderr);
  let report=JSON.parse(result.stdout);
  assert.equal(report.draft.schema_version,'1.2');
  assert.equal(validate(report.draft),true,JSON.stringify(validate.errors));
  assert.deepEqual(report.gaps,[]);
  assert.deepEqual(report.draft.outside_services[0].provides,['database','sign_in','files','jobs']);
  assert.deepEqual(report.draft.outside_services[0].migrations,{owner:'project',command:'scripts/migrate.sh'});
  for(const key of ['postgres','sign_in','files','jobs']) assert.equal(Object.hasOwn(report.draft,key),false);
  assert.equal(Object.hasOwn(report.draft.processes,'migrate'),false);
  assert.equal(report.draft.previews.wanted,false);
  assert.equal(report.warnings.length,1);
  assert.equal(report.free_plan.answer,null);
  // Names-only classification is produced by the route, rather than supplied answers.
  delete answers.config;
  const classified=require(writer).inspect(project,answers).answers.config.value;
  assert.equal(classified.find(c=>c.name==='SUPABASE_SECRET_KEY').kind,'secret');
  assert.equal(classified.find(c=>c.name==='NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY').phase,'build');
  answers.config=report.draft.config;
  for(const [rel,gap] of [['Dockerfile','image.dockerfile'],['src/app/api/health/route.ts','health:'],['scripts/migrate.sh','outside_services.migrations.command']]) {
    const file=path.join(project,rel), saved=fs.readFileSync(file);fs.unlinkSync(file);
    const bad=review(true);assert.equal(bad.status,1,bad.stdout+bad.stderr);
    assert.ok(JSON.parse(bad.stdout).gaps.some(g=>g.startsWith(gap)),bad.stdout);
    assert.equal(fs.existsSync(path.join(project,'hosting/handover.json')),false);
    fs.writeFileSync(file,saved);
  }
  const healthPath=path.join(project,'src/app/api/health/route.ts');
  const healthSaved=fs.readFileSync(healthPath);
  fs.writeFileSync(healthPath,"export function GET() { return Response.json({status:'ok'}); }\n");
  assert.ok(JSON.parse(review().stdout).gaps.some(g=>g.startsWith('health:')));
  fs.writeFileSync(healthPath,healthSaved);
  write('src/lib/legacy.ts','export const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;\n');
  assert.ok(JSON.parse(review().stdout).gaps.some(g=>g.startsWith('outside_services.config_names')));
  answers.supabase.key_names='new';
  assert.equal(review().status,0);
  delete answers.supabase.key_names;
  fs.unlinkSync(path.join(project,'src/lib/legacy.ts'));
  answers.previews={wanted:true,data:'separate-database'};
  assert.ok(JSON.parse(review().stdout).gaps.some(g=>g.startsWith('previews.wanted')));
  delete answers.previews;
  answers.supabase.free_plan_answer={date:'2026-12-08',words:'I accept this plan for the trial.'};
  result=review(true); assert.equal(result.status,0,result.stdout+result.stderr);
  report=JSON.parse(result.stdout);assert.deepEqual(report.warnings,[]);
  assert.deepEqual(report.free_plan.answer,answers.supabase.free_plan_answer);
  const decisions=JSON.parse(fs.readFileSync(path.join(project,'hosting/handover-decisions.json')));
  assert.deepEqual(decisions.supabase_free.answer,answers.supabase.free_plan_answer);
  const saved=fs.readFileSync(path.join(project,'hosting/handover.json'));
  assert.equal(validate(JSON.parse(saved)),true);
  assert.equal(run('--apply').status,0);
  assert.deepEqual(fs.readFileSync(path.join(project,'hosting/handover.json')),saved);
  fs.unlinkSync(path.join(project,'hosting/handover.json'));
  const acceptedAnswer=answers.supabase.free_plan_answer;
  delete answers.supabase.free_plan_answer;
  const persisted=JSON.parse(review().stdout);
  assert.deepEqual(persisted.warnings,[]);
  assert.deepEqual(persisted.free_plan.answer,acceptedAnswer);
  answers.supabase.free_plan_answer=acceptedAnswer;
  const canary='sk-'+'x'.repeat(30);
  answers.supabase.free_plan_answer.words=canary;
  const secretAnswer=review(true);
  assert.equal(secretAnswer.status,2);
  assert.equal((secretAnswer.stdout+secretAnswer.stderr).includes(canary),false);
  assert.equal(fs.existsSync(path.join(project,'hosting/handover.json')),false);
  answers.supabase.free_plan_answer.words='I accept this plan for the trial.';
  answers.config[0].description=canary;
  const secretConfig=review(true);
  assert.equal(secretConfig.status,1);
  assert.equal((secretConfig.stdout+secretConfig.stderr).includes(canary),false);
  delete answers.config[0].description;
  const valid=report.draft;
  const refuse=(change)=>{const copy=structuredClone(valid);change(copy);assert.equal(validate(copy),false,JSON.stringify(copy));};
  refuse(h=>delete h.outside_services);
  refuse(h=>h.outside_services[0].provides=['files']);
  const template=JSON.parse(fs.readFileSync(path.join(root,'templates/nextjs-postgres/hosting/handover.json')));
  refuse(h=>h.sign_in={staff:null,outsiders:'none'});
  refuse(h=>h.files=template.files);
  refuse(h=>{h.jobs=template.jobs;h.processes.worker={command:'worker'};});
  refuse(h=>h.outside_services[0].config_names.push('MISSING_SETTING'));
  assert.ok(validate.errors.some(error=>error.keyword==='configNames'));
  assert.equal(validate(valid),true);
  assert.equal(validate.errors,null);
  refuse(h=>delete h.outside_services[0].migrations);
  refuse(h=>h.outside_services[0].migrations.owner='host');
  refuse(h=>h.outside_services[0].service='other');
  refuse(h=>h.outside_services.push(structuredClone(h.outside_services[0])));
  refuse(h=>h.outside_services[0].migrations.command='../migrate.sh');
  refuse(h=>h.outside_services[0].region='https://example.test');
  refuse(h=>h.outside_services[0].secret='ordinary-text');
  refuse(h=>h.outside_services[0].sign_in_redirect_paths=['//example.test/callback']);
  refuse(h=>h.outside_services[0].sign_in_redirect_paths=['/callback?token=sample']);
  refuse(h=>h.health.checks=['worker']);
  refuse(h=>h.config[2].phase='build');
  refuse(h=>{h.config[2].name='NEXT_PUBLIC_SUPABASE_SECRET_KEY';h.config[2].kind='setting';h.config[2].phase='build';});
  refuse(h=>{h.config[2].name='NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY';h.config[2].kind='setting';h.config[2].phase='build';});
  refuse(h=>h.config[1].phase='runtime');
  for (const name of ['NEXT_PUBLIC_LABEL','NEXT_PUBLIC_SUPABASE_SECRET_KEY']) {
    refuse(h=>{
      h.config.push({name,kind:'secret',phase:'runtime',source:'person'});
      h.outside_services[0].config_names.push(name);
    });
    assert.ok(validate.errors.some(error=>error.keyword==='outsideServiceConfig'));
  }
  refuse(h=>h.config.unshift({...h.config[1],kind:'secret',phase:'runtime'}));
  for (const name of ['NEXT_PUBLIC_SUPABASE_SECRET_KEY','NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY']) {
    refuse(h=>{
      h.config.push({name,kind:'setting',phase:'build',source:'person'});
      h.outside_services[0].config_names.push(name);
    });
    assert.ok(validate.errors.some(error=>error.keyword==='outsideServiceConfig'));
  }
  refuse(h=>h.config[2].kind='setting');
  for (const name of ['SUPABASE_SECRET_KEY','SUPABASE_SERVICE_ROLE_KEY','APP_SECRET','APP_SERVICE_ROLE','NEXT_PUBLIC_APP_SECRET']) {
    for (const kind of ['setting','secret']) for (const phase of ['build','runtime']) {
      const copy=structuredClone(valid);
      copy.outside_services[0].config_names=copy.outside_services[0].config_names.filter(n=>n!==name);
      copy.config=copy.config.filter(entry=>entry.name!==name);
      copy.config.push({name,kind,phase,source:'person'});
      assert.equal(validate(copy),kind==='secret' && phase==='runtime',`${name}: ${kind} at ${phase}`);
      if (kind==='setting') {
        assert.ok(validate.errors.some(error=>error.keyword==='outsideServiceConfig' && error.instancePath.startsWith('/config/')));
      }
    }
  }
  // Drafting must refuse an unsafe declaration before it writes the handover.
  answers.config.push({name:'APP_SECRET',kind:'setting',phase:'build',source:'person'});
  const unsafeDraft=review(true);
  assert.equal(unsafeDraft.status,1,unsafeDraft.stdout+unsafeDraft.stderr);
  assert.equal(fs.existsSync(path.join(project,'hosting/handover.json')),false);
  answers.config.pop();
  const unrelated=structuredClone(valid);
  unrelated.config.push({name:'NEXT_PUBLIC_LABEL',kind:'setting',phase:'runtime',source:'person'});
  assert.equal(validate(unrelated),true,'outside-service rules must leave unrelated config unchanged');
  // Without a database-providing service the old requirements remain mandatory.
  const old=JSON.parse(fs.readFileSync(path.join(root,'templates/nextjs-postgres/hosting/handover.json')));
  assert.equal(validate(old),true);
  for(const version of ['1.0','1.1','1.2']) {
    const legacy={...structuredClone(old),schema_version:version};
    legacy.config.push({name:'NEXT_PUBLIC_LABEL',kind:'setting',phase:'runtime',source:'person'});
    legacy.config.push({name:'SUPABASE_SECRET_KEY',kind:'setting',phase:'runtime',source:'person'});
    assert.equal(validate(legacy),true,'existing config remains valid under schema '+version);
  }
  for(const change of [h=>delete h.postgres,h=>delete h.processes.migrate,h=>delete h.sign_in]) {const copy=structuredClone(old);change(copy);assert.equal(validate(copy),false);}
  // A database-only outside service does not silently supply sign-in, files or jobs.
  const databaseOnly=structuredClone(valid);databaseOnly.outside_services[0].provides=['database'];databaseOnly.sign_in={staff:null,outsiders:'none'};
  assert.equal(validate(databaseOnly),true,JSON.stringify(validate.errors));
  console.log('Retained services, required gaps, key selection, Free-plan recording, compatibility and credential refusals passed offline.');
} finally {fs.rmSync(work,{recursive:true,force:true});}
JS
