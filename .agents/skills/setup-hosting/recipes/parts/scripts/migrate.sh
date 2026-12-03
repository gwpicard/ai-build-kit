#!/usr/bin/env sh
# migrate.sh: read, or apply, the migrations a hosted Supabase database lacks.
#
# Usage: migrate.sh [--apply] [<project ref>]
#
# An already-linked live project on CLI 3 can use its existing sign-in.
# Otherwise the script links the folder with `supabase link --project-ref`, then
# lists what a hosted dry run would change. With --apply it then runs the
# hosted push once. Without a reference it uses the project the
# folder is linked to. The database password comes from the file
# DB_PASSWORD_FILE names, read here and never printed.
#
# A reference other than the live one, LIVE_REF or the folder's link, is
# another project, such as a preview's. Its password comes from the file
# PREVIEW_DB_PASSWORD_FILE names, never the live one's, and the folder's link
# is put back as it was on exit.
#
# Applying a migration changes the live database, so the kit runs --apply on
# the live project only after approval naming it, except during a first
# launch, which the person asked for.
#
# Without --apply: exit 0 when nothing is waiting, 1 when a migration is
# waiting, 2 when the database could not be read, or its answer named no
# migration the script could read.
# With --apply: exit 0 when it applied what was waiting, or nothing was, 1
# when the push failed, 2 when it could not run.

set -u
here=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
. "$here/check-lib.sh"

apply=no
[ "${1:-}" = "--apply" ] && { apply=yes; shift; }
linked=$(cl_ref)
live=${LIVE_REF:-$linked}
ref=${1:-$linked}
[ -n "$ref" ] || cl_cannot "The kit does not know which database project this is, so the migrations could not be read."

command -v supabase >/dev/null 2>&1 ||
  cl_cannot "The Supabase CLI is not installed, so migrations could not run. Install Supabase CLI 2.x or 3.x."
version=$(supabase --version 2>/dev/null) || version=
[ -n "$version" ] || version=unreadable
printf '%s\n' "$version" | grep -Eq '^[0-9]+\.[0-9]+\.[0-9]+([+-][0-9A-Za-z.-]+)?$' ||
  cl_cannot "The Supabase CLI version is $version, so migrations could not run. Install Supabase CLI 2.x or 3.x."
case "$version" in
  2.[0-9]*.[0-9]*) target=--linked ;;
  3.[0-9]*.[0-9]*) target=--remote ;;
  *) cl_cannot "The Supabase CLI version is $version, so migrations could not run. Install Supabase CLI 2.x or 3.x." ;;
esac
out=$(mktemp)
saved=$(mktemp -d)
trap 'rm -f "$out"; rm -rf "$saved"' EXIT
if [ -n "$live" ] && [ "$ref" != "$live" ]; then
  [ -n "${PREVIEW_DB_PASSWORD_FILE:-}" ] ||
    cl_cannot "No password location is recorded for the database project $ref, and the live one's is never used for it, so the migrations could not be read."
  SUPABASE_DB_PASSWORD=
  DB_PASSWORD_FILE=$PREVIEW_DB_PASSWORD_FILE
  # Put the folder's link back as it was, whatever happens next.
  [ -d supabase/.temp ] && cp -R supabase/.temp "$saved/temp"
  trap 'rm -rf supabase/.temp; [ ! -d "$saved/temp" ] || cp -R "$saved/temp" supabase/.temp; rm -f "$out"; rm -rf "$saved"' EXIT
fi
# Only an actual CLI link authorises the passwordless path. cl_ref can also
# infer a project from its public URL, which does not establish a CLI link.
if [ "$target" = --remote ] && [ "$ref" = "$live" ] &&
   [ -z "${DB_PASSWORD_FILE:-}${SUPABASE_DB_PASSWORD:-}" ] &&
   [ -f supabase/.temp/project-ref ] && [ "$(cat supabase/.temp/project-ref)" = "$ref" ]; then
  case "$ref" in *[!a-z0-9]*) cl_cannot "The linked project reference is invalid." ;; esac
  target="--remote=$ref"
else
  cl_password
  case "$SUPABASE_DB_PASSWORD" in
    ''|*[[:space:]]*|supabase|supabase\ *|vercel|vercel\ *|curl|curl\ *|npm|npm\ *|npx|npx\ *|git|git\ *|psql|psql\ *|node|node\ *|bash|bash\ *|sh|sh\ *|echo|echo\ *|printf|printf\ *|export|export\ *|cat|cat\ *|rm|rm\ *|pwd|pwd\ *|ls|ls\ *)
      cl_cannot "the password file does not look like a password" ;;
  esac

  supabase link --project-ref "$ref" >"$out" 2>&1 ||
    cl_cannot "The folder could not be linked to the database project, so the migrations could not be read."
fi

# Some CLI versions update Vault alongside migrations unless asked to skip it.
# Keep the preview and the approved push scoped to the same operations.
set -- "$target"
supabase db push --help >"$out" 2>&1 ||
  cl_cannot "The kit could not read the migration options for the installed Supabase CLI."
if grep -Eq '^[[:space:]]*--skip-vault([[:space:]]|$)' "$out"; then
  set -- "$@" --skip-vault
fi
supabase db push "$@" --dry-run </dev/null >"$out" 2>&1 ||
  cl_cannot "The hosted database could not be read. Check the CLI sign-in or supply its protected database password file."
cat "$out" >&2
if grep -qi 'local database is up to date' "$out"; then
  cl_cannot "The dry run reported the local database, so migrations could not run on the hosted project."
fi
# The names after "Would push", read without the colour codes a terminal adds.
esc=$(printf '\033')
# CLI 3 also prints a JSON summary that repeats the list. Only the displayed
# migration rows belong here. Keep their order when reporting the planned push.
waiting=$(sed "s/$esc\\[[0-9;]*m//g" "$out" | awk '
  /[Ww]ould push/ { listing = 1; next }
  listing && /^[[:space:]]*(•[[:space:]]*)?[0-9]+_[^[:space:]]*\.sql[[:space:]]*$/ {
    sub(/^[[:space:]]*(•[[:space:]]*)?/, "")
    sub(/[[:space:]]+$/, "")
    print
  }' | paste -sd' ' -)
if [ -z "$waiting" ] && { grep -qi 'would push' "$out" || ! grep -qi 'up to date' "$out"; }; then
  cl_cannot "Supabase's answer named no migration the kit could read, so it cannot tell whether one is waiting."
fi

if [ "$apply" = no ]; then
  [ -z "$waiting" ] && cl_pass "The database has every migration main holds."
  cl_fail "The database lacks these migrations main holds: $waiting."
fi

[ -n "$waiting" ] || cl_pass "The database already had every migration main holds, so nothing was applied."
cl_approved
supabase db push "$@" --yes </dev/null >"$out" 2>&1 ||
  cl_fail "The migration command failed. Some changes may already be live. Run migrate.sh without --apply for this project to see which migrations are still waiting."
cat "$out" >&2
cl_pass "Applied these migrations to the database, once: $waiting."
