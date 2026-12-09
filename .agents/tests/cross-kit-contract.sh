#!/usr/bin/env sh
# cross-kit-contract.sh: check pinned host records, request results and outside-service secrets against released Host Kit readers.
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd -P)
for tool in python3 node git; do
  command -v "$tool" >/dev/null || { echo "could-not-run: $tool is missing"; exit 2; }
done
exec python3 "$ROOT/.agents/tests/lib/cross-kit-contract.py" "$@"
