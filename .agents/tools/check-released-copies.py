#!/usr/bin/env python3
"""Require the preceding published release in the update recognition record."""
import json
import os
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]


def check(version):
    if not re.fullmatch(r'v(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)', version):
        print('failed: name the stable release being prepared')
        return 1
    try:
        response = subprocess.run(
            [os.environ.get('GH_COMMAND', 'gh'), 'api', 'repos/gwpicard/ai-build-kit/releases/latest'],
            capture_output=True, text=True, timeout=30, check=True)
        previous = json.loads(response.stdout)
        tag = previous['tag_name']
        if (previous.get('draft') is not False or previous.get('prerelease') is not False
                or not isinstance(tag, str) or not re.fullmatch(r'v\d+\.\d+\.\d+', tag)):
            raise ValueError()
    except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError):
        print('could-not-run: the previous published release could not be verified; preparation is stopped')
        return 2
    numbers = lambda value: tuple(map(int, value[1:].split('.')))
    if numbers(tag) >= numbers(version):
        print('failed: the release being prepared must follow the previous published release')
        return 1
    try:
        record = json.loads((ROOT / '.agents/skills/maintain/scripts/kit-released-copies.json').read_text())
        versions = record['versions']
        if not isinstance(versions, list) or not all(isinstance(item, str) for item in versions):
            raise ValueError()
    except (OSError, ValueError, KeyError, TypeError):
        print('failed: the released-copies record is absent or invalid')
        return 1
    if tag not in versions:
        print('failed: the released-copies record does not name ' + tag + '; record its released archive and source tag before preparing another release')
        return 1
    print('passed: the released-copies record names the previous published release ' + tag)
    return 0


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit('Use check-released-copies.py <release-being-prepared>')
    sys.exit(check(sys.argv[1]))
