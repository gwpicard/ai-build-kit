#!/usr/bin/env sh
# host-route.sh: keep both retired-command entry points connected to the install route owner.
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
PYTHONDONTWRITEBYTECODE=1 python3 - "$ROOT" <<'PY'
from pathlib import Path
import runpy
import re
import sys
root = Path(sys.argv[1])
check = runpy.run_path(str(root / '.agents/skills/maintain/scripts/upgrade-check.py'))
owner = root / '.agents/skills/live-copy/references/host-route.md'
# Resolve the reference that /what-now loads as an installed skill reader does.
skill = (root / '.agents/skills/what-now/SKILL.md').read_text()
pointer = re.search(r'\[Host Kit routes\]\(([^)]+)\)', skill)
assert pointer
assert (root / '.agents/skills/what-now' / pointer[1]).resolve() == owner.resolve()
orientation = owner.read_text()
update = '\n'.join(words for _, words in check['sentences']([('installer', 'setup-hosting')], str(root)))
for output in (orientation, update):
    for command in (
        'claude plugin marketplace add gwpicard/ai-host-kit',
        'claude plugin install ai-host-kit@ai-host-kit --scope local',
        'npx skills@1.10.1 list --json',
        'npx skills@1.10.1 remove setup-hosting',
        'npx skills@1.10.1 add https://github.com/gwpicard/ai-host-kit/tree/stable --skill setup-hosting go-live check-live change-live host-fit live-requests',
    ):
        assert command in output, command
    assert 'beta' in output
    assert 'Build Kit 2 needs AI Host Kit 1.2.0 or later' in output
print('Both retired-command routes resolve the complete beta installation instructions.')
PY
