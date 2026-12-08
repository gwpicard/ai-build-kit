---
name: evidence-run
description: "Gather fresh evidence before the tool is relied on: promised behaviour, failure, data and access, operations, review, and an honest report. Used by maintain and merge."
user-invocable: false
---

# The evidence run

Use at merge and at the quarterly maintenance visit. Findings come with fresh output; no claims from memory. Skip a section
below only when it genuinely doesn't apply to this tool, and say so rather
than leaving it silently blank.

## 1. Promised behaviour

For each main journey named in the masterplan: the evidence type used, the
command or user action taken, the expected result, the actual result, and a
pass or fail.

## 2. Failure behaviour

Test whichever of these are relevant: invalid input, a duplicate action,
unauthorised access, an external service failing, an action interrupted
partway, two people acting at once, a large or malformed input, a retry, and
an offline or unavailable dependency. Narrate each probe in plain words; a
line saying "I tried two people pressing save at once" teaches the habit of
expecting failure better than any instruction to have it.

## 3. Data and access

Where applicable: secrets absent from the repository and from anything sent
to the browser, permissions checked across more than one user, test and live
data kept separate, migrations tested on a throwaway database, and deletion
or export behaviour checked with synthetic records. Live data, backups and
restores need the host: point to AI Host Kit's `/change-live` if used, or the
person's own host console otherwise.

## 4. Operations

Check recorded service and billing ownership and the manual fallback.
Live alerts, health, logs and backup evidence need the host: point to AI Host
Kit's `/check-live` if used, or the person's own host console otherwise.
Rollback and recovery changes follow `/change-live` or that console. Report
the date, tool, commit and outcome of supplied evidence, and any gaps.

## 5. Review and flagged work

Independent review completed, its blocking findings resolved, any caution
condition completed, and the review's scope and limitations recorded rather
than implied.

Where a review names its reviewer, check that person did it. A substitute is a
gap, not a completed review, and it is recorded as one. Where a risk was
accepted instead, the risk record carries the `Accepted:` line, and the
launch report says plainly which review did not happen.

## 6. Report honesty

End with what passed, what failed, what was not checked at all, what
remains a human judgement rather than a proven fact, and whether anything the
risk record names still stands in the way of shipping this.
