# Stand the project up

Unless answered, ask whether the team uses a browser and needs the tool when
this computer is off. Describe it in one sentence.

For a new web tool, run this skill’s `scripts/use-starter.sh <project-folder>`.
It copies the portable PostgreSQL starter and its hosting contract. Exit 1 lists
clashes for the person to resolve. Exit 2 means the starter could not be copied.
If the project already has a README, the starter guide is saved as `STARTER.md`.
Keep an adopted application’s existing stack, files and checks. If its hosting
requirements are unknown, record the gap in the masterplan.

Run `node scripts/found-handover.mjs --questions` in the new project.
Collect the team’s answers and run `node scripts/found-handover.mjs --answers
<local-answer-file> .` after installing the application’s dependencies. Run
`npm run handover:check` and keep the generated hosting section in the
masterplan. AI Host Kit reads this handover when the team wants hosting.
Record run/check commands, unusual conventions, and
the interview's design tool in AGENTS.md. If none, record
`Design tool: none recorded`. If confidential files came up, create and ignore
their folder, include it in the working-copy file list, and record handling
rules in AGENTS.md.

If `.github/workflows/checks.yml` is missing, copy the foundation template.
Follow `quality-checks/references/check-floor.md` for the workflow and job
that owns install, type, lint and test commands. If a risk area names a boundary, use
`boundary-rules.md` and offer once to have the check hold it. A working remote
check is needed before shared or live work. Say: "green means the tests passed;
red means don't merge, tell /implement."

Before starting the unfinished tool, say it will check the recorded main page
on this computer, publish nothing, then stop. Give AGENTS.md's
warning about a possible confirmation box. Before saving, say it will save a
local checkpoint and upload nothing.

Run `scripts/check-tooling.sh --conditions`. It opens and closes one test issue and protects an existing
`main`. A non-zero exit stops
founding: give each `missing:` line and its step, and save no checkpoint.

Run `sh scripts/found-save.sh` from the project root. It makes the local
checkpoint and checks its record. A non-zero exit stops founding: report the
failure line and any checkpoint already printed. Say nothing was saved only
when the script reports that. If identity is `neutral`, say the checkpoint
uses that changeable label, nothing was uploaded, and record the real identity
as an open question. If a `left` line names unsaved work, report it.

Finish with a command that proves the project starts, a passing check, a
recorded preview or local run path, and the saved checkpoint. Follow
`completion-report.md` for the report.
