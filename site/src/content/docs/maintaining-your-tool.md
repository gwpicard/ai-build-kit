---
title: Maintenance and retirement
description: Update the kit, review the project and retire a tool.
draft: false
---

## Update the kit

`/maintain` checks for a published kit update and asks before installing it. The update refreshes the kit's skills and leaves your application and records in place. It can also offer to bring the project's checks, hooks and the kit's safety rules up to date; each is offered separately, and you can decline any of them. Updating replaces installed skill files, so keep project-specific rules in `AGENTS.md` rather than editing a kit skill.

Before the first update from a version older than v1.2.6, save a project checkpoint and a separate copy of the installed skills, including any plugin cache outside the project. Compare those skills with the extracted release for your installed version before replacing anything: the [first-upgrade instructions](https://github.com/gwpicard/ai-build-kit/blob/stable/docs/COMPATIBILITY.md#first-upgrade-from-a-version-older-than-v126) give the command. Review every difference and decide which changes to keep. The automatic comparison becomes available after v1.2.6 is installed and reloaded; it cannot protect the update that first installs it.

The update command depends on how you installed the kit. For the shared installer, run `npx skills@1.10.1 add gwpicard/ai-build-kit`. For the Claude Code plugin, update the marketplace and plugin with Claude's plugin commands. An installation through the [Agent Plugins format](https://github.com/gwpicard/ai-build-kit/blob/stable/docs/COMPATIBILITY.md#choose-one-installation-route) uses that agent's own plugin update command. After an update, start a new session or reload the plugin where supported, then run `/maintain` again to finish the update.

## Visit the project

Use `/maintain` after work outside the kit, before a handover or after time away. It checks the project records and changes to the hosting handover. [AI Host Kit](/ai-build-kit/host-kit/), which is in beta, checks the live service.

Monthly work falls due 30 days after the last monthly pass, and quarterly work 90 days after the last full pass or when you ask for a handover. You can ask for either at any time. `/maintain` records the date of each monthly and quarterly pass in `.ai-build-kit-maintenance`, so you can see when the project was last checked.

If a session stopped part-way through, start with `/what-now` to see what remains unfinished.

## Configuration

| What you want to change | Where it belongs |
|---|---|
| Project rules for the coding agent | `AGENTS.md` |
| Keys and passwords | Git-ignored files made from `.env.example`; live values belong in the host's settings |
| Risk record and accepted risks | The risk section of `masterplan.md`; see [project records and risk](/ai-build-kit/records/) |
| Hosting needs | `hosting/handover.json` |
| Commands the agent must not run | The "Dangerous actions" section of `AGENTS.md` and the coding agent's own settings |

## Retire a tool

Before retiring a tool, `/maintain` records who owns retirement, what data must be kept and how users will be told. Exporting live data, checking recovery, closing access and ending services or billing need the host. If you use AI Host Kit, `/check-live` reads evidence and `/change-live` handles supported recovery changes. Otherwise, check your host's console yourself; unsupported steps also stay with you there. Build Kit records the evidence and unfinished steps, and asks for approval before archiving the repository.

## What remains yours

You decide what the tool should do and whether a change is ready to merge. The code, records, accounts and service terms remain under your control. The kit does not host tools or keep project records for you.
