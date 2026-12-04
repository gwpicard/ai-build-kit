"""Rehearse the preparation and public verification gates without GitHub or a network."""
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[3]
CHECKER = '.agents/tools/check-host-record-vendor.py'
HOST = 'https://github.com/gwpicard/ai-host-kit.git'
CONTRACT = '.agents/skills/merge/contracts/ai-host-kit'


def workflow(name):
    file = ROOT / '.github/workflows' / (name + '.yml')
    data = subprocess.check_output(['ruby', '-ryaml', '-rjson', '-e',
                                    'puts JSON.generate(YAML.load_file(ARGV[0]).fetch("jobs"))', file])
    return json.loads(data)


def gate(steps):
    found = [step for step in steps if '--published-release' in step.get('run', '')]
    assert len(found) == 1
    step = found[0]
    assert 'if' not in step and 'continue-on-error' not in step
    assert step['env']['GH_TOKEN'] == '${{ github.token }}'
    return step


prepare = gate(workflow('prepare-release')['prepare']['steps'])
verify = workflow('verify-release')
steps = verify['verify']['steps']
verify_gate = gate(steps)
assert verify['promote-stable']['needs'] == 'verify'
assert verify_gate['working-directory'] == 'released-source'
checkouts = [s for s in steps if s.get('with', {}).get('path') == 'released-source']
assert len(checkouts) == 1 and steps.index(checkouts[0]) < steps.index(verify_gate)
assert checkouts[0]['with']['ref'] == '${{ steps.release-ref.outputs.commit }}'

with tempfile.TemporaryDirectory() as work:
    work = Path(work)
    released = work / 'released-source'
    (released / CONTRACT).mkdir(parents=True)
    (released / CHECKER).parent.mkdir(parents=True)
    host = work / 'host'
    bindir = work / 'bin'
    bindir.mkdir()
    gh = bindir / 'gh'
    gh.write_text("""#!/bin/sh
set -eu
[ "$#" -eq 7 ]
[ "$1 $2 $4 $5 $6 $7" = 'release view --repo gwpicard/ai-host-kit --json tagName,isDraft,isPrerelease' ]
[ "$3" = "$EXPECTED_HOST_TAG" ]
touch "$GH_CALLED"
[ "$RELEASE_RESPONSE" != unavailable ] || exit 1
printf '%s\\n' "$RELEASE_RESPONSE"
""")
    gh.chmod(0o700)
    env = dict(os.environ, PATH=str(bindir) + os.pathsep + os.environ['PATH'],
               GIT_CONFIG_GLOBAL=str(work / 'gitconfig'), GIT_CONFIG_NOSYSTEM='1',
               GIT_ALLOW_PROTOCOL='file', GH_CALLED=str(work / 'gh-called'))

    def git(*args):
        return subprocess.check_output(['git', *args], env=env, stderr=subprocess.PIPE, text=True).strip()

    git('init', '-q', host)
    git('-C', host, 'config', 'user.name', 'Fixture')
    git('-C', host, 'config', 'user.email', 'fixture@example.invalid')
    git('config', '--global', 'url.' + host.as_uri() + '.insteadOf', HOST)
    schema_path = 'contracts/host-record.schema.json'
    schema = host / schema_path
    schema.parent.mkdir()
    schema.write_text('{}\n')
    shutil.copyfile(schema, released / CONTRACT / 'host-record.schema.json')
    proof = host / '.agents/skills/host-fit/resources/recipes/coolify-hetzner/PROVEN.md'
    proof.parent.mkdir(parents=True)
    proof.write_text('Real run: 2026-01-15; versions: fixture=1.0\n')
    pins = {}
    areas = ('Provision', 'Deploy', 'Company sign-in', 'Files', 'Jobs', 'Backup and restore', 'Previews', 'Rollback')
    for tag in ('v1.0.0', 'v1.1.0'):
        if tag == 'v1.1.0':
            with proof.open('a') as out:
                out.writelines(area + ': passed - local fixture\n' for area in areas)
        git('-C', host, 'add', '.')
        git('-C', host, 'commit', '-qm', tag)
        git('-C', host, 'tag', tag)
        pins[tag] = {'repository': HOST, 'ref': tag, 'commit': git('-C', host, 'rev-parse', 'HEAD'),
                     'path': schema_path, 'blob': git('-C', host, 'rev-parse', 'HEAD:' + schema_path),
                     'sha256': hashlib.sha256(schema.read_bytes()).hexdigest()}

    def run(step, version, tag='v1.1.0', response=None):
        pin = pins[tag]
        (released / CONTRACT / 'upstream.json').write_text(json.dumps(pin))
        response = response if response is not None else {
            'tagName': tag, 'isDraft': False, 'isPrerelease': False}
        marker = Path(env['GH_CALLED'])
        marker.unlink(missing_ok=True)
        result = subprocess.run(['sh', '-ec', step['run']], cwd=released, capture_output=True,
                                env=dict(env, VERSION=version, EXPECTED_HOST_TAG=tag,
                                         RELEASE_RESPONSE=json.dumps(response) if isinstance(response, dict) else response))
        return result.returncode, marker.exists()

    # Pre-split tags have neither the new checker nor a published Host dependency.
    for version in ('v0.9.9', 'v1.3.0'):
        assert run(verify_gate, version) == (0, False)
    assert run(verify_gate, 'v2.0.0')[0] != 0
    shutil.copyfile(ROOT / CHECKER, released / CHECKER)
    for step in (prepare, verify_gate):
        assert run(step, 'v2.0.0') == (0, True)
        assert run(step, 'v10.1.0', 'v1.0.0') == (1, True)  # stable release, incomplete proof
        for changes in ({'isDraft': True}, {'isPrerelease': True}, {'tagName': 'wrong'}, {'isDraft': 0}):
            meta = {'tagName': 'v1.1.0', 'isDraft': False, 'isPrerelease': False, **changes}
            assert run(step, 'v2.0.0', response=meta) == (1, True)
        assert run(step, 'v2.0.0', response='unavailable') == (2, True)
        assert run(step, 'v2.0.0', response='bad json') == (2, True)
    pins['v1.1.0']['commit'] = pins['v1.0.0']['commit']
    assert run(verify_gate, 'v2.0.0') == (1, True)
    print('Release preparation and public split verification require the published, proven Host pin. Historical tags passed independently.')
