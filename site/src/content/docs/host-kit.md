---
title: AI Host Kit
description: What AI Host Kit does, when a project needs it and how it works with AI Build Kit.
draft: false
---

AI Host Kit is the companion to AI Build Kit for deploying and running what you build. It reads what the tool needs from its handover file, guides you through choosing a hosting provider, puts the tool live there and helps you keep it reliable. Elsewhere this guide shortens the names to Host Kit and Build Kit.

Host Kit is in beta, so its commands, file formats and hosting recipes may change. Its tested scope is private hosting on Coolify, a self-hosted deployment platform, at the provider Hetzner, for one kind of tool: a web application with a PostgreSQL database and a background worker, as Build Kit's starter produces. People sign in with an email address you have invited. Sign-in through Google Workspace or Microsoft Entra is experimental and unverified, and its broad hosting promises are not yet delivered.

To use the Host Kit integration, Build Kit 2 needs AI Host Kit 1.2.0 or later.
The keep-Supabase route and the existing-hosting routes need AI Host Kit 1.3.0
or later. The existing Coolify and Vercel-with-Supabase routes have offline tests
only, with no hosted trial. Read its [README](https://github.com/gwpicard/ai-host-kit) for the current scope.

## When a project needs it

Build Kit owns the work up to and including the merge. Add Host Kit for work that needs the host's account, live secrets or live data. Build Kit points to it without requiring it: a project whose existing hosting deploys on merge keeps working without Host Kit. Hosting that already runs belongs to Host Kit: `/setup-hosting` wires it up or plans a move, and cleaning up or moving it needs a separate approved plan.

## How the two kits fit together

The [ownership table in PHILOSOPHY](https://github.com/gwpicard/ai-build-kit/blob/stable/docs/PHILOSOPHY.md#where-build-kit-stops-and-host-kit-starts) lists which kit owns each check or step. It distinguishes checks before a merge from work that needs the host, including a deploy workflow kept in the repository.

Build Kit owns what the tool is: its code, tests and project records. It writes what the application needs to run, such as its processes, its data and its recovery needs, to `hosting/handover.json`. Host Kit reads that file and records what it has verified in a host record, `hosting/host-record.json`. Build Kit reads the host record when it reports whether a merge puts a change live. The [records page](/ai-build-kit/records/) explains both files, and [Hosting and existing projects](/ai-build-kit/recipes/) covers older projects and their hosting.

Host Kit supplies four commands:

- `/setup-hosting` asks whether hosting already exists, then helps set up new hosting, wire up the existing hosting or plan a move. It compares hosting options with the handover and saves your choice. For an existing tool on a supported route, it drafts a host record for you to review.
- `/go-live` prepares a tool's first deployment.
- `/check-live` reports which version of a live tool is running, the health of its database and worker, and the status of the latest backup. It never changes the live service.
- `/change-live` plans and applies a change to a live tool: returning it to an earlier release, rehearsing a restore on your own computer, or scheduling backups. Other changes, such as access, are not yet built and are made by hand.

Creating paid resources is a separate step that you approve after reviewing the provider, region and cost. The [walkthrough for a new tool](/ai-build-kit/new-tool/) and the [walkthrough for an existing tool](/ai-build-kit/existing-tool/) show where each command comes in.

## Install it

Install Host Kit in the same project as Build Kit. For Claude Code, run these two commands in a terminal opened in the project folder:

```sh
claude plugin marketplace add gwpicard/ai-host-kit
claude plugin install ai-host-kit@ai-host-kit --scope local
```

Its commands then carry the `ai-host-kit:` prefix, for example `/ai-host-kit:check-live`. The Host Kit README gives the route for Codex, Cursor, Gemini CLI and other agents, which needs Node.js 22.20 or newer, and says how to update. Older Build Kit releases supplied their own `/setup-hosting`, so check which kit owns that command before installing the Host Kit copy. The [installation routes](https://github.com/gwpicard/ai-build-kit/blob/stable/.agents/skills/live-copy/references/host-route.md) show how.
