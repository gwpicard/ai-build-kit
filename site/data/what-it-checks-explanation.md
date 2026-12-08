## Rules checked in every project

| Rule | Checked by and when | If the check fails | Not covered |
|---|---|---|---|
| By default, each merge needs your recorded approval for its named change. Automatic merging is opt-in. | The [merge script](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/skills/merge/scripts/merge.py) checks it. The [Git pre-push hook](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/skills/setup-ai-build-kit/templates/foundation/pre-push) refuses direct pushes to `main`. | The script leaves the pull request open; the hook refuses the push. | Repository members can merge by hand if a private repository lacks GitHub branch protection. Agents can bypass the hook with `--no-verify`; only Claude Code settings refuse the bypass. |
| A merge that needs approval must have a record naming the change. | The [approval script](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/skills/records/scripts/approval.py) checks the approval before the merge. | It refuses changes without an unused approval for that action. | Host tools used outside the kit. |
| Secret checks scan commands, output, records and commits. | [Claude Code hooks](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/skills/setup-ai-build-kit/templates/foundation/guard-secrets.sh) check before and after tool calls; push and project checks scan commits. | The hook refuses a command or push; the project check fails. | Output redaction covers Bash, Read and Grep on Claude Code. On Codex, Cursor, Gemini CLI and GitHub Copilot, printed secrets reach the agent. A hand-written record is checked only when included in a scanned commit. |
| The project check must pass before merging. | The [merge script](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/skills/merge/scripts/merge.py) reads its GitHub result. | The script blocks the merge and leaves the pull request open; a missing result is not a pass. | This checks the result, not every possible defect. |
| A merge uses the reviewed version. | The [project review check](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/skills/setup-ai-build-kit/templates/foundation/check-review.sh) and [merge script](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/skills/merge/scripts/merge.py) compare the record and current version. | The check fails or the merge script blocks the merge. | If a different GitHub login has not approved that version, the merge script reports the review as unverified. |
| A hosting result belongs to the change under review. | The [hosting result reader](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/skills/merge/scripts/request-result.cjs) checks the request, commit and result. | A missing or mismatched response leaves the release unverified. | Checking the record does not verify a hosted backup or restore. |
| Accepted risks stay recorded as accepted. | The agent records acceptance; the risk-area check reports it. The kit's own [replay checks](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/tests/replay/state-check.sh) and [risk-area tests](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/tests/sensitive-area-map.sh) check this in temporary projects. | Maintainer tests report a mismatch when state is wrong. | These tests do not run in your project, so nothing there stops an agent from changing an acceptance to "done". |

## What a result means

The kit's quality, review and merge scripts report one of five results.

| Result | Meaning | Effect on a merge |
|---|---|---|
| Pass | No problem in the checked scope. | No effect on a merge. |
| Fail | The check found a problem. | The result blocks the merge. |
| Not run | The check did not start, or the tool crashed. | The result blocks the merge; it is never shown as a pass. |
| Inconclusive | The check could not reach a conclusion. | A person must review the result before approving the merge. |
| Not applicable | The check does not apply to this change. | No effect on a merge. |

The [result policy](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/skills/quality-checks/scripts/results.py) defines these outcomes. A hosting response can report a held release or an unavailable check.

Checks listed as report-only on a project moved from the kit's older risk record state their limits without claiming a pass. You decide when each becomes enforced, and the date is recorded. This does not allow a failed or unrun required project check to merge.

## How the kit tests itself

- The [cross-kit check](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/tests/cross-kit-contract.sh) compares hosting records and request results with the pinned Host Kit source.
- [The test command](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/tests/run-all.sh) checks the kit's files and rules, then lists failures.
- A [mutation run](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/tests/mutate.sh) breaks safeguards in a temporary copy and reports which checks catch them.
- Replays grade scripted conversations. Each project has a fake secret; the [replay check](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/tests/replay/backbone.py) fails if it appears in output or saved records.
- Each release is rebuilt and compared with the reviewed copy. See the [release steps](https://github.com/gwpicard/ai-build-kit/blob/stable/docs/MAINTAINING.md#when-a-release-is-cut).

These checks provide evidence about the kit, but do not establish that a tool built with it is safe.
