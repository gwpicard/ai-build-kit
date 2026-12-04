#!/usr/bin/env sh
# use-starter.sh: copy a recipe's pinned starter without replacing project files.

set -eu

mode=found
case ${1:-} in
  --plan-missing-check|--add-missing-check) mode=$1; shift ;;
esac
SKILL_ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd -P) || exit 2
[ "$#" -ge 1 ] && [ "$#" -le 2 ] || {
  echo "could not run: usage: use-starter.sh <recipe-folder> [project-folder]" >&2
  exit 2
}
command -v python3 >/dev/null 2>&1 || {
  echo "could not run: python3 is required to copy the starter safely" >&2
  exit 2
}
python3 - "$SKILL_ROOT" "$mode" "$@" <<'PY'
import json
import os
import re
import tempfile
import shutil
import sys

def stop(message, code=2):
    print(message, file=sys.stderr)
    raise SystemExit(code)

skill = os.path.realpath(sys.argv[1])
mode = sys.argv[2]
recipe_arg = sys.argv[3]
recipe = recipe_arg if os.path.isabs(recipe_arg) else os.path.join(skill, "..", "setup-hosting", recipe_arg)
if not os.path.isdir(recipe) or os.path.islink(recipe):
    stop("could not run: recipe folder is missing or redirected")
recipe = os.path.realpath(recipe)
recipe_file = os.path.join(recipe, "recipe.md")
if not os.path.isfile(recipe_file) or os.path.islink(recipe_file):
    stop("could not run: recipe.md is missing")
with open(recipe_file, encoding="utf-8") as handle:
    starters = [line.removeprefix("Starter: ").strip() for line in handle if line.startswith("Starter: ")]
if len(starters) != 1 or not starters[0] or os.path.isabs(starters[0]):
    stop("could not run: recipe has no safe Starter path")
starter = os.path.realpath(os.path.join(recipe, starters[0]))
allowed = os.path.realpath(os.path.join(skill, "..", "setup-hosting", "recipes", "parts", "starters"))
if os.path.commonpath((allowed, starter)) != allowed or not os.path.isdir(starter):
    stop("could not run: starter folder is missing or outside the shared recipe starter directory")
project = sys.argv[4] if len(sys.argv) == 5 else os.getcwd()
if not os.path.isdir(project):
    stop("could not run: project folder does not exist")
project = os.path.realpath(project)
if project == os.path.sep or project == starter:
    stop("could not run: choose a project folder outside the starter")

workflow = ".github/workflows/check.yml"
files = []
if mode == "found":
    for root, dirs, names in os.walk(starter, followlinks=False):
        if any(os.path.islink(os.path.join(root, name)) for name in dirs):
            stop("could not run: starter contains a redirected folder")
        for name in names:
            source = os.path.join(root, name)
            if os.path.islink(source) or not os.path.isfile(source):
                stop("could not run: starter contains a non-regular file")
            files.append((source, os.path.relpath(source, starter)))
else:
    source = os.path.join(starter, workflow)
    if os.path.realpath(source) != source or not os.path.isfile(source):
        stop("the installed starter has no project workflow")
    files.append((source, workflow))
if not files:
    stop("could not run: starter folder is empty")

# Keep the project check independent of where a coding agent installs the kit.
# These are the recipe's own scripts, copied through the same clash checks.
if os.path.isfile(os.path.join(starter, ".github", "workflows", "check.yml")):
    shared = os.path.join(allowed, "..", "scripts")
    for name in ("rls.sh", "check-lib.sh", "database-check.sh"):
        source = os.path.join(shared, name)
        if not os.path.isfile(source) or os.path.islink(source):
            stop("could not run: shared row rules script is missing: " + name)
        files.append((source, os.path.join("scripts", name)))
    cleanup = os.path.join(skill, "..", "maintain", "scripts")
    for name in ("docker-run.sh", "docker-resources.py", "docker_proxy.py"):
        files.append((os.path.join(cleanup, name), os.path.join("scripts", name)))

if mode != "found":
    # The workflow is the last file installed, so a stopped update is retryable.
    files.sort(key=lambda member: member[1] == workflow)
    with open(recipe_file, encoding="utf-8") as handle:
        requirements = [line.removeprefix("Project check needs: ").split() for line in handle
                        if line.startswith("Project check needs: ")]
    if len(requirements) != 1 or not requirements[0]:
        stop("the recipe has no project check upgrade requirements")
    for relative in requirements[0]:
        target = os.path.join(project, relative)
        if os.path.realpath(target) != target or not os.path.isfile(target):
            stop("the project check needs a project file: " + relative)
    try:
        with open(os.path.join(project, "package.json"), encoding="utf-8") as handle:
            scripts = json.load(handle)["scripts"]
        with open(os.path.join(starter, workflow), encoding="utf-8") as handle:
            needed = set(re.findall(r"^\s*run: npm run ([\w:-]+)\s*$", handle.read(), re.M))
        if not isinstance(scripts, dict) or not needed:
            raise ValueError()
    except (OSError, KeyError, TypeError, ValueError):
        stop("the project's package scripts or its recipe workflow could not be read")
    for name in sorted(needed):
        if not isinstance(scripts.get(name), str) or not scripts[name].strip():
            stop("the project check needs this package script: " + name)
clashes = []
list_files = {".gitignore", ".env.example"}
missing = []
for source, relative in files:
    if not os.path.isfile(source) or os.path.islink(source):
        stop("the installed kit is missing a check file: " + relative)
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
    if os.path.lexists(target):
        if (mode != "found" and relative != workflow and os.path.isfile(target)
                and not os.path.islink(target) and os.path.realpath(target) == target):
            with open(source, "rb") as bundled, open(target, "rb") as existing:
                if bundled.read() == existing.read():
                    continue
        if relative not in list_files or os.path.islink(target) or not os.path.isfile(target):
            clashes.append(relative)
    else:
        missing.append((source, relative))
if clashes:
    print("refused: these starter files already exist:", file=sys.stderr)
    for relative in sorted(set(clashes)):
        print(relative, file=sys.stderr)
    raise SystemExit(1)

if mode != "found":
    if mode == "--plan-missing-check":
        print("The recipe check and its missing helpers can be added.")
        raise SystemExit(0)
    for source, relative in missing:
        target = os.path.join(project, relative)
        parent = os.path.dirname(target)
        os.makedirs(parent, exist_ok=True)
        if os.path.realpath(parent) != parent:
            stop("the project path changed: " + relative)
        with tempfile.NamedTemporaryFile(dir=parent) as staged:
            shutil.copyfile(source, staged.name)
            os.chmod(staged.name, os.stat(source).st_mode & 0o777)
            try:
                os.link(staged.name, target)
            except FileExistsError:
                stop("the project file changed during the update: " + relative)
    print("Added the recipe check and its missing helpers.")
    raise SystemExit(0)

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
