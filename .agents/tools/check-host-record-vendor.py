#!/usr/bin/env python3
"""Check the vendored Host Kit schema against its recorded byte fingerprints."""
from datetime import date
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[2]
VENDOR = '.agents/skills/merge/contracts/ai-host-kit'


def check(root=ROOT, checkout=None, require_proof=False, require_published=False):
    folder = root / VENDOR
    try:
        pin = json.loads((folder / 'upstream.json').read_text())
        fields = {'repository', 'ref', 'commit', 'path', 'blob', 'sha256'}
        if not isinstance(pin, dict) or set(pin) != fields:
            raise ValueError()
        if (pin['repository'] != 'https://github.com/gwpicard/ai-host-kit.git'
                or not isinstance(pin['ref'], str) or not re.fullmatch(r'v[0-9]+\.[0-9]+\.[0-9]+', pin['ref'])
                or pin['path'] != 'contracts/host-record.schema.json'
                or not all(isinstance(value, str) for value in pin.values())
                or not all(re.fullmatch('[0-9a-f]{40}', pin[key]) for key in ('commit', 'blob'))
                or not re.fullmatch('[0-9a-f]{64}', pin['sha256'])):
            raise ValueError()
    except (OSError, ValueError, TypeError):
        print('could-not-run: could not check: the host record upstream pin is absent or invalid')
        return 2
    try:
        data = (folder / 'host-record.schema.json').read_bytes()
    except OSError:
        print('failed: the vendored host record schema is absent')
        return 1
    blob = hashlib.sha1(b'blob ' + str(len(data)).encode() + b'\0' + data).hexdigest()
    if blob != pin['blob'] or hashlib.sha256(data).hexdigest() != pin['sha256']:
        print('failed: the vendored host record schema differs from its pin')
        return 1
    if require_published:
        try:
            release = json.loads(subprocess.check_output(
                ['gh', 'release', 'view', pin['ref'], '--repo', 'gwpicard/ai-host-kit',
                 '--json', 'tagName,isDraft,isPrerelease'], text=True, timeout=30, stderr=subprocess.PIPE))
        except (OSError, ValueError, subprocess.SubprocessError):
            print('could-not-run: could not read the pinned Host release on GitHub')
            return 2
        if (not isinstance(release, dict) or release.get('tagName') != pin['ref']
                or release.get('isDraft') is not False or release.get('isPrerelease') is not False):
            print('failed: the pinned Host tag must have a published stable release')
            return 1
        require_proof = True
    if checkout is None:
        with tempfile.TemporaryDirectory() as work:
            return verify_release(pin, Path(work) / 'upstream', require_proof)
    return verify_release(pin, checkout, require_proof)


def verify_release(pin, checkout, require_proof=False):
    """Fetch only the published tag. Check the commit before running upstream code."""
    try:
        subprocess.run(['git', 'clone', '--quiet', '--depth=1', '--single-branch',
                        '--branch', pin['ref'], '--no-checkout', pin['repository'], str(checkout)],
                       check=True, timeout=90, stderr=subprocess.PIPE)
        def resolve(ref):
            return subprocess.check_output(['git', '-C', str(checkout), 'rev-parse', '--verify', ref],
                                           text=True, timeout=15, stderr=subprocess.PIPE).strip()
        commit = resolve('refs/tags/' + pin['ref'] + '^{commit}')
        if commit != pin['commit'] or resolve(commit + ':' + pin['path']) != pin['blob']:
            print('failed: the upstream release commit or schema blob differs from the pin')
            return 1
        subprocess.run(['git', '-C', str(checkout), 'checkout', '--quiet', '--detach', commit],
                       check=True, timeout=30)
    except (OSError, subprocess.SubprocessError):
        print('could-not-run: could not check the pinned upstream release with Git')
        return 2
    if require_proof:
        recipe = checkout / '.agents/skills/host-fit/resources/recipes/coolify-hetzner/PROVEN.md'
        if not complete_proof(recipe):
            print('failed: the pinned Host release lacks a complete real-run recipe proof')
            return 1
    print('passed: the release tag, commit and schema match the vendored bytes')
    return 0


def complete_proof(path):
    try:
        lines = path.read_text().splitlines()
        runs = [line for line in lines if line.startswith('Real run:')]
        version = r'[A-Za-z][A-Za-z0-9_.-]*=v?[0-9][A-Za-z0-9_.+-]*'
        match = re.fullmatch(r'Real run: (\d{4}-\d{2}-\d{2}); versions: ' + version + '(?:, '+version+')*',
                             runs[0]) if len(runs) == 1 else None
        if not match:
            return False
        date.fromisoformat(match[1])
    except (OSError,ValueError):
        return False
    scopes = [line for line in lines if line.startswith('Sign-in scope:')]
    areas = ('Provision','Deploy','Company sign-in','Files','Jobs','Backup and restore','Previews','Rollback')
    if scopes:
        if scopes != ['Sign-in scope: invited-email; experimental: google-workspace, microsoft-entra']:
            return False
        areas = tuple('Sign-in and access' if area == 'Company sign-in' else area for area in areas)
        checks = [line for line in lines if line.startswith('Access checks:')]
        if checks != ['Access checks: invited-viewer=passed, signed-out=refused, outsider=refused']:
            return False
        if any(line.startswith('Company sign-in:') for line in lines):
            return False
    elif any(line.startswith(('Sign-in and access:', 'Access checks:')) for line in lines):
        return False
    for area in areas:
        results = [line for line in lines if line.startswith(area+':')]
        if (len(results) != 1 or not re.fullmatch(re.escape(area)+r': passed - \S.*',results[0])
                or 'No real run yet' in results[0]):
            return False
    return True


if __name__ == '__main__':
    if sys.argv[1:] not in ([], ['--proven-release'], ['--published-release']):
        sys.exit('Use check-host-record-vendor.py [--proven-release | --published-release]')
    sys.exit(check(require_proof=sys.argv[1:] == ['--proven-release'],
                   require_published=sys.argv[1:] == ['--published-release']))
