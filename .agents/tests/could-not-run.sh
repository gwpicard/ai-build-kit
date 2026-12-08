#!/usr/bin/env sh
# could-not-run.sh: guard incomplete rehearsals, their reasons and the stricter GitHub result.
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES GIT_CEILING_DIRECTORIES GIT_DISCOVERY_ACROSS_FILESYSTEM GIT_IMPLICIT_WORK_TREE GIT_GRAFT_FILE GIT_PREFIX GIT_SHALLOW_FILE GIT_REPLACE_REF_BASE GIT_NO_REPLACE_OBJECTS GIT_CONFIG GIT_CONFIG_PARAMETERS GIT_CONFIG_COUNT GIT_CONFIG_GLOBAL GIT_CONFIG_SYSTEM GIT_CONFIG_NOSYSTEM
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
WORK=$(mktemp -d)
trap 'rm -R "$WORK"' EXIT INT TERM
fail() { cat "$WORK/out" >&2; echo "FAIL: $1" >&2; exit 1; }
run() {
  status=0
  "$@" > "$WORK/out" 2>&1 || status=$?
}

# Exercise the real coverage reader with a pytest stand-in. Other Python calls
# use the normal interpreter, so every later contract and hook case still runs.
PYTHON_REAL=$(command -v python3)
export PYTHON_REAL
cat > "$WORK/python-selected" <<'STUB'
#!/usr/bin/env python3
import json, os, pathlib, sys
args = sys.argv[1:]
if args[:2] != ['-m', 'pytest']:
    os.execv(os.environ['PYTHON_REAL'], [os.environ['PYTHON_REAL'], *args])
mode = os.environ.get('COVERAGE_CASE', 'absent')
if '--help' in args:
    print('pytest' if mode == 'absent' else '--cov --cov-report=TYPE json xml html')
    sys.exit(0)
report = next(arg.split('=', 1)[1] for arg in args if arg.startswith('--junitxml='))
ok = 'return 2' in pathlib.Path('app.py').read_text()
pathlib.Path(report).write_text('<testsuites><testsuite><testcase name="test_D1_value">' +
                              ('' if ok else '<failure/>') + '</testcase></testsuite></testsuites>')
if mode == 'present':
    for arg in args:
        if arg.startswith('--cov-report=json:'):
            pathlib.Path(arg.split(':', 1)[1]).write_text(json.dumps({
                'files': {'app.py': {'executed_lines': [1, 2], 'missing_lines': []}}}))
sys.exit(0 if ok else 1)
STUB
chmod +x "$WORK/python-selected"
for mode in absent present missing-report; do
  run env COVERAGE_CASE="$mode" PYTHON_BIN="$WORK/python-selected" \
    PYTEST_BIN=/nonexistent PYTEST_NOCOV_BIN= VITEST_BIN=/nonexistent \
    "$ROOT/.agents/tests/tests-prove-change.sh"
  case "$mode" in
    absent)
      [ "$status" -eq 2 ] || fail "pytest without pytest-cov did not return 2"
      grep -q '^could-not-run: real pytest coverage: pytest-cov' "$WORK/out" || fail "missing pytest-cov reason"
      grep -q '^tests-prove-change.sh: Vitest report contract' "$WORK/out" || fail "cases after missing coverage did not finish"
      ;;
    present) [ "$status" -eq 0 ] || fail "available pytest-cov did not pass" ;;
    missing-report) [ "$status" -eq 1 ] || fail "available pytest-cov with missing coverage did not fail" ;;
  esac
done

# No starter, package or database command may run when Docker is unavailable.
mkdir -p "$WORK/bin"
cat > "$WORK/bin/docker" <<'STUB'
#!/bin/sh
[ "$*" = info ] || exit 99
printf 'info\n' >> "$DOCKER_CALLS"
exit 1
STUB
cat > "$WORK/bin/sh" <<'STUB'
#!/bin/sh
printf 'unexpected starter command\n' >> "$DOCKER_CALLS"
exit 99
STUB
chmod +x "$WORK/bin/docker" "$WORK/bin/sh"
run env PATH="$WORK/bin:$PATH" DOCKER_CALLS="$WORK/docker-calls" \
  /bin/sh "$ROOT/.agents/tests/docker-cleanup.sh"
