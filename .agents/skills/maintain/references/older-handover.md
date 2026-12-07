# Drafting an older application's handover

The normal update offer identifies an application without `hosting/handover.json`.
With approval, run `upgrade-check.py --apply handover` from this skill's scripts.
It calls `draft-handover.cjs` and reports each answer with its meaning and source.
A review-needed result is unfinished work, not a deployable handover.

The reader uses AGENTS.md, its Recipe line, masterplan.md, package.json, application
configuration and SQL migrations. It extracts environment names from declarations
in `src`. For additional names, use `hosting/environment-names.txt`, one name per
line, from application declarations or a names-only export. Never open environment files or export values.
The reader never opens `.env` files or reads process environment values.

Evidence of file storage, email or background jobs adds that capability to the
review questions. The report marks a capability as `not-found` when the inspected
records and source contain no recognised evidence of it.

Review every answer with the person. Save confirmed requirements in a local JSON
answer file using the handover's field names, without configuration values.
Run `node <installed maintain skill>/scripts/draft-handover.cjs --answers <file>`
to inspect the result, then add `--apply` after approval on the clean checkpoint.
The shared `handover:check` schema validator checks it before saving. It never
replaces an existing handover, including a locally edited one.

The schema cannot record an unknown required number or choice. Missing answers
stay marked for review in the report, and no handover is saved. An authentication
service outside the listed providers, row rules using an unsupported identity
function, or an unsupported file interface stops the move with the exact gap.
Shape the necessary application and data changes before trying again. Do not
change the cross-kit schema or describe an unsupported service as email sign-in.

This prepares a new deployment through AI Host Kit, which is beta. Adoption of
existing hosting remains deferred. Keep the current services running while
reviewing the application move.
