# Read live tool health

Use the Build Kit merge skill's `scripts/request-result.cjs` with Node.
From the tool project, run `node <reader> prepare-health .`. To check a
particular running version, add its full commit as the last argument. Keep the
project-relative exchange path printed by this command.

Pass that path to the installed Host Kit check-live skill's
`scripts/health_request.py --project . --exchange <exchange>` using its
Python environment. It reads the recorded HTTPS health address and writes
the observation in the exchange.

Run `node <reader> read-health . <exchange>` in the same project. A usable
response reports the observed status, running commit and check time. Only
`status: passed` confirms healthy operation and exits zero. Failed health exits 1 and an
unavailable observation exits 2. Report a failed, unavailable,
expired or mismatched read before using it as evidence.

Each invocation has five minutes for a fresh read. Prepare another invocation
for a retry or later visit. Keep the local files together while the check is
under review; remove the exchange when its evidence is no longer needed.
