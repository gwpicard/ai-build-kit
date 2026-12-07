---
title: AI Host Kit
description: What AI Host Kit does, when a project needs it and how it works with AI Build Kit.
draft: false
---

AI Host Kit is a companion to AI Build Kit. It chooses where a tool runs, puts the tool live, and checks and changes the live service afterwards, in accounts you or your organisation control. Elsewhere this guide shortens its name to Host Kit.

Host Kit is an experimental beta: its README warns that its commands, file formats and hosting recipes can change without notice. Its tested scope is private hosting of one tool shape on Coolify, a self-hosted deployment platform, at the provider Hetzner, with sign-in by invited email. Sign-in through Google Workspace or Microsoft Entra is experimental and unverified, and its broad hosting promises are not yet delivered. Build Kit 2 needs AI Host Kit 1.2.0 or later. Read its [README](https://github.com/gwpicard/ai-host-kit) for the current scope before relying on it.

## When a project needs it

Build Kit is enough while you build and try the tool on your own computer. Add Host Kit when other people need to use the tool, or when the project already runs somewhere and you want its hosting recorded and checked.

## How the two kits fit together

Build Kit owns what the tool is: its code, tests and project records. It writes what the application needs to run, such as its processes, its data and its recovery needs, to `hosting/handover.json`. Host Kit reads that file and records what it has verified in a host record. Build reads the host record when it reports whether a merge puts a change live. The [records page](/ai-build-kit/records/) explains both files, and [Hosting and existing projects](/ai-build-kit/recipes/) covers older projects and their hosting.

Host Kit supplies four commands:

- `/setup-hosting` compares hosting options with the handover and saves your choice, or inspects the hosting an existing tool already uses.
- `/go-live` prepares a tool's first deployment.
- `/check-live` reports whether a live tool is healthy and which version is running. It only reads.
- `/change-live` plans and applies a change to a live tool, such as a rollback, a change of access or a restore test.

Creating paid resources is a separate step that you approve after reviewing the provider, region and cost. The [walkthrough for a new tool](/ai-build-kit/new-tool/) and the [walkthrough for an existing tool](/ai-build-kit/existing-tool/) show where each command comes in.

## Install it

Install Host Kit in the same project as Build Kit. For Claude Code, run these two commands in a terminal opened in the project folder:

```sh
claude plugin marketplace add gwpicard/ai-host-kit
claude plugin install ai-host-kit@ai-host-kit --scope local
```

Its commands then carry the `ai-host-kit:` prefix, for example `/ai-host-kit:check-live`. The Host Kit README gives the route for Codex, Cursor, Gemini CLI and other agents, and says how to update. Older Build Kit releases supplied their own `/setup-hosting`, so check which kit owns that command before installing the Host Kit copy.
