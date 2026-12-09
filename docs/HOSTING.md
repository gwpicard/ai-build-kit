AI Build Kit builds and maintains the application. Its companion,
[AI Host Kit](https://gwpicard.github.io/ai-build-kit/host-kit/), helps you
choose where the application runs, puts it live in accounts you or your
organisation control, and helps you look after it there. Host Kit is in beta,
so its commands, file formats and hosting recipes may change. To use the Host
Kit integration, Build Kit 2 needs AI Host Kit 1.2.0 or later.
The keep-Supabase route and the existing-hosting routes need AI Host Kit 1.3.0
or later. Those routes have offline tests only, with no hosted trial.

## How the two kits share hosting

The [ownership table](https://github.com/gwpicard/ai-build-kit/blob/stable/docs/PHILOSOPHY.md#where-build-kit-stops-and-host-kit-starts)
sets the boundary between the kits. Existing hosting, including deployment on
merge, keeps working without Host Kit.

The two kits pass information through two files in the project.

- The handover, `hosting/handover.json`, is written by Build Kit. It describes
  what the application needs in order to run: its processes, the names of the
  settings it reads (never their values), its database, how people sign in,
  who may reach it, and how much recent work and how many hours without the
  tool the team can accept.
- The host record, `hosting/host-record.json`, is written by Host Kit. It
  records what Host Kit has verified: the live address, whether merging a
  change deploys it, the earlier releases it can return to, the dates of the
  last backup check and restore drill, and the gaps that remain open.

When you are asked to approve a merge, Build Kit reads the host record and
reports whether the merge will put the change live. If the record is missing
or invalid, it reports that deployment is unverified.

The `/setup-hosting` command belonged to Build Kit in earlier releases. It now
belongs to Host Kit.

## Projects that began with an earlier release

Keep the application, database, sign-in settings, file storage and deployment
configuration where they are. Earlier releases recorded the hosting choice on a
Recipe line in the project's `AGENTS.md`. A recipe was the fixed pairing of
technology and host that those releases supported. Before you accept a handover
drafted for an older project, compare it with the Recipe line and with what the
application actually needs. Review the new host record before changing
deployment or access.

An older project may require a GitHub check called `recipe-check` before a
merge. The current starter names its check `build-check`. To change over, add
the `build-check` job and run both on the same pull request. Then ask whoever
administers the repository to make `build-check` the required check. Remove the
old job only after confirming that the updated protection accepts the new one.

Earlier releases keep the original recipes, their licences and their dated
evidence. Use the version your project records to find its own release among
the [AI Build Kit releases](https://github.com/gwpicard/ai-build-kit/releases).

## Moving an older application

To prepare an older application for a new deployment while the existing one
keeps serving users, follow the
[move guide](https://github.com/gwpicard/ai-build-kit/blob/stable/docs/MOVING-OLDER-TOOLS.md).
Host Kit owns existing hosting. With AI Host Kit 1.3.0 or later, `/setup-hosting`
wires it up or plans a move; cleaning up or moving it needs a separate approved plan. A project can keep its current hosting without Host Kit.
The move guide also covers handover schema 1.2 for retaining Supabase services
and the Host Kit reader support it requires.
