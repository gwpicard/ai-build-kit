---
title: Bring an existing tool into the kits
description: Keep the current app working while you adopt its code, understand its hosting and plan changes.
---

Start in the existing project folder. If people use the tool today, write down one task they rely on and who should be refused access. Those are the first behaviours to protect.

![Review the existing application, resolve its gaps, then verify the hosting changes you choose. The text below gives each step.](/ai-build-kit/journeys/existing-tool.svg)

Text alternative: An older Build Kit project starts with `/maintain`; a project new
to Build Kit starts with `/setup-ai-build-kit` and adopts its existing work. Protect
current behaviour and settle application gaps. Host Kit handles existing or new
hosting through `/setup-hosting`; keep the current app running while you review
and verify any change. An app that goes live on merge can keep doing so without
Host Kit.

## If the project already uses Build Kit

Run Build Kit's `/maintain` before replacing a kit copy. Review the installed version, any edited kit files and the proposed update branch. Keep unfinished application work separate and run the project's checks. A successful update on a branch is ready for your review. Use `/what-now` when you return to see where work stopped.

Earlier releases supplied their own `/setup-hosting`. Have [AI Host Kit](/ai-build-kit/host-kit/) check which kit owns that shared command before installing its skills. Keep the project's current database, sign-in settings and deployment configuration while reviewing the new handover. Older projects can still depend on their original providers. [Hosting and existing projects](/ai-build-kit/recipes/) covers the old release and the change to required GitHub checks.

For a project founded with the earlier Supabase-on-Coolify recipe, `/maintain`
can draft a schema 1.2 handover that keeps Supabase for data, sign-in and files.
Choose that route explicitly. Previews stay off, migrations remain the project's
job, and Supabase owns backups and restore. Host Kit records that recovery gap
for the owner to accept by name and date. Supabase Free gets one notice and a
recorded answer. Missing container or commit-reporting health routes remain named
gaps. The [older-tool guide](https://github.com/gwpicard/ai-build-kit/blob/stable/docs/MOVING-OLDER-TOOLS.md)
covers these limits and the newer Host Kit reader this handover requires.

The current starter's Google Workspace and Microsoft Entra sign-in routes remain experimental and unverified. Existing applications keep their own sign-in evidence.

## If the project is new to Build Kit

Use `/setup-ai-build-kit` and choose to adopt the existing work. Walk through a normal task with someone who uses it. Record behaviour people rely on, including workarounds. On a shared notes app, test whether the author can edit a note and whether another person can edit it. Add and run these permission and task tests before changing the code they cover.

## Review the existing host

Host Kit is in beta. In its next release, `/setup-hosting` asks whether hosting
already exists, then handles wiring up, cleaning up or moving that hosting, or
setting up new hosting. The pinned Host Kit v1.2.0 can adopt only Git-backed
Coolify applications founded with the earlier Supabase recipe. Confirm the
repository, running commit and whether merging a change puts it live. Keep
unknown settings open and retain the current configuration until the proposed
changes have been reviewed and verified.

A schema 1.2 handover retaining Supabase requires the corresponding Host Kit
reader support; the currently pinned Host Kit 1.2.0 reader refuses it. Preparing
the handover does not change the running app.

Review the proposed host record and its gaps. For example, a successful database dump still leaves the private files and the ability to restore them to check. Use `/change-live` to plan one change, review its effect and verify the result. Entering the tool, reading a recovered file as its owner and refusing an outsider are checks you can observe. Keep the evidence with the date and the tool revision.

Return to Build Kit's `/shape` and `/implement` when the next change is ready. Try it, review the merge and use Host Kit's `/check-live` to confirm which version reached users. The [walkthrough for a new tool](/ai-build-kit/new-tool/) covers the steps after that.
