---
title: Working with the kit
description: Build, repair and review pieces of work with AI Build Kit.
draft: false
---

## Choose a command

Use `/shape` to turn an idea or a fault into a ready piece of work. Use `/implement` to build a ready piece. If you choose the wrong one, it checks the request and sends it to the right command. `/what-now` reports the project's current state and next step. `/setup-ai-build-kit` starts a project once, and `/maintain` keeps its records and the kit itself up to date.

## Repairs

The kit reproduces a fault before changing code. `/shape` records a repeatable failing case, and `/implement` fixes one likely cause at a time. Before its first code change, the agent tells you what it thinks is wrong and what result would prove or disprove it. After three failed attempts, another attempt needs a risk notice and your decision. For a piece that keeps failing, `/what-now` advises saving the work and starting a fresh chat.

## Evidence

The evidence depends on the change. A behaviour change needs a test that fails before the change and passes afterwards. A screen change can be checked by trying it. A fact about an outside service needs a source. Build Kit checks container image builds and migrations on a throwaway test database.

Work involving the host's account, live secrets or live data belongs to Host Kit, including live migrations, backups and restore rehearsals. Build Kit asks for that evidence and reports what passed, failed or could not be checked, and what remains a human judgement.

For changes in a named risk area, the kit breaks the changed code in a throwaway copy and checks whether the tests notice. It reports how many breaks the tests caught and missed, or whether the check could not run. A miss in a named risk area holds the merge until you decide how to handle it. The kit adds a test only to protect promised behaviour, not to improve the count.

## Automatic runs

Automatic work is off unless you ask for it. You can opt into building several ready pieces one after another (a queue), building pieces in parallel, a short repeated loop, or automatic merging. The masterplan records your choice and its limits. Automatic merging requires three earlier approved merges and a current branch. It does not merge while a check is failing, missing or still running, or a review finding is open. It also holds any change that touches a risk area, a migration, a new setting, a live requirement or a repair, or that has items marked for you to try. A failed check on `main`, or a failed live check after an automatic merge, pauses it, and only you can resume it. A pull request whose checks fail stays open.

By default, `/implement` asks for your approval before merging each pull request. If the selected host deploys on merge, the merge also puts the change live.

## Working as a team

The pieces live as issues in the project's GitHub repository. Team members with repository access can see the shared work list and its decisions. `/implement` marks the piece as building and tries to assign it to the signed-in GitHub account. Check the issue for its actual assignee. Agree through the piece and its records before changing shared data, access or live settings. See [project records and risk](/ai-build-kit/records/) for how the kit records those decisions.
