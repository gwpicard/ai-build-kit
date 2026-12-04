---
title: From a new tool to its first users
description: See which kit handles each step, what you approve and what to check before sharing the tool.
---

Suppose your team needs a shared notes app. You want staff to sign in, write a note and find it again tomorrow. Start in an empty project folder with [Build Kit installed](/ai-build-kit/install/).

```text
Build Kit   /setup-ai-build-kit  Agree who can use the tool and what it must do
            /shape → /implement  Try one change and review its merge
                         ↓
Host Kit    /setup-hosting       Choose where it can run and review the cost
            /go-live             Deploy privately and check recovery
                         ↓
Build Kit   /shape → /implement  Make the next change
Host Kit    /check-live          See which version is running
```

## Build something you can try

Use `/setup-ai-build-kit` to describe the people who will use the tool, the data it holds and what they would do if it were unavailable. For a notes app, decide who can read a note and who can edit it. Use `/shape` to agree on the first piece. With `/implement`, try adding and editing a note and review the proposed change.

The supported private route uses invited email. Google Workspace and Microsoft Entra sign-in remain experimental and unverified against real company directories.

Build writes the application's requirements to `hosting/handover.json`. These include the services it needs, where its data may live and how much work the team can afford to lose. When you reach hosting, install Host Kit in the same project. Its installation guide covers the Claude plugin and shared skills. [Install AI Host Kit](https://github.com/gwpicard/ai-host-kit)

## Choose a place and try the first deployment

Use Host Kit's `/setup-hosting` to compare each hosting option with the handover. Read the trade-offs and any unknowns. Choosing a preference saves a local record. Creating paid resources is a separate step. Review the provider, region, expected cost and who will be able to connect before approving it.

Use Host Kit's `/go-live` to prepare a private first deployment on a supported place. You review the image build, database changes and service start. Try signing in as a member and as someone outside the team. Before sharing an address, ask for a dated test that recovered a note and its private file from backup, and the earlier release you could return to. Keep the rollout pending wherever recovery or access is unverified. Host Kit lists the scope it has proved. [AI Host Kit](https://github.com/gwpicard/ai-host-kit)

## Look after the live tool

Use Build's `/shape` and `/implement` for the next feature. A merge can deploy automatically on some hosts. Read the hosting record before approving the merge. Use Host's `/check-live` to see which commit the running app serves and whether its database and worker are healthy. Use Build's `/maintain` to revisit ownership and recovery requirements when the team changes.

When someone leaves, identify their app, repository and provider access. Use Host's `/change-live` to plan the hosting changes and have the responsible administrator remove directory or repository access. Check the former user's access afterwards. For a move, verify the recoverable copy on the destination before directing people there. For retirement, use Build's `/maintain` to plan the export and retention, then review each service removal and remaining charge with Host. [Live data and recovery](/ai-build-kit/live-data/)
