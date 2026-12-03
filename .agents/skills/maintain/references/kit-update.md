# Finishing a kit update

Follow `latest-release.md` before replacing installed skills. When the new
skills are already present, finish the project update from those files.
Keep the person's unfinished edits in place. If they use a separate working
folder, save the approved update on a branch in this same repository, so
the next visit can find it. Check the saved branch includes the refreshed
kit files and excludes the person's edits. If saving fails, report what
remains in the working folder.

From the project root, run `python3 <installed maintain skill>/scripts/upgrade-check.py`,
with `--monthly` when the monthly part runs. It changes nothing. Exit 0:
nothing left. Exit 1: a step is left. Exit 2: it could not run; say so and
carry on. Where the harness cannot run it, change nothing by hand, except to
copy the installed `setup-ai-build-kit` skill's
`templates/foundation/plan-refresh.sh` to `.agents/tools/` where it is missing.

Give its `say` lines in one reply, in order, and keep to these rules:

- Ask once. Make the full offer on the first visit that finds a step and on
  monthly visits, then record `upgrade-offered|<installed VERSION>` in
  `.ai-build-kit-maintenance`. On other visits say only: "The kit update is
  not finished. The earlier /maintain offer still stands." Exit 0 with only
  `mention`, `left` or `secrets` sentences: say them and record the same line.
- Copy each `mention`, `left` and `secrets` sentence you say into the visit's
  changelog line, word for word. With approval for `secrets`, copy the founding
  template's lines refusing to show a secret into AGENTS.md.
- Apply only with approval, on the clean checkpoint, with `--apply <step>`. The
  `helper` and `ready` steps need no question. A `missing` line is recovered
  with the update command approved this visit, or offered first. An
  `installer` line is removed with the command it names. Never remove a
  skill, file or folder by hand.
- A `commands` line left as written gets an agent edit: propose the lines from
  the installed founding template, keep the person's own sentences, and change
  only those lines with approval.
- A `settings` line is the offer of the kit's newer safety rules: with approval run
  `--apply settings`. Never edit the JSON by hand.
- A `gate` line names one project check or hook that is missing or out of date.
  With approval run `--apply <gate name>`. On a no run `--decline <gate name>`.
  Each gate is offered separately, and a decline leaves its files as they are.
- A `fitcheck` line loads `risk-move.md` beside this file. Show the move before
  asking.
- For a change to access, update the requested requirement with approval and
  refer the live service to AI Host Kit.
- On a no, run the check with `--decline <step>`.

Rerun after each step and at the end. Record one dated
changelog line saying what was done and what was declined.

Checks reading kit files: [project-checks.md](project-checks.md).

## The Codex start check

In Codex, offer the session-start GitHub check to an older project missing
it, once the tree is clean. With approval naming `.codex/hooks.json` and
`.agents/tools/codex-github-check.py`, run the installed
`setup-ai-build-kit` skill's `scripts/setup-codex.py` with `--hooks`, explain that
the person trusts the project and reviews the hook with `/hooks`, then
restarts, and with approval add the template's check-before-work rule to the
top of AGENTS.md. Never bypass the review. A hook pointing at a former
project location is offered the same repair. The marked shell block is
updated or removed with `--shell-install` or `--shell-remove` only with approval
naming the shell file. Never repeat a declined shell offer.

AI Build Kit now has five commands. AI Host Kit owns `/setup-hosting`. Keep the old project’s application, Recipe line, credentials and running services while reviewing its handover. Remove an older Build copy of the retired command only when the update identifies it as an unchanged Build file.
