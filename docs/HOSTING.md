AI Build Kit records what the application needs in `hosting/handover.json`.
AI Host Kit chooses a hosting arrangement with the owner and records what it
can verify. The Build merge flow uses that record to explain whether a merge
can put a change live. The former Build command `/setup-hosting` belongs to
AI Host Kit. [AI Host Kit](https://github.com/gwpicard/ai-host-kit)

For an existing tool, keep the application, database, authentication settings,
storage and deployment configuration in place. Review the old Recipe line and
the application’s actual requirements before accepting a handover. Review the
new host record before changing deployment or access.

A project may still require its old `recipe-check` CI job. Add the new
`build-check` job, run both on the same pull request, then have the branch
administrator change the required check. Remove the old job after confirming
the updated protection accepts the new one.

Earlier Build releases retain the original recipes, licences and their dated
evidence. Use the version recorded by the project to read its own release.
[Build releases](https://github.com/gwpicard/ai-build-kit/releases)

To prepare an older application for a new deployment, follow the
[move guide](https://github.com/gwpicard/ai-build-kit/blob/stable/docs/MOVING-OLDER-TOOLS.md). AI Host Kit is beta. Adoption of existing
hosting remains deferred.
