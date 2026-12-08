#!/usr/bin/env sh
# host-ownership.sh: guard command ownership and reject planted hosting and live operating steps.
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd -P)
exec python3 "$ROOT/.agents/tests/lib/host-ownership.py"
