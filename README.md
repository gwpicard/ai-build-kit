# AI Build Kit

<p align="center"><img src="https://gwpicard.github.io/ai-build-kit/hero.png" alt="AI Build Kit: build tools you can maintain without reading code" width="100%"></p>

[![Licence: MIT](https://img.shields.io/github/license/gwpicard/ai-build-kit)](LICENSE)
[![Latest release](https://img.shields.io/github/v/release/gwpicard/ai-build-kit)](https://github.com/gwpicard/ai-build-kit/releases/latest)

**Build the internal tool your team needs with a coding agent, and keep it running without reading code.**

The person who needs an internal tool usually knows what it should do, and often discovers the details while building it. AI Build Kit lets that person lead the build. It gives a coding agent such as Claude Code or Codex (an AI assistant that writes software) five commands to follow: you describe the tool, the agent builds it one agreed piece at a time, and by default you try each change before you approve its merge.

The kit suits team leads, operations staff, analysts, product managers and founders who do not write code but can create accounts and follow technical setup steps. Developers new to agent-led work can use it too.

## Why this kit

- You own the application, its repository and its development history.
- Each piece of work starts with written "Done when" criteria, which you use to judge the result when you try it.
- Before the kit merges a change, scripts and a reviewer agent check it. By default you then try the change, and the merge script rejects the merge until your approval is recorded.
- New web tools start from a PostgreSQL application starter that does not depend on one host. Its handover file, `hosting/handover.json`, records the processes, access and recovery the application needs.

[AI Host Kit](https://gwpicard.github.io/ai-build-kit/host-kit/), a separate companion kit, helps you choose a host, puts the application live and helps you operate the live tool. It is in beta, so its commands and file formats may change. When you approve a merge, AI Build Kit reads Host Kit's host record to report whether the merge puts the change live.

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

AI Build Kit 2 needs AI Host Kit 1.2.0 or later. It reads the host record
format that Host Kit 1.2.0 publishes, so review a later Host Kit release before
updating to it.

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

The kit is intended for internal tools where a team can keep working by hand if the tool is unavailable. The kit itself runs no online service and does not store project information. Passing checks do not prove that software is safe or right for your purpose.

The kit cannot replace a professional developer or provide legal, medical, financial or security advice. You use it at your own risk and are responsible for reading and following the terms of the services your tool uses.

## More information

[AI Build Kit site](https://gwpicard.github.io/ai-build-kit/) · [How it differs](https://gwpicard.github.io/ai-build-kit/how-it-differs/) · [Compatibility and installation](docs/COMPATIBILITY.md) · [Releases](https://github.com/gwpicard/ai-build-kit/releases) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

<sub>Made by [SmartAI Labs](https://smartailabs.io)</sub>
