"""Test released Host Kit records against the Build Kit working tree."""
import argparse
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[3]
PIN_CHECK = ROOT / '.agents/tools/check-host-record-vendor.py'
READER = ROOT / '.agents/skills/merge/scripts/host-record.cjs'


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
    # The pinned 1.1 release must refuse the new shape rather than misread it.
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
    return 0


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
