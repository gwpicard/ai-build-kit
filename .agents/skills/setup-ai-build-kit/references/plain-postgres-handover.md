# Founding with the plain Postgres template

The [standard founding path](stand-up.md) copies the portable PostgreSQL
starter, including its handover schema and host-record reader, into a new web
project. Existing applications keep their own stack.

Run `node scripts/found-handover.mjs --questions` and ask each returned question
through clarify. Record the person's answers in the ignored setup notes. The
script owns the choices and field names. Recovery asks about recent work they
could lose and how long they could manage without the tool.

Once the masterplan exists, save those answers as a JSON object in an ignored
local file. Add the owner and tool name from the masterplan. Invited email is
the supported release route. Microsoft Entra and Google Workspace are
experimental and unverified against real company directories. For either
experimental choice, include `outside_refused_test` with the existing test's
path. Stop if the sign-in module has not supplied that test. Company access
still needs a real directory trial. Run
`node scripts/found-handover.mjs --answers <answer-file>`, then
`npm run handover:check`. The script writes the handover and generates the
masterplan's hosting section. Keep the answers until both checks pass.

The [handover schema](../../../../hosting/handover.schema.json) owns the
contract and requests. A standalone project receives that release file at
`hosting/handover.schema.json`; never maintain another schema in the template.

AI Host Kit owns `hosting/host-record.json`. The renderer reads it without changing it.
An absent record leaves the requirements visible. An invalid record names the fields
to correct and holds rendering and the project check.
