#!/usr/bin/env sh
# markdown-scope.sh: validate a tracked broken link without following edits in dependencies or nested worktrees.
set -eu
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd -P)
WORK=$(mktemp -d)
trap 'rm -R "$WORK"' EXIT
git clone -q --local "$ROOT" "$WORK/source"
cd "$WORK/source"
mkdir -p templates/nextjs-postgres/node_modules/probe .claude/worktrees/probe
printf '%s\n' '[missing](owned-missing.md)' > scope-probe.md
git add scope-probe.md
for probe in templates/nextjs-postgres/node_modules/probe .claude/worktrees/probe; do
  printf '%s\n' '[missing](ignored-missing.md)' > "$probe/probe.md"
done
if .agents/tools/validate-kit.sh > "$WORK/log" 2>&1; then
  echo 'validator accepted a broken link in a tracked file' >&2
  exit 1
fi
grep -F 'scope-probe.md:1: broken link -> owned-missing.md' "$WORK/log" >/dev/null
if grep -F 'ignored-missing.md' "$WORK/log" >/dev/null; then
  echo 'validator read a dependency or a nested worktree' >&2
  exit 1
fi
echo 'The validator rejected the tracked link and skipped both ignored copies.'