[ "$status" -eq 2 ] || fail "unavailable Docker did not return 2"
grep -q '^could-not-run: Docker cleanup integration requires a running Docker engine' "$WORK/out" || fail "missing Docker reason"
[ "$(cat "$WORK/docker-calls")" = info ] || fail "database preparation ran without Docker"

# The runner already supports a small fixture by copying it into a test tree.
TESTS="$WORK/tree/.agents/tests"
mkdir -p "$TESTS"
cp "$ROOT/.agents/tests/run-all.sh" "$TESTS/run-all.sh"
printf '#!/bin/sh\nexit 0\n' > "$TESTS/a-pass.sh"
printf '#!/bin/sh\necho "could-not-run: tool missing"\nexit 2\n' > "$TESTS/b-unavailable.sh"
chmod +x "$TESTS/"*.sh

# Probe the mutation tool directly, so a fault in the kit cannot be mistaken
# for a tool that this computer cannot run.
PROBE="$ROOT/.agents/tests/lib/python-mutation-probe.py"
run python3 "$PROBE" "$WORK/missing-mutmut"
[ "$status" -eq 2 ] || fail "a missing mutation tool did not return 2"
grep -q 'could not run here: .*is not installed or is not executable' "$WORK/out" || fail "missing mutation tool reason"
cat > "$WORK/mutmut" <<'STUB'
#!/bin/sh
[ "$1" = run ] || exit 99
echo 'mutation worker cannot start on this platform' >&2
exit 3
STUB
chmod +x "$WORK/mutmut"
run python3 "$PROBE" "$WORK/mutmut"
[ "$status" -eq 2 ] || fail "an unusable mutation tool did not return 2"
grep -q "independent baseline exited 3: mutation worker cannot start" "$WORK/out" || fail "unusable mutation tool reason"
# Carry the real probe result through the runner, including its exact reason.
printf '#!/bin/sh\nexec python3 "%s" "%s"\n' "$PROBE" "$WORK/missing-mutmut" > "$TESTS/b-unavailable.sh"
run env GITHUB_ACTIONS=false "$TESTS/run-all.sh"
[ "$status" -eq 0 ] || fail "the suite counted a missing mutation tool as a failure"
grep -q '1 of 2 rehearsals passed' "$WORK/out" || fail "the suite counted a missing mutation tool as passed"
grep -q '0 failed; 1 could not run' "$WORK/out" || fail "the missing mutation tool was not counted separately"
grep -q 'b-unavailable: Python mutation checks could not run here:' "$WORK/out" || fail "the suite lost the mutation prerequisite reason"
printf '#!/bin/sh\nexit 0\n' > "$WORK/mutmut"
run python3 "$PROBE" "$WORK/mutmut"
[ "$status" -eq 2 ] || fail "a mutation tool producing no results was counted as usable"
grep -q 'did not report both caught breakages' "$WORK/out" || fail "missing mutation results reason"
cat > "$WORK/mutmut" <<'STUB'
#!/bin/sh
if [ "$1" = results ]; then
  printf 'shop.value.x_value__mutmut_1: killed\nshop.value.x_value__mutmut_2: killed\n'
fi
STUB
run python3 "$PROBE" "$WORK/mutmut"
[ "$status" -eq 0 ] || fail "a usable mutation tool was rejected"
! grep -q 'could-not-run:' "$WORK/out" || fail "a usable tool reported an incomplete check"

# Exercise shipped failure handling after the independent tool probe.
run python3 - "$ROOT" "$WORK" <<'PYTHON'
import importlib.util
import os
from pathlib import Path
import subprocess
import sys

root, work = map(Path, sys.argv[1:])
script = root / '.agents/skills/quality-checks/scripts/quality.py'
spec = importlib.util.spec_from_file_location('quality', script)
quality = importlib.util.module_from_spec(spec)
spec.loader.exec_module(quality)
project = work / 'python-project'
project.mkdir()
(project / 'app.py').write_text('def value(n):\n    return n + 1\n')
env = dict(os.environ, GIT_AUTHOR_NAME='R', GIT_AUTHOR_EMAIL='r@example.invalid',
           GIT_COMMITTER_NAME='R', GIT_COMMITTER_EMAIL='r@example.invalid')
for args in (('init', '-q'), ('add', 'app.py'), ('commit', '-qm', 'Save the starting code')):
    subprocess.run(['git', *args], cwd=project, env=env, check=True)
base = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=project, text=True).strip()
(project / 'app.py').write_text('def value(n):\n    return n + 2\n')
tool = project / '.venv/bin/mutmut'
tool.parent.mkdir(parents=True)

for case in ('unsupported', 'empty', 'crash', 'warning'):
    tool.write_text('''#!/bin/sh
if [ "$1" = --version ]; then
  echo "mutmut, version VERSION"
elif [ "$1" = run ]; then
  RUN
fi
'''.replace('VERSION', '2.0.0' if case == 'unsupported' else quality.MUTMUT_VERSION)
       .replace('RUN', {'crash': 'kill -SEGV $$',
                        'warning': 'echo "ModuleNotFoundError: project_dependency"; echo "deprecated setting" >&2; exit 1'}.get(case, 'exit 0')))
    tool.chmod(0o755)
    result = subprocess.run([sys.executable, str(script), 'strength', '--base', base],
                            cwd=project, capture_output=True, text=True)
    reason = result.stdout
    assert result.returncode == 2 and reason.startswith('not-checked\tstrength\t'), (case, result)
    assert '\ntried\t' not in reason and 'Result: NOT_RUN' in result.stderr, result
    if case == 'unsupported':
        assert 'mutmut==' + quality.MUTMUT_VERSION in reason, reason
    elif case == 'empty':
        assert 'no results' in reason, reason
    elif case == 'crash':
        assert 'exited -11' in reason and 'tests failed' not in reason, reason
    else:
        assert 'project_dependency' in reason and 'deprecated setting' in reason, reason
        assert 'tests failed' not in reason and len(reason.splitlines()) == 1, reason
PYTHON
[ "$status" -eq 0 ] || fail "shipped Python strength failure handling changed"
printf '#!/bin/sh\necho "could-not-run: tool missing"\nexit 2\n' > "$TESTS/b-unavailable.sh"
for github in false true; do
  : > "$WORK/summary"
  run env GITHUB_ACTIONS="$github" GITHUB_STEP_SUMMARY="$WORK/summary" "$TESTS/run-all.sh"
  if [ "$github" = true ]; then
    [ "$status" -eq 1 ] || fail "GitHub accepted an incomplete rehearsal"
  else
    [ "$status" -eq 0 ] || fail "local incomplete rehearsal failed the suite"
  fi
  grep -q '1 of 2 rehearsals passed' "$WORK/out" || fail "incomplete rehearsal counted as passed"
  grep -q '0 failed; 1 could not run' "$WORK/out" || fail "incomplete rehearsal counted as failed"
  grep -q 'b-unavailable: tool missing' "$WORK/out" || fail "console summary lost the reason"
  grep -q 'b-unavailable: tool missing' "$WORK/summary" || fail "GitHub summary lost the reason"
  ! grep -q 'Every rehearsal passed' "$WORK/out" || fail "incomplete suite claimed every rehearsal passed"
done
printf '#!/bin/sh\necho "could-not-run: optional tool missing"\nexit 1\n' > "$TESTS/c-failure.sh"
chmod +x "$TESTS/c-failure.sh"
run env GITHUB_ACTIONS=false GITHUB_STEP_SUMMARY="$WORK/mixed-summary" "$TESTS/run-all.sh"
[ "$status" -eq 1 ] || fail "local failures no longer fail the suite"
grep -q '1 failed; 1 could not run' "$WORK/out" || fail "failure did not take precedence over a reason line"
grep -q 'c-failure' "$WORK/out" || fail "failure disappeared from the summary"
grep -q 'failed: `c-failure`' "$WORK/mixed-summary" || fail "the summary lost the real failure"
! grep -q 'failed: `b-unavailable`' "$WORK/mixed-summary" || fail "the summary listed an unavailable check as failed"
grep -q 'b-unavailable: tool missing' "$WORK/mixed-summary" || fail "the summary lost the incomplete check"
printf '#!/bin/sh\nexit 2\n' > "$TESTS/d-unexplained.sh"
chmod +x "$TESTS/d-unexplained.sh"
run env GITHUB_ACTIONS=false "$TESTS/run-all.sh"
[ "$status" -eq 1 ] || fail "an unexplained exit 2 passed locally"
grep -q '2 failed; 1 could not run' "$WORK/out" || fail "an unexplained exit 2 was treated as incomplete"
echo 'could-not-run.sh: missing coverage, unavailable Docker, mutation prerequisites and both suite policies checked'
