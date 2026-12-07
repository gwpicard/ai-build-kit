#!/usr/bin/env sh
# use-starter.sh: copy the portable Postgres starter without replacing project files.

set -eu

SKILL_ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd -P) || exit 2
[ "$#" -le 1 ] || {
  echo "could not run: usage: use-starter.sh [project-folder]" >&2
  exit 2
}
command -v python3 >/dev/null 2>&1 || {
  echo "could not run: python3 is required to copy the starter safely" >&2
  exit 2
}
python3 - "$SKILL_ROOT" "$@" <<'PY'
import os
import shutil
import sys

def stop(message, code=2):
    print(message, file=sys.stderr)
    raise SystemExit(code)

skill = os.path.realpath(sys.argv[1])
embedded = os.path.join(skill, "templates", "nextjs-postgres")
repository = os.path.abspath(os.path.join(skill, "..", "..", ".."))
starter = embedded if os.path.isdir(embedded) else os.path.join(repository, "templates", "nextjs-postgres")
if not os.path.isdir(starter) or os.path.islink(starter):
    stop("could not run: the portable starter is missing from this installation")
project = sys.argv[2] if len(sys.argv) == 3 else os.getcwd()
if not os.path.isdir(project):
    stop("could not run: project folder does not exist")
project = os.path.realpath(project)
if project == os.path.sep or project == starter:
    stop("could not run: choose a project folder outside the starter")

# A source checkout may contain private local settings or build output.
# Only files in Git's template inventory belong to that form of the starter.
files = []
if starter != embedded:
    import subprocess
    names = subprocess.check_output(["git", "-C", repository, "ls-files", "-z", "--", "templates/nextjs-postgres"])
    for item in names.split(b"\0"):
        if item:
            source = os.path.join(repository, os.fsdecode(item))
            files.append((source, os.path.relpath(source, starter)))
    for source, dest in (
        ("hosting/handover.schema.json","handover.schema.json"),
        (".agents/skills/merge/scripts/host-record.cjs","host-record.cjs"),
        (".agents/skills/merge/scripts/host-record-validator.cjs","host-record-validator.cjs"),
        (".agents/skills/merge/scripts/handover-validator.cjs","handover-validator.cjs"),
        (".agents/skills/merge/contracts/ai-host-kit/host-record.schema.json","host-record.schema.json"),
    ):
        files.append((os.path.join(repository,source),os.path.join("hosting",dest)))
    files.append((os.path.join(repository,".agents/skills/maintain/scripts/docker_proxy.py"),
                  "scripts/docker_proxy.py"))
else:
    for folder, dirs, names in os.walk(starter, followlinks=False):
        if any(os.path.islink(os.path.join(folder, d)) for d in dirs):
            stop("could not run: starter contains a redirected folder")
        for name in names:
            source = os.path.join(folder,name)
            files.append((source,os.path.relpath(source,starter)))
if not files or any(os.path.islink(src) or not os.path.isfile(src) for src,_ in files):
    stop("could not run: starter contains missing or redirected files")
if os.path.commonpath((project, starter)) == starter:
    stop("could not run: choose a project folder outside the starter")

# Founding writes the project plan before installing its starter. The handover
# renderer owns only its marked section and preserves the existing plan.
plan = os.path.join(project, "masterplan.md")
if os.path.isfile(plan) and not os.path.islink(plan):
    files = [(src, rel) for src,rel in files if rel != "masterplan.md"]
# Direct installations already have the kit README and handover schema.
# Keep the existing introduction and place the application guide beside it.
readme = os.path.join(project, "README.md")
if os.path.isfile(readme) and not os.path.islink(readme):
    files = [(source, "STARTER.md" if name == "README.md" else name) for source, name in files]
clashes = []
list_files = {".gitignore", ".env.example"}
present = set()
for source, relative in files:
    target = os.path.join(project, relative)
    parent = os.path.dirname(target)
    while parent != project and os.path.commonpath((project, parent)) == project:
        if os.path.islink(parent):
            stop("could not run: project path is redirected: " + relative)
        if os.path.exists(parent) and not os.path.isdir(parent):
            clashes.append(relative)
            break
        next_parent = os.path.dirname(parent)
        if next_parent == parent:
            break
        parent = next_parent
    if (relative == "hosting/handover.schema.json" and os.path.isfile(target)
            and not os.path.islink(target) and os.path.realpath(target) == target):
        with open(source, "rb") as bundled, open(target, "rb") as existing:
            if bundled.read() == existing.read():
                present.add(relative)
                continue
    if os.path.lexists(target):
        if relative not in list_files or os.path.islink(target) or not os.path.isfile(target):
            clashes.append(relative)
if clashes:
    print("refused: these starter files already exist:", file=sys.stderr)
    for relative in sorted(set(clashes)):
        print(relative, file=sys.stderr)
    raise SystemExit(1)

def append_missing(source, target, relative):
    with open(target, "rb") as handle:
        original = handle.read()
    with open(source, "rb") as handle:
        lines = handle.read().splitlines()

    def key(line):
        if relative == ".gitignore":
            return line
        if b"=" in line and not line.lstrip().startswith(b"#"):
            return line.split(b"=", 1)[0].strip()
        return None

    known = {key(line) for line in original.splitlines()}
    added = []
    for line in lines:
        name = key(line)
        if name is not None and name not in known:
            added.append(line)
            known.add(name)
    if not added:
        return False
    with open(target, "ab") as handle:
        if original and not original.endswith(b"\n"):
            handle.write(b"\n")
        handle.write(b"\n".join(added) + b"\n")
    return True

gained_lines = []
try:
    for source, relative in files:
        if relative in present:
            continue
        target = os.path.join(project, relative)
        if relative in list_files and os.path.isfile(target):
            if append_missing(source, target, relative):
                gained_lines.append(relative)
            continue
        os.makedirs(os.path.dirname(target), exist_ok=True)
        shutil.copy2(source, target)
except OSError as error:
    stop("could not run: a starter file could not be copied: " + str(error))
if gained_lines:
    print("Added starter lines to: " + ", ".join(sorted(gained_lines)))
print("Copied the pinned starter into the project.")
PY
