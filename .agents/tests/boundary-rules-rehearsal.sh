#!/usr/bin/env sh
# boundary-rules-rehearsal.sh: found a throwaway project with a
# named risk area, hold its boundary in the project check, and watch the check go
# red on an import that crosses it and green once the import is gone.
#
# Everything the rule is made from comes out of shipped files. The boundary
# line, with the person's sentence recorded on it, is written in the shape the
# reference gives. The configuration is the reference's own template, filled
# from that line. The command is the reference's table row. The workflow starts
# from the shipped template. So a template that cannot produce a working rule,
# or a recorded line the template cannot be filled from, fails here.
#
# The red check has to carry the person's sentence word for word, since that
# is the whole reason the rule reads as theirs rather than as tool output.
#
# The engine is used from PATH when present and otherwise installed into a
# throwaway folder. A machine that can do neither fails here rather than
# skipping, since a rehearsal that passes by never running proves nothing.

unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES GIT_CEILING_DIRECTORIES GIT_DISCOVERY_ACROSS_FILESYSTEM GIT_IMPLICIT_WORK_TREE GIT_GRAFT_FILE GIT_PREFIX GIT_SHALLOW_FILE GIT_REPLACE_REF_BASE GIT_NO_REPLACE_OBJECTS GIT_CONFIG GIT_CONFIG_PARAMETERS GIT_CONFIG_COUNT GIT_CONFIG_GLOBAL GIT_CONFIG_SYSTEM GIT_CONFIG_NOSYSTEM
set -eu

# The throwaway project's check reads its base branch from GITHUB_BASE_REF. On
# the hosted run that names this repository's own base, which the throwaway
# project does not have, so clear it.
unset GITHUB_BASE_REF

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
RULES="$ROOT/.agents/skills/quality-checks/references/boundary-rules.md"
FOUNDATION="$ROOT/.agents/skills/setup-ai-build-kit/templates/foundation"

fail() {
  echo "FAIL: $1" >&2
  exit 1
}

command -v node >/dev/null 2>&1 || fail "node is needed to run this rehearsal"

WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT

if ! command -v depcruise >/dev/null 2>&1; then
  echo "  depcruise not on PATH, installing it into a throwaway folder"
  mkdir -p "$WORK/engines"
  printf '{"name":"engines","private":true}\n' > "$WORK/engines/package.json"
  (cd "$WORK/engines" && npm_config_cache="${npm_config_cache:-$WORK/npm-cache}" npm install --no-audit --no-fund --silent dependency-cruiser@18) ||
    fail "could not install dependency-cruiser, so the rule could not be rehearsed"
  PATH="$WORK/engines/node_modules/.bin:$PATH"
  export PATH
fi

node - "$RULES" "$FOUNDATION" "$WORK" "$ROOT" <<'NODE'
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const [rulesFile, foundation, work, root] = process.argv.slice(2);
const rules = fs.readFileSync(rulesFile, 'utf8');

// --- what the reference ships -------------------------------------------------

