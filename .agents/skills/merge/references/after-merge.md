# After a merge

Read the validated host record for this tool. When deploys on merge is enabled,
tell the person the merge can put this commit live. Request health for the full
commit and report the returned status. When deployment is manual, report that
the code was merged and request the release separately. An absent, invalid or
unavailable record leaves deployment unverified.

Use `health-request.md` in this folder for the exchange. A held or failed
operation keeps its reason. Report a rollback question to AI Host Kit with the
expected commit and the evidence already collected.
