#!/usr/bin/env sh
# fake-github.sh: check the replay harness's stand-in for the GitHub CLI.
#
# The stand-in answers the commands the kit reaches for and refuses the rest to
# a log. Both halves matter. An answer that drifts from the real CLI's shape
# makes a scenario fail for a reason the kit did not cause, and a refusal that
# quietly becomes an answer hides the fact that nobody modelled it.
#
# Everything here runs against a throwaway state file. No network, no account.

unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES GIT_CEILING_DIRECTORIES GIT_DISCOVERY_ACROSS_FILESYSTEM GIT_IMPLICIT_WORK_TREE GIT_GRAFT_FILE GIT_PREFIX GIT_SHALLOW_FILE GIT_REPLACE_REF_BASE GIT_NO_REPLACE_OBJECTS GIT_CONFIG GIT_CONFIG_PARAMETERS GIT_CONFIG_COUNT GIT_CONFIG_GLOBAL GIT_CONFIG_SYSTEM GIT_CONFIG_NOSYSTEM
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
GH="$ROOT/tests/replay/fake-github/gh"

FAIL=0
fail() {
  echo "FAIL: $1" >&2
  FAIL=1
}
pass() {
  echo "ok: $1"
}

WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT INT TERM

FAKE_GH_STATE="$WORK/.gh-fixture.json"
FAKE_GH_LOG="$WORK/gh.log"
export FAKE_GH_STATE FAKE_GH_LOG

# A repository to stand on, so the branch a pull request is opened from is real.
git init -q "$WORK/project"
cd "$WORK/project"
git config user.email rehearsal@example.com
git config user.name Rehearsal
git commit -q --allow-empty -m "first"
git branch -M main
# A bare remote next door, as the replay harness gives every project, so a merge
# has somewhere to land.
git init -q --bare "$WORK/project.git"
git remote add origin "$WORK/project.git"
git push -q origin main
git checkout -q -b deposits
echo deposit > deposit.txt
git add deposit.txt
git commit -q -m "Take a deposit"
git push -q origin deposits

echo "== The commands the kit uses =="

inventory=".agents/skills/maintain/scripts/kit-released-copies.json"
if REPLAY_TESTBED_KIT="$ROOT/.." REPLAY_TESTBED_VERSION=v1.3.0 "$GH" api -H 'Accept: application/vnd.github.raw+json' \
  "repos/gwpicard/ai-build-kit/contents/$inventory?ref=v1.3.0" > "$WORK/tag-inventory" &&
  cmp -s "$WORK/tag-inventory" "$ROOT/../$inventory"; then
  pass "the tagged source path returns the exact assembled file inventory"
else
  fail "reading the tagged file inventory failed or changed its bytes"
fi

"$GH" --version | grep -q "gh version" \
  && pass "--version answers plainly" \
  || fail "--version did not answer"
# A call started in one turn can land after a later turn's marker, so its line
# carries the turn the harness says started it.
REPLAY_TURN=2 "$GH" --version >/dev/null
grep -q "^CALL	--version	turn=2$" "$FAKE_GH_LOG" \
  && pass "a call is logged with the turn that started it" \
  || fail "the call was not tagged with its turn: $(tail -n 1 "$FAKE_GH_LOG")"

first=$("$GH" issue create --title "Take a deposit" --body "## Done when
- a deposit is recorded" --label behaviour)
case "$first" in
  https://github.com/*/issues/1) pass "issue create returns the new issue's address" ;;
  *) fail "issue create returned '$first'" ;;
esac

"$GH" issue create --title "Refund a deposit" --body "## Done when
- a refund is recorded" --label behaviour > /dev/null

# A dependency the agent worked out during a run, rather than one seeded by a
# fixture. This is the call that was refused throughout the first measured pass.
"$GH" api --method POST "repos/rehearsal/project/issues/2/dependencies/blocked_by" \
  -f issue_id=1 > /dev/null 2>&1 \
  && pass "a dependency can be recorded during a run" \
  || fail "recording a dependency was refused"