const recorded = rules.match(/```md\n(\s+boundary: .+)\n```/);
assert.ok(recorded, 'boundary-rules.md no longer shows a recorded boundary line');
const template = rules.match(/```js\n([\s\S]+?)\n```/);
assert.ok(template, 'boundary-rules.md no longer carries a configuration template');
const row = rules.split('\n').find(l => l.startsWith('| JavaScript and TypeScript |'));
assert.ok(row, 'boundary-rules.md has no JavaScript row');
// A founded project has the engine as its own dependency, so `npx` finds it
// there. Here it is on PATH instead, so the command runs without it.
const checkCommand = row.split('|')[3].match(/`([^`]+)`/)[1]
  .replace(/^npx /, '').replace('<source folder>', 'src');
console.log(`  check command: ${checkCommand}`);

// --- founding: the project, its masterplan, its held boundary ---------------

const project = path.join(work, 'project');
const put = (name, text) => {
  fs.mkdirSync(path.dirname(path.join(project, name)), { recursive: true });
  fs.writeFileSync(path.join(project, name), text);
};

// The recorded line from the reference, pointed at this project's files.
const boundaryLine = recorded[1].replace('src/billing/charge.ts', 'src/billing/charge.js');
put('AGENTS.md', 'Recipe: none\n');
put('masterplan.md', [
  '# Masterplan', '', '## Risk record', '',
  'Risk areas:',
  '  money: the refund button; caution: the owner checks the first refunds; not yet done',
  '    paths: src/billing/',
  boundaryLine,
  '  none: src/reports/, src/index.js',
  '',
].join('\n'));

put('src/billing/charge.js', "import { ledger } from './ledger.js';\nexport const charge = () => ledger;\n");
put('src/billing/ledger.js', 'export const ledger = [];\n');
put('src/reports/sum.js', "import { charge } from '../billing/charge.js';\nexport const sum = () => charge();\n");
put('src/index.js', "import { sum } from './reports/sum.js';\nsum();\n");

// Fill the template from what the masterplan records.
const plan = fs.readFileSync(path.join(project, 'masterplan.md'), 'utf8');
const area = plan.match(/^ {2}(\w[\w ]*): /m)[1];
const folder = plan.match(/^ {4}paths: (\S+)/m)[1];
const held = plan.match(/^ {4}boundary: reached only through (\S+); held by the check: "(.+)"$/m);
assert.ok(held, 'the recorded boundary line could not be read back');
const [, entry, sentence] = held;
const asPattern = p => p.replace(/\./g, '[.]');
const config = template[1]
  .replace('<area>', area)
  .replace("<the person\\'s sentence>", sentence.replace(/'/g, "\\'"))
  .replace(/<area folder>/g, asPattern(folder))
  .replace('<entry file>', asPattern(entry));
assert.ok(!/<[a-z ]+>/.test(config), `a placeholder was left in the configuration:\n${config}`);
put('.dependency-cruiser.cjs', config + '\n');

// Keep the kit's project checks and put the boundary in the project's build.
put('.github/workflows/checks.yml', fs.readFileSync(path.join(foundation, 'checks.yml'), 'utf8'));
put('.github/workflows/check.yml', [
  'name: Check the project',
  'on: [push, pull_request]',
  'jobs:',
  '  build-check:',
  '    runs-on: ubuntu-latest',
  '    steps:',
  '      - uses: actions/checkout@v4',
  '      - name: Check JavaScript syntax',
  "        run: node --input-type=module --check < src/reports/sum.js",
  '      - name: Boundary rules',
  `        run: ${checkCommand}`,
  '',
].join('\n'));
put('.agents/hooks/check-sensitive-areas.sh', fs.readFileSync(path.join(foundation, 'check-sensitive-areas.sh'), 'utf8'));
put('.agents/hooks/check-review.sh', fs.readFileSync(path.join(foundation, 'check-review.sh'), 'utf8'));
// A settled review record for the head the stand-in reports, sealed by the
// shared reader the way gate.py seals it.
const sealedView = spawnSync('python3', ['-c', [
  'import importlib.util, json, sys',
  'spec = importlib.util.spec_from_file_location("b", sys.argv[1])',
  'b = importlib.util.module_from_spec(spec); spec.loader.exec_module(b)',
  'head = "0" * 40',
  'body = "## Worth stopping for\\n- None\\n## Worth knowing\\n- None"',
  'print(json.dumps({"body": body + "\\n" + b.record_line("quality review", 0, 0, head, False, body), "headRefOid": head}))',
].join('\n'), path.join(foundation, 'review_boxes.py')], { encoding: 'utf8' });
assert.equal(sealedView.status, 0, sealedView.stderr);
fs.writeFileSync(path.join(work, 'pr-view.json'), sealedView.stdout);
put('bin/gh', `#!/usr/bin/env sh\n[ "$*" = "pr view 12 --json body,headRefOid" ] || exit 2\ncat '${path.join(work, 'pr-view.json')}'\n`);
fs.chmodSync(path.join(project, 'bin/gh'), 0o755);
put('.agents/hooks/scan-secrets.sh', fs.readFileSync(path.join(foundation, 'scan-secrets.sh'), 'utf8'));
put('.agents/hooks/scan-secrets.py', fs.readFileSync(path.join(foundation, 'scan-secrets.py'), 'utf8'));
put('.agents/hooks/check-tests.sh', fs.readFileSync(path.join(foundation, 'check-tests.sh'), 'utf8'));

fs.mkdirSync(path.join(project, '.agents', 'skills'), { recursive: true });
fs.symlinkSync(path.join(root, '.agents/skills/setup-ai-build-kit'),
  path.join(project, '.agents/skills/setup-ai-build-kit'));
const bootstrap = spawnSync('sh', [path.join(root,
  '.agents/skills/setup-ai-build-kit/scripts/bootstrap-project.sh'), project], { encoding: 'utf8' });
assert.equal(bootstrap.status, 0, bootstrap.stderr || bootstrap.stdout);

