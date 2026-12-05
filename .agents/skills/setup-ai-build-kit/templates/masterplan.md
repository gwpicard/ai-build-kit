# Masterplan

Trued against: not yet checked

<!-- The saved code state last compared with this page. The agent follows
the `records` skill's `references/masterplan-changes.md`; the person
never has to read a hash. -->

<!-- What the tool is now. Present tense. Keep the core readable in roughly
one to two pages. Optional sections appear only when they carry real decisions.
Key terms and decided lines may carry an optional one-line "rests on" clause in
plain words, naming the evidence behind the decision. Follow the decision rules
in the `records` skill's `references/pieces.md`. -->

## Risk record

<!-- Rewritten only by re-running the fit check, which is the
`fit-check` skill. The agent reads this section first, every session. -->

Exposed:
Data:
Wrong answer:
Recovery:
Access: private
<!-- Who can get in. `private`: only invited people. `open address,
invitation only (decided YYYY-MM-DD)`: anyone can reach the address, and
sign-up stays closed. `public (decided YYYY-MM-DD)`: anyone can make an
account. Keep this audience consistent with the application's handover and
sign-in behaviour. -->

Risk areas: none
<!-- When the tool touches a risk area, replace `none` with one indented line
per area. Under each, add an indented `paths:` line and at most one `boundary:`
line. List every other top-level source folder on an indented `none:` line.
Update the map in the same save as a code move. -->
Accepted: none
Runs on its own: off
Recheck when:
Last checked:

## What it does, and for whom

## Key terms

<!-- Optional. Add only when two ordinary words could be confused. One name per
thing. No implementation terms. -->

## Who can see and do what

## What it connects to

<!-- A picture of this tool and everything outside it that it reaches: where it
keeps its own data, and each outside service. Nothing internal: no screens, no
parts of the code. Draw it as a mermaid flowchart, which GitHub shows as a
picture, label every line with what flows and which way, and use the names the
team already uses. For example:

```mermaid
flowchart LR
  tool[The tool] --> store[(Its own records)]
  tool -->|publishes confirmed bookings| calendar[Team calendar]
  signin[Sign-in] -->|who is allowed in| tool
```

Read it back at founding, so the team confirms the tool should reach each of
those. Update it whenever a piece adds, removes, or changes one of them. -->

## What data it holds, and where it comes from

## How it is used, step by step

## What correct looks like

<!-- The rules that must always hold, and what a right answer looks like
against work the team knows. -->

## What happens when it fails

<!-- User-facing errors, manual fallback, recovery owner, and any consequence
that changes the risk record. -->


## Out of scope

<!-- Said out loud, so nobody builds it by accident. -->