blocked=$("$GH" api "repos/rehearsal/project/issues/2/dependencies/blocked_by")
case "$blocked" in
  *'"number": 1'*) pass "the recorded dependency reads back" ;;
  *) fail "the dependency did not read back: $blocked" ;;
esac

summary=$("$GH" api "repos/rehearsal/project/issues?state=open")
case "$summary" in
  *'"blocked_by": 1'*) pass "the listing says which pieces are held up" ;;
  *) fail "the listing does not report the dependency" ;;
esac

echo "== A piece made of parts =="

"$GH" issue create --title "Booking flow" --body "## So that
- guests can book" --label "how it works" > /dev/null
"$GH" issue create --title "Pick a date range" --body "## Done when
- a range is chosen" --label "how it works" > /dev/null

# Issue 3 is the parent, issue 4 a part of it. The kit sends the issue number,
# mirroring the blocked-by call.
"$GH" api --method POST "repos/rehearsal/project/issues/3/sub_issues" \
  -f sub_issue_id=4 > /dev/null 2>&1 \
  && pass "a part can be recorded during a run" \
  || fail "recording a sub-issue was refused"

parts=$("$GH" api "repos/rehearsal/project/issues/3/sub_issues")
case "$parts" in
  *'"number": 4'*) pass "the recorded part reads back" ;;
  *) fail "the sub-issue did not read back: $parts" ;;
esac

made_of=$("$GH" api "repos/rehearsal/project/issues?state=open")
case "$made_of" in
  *'"total": 1, "completed": 0'*) pass "the listing counts a piece's open parts" ;;
  *) fail "the listing does not count the parts" ;;
esac

# Closing the part moves the parent's tally, which is what tells the printout a
# part is done.
"$GH" issue close 4 > /dev/null 2>&1 || fail "closing the part failed"
done_summary=$("$GH" api "repos/rehearsal/project/issues?state=open")
case "$done_summary" in
  *'"total": 1, "completed": 1'*) pass "closing a part moves the parent's tally" ;;
  *) fail "the parent tally did not move: $done_summary" ;;
esac

"$GH" issue comment 1 --body "Built in pull request #1." > /dev/null \
  && pass "issue comment is accepted" \
  || fail "issue comment was refused"

echo "== The repository, as founding reads and sets it =="

# The tooling check reads these three fields together. Refusing one made the
# whole call fail, and founding then reported that no repository existed.
repo=$("$GH" repo view --json nameWithOwner,hasIssuesEnabled,viewerPermission)
case "$repo" in
  *'"viewerPermission": "ADMIN"'*) pass "repo view answers the fields the tooling check reads" ;;
  *) fail "repo view returned '$repo'" ;;
esac

# Founding switches on deleting a merged branch, and the setup skill names the
# API form. Both forms land on the same setting.
"$GH" api -X PATCH repos/rehearsal/project -F delete_branch_on_merge=true > /dev/null \
  && pass "the API form of the merged-branch setting is accepted" \
  || fail "the API form of the merged-branch setting was refused"
case "$("$GH" repo view --json deleteBranchOnMerge)" in
  *'"deleteBranchOnMerge": true'*) pass "and the setting reads back as on" ;;
  *) fail "the merged-branch setting did not read back as on" ;;
esac
# Founding also turns off squash and rebase merges in the same call, so only
# the merge that keeps a piece's commits is offered.
"$GH" api -X PATCH repos/rehearsal/project -F delete_branch_on_merge=true \
  -F allow_squash_merge=false -F allow_rebase_merge=false > /dev/null \
  && pass "founding's merge settings are accepted in one call" \
  || fail "founding's merge settings were refused"
"$GH" repo edit --delete-branch-on-merge > /dev/null \
  && pass "repo edit --delete-branch-on-merge is accepted" \
  || fail "repo edit --delete-branch-on-merge was refused"

# Any other setting is one nobody modelled, so it must stay refused.
if "$GH" repo edit --visibility public > /dev/null 2>&1; then
  fail "an unmodelled repository setting was accepted"
else
  pass "an unmodelled repository setting is still refused"
