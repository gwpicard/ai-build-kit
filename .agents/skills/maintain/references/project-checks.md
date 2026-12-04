# Project checks reading kit files

If a project check reports faults inside `.agents/skills/` or `.claude/skills/`,
read the command and its configuration. Offer to exclude those installed skill
folders from that check. Show the file and proposed change, explain that the
project's own code stays checked, and apply it only with the person's approval.
Preserve existing rules and ignore patterns. A no leaves the configuration as
it is, and the report names the failing check.

For ESLint's flat configuration, add `.agents/skills/**` and `.claude/skills/**`
to an object containing only `ignores`. For an older ESLint configuration, add
them to its existing `ignorePatterns` or `.eslintignore`. For XO, use the ignore
setting supported by the project's installed version; do not migrate its
configuration. If TypeScript also reads kit source, add the two skill folders
to `tsconfig.json`'s `exclude`. Run the affected check again and report any
remaining failures. Do not edit installed kit files to satisfy a project check.

## Adding a recipe check to an older project

The upgrade visit offers the missing workflow for the project’s recorded recipe.
On acceptance, include the workflow and its helpers in the project change. Once
the workflow runs on the default branch, use the installed merge skill’s
`scripts/protect-branch.py --check OWNER/REPO BRANCH` to read the required
checks. If the recipe check is missing, explain that future pull requests will
have to pass it and offer to add it through the same script with the owner’s approval.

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
