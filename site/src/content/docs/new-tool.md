---
title: From a new tool to its first users
description: See which kit handles each step, what you approve and what to check before sharing the tool.
---

Suppose your team needs a shared notes app. You want staff to sign in, write a note and find it again tomorrow. Start in an empty project folder with [Build Kit installed](/ai-build-kit/install/).

![Build, deploy, maintain, move and retire a tool. The text below gives each step.](/ai-build-kit/journeys/new-tool.svg)

Text alternative: Build Kit agrees and implements the application. Host Kit prepares
and checks its first deployment. Both kits support later changes and upkeep. A move
keeps the old host running until a new copy is verified. Retirement retains a
verified export before services are removed by hand.

## Build something you can try

Use `/setup-ai-build-kit` to describe the people who will use the tool, the data it holds and what they would do if it were unavailable. For a notes app, decide who can read a note and who can edit it. Use `/shape` to agree on the first piece. With `/implement`, try adding and editing a note and review the proposed change.

The supported private route uses invited email. Google Workspace and Microsoft Entra sign-in remain experimental and unverified against real company directories.

Build Kit writes the application's requirements to `hosting/handover.json`. These include the services it needs, where its data may live and how much work the team can afford to lose. When you reach hosting, install [AI Host Kit](/ai-build-kit/host-kit/), which is in beta, in the same project; that page covers what it does and how to install it.

## Choose a place and try the first deployment

Use Host Kit's `/setup-hosting` to compare each hosting option with the handover. Read the trade-offs and any unknowns. Choosing a preference saves a local record. Creating paid resources is a separate step. Review the provider, region, expected cost and who will be able to connect before approving it.

Build Kit checks the container image build and migrations on a throwaway test database. Use Host Kit's `/go-live` to prepare a private first deployment on a supported place. You review the live database changes and service start. Try signing in as a member and as someone outside the team.

Before sharing an address, ask for a dated test that recovered a note and its private file from backup (Host Kit's `/change-live` runs this rehearsal), and the earlier release you could return to. Keep the rollout pending wherever recovery or access is unverified. Host Kit's [README](https://github.com/gwpicard/ai-host-kit) lists the scope it has proved.

## Look after the live tool

Use Build Kit's `/shape` and `/implement` for the next feature. A merge can deploy automatically on some hosts. Read the hosting record before approving the merge. Use Host Kit's `/check-live` to see which commit the running app serves and whether its database and worker are healthy. Use Build Kit's `/maintain` to revisit ownership and recovery requirements when the team changes.

When someone leaves, identify their app, repository and provider access. Use
Host Kit's `/change-live` for a supported hosting change. Have the responsible
administrator remove directory or repository access by hand, then check the
former user's access. [Live data and recovery](/ai-build-kit/live-data/) explains what the hosting checks read and change.

## Move the tool

Review the destination's support for the application's handover and rehearse a
new deployment with copied data. Keep the existing host running until users can
sign in, their data and private files match, and recovery has been checked on
the destination. Agree a final write pause and a return route before switching
the address. The [move guide](https://github.com/gwpicard/ai-build-kit/blob/stable/docs/MOVING-OLDER-TOOLS.md)
covers the sequence and older applications that need changes first.

Host Kit owns changes to existing hosting through `/setup-hosting`, whether
wiring it up, cleaning it up or moving it. The owner and their chosen
administrator carry out the reviewed data transfer and address switch.
Use `/go-live` for a new deployment and `/check-live` to verify it. Keeping the
current hosting does not require Host Kit.

## Retire the tool

Use Build Kit's `/maintain` to record who owns retirement, which data must be kept
and who may access the export. Verify that the retained database and private
files can be recovered before removing the running copy.

Host Kit's published release has no retirement command. The owner reviews each
service, scheduled job, account and address with the responsible administrator,
who stops or removes it by hand after approval. Check that the services have
stopped, user access is closed and unused billing has ended. Keep the export,
recovery instructions and retention decision with the named successor.
