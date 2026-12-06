AI Host Kit owns /setup-hosting and is beta. Keep the older project's files and running services while reviewing its handover.

For Claude Code, run `claude plugin marketplace add gwpicard/ai-host-kit`, then `claude plugin install ai-host-kit@ai-host-kit --scope local`. Reload plugins or start a new session, then use `/ai-host-kit:setup-hosting`.

For the shared installer, inspect ownership with `npx skills@1.10.1 list --json`. If `setup-hosting` belongs to older Build Kit, compare it and preserve any edits. After approving removal, run `npx skills@1.10.1 remove setup-hosting` and check the list again. A Host Kit or locally maintained copy needs its own review. Then run `npx skills@1.10.1 add https://github.com/gwpicard/ai-host-kit/tree/stable --skill setup-hosting go-live check-live change-live host-fit`. Select the same project and coding agents, start a new session and use Host's `/setup-hosting`.
