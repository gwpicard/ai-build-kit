# AI Build Kit

<p align="center"><img src="https://gwpicard.github.io/ai-build-kit/hero.png" alt="AI Build Kit: build and customise the tools you need without writing any code" width="100%"></p>

[![Licence: MIT](https://img.shields.io/github/license/gwpicard/ai-build-kit)](LICENSE)
[![Latest release](https://img.shields.io/github/v/release/gwpicard/ai-build-kit)](https://github.com/gwpicard/ai-build-kit/releases/latest)

**Build and customise the tools you need without writing any code.**

AI Build Kit gives a coding agent such as Claude Code or Codex (an AI assistant that writes software) five commands and a set of checks. You describe what the tool should do, and the agent guides you through the technical choices and builds it one agreed piece at a time. By default you try each change before you approve its merge. You do not need to read the code to review the work or keep the tool healthy.

The kit suits team leads, operations staff, analysts, product managers and founders who do not write code but can create accounts and follow technical setup steps. Developers new to agent-led work can use it too.

## What it helps you do

| | What it means | How the kit does it |
|---|---|---|
| **Build** | A working, tested tool rather than a demo | Each piece of work starts with written "Done when" criteria. Before the kit merges a change, scripts and a reviewer agent check it. By default you then try the change, and the merge script rejects the merge until your approval is recorded. |
| **Customise** | Keep changing the tool after it exists | Ask for a new feature or report a fault in plain words with `/shape`, then build it with `/implement`. The project's tests run on every proposed change. |
| **Own** | The tool stays in accounts you control | The application, its repository and its development history are in your GitHub account. New web tools start from a standard PostgreSQL application that does not depend on one host, and its handover file, `hosting/handover.json`, records what it needs to run. |
| **Maintain** | Come back later and keep it healthy | `/maintain` checks the project's records and runs monthly and quarterly upkeep when it is due. `/what-now` shows where work stopped. |

[AI Host Kit](https://gwpicard.github.io/ai-build-kit/host-kit/), a separate companion kit, helps you choose a hosting provider, deploys the application there and helps you run it. It is in beta, so its commands and file formats may change. Its tested scope is private hosting at the provider Hetzner, using Coolify, a self-hosted deployment platform. When you approve a merge, AI Build Kit reads Host Kit's host record to report whether the merge puts the change live.

See [where Build Kit stops and Host Kit starts](docs/PHILOSOPHY.md#where-build-kit-stops-and-host-kit-starts) for the ownership table, including checks before a merge and work that needs the host.

Follow the walkthrough for [building a new tool](https://gwpicard.github.io/ai-build-kit/new-tool/) or [bringing in an existing tool](https://gwpicard.github.io/ai-build-kit/existing-tool/). Each shows which kit to use and where you review changes.

## Commands

- `/setup-ai-build-kit` prepares a project for work.
- `/shape` turns a request or fault into a ready piece of work.
- `/implement` builds a ready piece and, by default, asks for your approval before merging it into the main project.
- `/maintain` checks the project's records and hosting handover, and runs maintenance when it is due.
- `/what-now` reports the project's status and what to do next.

Existing projects can keep their current hosting. The `/setup-hosting` command,
which earlier releases of this kit supplied, now belongs to Host Kit. Use the
update report to find an old copy before removing it, then follow the
[Host Kit installation routes](.agents/skills/live-copy/references/host-route.md).

To use the Host Kit integration, AI Build Kit 2 needs AI Host Kit 1.2.0 or
later. It reads the host record format that Host Kit 1.2.0 publishes, so review
a later Host Kit release before updating to it.

## Install

Choose one route for each project.

For the Claude Code terminal app, run:

```bash
claude plugin marketplace add gwpicard/ai-build-kit
claude plugin install ai-build-kit@ai-build-kit --scope local
```

Start Claude Code in your project folder and type `/ai-build-kit:setup-ai-build-kit`.

For another agent, or a project using several agents, use Node.js 22.20 or newer
and npm, then run:

```bash
npx skills@1.10.1 add gwpicard/ai-build-kit
```

When the installer asks, choose the coding agents you use, install the kit for this project, and install all of the kit's skills, the instructions those agents follow.

On a Mac, Codex cannot read your GitHub sign-in by itself. Start each Codex session from a terminal opened in your project folder, not from inside Codex, with:

```bash
python3 .agents/skills/setup-ai-build-kit/scripts/codex-with-github.py
```

Then ask your agent to run `setup-ai-build-kit`.

Claude Code is graded "Tested" and Codex "Expected to work"; Cursor, Gemini CLI and GitHub Copilot are "Experimental". [Compatibility](docs/COMPATIBILITY.md) explains each grade and each agent's known limits.

## Limits

The kit is intended for tools whose team could carry on by hand if the tool were unavailable. The kit itself runs no online service and does not store project information. Passing checks do not prove that software is safe or right for your purpose.

The kit cannot replace a professional developer or provide legal, medical, financial or security advice. You use it at your own risk and are responsible for reading and following the terms of the services your tool uses.

## More information

[AI Build Kit site](https://gwpicard.github.io/ai-build-kit/) · [How it differs](https://gwpicard.github.io/ai-build-kit/how-it-differs/) · [Compatibility and installation](docs/COMPATIBILITY.md) · [Releases](https://github.com/gwpicard/ai-build-kit/releases) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

<sub>Made by [SmartAI Labs](https://smartailabs.io)</sub>
