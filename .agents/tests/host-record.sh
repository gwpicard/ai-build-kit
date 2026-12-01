#!/usr/bin/env sh
# host-record.sh: check schema pins, reader diagnostics and merge behaviour on current and older projects.
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES GIT_CEILING_DIRECTORIES GIT_DISCOVERY_ACROSS_FILESYSTEM GIT_IMPLICIT_WORK_TREE GIT_GRAFT_FILE GIT_PREFIX GIT_SHALLOW_FILE GIT_REPLACE_REF_BASE GIT_NO_REPLACE_OBJECTS GIT_CONFIG GIT_CONFIG_PARAMETERS GIT_CONFIG_COUNT GIT_CONFIG_GLOBAL GIT_CONFIG_SYSTEM GIT_CONFIG_NOSYSTEM
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
python3 "$ROOT/.agents/tools/check-host-record-vendor.py"
python3 - "$ROOT" <<'PY'
import contextlib
import importlib.util
import io
import json
from pathlib import Path
import shutil
import sys
import tempfile
from unittest.mock import patch
import subprocess

root = Path(sys.argv[1])
spec = importlib.util.spec_from_file_location('vendor', root / '.agents/tools/check-host-record-vendor.py')
vendor = importlib.util.module_from_spec(spec)
spec.loader.exec_module(vendor)
with tempfile.TemporaryDirectory() as work:
    folder = Path(work) / vendor.VENDOR
    shutil.copytree(root / vendor.VENDOR, folder)
    def check():
        with contextlib.redirect_stdout(io.StringIO()):
            with patch.object(vendor, 'verify_release', return_value=0):
                return vendor.check(Path(work))
    assert check() == 0
    schema = folder / 'host-record.schema.json'
    original = schema.read_bytes()
    schema.write_bytes(original + b'\n')
    assert check() == 1, 'whitespace drift must fail'
    schema.write_bytes(original.replace(b'"boolean"', b'"string"', 1))
    assert check() == 1, 'changed merge-setting type must fail'
    schema.write_bytes(original)
    pin_file = folder / 'upstream.json'
    original_pin = json.loads(pin_file.read_text())
    # Exercise actual Git tag resolution, including a moved and missing release.
    upstream = Path(work) / 'source'
    subprocess.run(['git', 'init', '-q', str(upstream)], check=True)
    source_schema = upstream / original_pin['path']
    source_schema.parent.mkdir()
    source_schema.write_bytes(original)
    def git(*args):
        return subprocess.check_output(['git', '-C', str(upstream), '-c', 'user.name=Tester',
                                        '-c', 'user.email=test@example.invalid', *args], text=True).strip()
    git('add', '.')
    git('commit', '-qm', 'Schema')
    git('tag', '-a', original_pin['ref'], '-m', 'Release')
    local_pin = dict(original_pin, repository=upstream.as_uri(), commit=git('rev-parse', 'HEAD'))
    assert vendor.verify_release(local_pin, Path(work) / 'matching') == 0
    assert vendor.verify_release(dict(local_pin, commit='0' * 40), Path(work) / 'moved') == 1
    assert vendor.verify_release(dict(local_pin, repository=(upstream / 'missing').as_uri()),
                                 Path(work) / 'unavailable') == 2
    for field, changed in [('sha256', '0' * 64), ('blob', '0' * 40)]:
        pin_file.write_text(json.dumps(dict(original_pin, **{field: changed})))
        assert check() == 1, 'each fingerprint must be checked independently'
    for field, changed in [('repository', 'https://example.invalid/repo.git'), ('commit', 'short'), ('ref', '../main')]:
        pin_file.write_text(json.dumps(dict(original_pin, **{field: changed})))
        assert check() == 2, 'invalid upstream metadata is not a pass'
    (folder / 'upstream.json').write_text('{}')
    assert check() == 2, 'an incomplete pin is not a pass'
print('ok: schema and pin mutations are detected')
PY
WORK=$(mktemp -d)
trap 'rm -R "$WORK"' EXIT
node - "$ROOT" "$WORK" <<'JS'
const { readFileSync, writeFileSync } = require('node:fs');
const [root, project] = process.argv.slice(2);
const lock = JSON.parse(readFileSync(`${root}/.agents/skills/setup-hosting/recipes/parts/starters/nextjs-supabase/package-lock.json`));
const version = lock.packages['node_modules/ajv'].version;
writeFileSync(`${project}/package.json`, JSON.stringify({ private: true, dependencies: { ajv: version } }));
JS
npm install --prefix "$WORK" --cache "${npm_config_cache:-$WORK/npm-cache}" --ignore-scripts --no-audit --no-fund > "$WORK/install.log" 2>&1 || { cat "$WORK/install.log"; exit 1; }
HOST_RECORD_LEGACY_PROJECT="$WORK" node --test "$ROOT/.agents/tests/host-record.test.cjs"
