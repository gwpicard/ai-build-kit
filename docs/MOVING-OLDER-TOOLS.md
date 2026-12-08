# Move an older tool to AI Host Kit

AI Host Kit is in beta, so its commands, file formats and hosting recipes may
change. Its tested route is private hosting on Coolify at Hetzner, with sign-in
by invited email. This guide prepares a new deployment while your existing host
keeps serving users. Host Kit cannot yet take over hosting that is already
running, and its `/setup-hosting` does not take over an older deployment.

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

An older Supabase database can hold ordinary PostgreSQL tables, but the application
may also rely on Supabase services. A Supabase data API client needs a reviewed
replacement or an explicitly retained service dependency. Supabase sign-in needs reviewed application
and user-account changes first. Row-level security policies, the Supabase rules that decide which rows each
signed-in user may read and that use `auth.uid()`, need an equivalent identity
and permission design on the new database, with tests that refuse the wrong user. Supabase Storage needs a supported private file interface, a file copy
and permission tests. The handover schema cannot describe Supabase sign-in or
Storage as they stand. Do not enter a different sign-in provider in the handover
just to make it pass validation.

Use `/shape` for those code and data changes, then `/implement` for each agreed
piece. Preserve existing accounts and permissions until their replacement has
been tried. A coding agent must explain the account transition, including whether
users need a new invitation or sign-in, before you approve it.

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

Use Host Kit's `/setup-hosting` for the new deployment, then `/go-live` only after
reviewing its proposed actions and checks. Use `/check-live` to read the running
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
