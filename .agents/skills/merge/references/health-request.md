# Read tool health, logs, previews and releases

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

For recent logs, run `node <reader> prepare-logs . <minutes>` with a whole
number from 1 to 1440. Pass the exchange to the installed check-live skill's
`scripts/logs_request.py --project . --exchange <exchange> --place <place-record>
--deployment <verified-deployment-receipt>`. Run `node <reader> read-logs .
<exchange>` and report the requested window, withheld line counts and any
truncation. A passed log read can contain application failures. The kit
returns recognised event names, roles and timestamps. Private fields and
unstructured messages stay on the host.


## Preview a branch locally

Run `node <reader> prepare-preview . <branch> <full-commit> <true-or-false>`.
The last argument says whether the change carries a migration. Give the
exchange path to Host Kit's go-live skill. Run `scripts/local_preview.py
start --project . --exchange <exchange> --image <application-image-id>
--database-image <postgres-image-id>` with the Host Kit Python environment.
Both images must already be on the local Docker Engine. Host Kit checks the
application image against the committed Git archive. The recipe supports
tools whose only service is PostgreSQL, including a separate worker.

Run `node <reader> read-preview . <exchange>`. A passed result gives the
loopback address and the commit observed there. A failed migration or a
different running commit blocks the preview. Close the preview when the
branch closes or the check ends. Use `scripts/local_preview.py close
--project . --exchange <exchange>`. This removes its database and network.

## Check whether a release is held

Run `node <reader> prepare-release . <full-commit> <true-or-false>`. Pass
its exchange to Host Kit's `scripts/release_check.py --project . --exchange
<release-exchange> --preview <preview-exchange>`. Read the result with
`node <reader> read-release . <release-exchange>`. A held release exits 3.
Report its reason and keep the release pending. A successful preview checks an empty database. A release migration stays held
until Host Kit has rehearsed against a fresh copy of the live data. After a successful rehearsal, a held result with `awaiting-approval` still requires a separately approved live migration and deployment.

For a host that deploys on merge, a release without migrations can be
verified after the merge. Supply `--merged-pull-request <number>` to Host
Kit’s release check. Host Kit reads the merged default-branch commit and the
running tool. A passed result confirms the requested commit is healthy.
A failed or unavailable check leaves the release unverified.

For a private host with manual deployments, request the deployed commit
after its approved start. Supply `--verified-deployment <receipt> --place <place-record>`
to Host Kit’s release check. Host Kit reads the current web and worker image
and checks HTTPS health for the same commit, database and worker. Build
reports the image ID and receipt digest with the result. This check covers
releases without migrations.
