#!/usr/bin/env sh
# handover-contract.sh: prove the released schema validates a copied project and rejects planted handover drift.
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES GIT_CEILING_DIRECTORIES GIT_DISCOVERY_ACROSS_FILESYSTEM GIT_IMPLICIT_WORK_TREE GIT_GRAFT_FILE GIT_PREFIX GIT_SHALLOW_FILE GIT_REPLACE_REF_BASE GIT_NO_REPLACE_OBJECTS GIT_CONFIG GIT_CONFIG_PARAMETERS GIT_CONFIG_COUNT GIT_CONFIG_GLOBAL GIT_CONFIG_SYSTEM GIT_CONFIG_NOSYSTEM
set -eu
case "$#:$*" in 0:|1:--cross-kit) ;; *) echo "Use handover-contract.sh [--cross-kit]" >&2; exit 2 ;; esac
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
WORK=$(mktemp -d)
trap 'rm -R "$WORK"' EXIT
sh "$ROOT/.agents/tools/build-release.sh" v0.0.0-handover "$WORK/release" > "$WORK/release.log"
cmp "$ROOT/hosting/handover.schema.json" "$WORK/release/hosting/handover.schema.json"
PROJECT="$WORK/project"
cp -R "$WORK/release/templates/nextjs-postgres" "$PROJECT"
cmp "$ROOT/hosting/handover.schema.json" "$PROJECT/hosting/handover.schema.json"
for resource in host-record.cjs host-record-validator.cjs; do
  cmp "$WORK/release/.agents/skills/merge/scripts/$resource" "$PROJECT/hosting/$resource"
done
cmp "$WORK/release/.agents/skills/merge/contracts/ai-host-kit/host-record.schema.json" "$PROJECT/hosting/host-record.schema.json"
node --input-type=module - "$ROOT" "$PROJECT" <<'JS'
import { readFileSync, writeFileSync } from 'node:fs';
const [root, project] = process.argv.slice(2);
const template = JSON.parse(readFileSync(`${root}/templates/nextjs-postgres/package.json`));
const deps = template.devDependencies;
writeFileSync(`${project}/package.json`, JSON.stringify({ private: true, type: 'module', scripts: { 'test:handover': template.scripts['test:handover'] }, dependencies: { ajv: deps.ajv, typescript: deps.typescript, esbuild: deps.esbuild } }));
JS
cd "$PROJECT"
npm install --cache "${npm_config_cache:-$WORK/npm-cache}" --ignore-scripts --no-audit --no-fund > "$WORK/install.log" 2>&1 || { cat "$WORK/install.log"; exit 1; }
node "$ROOT/.agents/tools/build-host-record-validator.cjs" "$PROJECT" --check
node "$ROOT/.agents/tests/lib/health-exchange.cjs"
node "$ROOT/.agents/tests/lib/request-results.cjs" "$PROJECT/tests/fixtures/request-results.json"
npm run test:handover
cat > "$WORK/answers.json" <<'JSON'
{"name":"release-proof","owner":"Integration trial","sign_in":"google","outside_refused_test":"tests/sign-in.test.ts","residency":"eu","max_data_loss_hours":24,"max_restore_hours":8}
JSON
node scripts/found-handover.mjs --answers "$WORK/answers.json"
node scripts/handover.mjs check
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const record = JSON.parse(readFileSync('hosting/handover.json', 'utf8'));
assert.equal(record.tool.name, 'release-proof');
assert.equal(record.sign_in.staff.provider, 'google');
assert.equal(record.residency, 'eu');
assert.deepEqual(record.recovery, { max_data_loss_hours: 24, max_restore_hours: 8 });
JS
if [ "${1:-}" = --cross-kit ]; then
  "$ROOT/.agents/tests/cross-kit-contract.sh" --handover "$PROJECT/hosting/handover.json"
fi
