#!/usr/bin/env sh
# released-copies-gate.sh: preparation refuses a missing previous release before changing its draft.
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
python3 - "$ROOT" <<'PY'
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
root = Path(sys.argv[1])
with tempfile.TemporaryDirectory() as work:
    work = Path(work)
    tools = work / '.agents/tools'; tools.mkdir(parents=True)
    for name in ('check-released-copies.py','finish-release-draft.sh'):
        shutil.copy2(root / '.agents/tools' / name, tools / name)
    record = work / '.agents/skills/maintain/scripts/kit-released-copies.json'
    record.parent.mkdir(parents=True)
    fake = work / 'gh'
    fake.write_text('''#!/bin/sh
case "$1 $2" in
  "api repos/gwpicard/ai-build-kit/releases/latest")
    [ "${NO_LATEST:-}" != 1 ] || exit 1
    cat "$PREVIOUS" ;;
  "api repos/gwpicard/ai-build-kit/releases?per_page=100")
    [ "$3 $4" = '--paginate --slurp' ] || exit 2
    cat "$HISTORY" ;;
  "release list") echo v3.0.0 ;;
  "release view")
    case "$*" in *isDraft*) echo true ;; *assets*) : ;; *) : ;; esac ;;
  "release edit"|"release upload") echo changed >> "$CHANGES" ;;
  *) exit 2 ;;
esac
'''); fake.chmod(0o755)
    previous = work / 'previous.json'
    changes = work / 'changes'
    env = dict(os.environ,GH_COMMAND=str(fake),PREVIOUS=str(previous),CHANGES=str(changes),VERSION='v3.0.0')
    archive = work / 'ai-build-kit-v3.0.0.tar.gz';archive.write_bytes(b'checked fixture')
    def run():
        return subprocess.run(['sh',str(tools / 'finish-release-draft.sh'),'v3.0.0',str(archive),'a'*40],env=env,text=True,capture_output=True)
    previous.write_text(json.dumps(dict(tag_name='v2.0.0',draft=False,prerelease=False)))
    record.write_text(json.dumps(dict(versions=['v1.3.0'])))
    stopped=run()
    assert stopped.returncode == 1 and not changes.exists(), stopped.stdout+stopped.stderr
    assert 'does not name v2.0.0' in stopped.stdout
    # Execute the workflow's actual gate too: deleting its step removes this evidence.
    workflow=(root / '.github/workflows/prepare-release.yml').read_text().splitlines()
    commands=[line.strip()[5:] for line in workflow if line.strip().startswith('run: ') and 'check-released-copies.py' in line]
    assert len(commands)==1
    gate=subprocess.run(['sh','-c',commands[0]],cwd=work,env=env,capture_output=True,text=True)
    assert gate.returncode == 1 and 'does not name v2.0.0' in gate.stdout
    record.write_text(json.dumps(dict(versions=['v1.3.0','v2.0.0'])))
    assert run().returncode == 0
    assert changes.read_text().splitlines() == ['changed','changed']
    changes.unlink()
    for value in ({},dict(tag_name='v2.0.0',draft=True,prerelease=False),dict(tag_name='v3.0.0',draft=False,prerelease=False)):
        previous.write_text(json.dumps(value))
        assert run().returncode != 0 and not changes.exists()
    previous.write_text('not JSON')
    assert run().returncode != 0 and not changes.exists()
    history = work / 'history.json'
    env.update(NO_LATEST='1',HISTORY=str(history))
    for pages in ([[]], [[dict(tag_name='v3.0.0',draft=True,prerelease=False)]],
                  [[dict(tag_name='v3.0.0',draft=True,prerelease=False)],[]]):
        history.write_text(json.dumps(pages))
        first = run()
        assert first.returncode == 0, first.stdout+first.stderr
        assert 'first release' in first.stdout
        assert changes.read_text().splitlines() == ['changed','changed']
        changes.unlink()
        gate=subprocess.run(['sh','-c',commands[0]],cwd=work,env=env,capture_output=True,text=True)
        assert gate.returncode == 0 and 'first release' in gate.stdout, gate.stdout+gate.stderr
    for value in ('not JSON', '{}', '[]', '[{}]', '[[{}]]',
                  json.dumps([[dict(tag_name='v2.0.0',draft=False,prerelease=False)]]),
                  json.dumps([[],[dict(tag_name='v2.0.0',draft=False,prerelease=True)]])):
        history.write_text(value)
        stopped = run()
        assert stopped.returncode != 0 and not changes.exists()
        gate=subprocess.run(['sh','-c',commands[0]],cwd=work,env=env,capture_output=True,text=True)
        assert gate.returncode == 2 and 'could-not-run' in gate.stdout
    history.unlink()
    assert run().returncode != 0 and not changes.exists()
print('Both preparation routes accept verified first releases and refuse missing records or unreadable history before any draft change.')
PY
