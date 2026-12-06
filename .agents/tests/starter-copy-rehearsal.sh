#!/usr/bin/env sh
# starter-copy-rehearsal.sh: prove the portable starter preserves project files and brings its runtime readers.
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd -P)
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
printf 'The existing project introduction.\n' > "$tmp/README.md"
mkdir -p "$tmp/hosting"
printf 'An edited schema' > "$tmp/hosting/handover.schema.json"
sh "$ROOT/.agents/skills/setup-ai-build-kit/scripts/use-starter.sh" "$tmp" >/dev/null 2>&1 && exit 1
test ! -f "$tmp/package.json"
test "$(cat "$tmp/hosting/handover.schema.json")" = 'An edited schema'
cp "$ROOT/hosting/handover.schema.json" "$tmp/hosting/handover.schema.json"
printf 'Existing project plan.\n' > "$tmp/masterplan.md"
cp "$tmp/masterplan.md" "$tmp/before"
sh "$ROOT/.agents/skills/setup-ai-build-kit/scripts/use-starter.sh" "$tmp" >/dev/null
cmp "$tmp/before" "$tmp/masterplan.md"
test "$(cat "$tmp/README.md")" = 'The existing project introduction.'
cmp "$ROOT/templates/nextjs-postgres/README.md" "$tmp/STARTER.md"
for item in hosting/handover.json hosting/handover.schema.json hosting/host-record.cjs hosting/host-record-validator.cjs hosting/handover-validator.cjs scripts/found-handover.mjs scripts/docker_proxy.py; do
  test -f "$tmp/$item"
done
cmp "$ROOT/.agents/skills/merge/scripts/handover-validator.cjs" "$tmp/hosting/handover-validator.cjs"
node - "$tmp" <<'JS'
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const root = process.argv[2];
const validate = require(`${root}/hosting/handover-validator.cjs`);
const schema = JSON.parse(fs.readFileSync(`${root}/hosting/handover.schema.json`));
assert.equal(validate.schemaHash, createHash('sha256').update(JSON.stringify(schema)).digest('hex'));
assert.equal(validate(JSON.parse(fs.readFileSync(`${root}/hosting/handover.json`))), true);
JS
set +e
sh "$ROOT/.agents/skills/setup-ai-build-kit/scripts/use-starter.sh" "$tmp" > "$tmp/retry" 2>&1
code=$?
set -e
test "$code" = 1
cmp "$tmp/before" "$tmp/masterplan.md"
printf 'The portable starter copied all runtime readers, kept the plan and refused to replace project files.\n'
