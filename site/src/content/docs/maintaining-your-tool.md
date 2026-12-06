---
title: Maintenance and retirement
description: Update the kit, review the project and retire a tool.
draft: false
---

AI Host Kit is beta.


## Update the kit

`/maintain` checks for a published kit update and asks before installing it. The update refreshes the kit's skills and leaves your application, records and project checks in place. Updating replaces installed skill files, so keep project-specific rules in `AGENTS.md` rather than editing a kit skill.

Before the first update from a version older than v1.2.6, save a project checkpoint and a separate copy of the installed skills, including any plugin cache outside the project. Compare those skills with the extracted release for your installed version before replacing anything: the [first-upgrade instructions](https://github.com/gwpicard/ai-build-kit/blob/stable/docs/COMPATIBILITY.md#first-upgrade-from-a-version-older-than-v126) give the command. Review every difference and decide which changes to keep. The automatic comparison becomes available after v1.2.6 is installed and reloaded; it cannot protect the update that first installs it.

The update command depends on how you installed the kit. For the shared installer, run `npx skills@1.10.1 add gwpicard/ai-build-kit`. For the Claude Code plugin, update the marketplace and plugin with Claude's plugin commands. An Agent Plugins installation uses that agent's plugin update command. After an update, start a new session or reload the plugin where supported, then run `/maintain` again to finish the update.

## Visit the project

Use `/maintain` after work outside the kit, before a handover or after time away. It checks the code and project records. [AI Host Kit](/ai-build-kit/host-kit/) checks the live service.

`/maintain` records the date of each monthly and quarterly pass in `.ai-build-kit-maintenance`, so you can see when the project was last checked.

If a session stopped part-way through, start with `/what-now` to see what remains unfinished.

## Configuration

| What you want to change | Where it belongs |
|---|---|
| Project rules for the coding agent | `AGENTS.md` |
| Keys and passwords | Git-ignored files made from `.env.example`; live values belong in the host's settings |
| Risk record and accepted risks | The risk section of `masterplan.md`; see [project records and risk](/ai-build-kit/records/) |
| Hosting needs | `hosting/handover.json` |
| Commands the agent must not run | The "Dangerous actions" section of `AGENTS.md` and the coding agent's own settings |

Use `/maintain` to update installed kit skills. A kit update replaces those files.

## End a tool

Before retiring a tool, `/maintain` prepares an export and reads it back, then helps you tell users. It takes access, credentials, data retention, scheduled jobs, webhooks, services, billing and repository archiving one step at a time. Before every step, it explains the effect and whether the step can be undone, then requires your approval naming that step. If you decline, it leaves that part running and listed as open.

## What remains yours

You decide what the tool should do and whether a change is ready to merge. The code, records, accounts and service terms remain under your control. The kit does not host tools or keep project records for you.
