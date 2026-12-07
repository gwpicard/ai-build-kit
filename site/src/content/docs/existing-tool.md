---
title: Bring an existing tool into the kits
description: Keep the current app working while you adopt its code, understand its hosting and plan changes.
---

Start in the existing project folder. If people use the tool today, write down one task they rely on and who should be refused access. Those are the first behaviours to protect.

![Review the existing application, resolve its gaps, then verify a new deployment. The text below gives each step.](/ai-build-kit/journeys/existing-tool.svg)

Text alternative: An older Build project starts with `/maintain`; a project new
to Build starts with `/setup-ai-build-kit` and adopts its existing work. Protect
current behaviour, settle application and data gaps, then use Host Kit for a new
deployment. Keep the old host running until the new one and its restored data
have been verified. Existing-host adoption remains deferred.

## If the project already uses Build Kit

Run Build's `/maintain` before replacing a kit copy. Review the installed version, any edited kit files and the proposed update branch. Keep unfinished application work separate and run the project's checks. A successful update on a branch is ready for your review. Use `/what-now` when you return to see where work stopped.

Earlier releases supplied their own `/setup-hosting`. Have [AI Host Kit](/ai-build-kit/host-kit/) check which kit owns that shared command before installing its skills. Keep the project's current database, sign-in settings and deployment configuration while reviewing the new handover. Older projects can still depend on their original providers. The hosting guide covers the old release and the change to required GitHub checks. [Hosting and existing projects](/ai-build-kit/recipes/)

The new PostgreSQL starter's Google Workspace and Microsoft Entra routes remain experimental and unverified. Existing applications keep their own sign-in evidence.

## If the project is new to Build Kit

Use `/setup-ai-build-kit` and choose to adopt the existing work. Walk through a normal task with someone who uses it. Record behaviour people rely on, including workarounds. On a shared notes app, test whether the author can edit a note and whether another person can edit it. Add and run these permission and task tests before changing the code they cover.

## Review the existing host

Host Kit is beta, and taking over existing hosting is not finished. Host Kit's `/setup-hosting` can inspect a current deployment only on a supported route, and it only reads it. Confirm the repository, running commit and whether merging a change deploys it. Keep unknown settings open. If the route is unsupported or the provider cannot verify the running app, keep its existing configuration and record what needs checking.

To move to a new deployment instead, keep the current one running and follow the [older-tool move guide](https://github.com/gwpicard/ai-build-kit/blob/stable/docs/MOVING-OLDER-TOOLS.md). It covers application compatibility, the data transfer and verification before users switch.

Review the proposed host record and its gaps. For example, a successful database dump still leaves the private files and the ability to restore them to check. Use `/change-live` to plan one change, review its effect and verify the result. Entering the tool, reading a recovered file as its owner and refusing an outsider are checks you can observe. Keep the evidence with the date and the tool revision.

Return to Build's `/shape` and `/implement` when the next change is ready. Try it, review the merge and use Host Kit's `/check-live` to confirm which version reached users. [From a new tool to its first users](/ai-build-kit/new-tool/)
