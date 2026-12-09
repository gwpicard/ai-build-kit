# Move an older tool to AI Host Kit

AI Host Kit is in beta. Build Kit prepares the application and its handover;
Host Kit owns steps that need the host's account, live secrets or live data.
With AI Host Kit 1.3.0 or later, `/setup-hosting` asks whether hosting already
exists, then sets up new hosting, wires up the existing hosting or plans a
move. Cleaning up or moving live hosting needs a separate approved plan. Its existing Coolify and Vercel-with-Supabase routes have
offline tests only, with no hosted trial. An app whose current
hosting puts changes live on merge can keep that arrangement without installing
Host Kit.

Start with Build Kit's `/maintain` in the project folder. Review the kit update and
accept the separate offer to draft the application's handover. The report explains
each answer and marks what needs review. Keep the Recipe line and existing
configuration until the move is verified. A valid handover describes requirements;
it does not prove that the new deployment works.

## Check whether the application can move

A tool can move directly only when its application already meets the portable
handover contract and the hosting recipe you choose in Host Kit supports its requirements.
Check the container build, web process, database migrations, restricted database
roles, health route, sign-in, private files and recovery requirements. Unknown
answers need review before deploying.

## Keep Supabase for data and sign-in

An older project founded with the Supabase-on-Coolify recipe can keep Supabase
for its database, sign-in and private files. In `/maintain`, explicitly choose
"keep Supabase" in the local answers file. The draft uses handover schema 1.2
and records which services Supabase supplies, the setting names the application
needs and the project's migration script. No code or data moves, and nothing
in Supabase changes. Previews stay off for this route.

Review the owner, recovery targets, region and sign-in redirect paths. A missing
Dockerfile, a missing `/api/health` route reporting the running commit, or an
unresolved choice between legacy and new key names remains a named gap.
A project without a container needs an application change before this route fits.
The [drafting reference](../.agents/skills/maintain/references/older-handover.md)
gives the local answer-file fields.

Migrations remain the project's job. The handover names `scripts/migrate.sh`;
Host Kit asks whether migrations have been applied rather than running them.
Supabase CLI 3 can send a bare `db push` to the local database rather than the
hosted project. Review the script's target and check that it selects the hosted
project before a supervised trial.

Backups and restore belong to Supabase. Host Kit records this as a named gap bound to the tool and handover
that the owner accepts with their words and date. Supabase Free has no backups
and pauses after seven days of low activity: `/maintain` gives one notice and
records the person's answer without refusing the draft.

This handover needs AI Host Kit 1.3.0 or later for schema 1.2 outside-service
support. Keep the existing hosting and services until the proposed deployment
has been verified.

## Move data off Supabase instead

The existing database-only route remains available. Supabase sign-in, Storage
and row rules using `auth.uid()` then need reviewed replacements. These row
rules decide which records each signed-in user may read; a new database needs
an equivalent identity and permission design, with tests that refuse the wrong
user. A data API client also needs a reviewed replacement or retained dependency.

Use `/shape` for those code and data changes, then `/implement` for each agreed
piece. Preserve existing accounts and permissions until their replacement has
been tried. Explain whether users need a new invitation or sign-in before
approving the transition. The remaining sections apply when data or hosting moves.

## Rehearse the data move

Make a backup of the existing database and private files. Restore to an isolated
copy first, then rehearse the reviewed export and import without changing the
live source. Transfer application tables and sequences, preserve identifiers and
relationships, and compare record counts and representative user tasks. Platform
account tables and policies need their own reviewed mapping; copying them does
not recreate the sign-in service.

Copy private files separately, with their ownership and metadata. Compare the
file inventory and test that the owner can read a recovered file while an outsider
cannot. Keep export files encrypted and outside the repository. Record the
rehearsal results and the remaining gaps in the project. Host Kit has no published
command that performs this older-project data conversion; the person and their
chosen database specialist carry out the reviewed transfer by hand.

## Verify before switching users

Use Host Kit's `/setup-hosting` to review the proposed deployment within the
installed release's supported routes, then `/go-live` only after reviewing its
proposed actions and checks. Use `/check-live` to read the running
revision, the health of the database and worker, and the status of the latest
backup. Check access yourself: sign in as a member and confirm that someone
outside the team is refused. Ask Host Kit's `/change-live` for a restore
rehearsal before you switch users. Keep the old host running until the new
deployment and restored data have been verified.

Agree a final write pause with users. Repeat the rehearsed transfer for the final
changes, compare the data again, and switch the address only after approval.
Record how to return users to the old host and how to reconcile any writes made
after the switch. Observe normal use before retiring anything. Keep the old
backup and export until the owner approves their retention and disposal plan.