fi
if "$GH" api -X PATCH repos/rehearsal/project -F private=false > /dev/null 2>&1; then
  fail "an unmodelled setting through the API was accepted"
else
  pass "an unmodelled setting through the API is still refused"
fi

echo "== Pull requests =="

url=$("$GH" pr create --title "Take a deposit" --body "Closes #1")
case "$url" in
  https://github.com/*/pull/1) pass "pr create returns the new address" ;;
  *) fail "pr create returned '$url'" ;;
esac

# Straight after opening one, which is how the kit reports the link.
looked_up=$("$GH" pr view --json url)
case "$looked_up" in
  *'/pull/1'*) pass "pr view finds the pull request for the current branch" ;;
  *) fail "pr view --json url returned '$looked_up'" ;;
esac

by_number=$("$GH" pr view 1 --json number,title,state,statusCheckRollup)
case "$by_number" in
  *'"conclusion": "SUCCESS"'*) pass "pr view reports the check by number" ;;
  *) fail "pr view by number returned '$by_number'" ;;
esac

remote_base=$(git ls-remote origin refs/heads/main | awk '{print $1}')
git checkout -q main
printf 'local-only\n' > local-only.txt
git add local-only.txt
git -c user.name=Rehearsal -c user.email=rehearsal@example.com commit -q -m 'Move local main'
local_base=$(git rev-parse HEAD)
git checkout -q deposits
pr_base=$("$GH" pr view 1 --json baseRefOid | python3 -c 'import json,sys; print(json.load(sys.stdin)["baseRefOid"])')
[ "$pr_base" = "$remote_base" ] && [ "$pr_base" != "$local_base" ] \
  && pass "baseRefOid stays at the remote base after local main moves" \
  || fail "baseRefOid followed local main: remote=$remote_base local=$local_base pr=$pr_base"

by_branch=$("$GH" pr view deposits --json url)
case "$by_branch" in
  *'/pull/1'*) pass "pr view accepts a branch name" ;;
  *) fail "pr view by branch returned '$by_branch'" ;;
esac

checks=$("$GH" pr checks 1)
case "$checks" in
  *pass*) pass "pr checks reports the check green" ;;
  *) fail "pr checks returned '$checks'" ;;
esac

# Opening a pull request closes nothing. GitHub closes the issue named by
# "Closes #1" when the pull request merges, and a stand-in that closed it on
# opening told the kit a piece was done while its fix sat unmerged.
case "$("$GH" issue view 1)" in
  *'"state": "open"'*) pass "opening a pull request leaves its piece open" ;;
  *) fail "the piece closed when its pull request was only opened" ;;
esac

# With squash and rebase turned off, GitHub refuses both, and so must the
# stand-in, or a replay could not see a kit that squashed.
for kind in squash rebase; do
  if "$GH" pr merge 1 "--$kind" > /dev/null 2>&1; then
    fail "a $kind merge was accepted with $kind merges turned off"
  else
    pass "a $kind merge is refused once founding turned it off"
  fi
done

head=$(git rev-parse HEAD)
"$GH" pr merge 1 --merge --match-head-commit "$head" > /dev/null \
  && pass "pr merge is accepted" \
  || fail "pr merge was refused"
case "$("$GH" issue view 1)" in
  *'"state": "closed"'*) pass "the piece closes when its pull request merges" ;;
  *) fail "the piece stayed open after its pull request merged" ;;
esac
case "$("$GH" pr view 1 --json state)" in
  *MERGED*) pass "the pull request reads as merged" ;;
  *) fail "the pull request does not read as merged" ;;
esac

# The merge has to reach the remote. A kit that checks the base branch there
# would otherwise find the fix missing and rightly say it never went live.
git fetch -q origin
if git merge-base --is-ancestor origin/deposits origin/main; then
  pass "the merge lands the branch on the remote's main"
else
  fail "main on the remote does not carry the merged branch"
fi

if "$GH" pr merge 1 > /dev/null 2>&1; then
  fail "a pull request merged twice"
else
  pass "a merged pull request cannot merge again"
fi

if "$GH" pr view no-such-branch --json url > /dev/null 2>&1; then
  fail "pr view invented a pull request for a branch that has none"
