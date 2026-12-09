To use the Host Kit integration, Build Kit 2 needs AI Host Kit 1.2.0 or later.
The existing-hosting routes and [handovers that keep existing services](https://github.com/gwpicard/ai-build-kit/blob/stable/docs/MOVING-OLDER-TOOLS.md)
need AI Host Kit 1.3.0 or later. Those routes have offline tests only, with no hosted trial.
The host-record reader is pinned to the exact `v1.2.0` release; AI Host Kit 1.3.0
keeps that schema unchanged. AI Host Kit owns /setup-hosting and is beta. Keep
the older project's files and running services while reviewing its handover.

For Claude Code, run `claude plugin marketplace add gwpicard/ai-host-kit`, then `claude plugin install ai-host-kit@ai-host-kit --scope local`. Reload plugins or start a new session, then use `/ai-host-kit:setup-hosting`.

For the shared installer, inspect ownership with `npx skills@1.10.1 list --json`. If `setup-hosting` belongs to older Build Kit, compare it and preserve any edits. After approving removal, run `npx skills@1.10.1 remove setup-hosting` and check the list again. A Host Kit or locally maintained copy needs its own review. Then run `npx skills@1.10.1 add https://github.com/gwpicard/ai-host-kit/tree/stable --skill setup-hosting go-live check-live change-live host-fit live-requests`. Select the same project and coding agents, start a new session and use Host's `/setup-hosting`.
