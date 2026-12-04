#!/usr/bin/env sh
# cross-kit-contract.sh: check both record readers and request results against the pinned Host Kit release.
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd -P)
for tool in python3 node git; do
  command -v "$tool" >/dev/null || { echo "could-not-run: $tool is missing"; exit 2; }
done
exec python3 "$ROOT/.agents/tests/lib/cross-kit-contract.py" "$@"