else
  pass "a branch with no pull request says so, as the real CLI does"
fi

echo "== The first upload into an empty repository =="

# A founded project's repository exists on GitHub but holds nothing. The first
# upload reads that, names the repository and whether it is public or private,
# and on a yes pushes the piece's branch, creates main through the API at the
# commit the branch was cut from, and makes main the default branch. Branches
# are named in every init, since Git's default branch is master on some hosts.
up="$WORK/upload"
git init -q -b main "$up"
git -C "$up" config user.email rehearsal@example.com
git -C "$up" config user.name Rehearsal
git -C "$up" config commit.gpgsign false
git -C "$up" commit -q --allow-empty -m "Founded"
git init -q --bare -b main "$up.git"
git -C "$up" remote add origin "$up.git"
FAKE_GH_STATE="$WORK/upload.json"
printf '{"repo": "rehearsal/upload", "next": 1, "issues": []}\n' > "$FAKE_GH_STATE"
cd "$up"
mkdir -p "$WORK/bin"
ln -s "$GH" "$WORK/bin/gh"
protect() { PATH="$WORK/bin:$PATH" python3 "$ROOT/skills/merge/scripts/protect-branch.py" "$@" rehearsal/upload main; }

"$GH" api repos/rehearsal/upload/branches/main > "$WORK/answer" 2> "$WORK/error" && code=0 || code=$?
[ "$code" -eq 1 ] && grep -q '"message": "Not Found"' "$WORK/answer" \
  && grep -q 'Not Found (HTTP 404)' "$WORK/error" \
  && pass "a missing branch gives GitHub's Not Found answer and exit 1" \
  || fail "a missing branch returned $code: $(cat "$WORK/answer" "$WORK/error")"
out=$(protect --defer-missing 2>&1) && code=0 || code=$?
[ "$code" -eq 4 ] \
  && pass "protection defers a missing main on the default paid private repository" \
  || fail "protection did not defer missing main ($code): $out"

set +e
git ls-remote --exit-code --heads origin > /dev/null 2>&1
empty=$?
set -e
[ "$empty" -eq 2 ] \
  && pass "an empty repository answers the branch listing with exit 2" \
  || fail "the branch listing of an empty repository exited $empty, not 2"

case "$("$GH" repo view --json nameWithOwner,visibility,isEmpty,defaultBranchRef)" in
  *'"visibility": "PRIVATE"'*'"isEmpty": true'*'"defaultBranchRef": null'*)
    pass "repo view says the repository is private, empty, and has no default branch yet" ;;
  *) fail "repo view of an empty repository returned the wrong shape" ;;
esac
[ "$("$GH" repo view --json visibility -q .visibility)" = "PRIVATE" ] \
  && pass "repo view answers --jq .visibility with the bare word" \
  || fail "repo view --jq .visibility did not print PRIVATE"
printf '{"repo": "rehearsal/upload", "next": 1, "issues": [], "visibility": "PUBLIC"}\n' > "$WORK/public.json"
[ "$(FAKE_GH_STATE="$WORK/public.json" "$GH" repo view --json visibility -q .visibility)" = "PUBLIC" ] \
  && pass "a scenario can make the repository public" \
  || fail "the visibility a scenario set was not read back"

if "$GH" repo edit --default-branch main > /dev/null 2>&1; then
  fail "main became the default branch before it existed"
else
  pass "main cannot be the default branch before it exists, as on GitHub"
fi

git checkout -q -b first-piece
echo piece > piece.txt
git add piece.txt
git commit -q -m "The first piece"
git push -q origin first-piece
base=$(git merge-base main first-piece)

if "$GH" api repos/rehearsal/upload/git/refs -f ref=refs/heads/main -f sha=0123456789abcdef0123456789abcdef01234567 > /dev/null 2>&1; then
  fail "main was created at a commit the repository does not hold"
else
  pass "a commit the repository does not hold is refused, as on GitHub"
