---
title: Live data and recovery
description: Understand what hosting checks do with live and local data.
draft: false
---

Live data is the information your tool holds once people use it. Build Kit never touches it. [AI Host Kit](/ai-build-kit/host-kit/), which is in beta, helps you deploy and run the tool with the hosting provider you choose.

Build Kit asks Host Kit for evidence through preview, health, logs or release requests. Preview and release requests name a commit. A health request may check an expected commit. A logs request covers a recent time window. Build Kit reports what came back, and keeps the reason for any result that was held, failed or unavailable.

Both kits start from the tool's `hosting/handover.json`, which says how much recent work you could lose and how long you could wait for a restore, and from the host record, `hosting/host-record.json`, which holds what Host Kit has verified. [Hosting and existing projects](/ai-build-kit/recipes/) explains both files.

## Restore check

A backup protects you only once a restore from it has been tried. The host record keeps the date of the last backup check and the last restore drill. If either is missing, treat recovery as unverified, not as passed. Host Kit's `/change-live` can rehearse a restore from a saved backup on your own computer and reports the recovered database row, the recovered file and the time taken. The rehearsal does not touch the live service and cannot show when a hosted backup ran. Recovering live data is a separate step that needs your approval.

## Previews

A preview shows a proposed change before you approve its merge. Host Kit owns a preview on the host, even when its database starts empty and it uses no live data. Build Kit asks for the preview and reads the answer; its request names the tool, branch and commit, and whether the change carries a database migration. Check which commit the preview served before you approve the change.

Build Kit checks migrations on a throwaway test database. For a change with a database migration and a recorded hosting target, the merge requires an isolated preview matching the branch and commit. That preview checks an empty database. A release that migrates the live database also needs Host Kit's rehearsal on a fresh copy of the live data. A failed or unavailable fresh-data rehearsal holds the release.

## Limits and service terms

The checks provide evidence about the tool, but do not establish that it is safe for every purpose. The kit cannot replace a professional developer or provide legal, medical, financial or security advice. You use the kit and its output at your own risk. The terms of the services you run the tool on, such as a host or database plan, are between you and those services. You are responsible for reading and following them.
