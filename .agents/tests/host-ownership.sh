#!/usr/bin/env sh
# host-ownership.sh: check command ownership, the retired Build adapter, and a planted hosting step.
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd -P)
exec python3 "$ROOT/.agents/tests/lib/host-ownership.py"