// The hosted check runs in a clone with the whole history, where the pull
// request's base is origin/main. The trim step fails without it, so a local
// origin/main stands in for the base.
for (const args of [['init', '-q', '-b', 'main'], ['add', '-A'], ['commit', '-q', '-m', 'Start'],
  ['update-ref', 'refs/remotes/origin/main', 'HEAD']]) {
  const saved = spawnSync('git', ['-c', 'user.name=Rehearsal', '-c', 'user.email=rehearsal@example.invalid',
    '-c', 'commit.gpgsign=false', ...args], { cwd: project, encoding: 'utf8' });
  assert.equal(saved.status, 0, `git ${args[0]} failed:\n${saved.stdout}${saved.stderr}`);
}

// --- running the check the way the hosted runner would ----------------------

function runWorkflow(file, eventName) {
  const steps = [];
  let name = null;
  let condition = null;
  let runIndent = null;
  let contentIndent = null;
  let command = '';
  for (const line of fs.readFileSync(path.join(project, '.github/workflows', file), 'utf8').split('\n')) {
    if (runIndent !== null) {
      if (!line.trim()) {
        command += '\n';
        continue;
      }
      const indent = line.match(/^ */)[0].length;
      if (indent > runIndent) {
        contentIndent ??= indent;
        command += line.slice(contentIndent) + '\n';
        continue;
      }
      steps.push([name, command.trimEnd(), condition]);
      runIndent = null;
      contentIndent = null;
      command = '';
      condition = null;
    }
    const id = line.match(/^ *- id: (.+)$/);
    if (id) { name = 'step ' + id[1]; condition = null; continue; }
    const n = line.match(/^ *- name: (.+)$/);
    if (n) { name = n[1]; condition = null; continue; }
    const c = line.match(/^ *if: (.+)$/);
    if (c) { condition = c[1]; continue; }
    const r = line.match(/^( *)run: (.*)$/);
    if (r && /^\|[+-]?$/.test(r[2])) {
      runIndent = r[1].length;
      continue;
    }
    if (r) steps.push([name, r[2], condition]);
  }
  if (runIndent !== null) steps.push([name, command.trimEnd(), condition]);
  // A pull request event gives the steps the base commit; origin/main stands in.
  const baseSha = spawnSync('git', ['rev-parse', 'refs/remotes/origin/main'], { cwd: project, encoding: 'utf8' }).stdout.trim();
  for (const [step, command, condition] of steps) {
    if (condition === "github.event_name == 'pull_request'" && eventName !== 'pull_request') continue;
    const result = spawnSync('sh', ['-c', command], { cwd: project, encoding: 'utf8', timeout: 120000,
      env: { ...process.env, GITHUB_OUTPUT: path.join(work, 'github-output'), GITHUB_EVENT_NAME: eventName,
        PR_BASE_SHA: eventName === 'pull_request' ? baseSha : '',
        PR_NUMBER: eventName === 'pull_request' ? '12' : '',
        PATH: path.join(project, 'bin') + path.delimiter + process.env.PATH } });
    assert.ifError(result.error);
    if (result.status !== 0) return { step, output: result.stdout + result.stderr };
  }
  return { step: null, output: '' };
}

function runCheck(eventName = 'pull_request') {
  const foundation = runWorkflow('checks.yml', eventName);
  return foundation.step ? foundation : runWorkflow('check.yml', eventName);
}

let result = runCheck();
assert.equal(result.step, null, `the check was red on the day the rule was added, at ${result.step}:\n${result.output}`);
console.log('  ok: the rule passes on the project as it stands');
result = runCheck('push');
assert.equal(result.step, null, `a push with no pull request base was red at ${result.step}:\n${result.output}`);
console.log('  ok: a push event stays green with an empty pull request base');

// A change reaches the ledger without going through the charge step.
put('src/reports/sum.js', "import { ledger } from '../billing/ledger.js';\nexport const sum = () => ledger.length;\n");
result = runCheck();
assert.equal(result.step, 'Boundary rules', `expected the Boundary rules step to go red, got '${result.step}'`);
console.log('  ok: an import that crosses the boundary turns the check red at Boundary rules');
assert.ok(result.output.includes(sentence), `the red check did not carry the person's sentence:\n${result.output}`);
console.log(`  ok: the red check carries the person's sentence: "${sentence}"`);
assert.ok(result.output.includes('src/reports/sum.js'), 'the red check did not name the importing file');
console.log('  ok: the red check names the file that crossed it');
assert.ok(!/\d\s*%|score|grade/i.test(result.output), 'a score reached the output');
console.log('  ok: no score, grade or percentage');

put('src/reports/sum.js', "import { charge } from '../billing/charge.js';\nexport const sum = () => charge();\n");
result = runCheck();
assert.equal(result.step, null, `the check stayed red once the import was gone, at ${result.step}`);
console.log('  ok: the check goes green once the crossing import is gone');

console.log('\nboundary-rules-rehearsal.sh: red on a crossing import, with the person\'s sentence, green once it is gone');
NODE
