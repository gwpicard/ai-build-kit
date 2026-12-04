#!/usr/bin/env sh
# source-workflow.sh: reject a bypass of the starter gate or a duplicate pull-request run.
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES GIT_CEILING_DIRECTORIES GIT_DISCOVERY_ACROSS_FILESYSTEM GIT_IMPLICIT_WORK_TREE GIT_GRAFT_FILE GIT_PREFIX GIT_SHALLOW_FILE GIT_REPLACE_REF_BASE GIT_NO_REPLACE_OBJECTS GIT_CONFIG GIT_CONFIG_PARAMETERS GIT_CONFIG_COUNT GIT_CONFIG_GLOBAL GIT_CONFIG_SYSTEM GIT_CONFIG_NOSYSTEM
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
python3 - "$ROOT" <<'PY'
import copy
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile

root = Path(sys.argv[1])
validator = (root / '.agents/tools/validate-kit.sh').read_text()
contract = validator.split("cat > \"$py_script\" <<'PYEOF'\nimport os, sys, yaml\nerrors = []\n", 1)[1].split('\nPYEOF', 1)[0]
contract = 'import os, sys, yaml\nerrors = []\n' + contract

def read_yaml(path):
    return json.loads(subprocess.check_output(['ruby', '-ryaml', '-rjson', '-e',
        'puts JSON.generate(YAML.load_file(ARGV[0]))', str(path)], text=True))

source = read_yaml(root / '.github/workflows/source-checks.yml')
starter = read_yaml(root / '.github/workflows/postgres-starter.yml')
branch = read_yaml(root / '.github/workflows/maintainer-branch-check.yml')
foundation = read_yaml(root / '.agents/skills/setup-ai-build-kit/templates/foundation/checks.yml')
# Ruby's YAML reader, like PyYAML, may treat the on key as a boolean.
for doc in (source, starter):
    if 'true' in doc:
        doc['on'] = doc.pop('true')
with tempfile.TemporaryDirectory() as folder:
    work = Path(folder)
    # JSON is a YAML subset. This keeps the contract test available without PyYAML.
    (work / 'yaml.py').write_text('import json\nsafe_load = json.load\n')
    (work / 'contract.py').write_text(contract)
    (work / 'foundation.json').write_text(json.dumps(foundation))
    branch_file = work / 'maintainer-branch-check.yml'
    branch_file.write_text(json.dumps(branch))
    def run(label, src, template, expected):
        (work / 'source.json').write_text(json.dumps(src))
        (work / 'postgres-starter.yml').write_text(json.dumps(template))
        ran = subprocess.run([sys.executable, str(work / 'contract.py'), str(work / 'source.json'),
            str(work / 'foundation.json'), str(root / '.agents/tests'),
            str(root / 'templates/nextjs-postgres/.github/workflows/check.yml')], capture_output=True, text=True)
        assert (ran.returncode == 0) == expected, (label, ran.stdout, ran.stderr)
        print('ok: ' + label)
    run('the source and starter workflows satisfy the gate', source, starter, True)
    for replacement in ("exit 0", "exit 1"):
        changed = copy.deepcopy(foundation)
        step = next(step for step in changed['jobs']['project-check']['steps']
                    if step.get('name') == 'Confirm the project has its own build check')
        step['run'] = replacement
        (work / 'foundation.json').write_text(json.dumps(changed))
        run('always-succeeding or always-failing project guard: ' + replacement, source, starter, False)
    (work / 'foundation.json').write_text(json.dumps(foundation))
    faults = [
        ('missing dependency', lambda d: d['jobs']['source-kit-validation'].pop('needs')),
        ('skipped required check', lambda d: d['jobs']['source-kit-validation'].update({'if': "github.repository == 'gwpicard/ai-build-kit'"})),
        ('path-filtered source', lambda d: d['on'].update({'pull_request': {'paths': ['docs/**']}})),
        ('missing pull-request trigger', lambda d: d['on'].pop('pull_request')),
        ('optional starter', lambda d: d['jobs']['postgres-starter'].update({'if': 'false'})),
        ('longer timeout', lambda d: d['jobs']['rehearsal'].update({'timeout-minutes': 40})),
        ('non-blocking gate', lambda d: next(s for s in d['jobs']['source-kit-validation']['steps'] if s.get('name') == 'Require the starter checks').update({'continue-on-error': True})),
    ]
    for label, mutate in faults:
        changed = copy.deepcopy(source)
        mutate(changed)
        run(label, changed, starter, False)
    changed = copy.deepcopy(starter)
    changed['on']['pull_request'] = None
    run('duplicate starter pull-request trigger', source, changed, False)
    changed = copy.deepcopy(starter)
    changed['on'].pop('workflow_call')
    run('uncallable starter', source, changed, False)
    changed = copy.deepcopy(branch)
    changed['jobs']['source-kit-validation'] = changed['jobs'].pop('maintainer-source-validation')
    branch_file.write_text(json.dumps(changed))
    run('ambiguous required check name', source, starter, False)
    branch_file.write_text(json.dumps(branch))
    gate = next(s for s in source['jobs']['source-kit-validation']['steps'] if s.get('name') == 'Require the starter checks')
    for result in ('success', 'failure', 'cancelled', 'skipped', ''):
        ran = subprocess.run(['sh', '-c', gate['run']], env=dict(os.environ, STARTER_RESULT=result))
        assert (ran.returncode == 0) == (result == 'success')
    print('ok: the actual gate command accepts only success')
PY
