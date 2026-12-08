/* Collect an older application's requirements without reading environment values. */
const fs = require('node:fs');
const path = require('node:path');
const validate = require('../../merge/scripts/handover-validator.cjs');
const legacyDataFolder = 'supabase';
const freePlanNotice = 'Supabase Free has no backups and pauses after seven days of low activity.';
const fields = {
  tool: 'The application name and the person responsible for it.',
  image: 'The container build file needed for a new deployment.',
  processes: 'How to start the web application and run database changes.',
  health: 'The route that checks the application and reports its running revision.',
  config: 'Environment variable names, their purpose and how they are supplied. No values are included.',
  postgres: 'The database version, extensions and restricted application roles.',
  sign_in: 'How people enter the application and how outside accounts are refused.',
  access: 'Who is allowed to use the application.',
  residency: 'Where the application data is permitted to live.',
  data_risk: 'The kinds of data that need additional protection.',
  recovery: 'How much recent work may be lost and how long recovery may take.',
  limits: 'The application request, memory and outbound connection requirements.',
  previews: 'Whether review copies are needed and how their data is separated.',
  files: 'The private file storage interface and access requirements.',
  email: 'The outbound mail transport and sender requirements.',
  jobs: 'The background work and its schedule.',
  outside_services: 'The application services retained outside the application container, with setting names and project-owned migrations.',
};
function exists(file) { return fs.existsSync(file); }
function read(root, rel) {
  const file = path.resolve(root, rel);
  if (!exists(file)) return '';
  if (fs.lstatSync(file).isSymbolicLink() || !fs.realpathSync(file).startsWith(fs.realpathSync(root) + path.sep)) throw new Error('A source is a link outside the project; review it by hand.');
  return fs.readFileSync(file, 'utf8');
}
function inspect(root, answers = {}) {
  const keepSupabase = answers.route === 'keep-supabase';
  if (answers.route && !['keep-supabase', 'database-only'].includes(answers.route)) throw new Error('Unsupported handover route.');
  const serviceAnswers = answers.supabase || {};
  const instructions = read(root, 'AGENTS.md');
  const plan = read(root, 'masterplan.md');
  const pkg = JSON.parse(read(root, 'package.json') || '{}');
  const sources = ['AGENTS.md', 'masterplan.md', 'package.json'].filter(p => exists(path.join(root, p)));
  const draft = { schema_version: '1.0' };
  const reasons = {};
  const optionalEvidence = { files: new Set(), email: new Set(), jobs: new Set() };
  const signals = {
    files: /\b(?:s3|S3Client|S3_BUCKET|S3_ENDPOINT|BlobServiceClient|azure[-/]storage-blob|client-s3|STORAGE_[A-Z_]+|BLOB_[A-Z_]+)\b|\.storage\b/i,
    email: /\b(?:SMTP(?:_[A-Z_]+)?|nodemailer|sendMail|sendgrid|postmark|resend|mailgun)\b/i,
    jobs: /\b(?:bullmq|bull|pg-boss|graphile-worker|node-cron|cron|agenda|JOB_QUEUE|QUEUE_[A-Z_]+)\b/i,
  };
  function findCapabilities(text, source) {
    let found = false;
    for (const [name, pattern] of Object.entries(signals)) if (pattern.test(text)) {
      optionalEvidence[name].add(source);
      found = true;
    }
    return found;
  }
  findCapabilities(instructions, 'AGENTS.md');
  findCapabilities(plan, 'masterplan.md');
  findCapabilities(Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }).join('\n'), 'package.json');
  if (typeof pkg.scripts?.worker === 'string') optionalEvidence.jobs.add('package.json');
  for (const name of Object.keys(fields)) if (!['files', 'email', 'jobs', 'outside_services'].includes(name)) {
    draft[name] = null;
    reasons[name] = 'Review needed: the older records do not establish this answer.';
  }
  if (/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(pkg.name || '')) {
    draft.tool = { name: pkg.name, owner: 'Review needed' };
    reasons.tool = 'The name comes from package.json. The responsible person still needs review.';
  }
  const access = plan.match(/^Access:\s*(private|invitation|public)\s*$/m);
  if (access) { draft.access = access[1]; reasons.access = 'The masterplan explicitly records this access requirement.'; }
  if (exists(path.join(root, 'Dockerfile'))) {
    draft.image = { dockerfile: 'Dockerfile' };
    reasons.image = 'A Dockerfile exists in the project; review what it builds before deployment.';
  }
  if (typeof pkg.scripts?.start === 'string') {
    const port = pkg.scripts.start.match(/(?:^|\s)(?:--port|-p)\s+(\d+)(?:\s|$)/)?.[1];
    draft.processes = {
      web: { command: 'npm run start', port: port && Number(port) <= 65535 && Number(port) > 0 ? Number(port) : null },
      migrate: { command: typeof pkg.scripts.migrate === 'string' ? 'npm run migrate' : null, when: null },
    };
    if (typeof pkg.scripts.worker === 'string') draft.processes.worker = { command: 'npm run worker' };
    reasons.processes = 'The commands name declared package.json scripts. Only an explicit start-port argument is copied; migration timing and missing details need review.';
  }
  const region = plan.match(/^(?:Residency|Data region):\s*(uk|eu|any)\s*$/m);
  if (region) { draft.residency = region[1]; reasons.residency = 'The masterplan explicitly records this data-location requirement.'; }
  const loss = plan.match(/^Maximum data loss hours:\s*(\d+(?:\.\d+)?)\s*$/m);
  const restore = plan.match(/^Maximum restore hours:\s*(\d+(?:\.\d+)?)\s*$/m);
  if (loss || restore) {
    draft.recovery = { max_data_loss_hours: loss ? Number(loss[1]) : null, max_restore_hours: restore ? Number(restore[1]) : null };
    reasons.recovery = 'These limits are explicitly recorded in the masterplan. An absent limit remains open for review.';
  }
  const recipe = instructions.match(/Recipe:\s*([a-z0-9._-]+)/i)?.[1];
  const gaps = [];
  const outsideEvidence = { files: false, jobs: false };
  const majors = new Set();
  const extensions = new Set();
  let migrationsRead = false;
  // Read only application configuration and migrations, never .env files.
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name !== legacyDataFolder) continue;
    const config = `${entry.name}/config.toml`;
    const text = read(root, config);
    if (exists(path.join(root, config))) sources.push(config);
    const db = text.match(/^\[db\][ \t]*(?:#[^\r\n]*)?\r?\n([\s\S]*?)(?=^\[|$(?![\s\S]))/m)?.[1] || '';
    const major = db.match(/^major_version\s*=\s*(\d+)\s*(?:#[^\r\n]*)?$/m)?.[1];
    if (major) majors.add(Number(major));
    const auth = text.match(/^\[auth\][ \t]*(?:#[^\r\n]*)?\r?\n([\s\S]*?)(?=^\[|$(?![\s\S]))/m)?.[1] || '';
    if (!keepSupabase && /^enabled\s*=\s*true\b/m.test(auth)) gaps.push('sign_in: the configured authentication service has no provider in the contract; staff.provider accepts only entra, google or oidc, and outsiders only email-link or none.');
    const storage = text.match(/^\[storage\][ \t]*(?:#[^\r\n]*)?\r?\n([\s\S]*?)(?=^\[|$(?![\s\S]))/m)?.[1] || '';
    if (/^enabled\s*=\s*true\b/m.test(storage)) {
      optionalEvidence.files.add(config);
      outsideEvidence.files = true;
      if (!keepSupabase) gaps.push('files.port: the configured storage service has no interface in the contract, which accepts only s3 or azure-blob.');
    }
    const folder = path.join(root, entry.name, 'migrations');
    if (!exists(folder) || fs.lstatSync(folder).isSymbolicLink()) continue;
    for (const file of fs.readdirSync(folder).sort().filter(f => /^[a-zA-Z0-9_.-]+\.sql$/.test(f))) {
      const rel = `${entry.name}/migrations/${file}`;
      const sql = read(root, rel);
      sources.push(rel);
      migrationsRead = true;
      if (keepSupabase) findCapabilities(sql, rel);
      if (keepSupabase && /\b(?:pgmq|pg_cron)\b|\bcron\s*\.\s*(?:schedule|unschedule)\b/i.test(sql)) { outsideEvidence.jobs = true; optionalEvidence.jobs.add(rel); }
      for (const match of sql.matchAll(/\bCREATE\s+EXTENSION\s+(?:IF\s+NOT\s+EXISTS\s+)?["']?([a-z][a-z0-9_]*)["']?/gi)) extensions.add(match[1]);
      if (!keepSupabase && /\bauth\s*\.\s*uid\s*\(/i.test(sql)) gaps.push('postgres.roles: row rules use auth.uid(); the portable role contract does not supply that identity function. Code and data changes need review first.');
      if (/\bstorage\s*\.\s*(objects|buckets)\b/i.test(sql)) {
        optionalEvidence.files.add(rel);
        outsideEvidence.files = true;
        if (!keepSupabase) gaps.push('files.port: the current storage tables have no interface in the contract, which accepts only s3 or azure-blob.');
      }
    }
  }
  if (majors.size || migrationsRead) {
    draft.postgres = { min_major: majors.size === 1 ? [...majors][0] : null, extensions: migrationsRead ? [...extensions].sort() : null, roles: null };
    reasons.postgres = 'The database major version comes from application configuration and declared extensions from SQL migrations. Restricted roles still need review.';
    if (majors.size > 1) gaps.push('postgres.min_major: application configuration records conflicting database versions.');
  }
  const deps = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
  if (!keepSupabase && !answers.sign_in && deps.some(n => /(?:auth|ssr)/i.test(n))) gaps.push('sign_in: authentication dependencies need review against the supported providers before a handover can be saved.');
  // A separate names-only inventory is deliberate: opening .env would read values.
  const inventory = read(root, 'hosting/environment-names.txt');
  const names = inventory.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  let healthSource = '';
  function environmentDeclarations(folder) {
    if (!exists(path.join(root, folder))) return;
    for (const entry of fs.readdirSync(path.join(root, folder), { withFileTypes: true })) {
      const rel = `${folder}/${entry.name}`;
      if (entry.name.startsWith('.env')) continue;
      if (entry.isDirectory()) environmentDeclarations(rel);
      else if (entry.isFile() && /\.[cm]?[jt]sx?$/.test(entry.name)) {
        const source = read(root, rel);
        if (/\.storage\b/.test(source)) outsideEvidence.files = true;
        if (/^src\/(?:app\/api\/health\/route|pages\/api\/health)\.[cm]?[jt]sx?$/.test(rel)) healthSource = source;
        const declared = [...source.matchAll(/\bprocess\.env(?:\.([A-Z][A-Z0-9_]*)|\[['"]([A-Z][A-Z0-9_]*)['"]\])/g)].map(m => m[1] || m[2]);
        if (findCapabilities(source, rel) || declared.length) sources.push(rel);
        names.push(...declared);
      }
    }
  }
  environmentDeclarations('src');
  names.splice(0, names.length, ...[...new Set(names)].sort());
  if (names.some(n => !/^[A-Z][A-Z0-9_]*$/.test(n))) throw new Error('The environment inventory must contain names only, one per line.');
  if (inventory) sources.push('hosting/environment-names.txt');
  findCapabilities(names.join('\n'), inventory ? 'hosting/environment-names.txt' : 'src');
  if (names.length) {
    draft.config = names.map(name => ({ name, kind: null, phase: null, source: null, description: 'Review how this name is used and supplied; no value was read.' }));
    reasons.config = 'Names come from application declarations and the optional names-only inventory. Classification, build or runtime use, and delivery source need review.';
  }
  const optionalCapabilities = {};
  for (const [name, evidence] of Object.entries(optionalEvidence)) {
    optionalCapabilities[name] = evidence.size ? 'review-needed' : 'not-found';
    if (evidence.size) {
      draft[name] = null;
      reasons[name] = 'Review needed: capability evidence was found in ' + [...evidence].join(', ') + '.';
    }
  }
  const supabaseEvidence = /Recipe:\s*[a-z0-9._-]*supabase/i.test(instructions) || exists(path.join(root, legacyDataFolder));
  const routes = supabaseEvidence ? [{ name: 'keep-supabase', explanation: 'Keep Supabase for data and sign-in. The application can keep its existing hosting without AI Host Kit. Host Kit can wire up or change that hosting if you choose it. Nothing in Supabase changes.' }] : [];
  let freePlan = null;
  if (keepSupabase) {
    draft.schema_version = '1.2';
    const provides = ['database', 'sign_in'];
    if (outsideEvidence.files) provides.push('files');
    if (outsideEvidence.jobs) provides.push('jobs');
    const serviceNames = names.filter(name => /SUPABASE/.test(name));
    const legacy = serviceNames.some(name => /(?:ANON|SERVICE_ROLE)_KEY$/.test(name));
    const modern = serviceNames.some(name => /(?:PUBLISHABLE|SECRET)_KEY$/.test(name));
    const chosen = serviceAnswers.key_names;
    if (legacy && modern && !['legacy', 'new'].includes(chosen)) gaps.push('outside_services.config_names: choose legacy or new Supabase key names after reviewing application use.');
    const configNames = serviceNames.filter(name => chosen === 'legacy' ? !/(?:PUBLISHABLE|SECRET)_KEY$/.test(name) : chosen === 'new' ? !/(?:ANON|SERVICE_ROLE)_KEY$/.test(name) : true);
    // Unused key declarations require the person's explicit choice; their values are never read.
    draft.config = names.filter(name => !serviceNames.includes(name) || configNames.includes(name)).map(name => {
      const secret = /^(?:SUPABASE_SECRET_KEY|SUPABASE_SERVICE_ROLE_KEY)$/.test(name);
      return { name, kind: secret ? 'secret' : /^NEXT_PUBLIC_SUPABASE_/.test(name) ? 'setting' : null,
        phase: secret ? 'runtime' : /^NEXT_PUBLIC_SUPABASE_/.test(name) ? 'build' : null,
        source: serviceNames.includes(name) ? 'person' : null,
        description: 'Review this declared name; no value was read.' };
    });
    reasons.config = 'Supabase names are classified from the names-only declarations. Other settings still need reviewed kind, phase and source answers.';
    draft.outside_services = [{ service: 'supabase', provides, config_names: configNames,
      migrations: { owner: 'project', command: 'scripts/migrate.sh' },
      sign_in_redirect_paths: serviceAnswers.sign_in_redirect_paths ?? null, recovery: 'service' }];
    if (serviceAnswers.region !== undefined) draft.outside_services[0].region = serviceAnswers.region;
    else gaps.push('outside_services.region: review the Supabase region against the permitted data location.');
    if (!supabaseEvidence) gaps.push('outside_services: no Supabase Recipe line or supabase/ folder was found.');
    if (!exists(path.join(root, 'Dockerfile'))) gaps.push('image.dockerfile: Dockerfile is missing.');
    if (!exists(path.join(root, 'scripts/migrate.sh'))) gaps.push('outside_services.migrations.command: scripts/migrate.sh is missing.');
    const commitName = healthSource.match(/\bprocess\.env(?:\.([A-Z][A-Z0-9_]*(?:COMMIT|SHA)[A-Z0-9_]*)|\[['"]([A-Z][A-Z0-9_]*(?:COMMIT|SHA)[A-Z0-9_]*)['"]\])/);
    // A health declaration is evidence for review, not proof that the route works.
    if (!healthSource || !/\bcommit\s*[:,}]/.test(healthSource) || !commitName) gaps.push('health: /api/health must report the running commit from a named environment setting.');
    else {
      draft.health = { path: '/api/health', checks: ['database'], commit_env: commitName[1] || commitName[2] };
      reasons.health = 'The /api/health source declares a commit field and its environment name. Review the route before accepting it.';
    }
    draft.previews = { wanted: false, data: 'separate-database' };
    reasons.previews = 'Previews stay off for the retained-service route in this release.';
    delete draft.postgres;
    delete draft.sign_in;
    if (draft.processes) delete draft.processes.migrate;
    for (const capability of ['files', 'jobs']) if (provides.includes(capability)) {
      delete draft[capability];
      optionalCapabilities[capability] = 'outside-service';
    }
    reasons.outside_services = 'The explicitly chosen route keeps the application services and their recovery with Supabase. Migration execution remains the project’s job.';
    const recordedFree = /Supabase\s+(?:plan:\s*)?Free|Supabase plan:\s*free/i.test(plan + '\n' + instructions);
    if (serviceAnswers.plan ? serviceAnswers.plan === 'free' : recordedFree) {
      let answer = serviceAnswers.free_plan_answer;
      if (answer === undefined && exists(path.join(root, 'hosting/handover-decisions.json'))) {
        answer = JSON.parse(read(root, 'hosting/handover-decisions.json')).supabase_free?.answer;
        sources.push('hosting/handover-decisions.json');
      }
      if (answer !== undefined && (!/^\d{4}-\d{2}-\d{2}$/.test(answer.date || '') || !Number.isFinite(Date.parse(answer.date)) || new Date(answer.date).toISOString().slice(0, 10) !== answer.date || typeof answer.words !== 'string' || !answer.words.trim())) throw new Error('Record the person’s Free-plan answer with their words and date.');
      freePlan = { answer: answer ? { date: answer.date, words: answer.words } : null };
    }
  }
  for (const [name, value] of Object.entries(answers)) {
    if (['schema_version', 'route', 'supabase'].includes(name)) continue;
    if (!Object.hasOwn(fields, name)) throw new Error('The answer file contains an unsupported field.');
    draft[name] = value;
    reasons[name] = 'Taken from the reviewed local answer file; check this against the application before accepting it.';
    if (Object.hasOwn(optionalCapabilities, name)) optionalCapabilities[name] = 'reviewed';
  }
  if (names.length && Array.isArray(draft.config)) {
    const declared = draft.config.map(c => c.name);
    for (const name of names) if (!(keepSupabase && /SUPABASE/.test(name)) && !declared.includes(name)) gaps.push(`config.${name}: a declared environment name has no reviewed kind, phase or source.`);
  }
  if (keepSupabase) {
    // Reviewed answers cannot override the route's prerequisites or preview limit.
    if (draft.previews?.wanted !== false) gaps.push('previews.wanted: previews stay off while retaining Supabase.');
    for (const capability of ['database', 'sign_in', ...(optionalCapabilities.files === 'outside-service' ? ['files'] : []), ...(optionalCapabilities.jobs === 'outside-service' ? ['jobs'] : [])]) {
      if (!draft.outside_services?.some(service => service.service === 'supabase' && service.provides?.includes(capability))) gaps.push('outside_services.provides: an evidenced service capability is missing.');
    }
  }
  if (draft.tool?.owner === 'Review needed') gaps.push('tool.owner: name the responsible person.');
  // Check notice answers through the same credential-free text rule before emitting them.
  const answerCheck = freePlan?.answer ? { ...draft, tool: { ...draft.tool, owner: freePlan.answer.words } } : null;
  if (answerCheck && !validate(answerCheck) && validate.errors.some(error => error.instancePath.startsWith('/tool/owner'))) throw new Error('The recorded answer must contain words only, without credentials or addresses.');
  const valid = validate(draft);
  const redact = !valid && validate.errors.some(error => error.keyword === 'not' && typeof error.instancePath.split('/').slice(1).reduce((value, part) => value?.[part.replaceAll('~1', '/').replaceAll('~0', '~')], draft) === 'string');
  const errors = valid ? [] : validate.errors.map(e => `${e.instancePath || '/'}: ${e.keyword}${e.params.missingProperty ? ' ' + e.params.missingProperty : ''}`);
  const answersExplained = Object.fromEntries(Object.entries(draft).filter(([n]) => n !== 'schema_version').map(([n, value]) => [n, { value, explanation: fields[n], evidence: reasons[n] }]));
  return { routes, free_plan: freePlan, redact, status: gaps.length || errors.length ? 'review-needed' : 'valid-draft', recipe: recipe || 'No Recipe line was found.', sources, environment_names: names, optional_capabilities: optionalCapabilities, answers: answersExplained, draft, gaps: [...new Set(gaps)], validation: errors };
}
function run(argv) {
  let apply = false, answerPath, root = '.';
  while (argv.length) {
    const arg = argv.shift();
    if (arg === '--apply') apply = true;
    else if (arg === '--answers' && argv.length) answerPath = path.resolve(argv.shift());
    else if (arg.startsWith('--')) throw new Error('Use [--apply] [--answers local-file] [project].');
    else root = arg;
  }
  root = path.resolve(root);
  const folder = path.join(root, 'hosting');
  const target = path.join(folder, 'handover.json');
  if (exists(target) || (exists(folder) && fs.lstatSync(folder).isSymbolicLink())) {
    console.log(JSON.stringify({ status: 'retained', explanation: 'An existing handover or linked hosting folder is never overwritten.' }));
    return 0;
  }
  const report = inspect(root, answerPath ? JSON.parse(fs.readFileSync(answerPath, 'utf8')) : {});
  // Emit the reviewed fields only after schema validation, which also rejects recognised secrets.
  // Invalid answer values must never reach the output.
  if (report.validation.length && (answerPath || report.redact)) {
    for (const answer of Object.values(report.answers)) if (answer.value !== null) answer.value = 'Review needed';
    report.environment_names = [];
  }
  if (report.validation.length) delete report.draft;
  delete report.redact;
  report.warnings = report.free_plan && !report.free_plan.answer ? [freePlanNotice] : [];
  console.log(JSON.stringify(report, null, 2));
  if (report.status !== 'valid-draft') return 1;
  if (apply) {
    fs.mkdirSync(folder, { recursive: true });
    if (report.free_plan?.answer) {
      const decisions = path.join(folder, 'handover-decisions.json');
      const record = JSON.stringify({ supabase_free: { notice: freePlanNotice, ...report.free_plan } }, null, 2) + '\n';
      if (exists(decisions)) {
        if (read(root, 'hosting/handover-decisions.json') !== record) throw new Error('An existing decision record needs review; nothing was overwritten.');
      } else fs.writeFileSync(decisions, record, { flag: 'wx' });
    }
    fs.writeFileSync(target, JSON.stringify(report.draft, null, 2) + '\n', { flag: 'wx' });
  }
  return 0;
}
module.exports = { inspect, run };
if (require.main === module) {
  try { process.exitCode = run(process.argv.slice(2)); }
  catch { console.error('handover: could not read or validate the local inputs; nothing was overwritten.'); process.exitCode = 2; }
}
