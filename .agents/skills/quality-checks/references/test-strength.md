# Check whether the tests notice

For a change inside a mapped risk area, run `python3` with this skill's
`scripts/quality.py`, passing `strength --base <start commit>`. For a repair,
run it on the regression test only when that test touches a mapped area.
The direct `strength` command reports `FAIL` and exits 1 when it finds misses.
`quality.py tests` also triggers this read for changed lines in mapped areas;
there, misses appear as `strength` report lines without changing the test
result. Put misses and any check that could not run in the review packet.
Never report a check that could not run as a pass.

For Python, install `mutmut==3.8.1` in the project's test environment, with
pytest and the dependencies its tests need. The supported versions are recorded
in [Python test strength](https://github.com/gwpicard/ai-build-kit/blob/main/docs/COMPATIBILITY.md#python-test-strength).
The check uses `source_paths` in a temporary `pyproject.toml` to select the
changed functions, with at most two workers. An engine failure or a run with
no results is not checked; its diagnostic is included in the report.

Never invent a runner or use a hosted service. Prepare synthetic records and
local service stand-ins before running. The temporary copy excludes `.env`
files except `.env.example`, Git data and named build outputs. Other project
records and symlinks remain, and test processes inherit this command's
environment. Review that environment and the test configuration before running.

## What the person hears

One line, with the counts it printed: "The tests were checked by breaking the
code on purpose <tried> times. They caught <caught>. The <missed> they missed
are listed on the piece." Use the singular for one miss, and end with "They
missed none." when there are none. Keep the engine's name and the word
"mutation" out of it.

On the piece, describe each miss in plain words: what changed, what the tests
let through, and which promised behaviour that could affect. Compare its place
with the masterplan's risk-area map. A miss inside a named area goes under
"Worth stopping for", with the area named; any other miss goes under "Worth
knowing". The person decides whether a miss matters; record that on the piece.

Add or improve a test only when it protects promised behaviour, and show that
it now catches the breakage. Never write one to raise the count. A higher
count does not prove the software correct.
