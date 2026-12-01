#!/usr/bin/env sh
# markdown-scope.sh: validate a tracked broken link without following edits in dependencies or nested worktrees.
set -eu
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd -P)
WORK=$(mktemp -d)
trap 'rm -R "$WORK"' EXIT
CHECK="$ROOT/.agents/tools/markdown-links.sh"
cp "$ROOT/.gitignore" "$WORK/.gitignore"
git -C "$WORK" init -q
ROOT=$WORK
mkdir -p "$ROOT/templates/nextjs-postgres/node_modules/probe" "$ROOT/.claude/worktrees/probe"
for probe in templates/nextjs-postgres/node_modules/probe .claude/worktrees/probe; do
  printf '%s\n' '[missing](ignored-missing.md)' > "$ROOT/$probe/probe.md"
done
printf '%s\n' 'Existing target' > "$ROOT/target.md"
printf '%s\n' '[target](target.md)' > "$ROOT/scope-probe.md"
git -C "$ROOT" add scope-probe.md target.md
fail() { printf '%s\n' "$1" >> "$WORK/errors"; }
. "$CHECK"
[ ! -e "$WORK/errors" ] || { cat "$WORK/errors"; exit 1; }
printf '%s\n' '[missing](owned-missing.md)' > "$ROOT/scope-probe.md"
. "$CHECK"
[ "$(cat "$WORK/errors")" = "$ROOT/scope-probe.md:1: broken link -> owned-missing.md" ]
echo 'The validator rejected the tracked link and skipped both ignored copies.'
