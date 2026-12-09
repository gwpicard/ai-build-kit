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
stay marked for review in the report, and no handover is saved.

## Keeping an existing Supabase service

A Supabase Recipe line or `supabase/` folder offers a choice: keep Supabase for
data and sign-in. The application can keep its existing hosting without AI Host
Kit, or use Host Kit to wire up or change that hosting. Nothing in Supabase changes. The first route covers older
projects with a Dockerfile and a commit-reporting `/api/health` route.

Choose it explicitly in the local answer file with `"route": "keep-supabase"`.
The existing database-only route remains available with `"route": "database-only"`
or no route field. Add a `supabase` object with reviewed `region`,
`sign_in_redirect_paths` and `plan` answers. When both key generations occur,
`key_names` must be `legacy` or `new`, after reviewing which the application uses.
The report names unresolved key choice, missing Dockerfile, missing health commit
and missing `scripts/migrate.sh` separately.

On the retained-service route, public Supabase names are build settings and
`SUPABASE_SECRET_KEY` or `SUPABASE_SERVICE_ROLE_KEY` is a runtime secret.
The handover records project-owned migrations through `scripts/migrate.sh`.
Auth, Storage and row rules using `auth.uid()` stay with Supabase; recognised
Storage, Cron and Queues use adds the corresponding outside-service capability.
Review the owner, recovery targets, redirect paths and region with the person.
Previews stay off. This handover needs AI Host Kit 1.3.0 or later for schema 1.2
outside-service support. The route has offline tests only, with no hosted trial.

For `"plan": "free"`, or a recorded Supabase Free plan, the report gives one
notice: Free has no backups and pauses after seven days of low activity.
It does not refuse the draft. Record the person's answer as `free_plan_answer`
inside `supabase`, with `date` in YYYY-MM-DD form and `words` containing their
answer. A supplied answer suppresses the warning. Applying a valid draft also
saves that answer in `hosting/handover-decisions.json`, without replacing a
changed decision record. Later drafts reuse the saved answer.

For a database-only move, unsupported authentication, identity functions or file
interfaces still need reviewed application and data changes through `/shape`.
Do not describe an unsupported service as a different sign-in provider.
Build Kit prepares the application handover; Host Kit owns work that needs the
existing host, live secrets or live data, through its `/setup-hosting` route.
