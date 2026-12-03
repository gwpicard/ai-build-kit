#!/usr/bin/env sh
# starter-copy-rehearsal.sh: prove the portable starter preserves project files and brings its runtime readers.
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd -P)
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
printf 'Existing project plan.\n' > "$tmp/masterplan.md"
cp "$tmp/masterplan.md" "$tmp/before"
sh "$ROOT/.agents/skills/setup-ai-build-kit/scripts/use-starter.sh" "$tmp" >/dev/null
cmp "$tmp/before" "$tmp/masterplan.md"
for item in hosting/handover.json hosting/handover.schema.json hosting/host-record.cjs hosting/host-record-validator.cjs scripts/found-handover.mjs scripts/docker_proxy.py; do
  test -f "$tmp/$item"
done
set +e
sh "$ROOT/.agents/skills/setup-ai-build-kit/scripts/use-starter.sh" "$tmp" > "$tmp/retry" 2>&1
code=$?
set -e
test "$code" = 1
cmp "$tmp/before" "$tmp/masterplan.md"
printf 'The portable starter copied all runtime readers, kept the plan and refused to replace project files.\n'
