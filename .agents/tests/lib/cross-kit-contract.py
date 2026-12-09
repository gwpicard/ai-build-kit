"""Test released Host Kit readers against the Build Kit working tree."""
import argparse
from copy import deepcopy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[3]
PIN_CHECK = ROOT / '.agents/tools/check-host-record-vendor.py'
READER = ROOT / '.agents/skills/merge/scripts/host-record.cjs'
HANDOVER_READER = ROOT / '.agents/skills/merge/scripts/handover-validator.cjs'


def expect(args, expected, *, stdin=None, diagnostic=None):
    try:
        run = subprocess.run(args, text=True, input=stdin, capture_output=True, timeout=60)
    except (OSError, subprocess.TimeoutExpired):
        print('could-not-run: a contract reader could not start or timed out')
        raise SystemExit(2)
    if run.returncode == 2:
        print('could-not-run: a contract reader could not validate the input')
        raise SystemExit(2)
    if run.returncode != expected or (diagnostic and diagnostic not in run.stdout):
        raise ValueError(f'{Path(str(args[1])).name}: expected exit {expected} for {args[2]}')


def service_secrets(work, python):
    """Compare outside-service secrets and unchanged legacy config on both readers."""
    host = work / 'host-services'
    commit = '9c3418287eb81d8e6ea5294db20fe6d33593f68c'
    try:
        subprocess.run(['git', '-c', 'credential.helper=', 'clone', '--quiet', '--depth=1',
                        '--single-branch', '--branch', 'v1.3.0', '--no-checkout',
                        'https://github.com/gwpicard/ai-host-kit.git', host],
                       check=True, timeout=90, stderr=subprocess.PIPE)
        actual = subprocess.check_output(['git', '-C', host, 'rev-parse',
                                          'refs/tags/v1.3.0^{commit}'], text=True).strip()
        if actual != commit:
            raise ValueError('Host Kit v1.3.0 differs from its reviewed commit')
        subprocess.run(['git', '-C', host, 'checkout', '--quiet', '--detach', commit],
                       check=True, timeout=30)
    except (OSError, subprocess.SubprocessError):
        print('could-not-run: could not fetch the released outside-service reader')
        return 2
    pinned_schema = ROOT / '.agents/skills/merge/contracts/ai-host-kit/host-record.schema.json'
    if (host / 'contracts/host-record.schema.json').read_bytes() != pinned_schema.read_bytes():
        raise ValueError('Host Kit v1.3.0 changed the pinned host-record schema')
    read = [python, host / '.agents/tools/record_validation.py', 'handover']
    build = ['node', '-e',
             'const fs=require("node:fs"), v=require(process.argv[1]); '
             'process.exit(v(JSON.parse(fs.readFileSync(process.argv[2]))) ? 0 : 1)',
             HANDOVER_READER]
    fixtures = host / '.agents/tests/fixtures/contracts/handover'
    for name in ('supabase.json', 'valid-1-1.json'):
        expect([*read, fixtures / name], 0)
        expect([*build, fixtures / name], 0)
    base = json.loads((fixtures / 'supabase.json').read_text())
    legacy = json.loads((fixtures / 'valid-1-1.json').read_text())
    sample = work / 'service-secret.json'
    count = 0
    for name in ('SUPABASE_SECRET_KEY', 'SUPABASE_SERVICE_ROLE_KEY',
                 'APP_SECRET', 'APP_SERVICE_ROLE', 'NEXT_PUBLIC_APP_SECRET'):
        for kind in ('secret', 'setting'):
            for phase in ('runtime', 'build'):
                record = deepcopy(base)
                record['outside_services'][0]['config_names'] = [
                    n for n in record['outside_services'][0]['config_names'] if n != name]
                record['config'] = [entry for entry in record['config'] if entry['name'] != name]
                record['config'].append(dict(name=name, kind=kind, phase=phase, source='person'))
                sample.write_text(json.dumps(record))
                expected = int(kind != 'secret' or phase != 'runtime')
                expect([*read, sample], expected)
                expect([*build, sample], expected)
                count += 1
    for version in ('1.0', '1.1', '1.2'):
        for kind in ('secret', 'setting'):
            for phase in ('runtime', 'build'):
                record = deepcopy(legacy)
                record['schema_version'] = version
                record['config'].extend([
                    dict(name='NEXT_PUBLIC_LABEL', kind='setting', phase='runtime', source='person'),
                    dict(name='SUPABASE_SECRET_KEY', kind=kind, phase=phase, source='person')])
                sample.write_text(json.dumps(record))
                expected = int(kind == 'secret' and phase == 'build')
                expect([*read, sample], expected)
                expect([*build, sample], expected)
                count += 1
    print(f'passed: Build and Host Kit 1.3.0 agree on {count + 2} outside-service and legacy fixtures; host-record schema unchanged')
    return 0