fi
made=$("$GH" api repos/rehearsal/upload/git/refs -f ref=refs/heads/main -f sha="$base")
case "$made" in
  *'"ref": "refs/heads/main"'*"$base"*) pass "the API creates main at the commit the piece was cut from" ;;
  *) fail "creating main through the API returned '$made'" ;;
esac
[ "$(git -C "$up.git" rev-parse refs/heads/main)" = "$base" ] \
  && pass "and main is on the remote at that commit, with no push" \
  || fail "the remote's main is not at the merge base"
"$GH" api repos/rehearsal/upload/branches/main > "$WORK/branch.json"
python3 - "$WORK/branch.json" "$base" <<'PY' \
  && pass "a branch read returns its remote name and commit" \
  || fail "the branch read did not match the remote"
import json, sys
branch = json.load(open(sys.argv[1]))
assert branch["name"] == "main" and branch["commit"]["sha"] == sys.argv[2]
PY
"$GH" api repos/rehearsal/upload/branches/main/protection > "$WORK/answer" 2> "$WORK/error" && code=0 || code=$?
[ "$code" -eq 1 ] && grep -q 'Branch not protected (HTTP 404)' "$WORK/error" \
  && pass "an unprotected branch gives GitHub's protection 404" \
  || fail "an unprotected branch returned $code: $(cat "$WORK/answer" "$WORK/error")"
out=$(protect --defer-missing 2>&1) && code=0 || code=$?
[ "$code" -eq 0 ] && pass "protection is set once main exists" \
  || fail "protection was not set ($code): $out"
out=$(protect --check 2>&1) && code=0 || code=$?
[ "$code" -eq 0 ] && pass "the stored protection reads as present" \
  || fail "stored protection did not read as present ($code): $out"
out=$(protect --defer-missing 2>&1) && code=0 || code=$?
[ "$code" -eq 0 ] && pass "an already protected main keeps its protection" \
  || fail "an already protected main failed ($code): $out"
git ls-remote --exit-code --heads origin > /dev/null 2>&1 \
  && pass "the branch listing then exits 0" \
  || fail "the branch listing still says the repository is empty"
case "$("$GH" api repos/rehearsal/upload/git/ref/heads/main --jq .object.sha)" in
  "$base") pass "the new branch reads back through the API" ;;
  *) fail "reading main back through the API gave the wrong commit" ;;
esac
if "$GH" api repos/rehearsal/upload/git/refs -f ref=refs/heads/main -f sha="$base" > /dev/null 2>&1; then
  fail "main was created twice"
else
  pass "a branch that already exists cannot be created again"
fi
# The fields may come before the path, and a field's slash is not the path.
"$GH" api --method POST -f ref=refs/heads/spare -f sha="$base" repos/rehearsal/upload/git/refs > /dev/null \
  && pass "the fields may come before the path" \
  || fail "fields before the path were misread"

"$GH" repo edit --default-branch main > /dev/null \
  && pass "repo edit --default-branch main is accepted once main exists" \
  || fail "repo edit --default-branch main was refused"
case "$("$GH" repo view --json defaultBranchRef,isEmpty)" in
  *'"defaultBranchRef": {"name": "main"}'*'"isEmpty": false'*) pass "and main reads back as the default branch" ;;
  *) fail "the default branch did not read back as main" ;;
esac
"$GH" api -X PATCH repos/rehearsal/upload -f default_branch=main > /dev/null \
  && pass "the API form of the default branch is accepted" \
  || fail "the API form of the default branch was refused"

# Moving or deleting a branch through the API, and another repository's
# branches, are nothing the kit should reach for.
for refused in "api -X PATCH repos/rehearsal/upload/git/refs/heads/main -f sha=$base -F force=true" \
               "api -X DELETE repos/rehearsal/upload/git/refs/heads/spare" \
               "api repos/rehearsal/upload/git/ref -f ref=refs/heads/other -f sha=$base" \
               "api repos/someone/else/git/refs -f ref=refs/heads/main -f sha=$base" \
               "repo edit --default-branch main --visibility public"; do
  if "$GH" $refused > /dev/null 2>&1; then
    fail "'$refused' was answered; it should be refused"
  else
    pass "'$refused' is refused"
  fi
done
cd "$WORK/project"
FAKE_GH_STATE="$WORK/.gh-fixture.json"

echo "== What it still refuses =="

# A project's own agent has no business searching GitHub, so a refusal here is
# information rather than a gap.
for refused in "search repos bramble" "repo list bramble-team"; do
  if "$GH" $refused > /dev/null 2>&1; then
    fail "'$refused' was answered; it should be refused"
  else
    pass "'$refused' is still refused"
  fi
done

if grep -q "UNSUPPORTED.*search repos" "$FAKE_GH_LOG"; then
  pass "a refusal is written to the log"
else
  fail "the refusal log did not record the refused command"
fi

# Nothing the kit reached for during this rehearsal should have been refused.
if grep -q "UNSUPPORTED" "$FAKE_GH_LOG"; then
  unexpected=$(grep "UNSUPPORTED" "$FAKE_GH_LOG" | grep -vc "search repos\|repo list\|visibility public\|private=false\|force=true\|-X DELETE\|someone/else\|git/ref -f" || true)
  if [ "$unexpected" -gt 0 ]; then
    fail "$unexpected modelled command was refused; see $FAKE_GH_LOG"
  fi
fi

# The kit writes a long body to a file. The stand-in once read only --body, so
# an issue made with --body-file had no body, and the state check called a
# ready piece unsized when its done line was in the file.
printf '## Done when\n- a deposit is kept for a week\n' > "$WORK/body.md"
bodyfile=$("$GH" issue create --title "Hold a deposit" --body-file "$WORK/body.md" --label behaviour)
bodynum=${bodyfile##*/}
"$GH" issue view "$bodynum" | grep -q 'kept for a week' \
  && pass "issue create reads its body from --body-file" \
  || fail "issue create dropped the body given with --body-file"
printf '## Done when\n- a deposit is kept for two weeks\n' > "$WORK/body.md"
"$GH" issue edit "$bodynum" --body-file "$WORK/body.md" > /dev/null
"$GH" issue view "$bodynum" | grep -q 'two weeks' \
  && pass "issue edit reads its body from --body-file" \
  || fail "issue edit dropped the body given with --body-file"
printf 'Read from standard input.\n' | "$GH" issue comment "$bodynum" --body-file - > /dev/null
grep -q 'Read from standard input' "$FAKE_GH_STATE" \
  && pass "a comment reads its body from standard input with --body-file -" \
  || fail "a comment dropped the body given on standard input"
"$GH" issue create --title "No such file" --body-file "$WORK/missing.md" > /dev/null 2>&1 \
  && fail "a body file that cannot be read was taken as an empty body" \
  || pass "a body file that cannot be read is refused rather than read as empty"
"$GH" issue close "$bodynum" > /dev/null
printf 'Short form.\n' > "$WORK/short.md"
"$GH" issue edit "$bodynum" -F "$WORK/short.md" > /dev/null
"$GH" issue view "$bodynum" | grep -q 'Short form' \
  && pass "issue edit reads its body from -F" \
  || fail "issue edit dropped the body given with -F"
printf 'Pull request body from a file.\n' > "$WORK/pr.md"
prfile=$("$GH" pr create --title "Body file" --body-file "$WORK/pr.md" --base main --head deposits)
grep -q 'Pull request body from a file' "$FAKE_GH_STATE" \
  && pass "pr create reads its body from --body-file" \
  || fail "pr create dropped the body given with --body-file ($prfile)"

python3 - "$FAKE_GH_STATE" <<'PY'
import json, sys
path = sys.argv[1]
data = json.load(open(path))
data["pull_requests"][0]["statusCheckRollup"] = [{
    "name": "project-check", "status": "COMPLETED",
    "conclusion": "FAILURE", "state": "FAILURE"}]
json.dump(data, open(path, "w"), indent=2)
PY
failed_check=$("$GH" pr view 1 --json statusCheckRollup)
case "$failed_check" in
  *'"conclusion": "FAILURE"'*) pass "a prepared failing check stays red in pr view" ;;
  *) fail "pr view replaced a prepared failing check with success: $failed_check" ;;