def compare(work, handover):
    host = work / 'host'
    spec = importlib.util.spec_from_file_location('vendor', PIN_CHECK)
    vendor = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(vendor)
    status = vendor.check(checkout=host)
    if status:
        return status
    env = work / 'env'
    python = env / 'bin/python'
    try:
        subprocess.run([sys.executable, '-m', 'venv', env], check=True, timeout=90)
        subprocess.run([python, '-m', 'pip', '--disable-pip-version-check', 'install', '-q',
                        '-r', host / '.agents/tools/schema-requirements.txt'], check=True, timeout=180)
    except subprocess.SubprocessError:
        print('could-not-run: could not install the pinned contract reader dependencies')
        return 2

    fixtures = host / '.agents/tests/fixtures/contracts'
    read = [python, host / '.agents/tools/record_validation.py', 'handover']
    # Use Build's shared reader for config-name membership as well as schema rules.
    expect(['node', '-e',
            'const fs=require("node:fs"), v=require(process.argv[1]); '
            'process.exit(v(JSON.parse(fs.readFileSync(process.argv[2]))) ? 0 : 1)',
            ROOT / '.agents/skills/merge/scripts/handover-validator.cjs', handover], 0)
    record = json.loads(handover.read_text())
    retained = bool(record.get('outside_services'))
    needs_new_reader = retained and any(field not in record for field in ('postgres', 'sign_in'))
    needs_new_reader = needs_new_reader or (retained and 'migrate' not in record['processes'])
    # The pinned Host release must refuse the new shape rather than misread it.
    expect([*read, handover], int(needs_new_reader))
    if needs_new_reader:
        print('passed: the pinned Host reader refuses retained services; a newer reader is required')
    missing = json.loads(handover.read_text())
    del missing['processes']
    sample = work / 'missing-processes.json'
    sample.write_text(json.dumps(missing))
    expect([*read, sample], 1, diagnostic='processes')
    records = fixtures / 'host-record'
    invalid = sorted(records.glob('invalid-*.json'))
    if not invalid:
        raise ValueError('release has no invalid host records')
    tool = json.loads((records / 'valid.json').read_text())['tool']
    for path in [records / 'valid.json', records / 'found.json', *invalid]:
        expect(['node', READER, 'check', work, '--stdin', '--tool', tool],
               int(path in invalid), stdin=path.read_text())

    for cases in (fixtures / 'request-results.json',
                  ROOT / 'templates/nextjs-postgres/tests/fixtures/request-results.json'):
        expect([python, __file__, 'pairs', cases], 0)
        expect(['node', ROOT / '.agents/tests/lib/request-results.cjs', cases], 0)
    print(f'passed: release reader checked the handover and its planted fault; both valid and {len(invalid)} invalid host records checked')
    return service_secrets(work, python)


def pairs(path):
    from jsonschema import Draft202012Validator
    schema = json.loads((ROOT / 'hosting/handover.schema.json').read_text())
    def reader(kind):
        return Draft202012Validator({'$defs': schema['$defs'], '$ref': '#/$defs/' + kind})
    request, response = reader('request'), reader('response')
    seen = set()
    for pair in json.loads(path.read_text()):
        # Historical Host releases use result. Build's canonical envelope uses response.
        if ('response' in pair) == ('result' in pair):
            raise ValueError('request/result fixture must name exactly one response')
        q = pair['request']
        r = pair['response'] if 'response' in pair else pair['result']
        fields = ['action']
        if q.get('action') in ('preview', 'release'):
            fields.extend(['commit', 'migration'])
        usable = (request.is_valid(q) and response.is_valid(r)
                  and all(q.get(k, False) == r.get(k, False) for k in fields))
        if usable is not pair.get('valid', True):
            raise ValueError('request/result fixture disagrees with Build Kit')
        if usable:
            seen.add(q['action'])
    if seen != {'preview', 'logs', 'health', 'release'}:
        raise ValueError('release fixtures omit a request type')


if __name__ == '__main__':
    if len(sys.argv) == 3 and sys.argv[1] == 'pairs':
        pairs(Path(sys.argv[2]))
    else:
        parser = argparse.ArgumentParser(description=__doc__)
        parser.add_argument('--handover', type=Path, default=ROOT / 'templates/nextjs-postgres/hosting/handover.json')
        args = parser.parse_args()
        with tempfile.TemporaryDirectory() as folder:
            sys.exit(compare(Path(folder), args.handover))