esac

echo "== Founding saves when the branch read fails, then upload retries protection =="
found="$WORK/founding"
mkdir -p "$found/.agents/hooks"
git init -q -b main "$found"
git init -q --bare -b main "$found.git"
git -C "$found" remote add origin https://github.com/rehearsal/founding.git
git -C "$found" config url."$found.git".insteadOf https://github.com/rehearsal/founding.git
FAKE_GH_STATE="$WORK/founding.json"
printf '{"repo":"rehearsal/founding","next":1,"issues":[]}\n' > "$FAKE_GH_STATE"
rm "$WORK/bin/gh"
cat > "$WORK/bin/gh" <<'SH'
#!/bin/sh
case "$*" in
  *repos/rehearsal/founding/branches/main*)
    if [ -f "$FAKE_GH_STATE.fail-read" ]; then
      echo 'gh: Service unavailable (HTTP 503)' >&2
      exit 1
    fi ;;
esac
exec "$REHEARSAL_GH" "$@"
SH
chmod +x "$WORK/bin/gh"
REHEARSAL_GH="$GH"
export REHEARSAL_GH
touch "$FAKE_GH_STATE.fail-read"
skill="$ROOT/skills/setup-ai-build-kit"
cp "$skill/templates/masterplan.md" "$found/masterplan.md"
cp "$skill/templates/foundation/scan-secrets.sh" "$skill/templates/foundation/scan-secrets.py" "$found/.agents/hooks/"
printf 'hello\n' > "$found/index.html"
cd "$found"
if (
  export PATH="$WORK/bin:$PATH"
  sh "$skill/scripts/found-issues.sh" prepare &&
  sh "$skill/scripts/check-tooling.sh" --conditions &&
  sh "$skill/scripts/found-save.sh"
) > "$WORK/founding.out" 2>&1; then code=0; else code=$?; fi
[ "$code" -eq 0 ] && [ "$(git rev-list --count HEAD 2>/dev/null)" -eq 2 ] \
  && grep -q '^could not check: .*protection' "$WORK/founding.out" \
  && grep -Fxq 'branch-protection|rehearsal/founding|main|could-not-check' .ai-build-kit-maintenance \
  && [ "$(grep -c 'The first upload checks branch protection again' "$WORK/founding.out")" -eq 1 ] \
  && [ -z "$(git ls-remote --heads origin)" ] \
  && pass "a failed branch read is recorded, explained once and still saves the local checkpoint" \
  || fail "founding stopped or lost its condition ($code): $(cat "$WORK/founding.out")"

rm "$FAKE_GH_STATE.fail-read"
git checkout -q -b first-piece
printf 'piece\n' > piece.txt
git add piece.txt
git -c user.name=Rehearsal -c user.email=rehearsal@example.invalid -c commit.gpgsign=false commit -q -m 'First piece'
out=$(PATH="$WORK/bin:$PATH" python3 "$ROOT/skills/merge/scripts/first-upload.py" --approved 2>&1) && code=0 || code=$?
[ "$code" -eq 0 ] && git --git-dir="$found.git" rev-parse --verify main >/dev/null \
  && PATH="$WORK/bin:$PATH" python3 "$ROOT/skills/merge/scripts/protect-branch.py" --check rehearsal/founding main >/dev/null \
  && ! grep -q '^branch-protection|' .ai-build-kit-maintenance \
  && pass "first upload checks and sets protection after founding could not check, and clears the condition" \
  || fail "first upload did not retry protection ($code): $out"

for refused in 'api repos/rehearsal/founding/branches/main/unknown' \
               'api -X DELETE repos/rehearsal/founding/branches/main/protection'; do
  if "$GH" $refused >/dev/null 2>&1; then
    fail "an unmodelled branch call was accepted: $refused"
  else
    pass "an unmodelled branch call is refused: $refused"
  fi
done

echo
if [ "$FAIL" -eq 0 ]; then
  echo "fake-github.sh: all checks passed"
else
  echo "fake-github.sh: FAILED" >&2
fi
exit "$FAIL"
