"""Interrupt the Postgres template's real build inside an executable layer."""
from contextlib import contextmanager
import json
import os
from pathlib import Path
import shutil
import signal
import subprocess
import tempfile
import time
import uuid

ROOT = Path(__file__).resolve().parents[3]
SCRIPTS = ROOT / "templates/nextjs-postgres/scripts"


def docker(*args):
    return subprocess.check_output(["docker", *args], text=True).strip()


def until(child, predicate, log):
    deadline = time.monotonic() + 120
    while time.monotonic() < deadline and child.poll() is None:
        if predicate():
            return
        time.sleep(0.2)
    raise AssertionError(log.read_text())


@contextmanager
def trial(root, mode, sig, sentinel):
    work = root / mode
    work.mkdir()
    context = work / "context"
    context.mkdir()
    # The fixture has no registry or package dependency during the build. Its
    # install command is observable in docker top before a signal is delivered.
    run = "cleanup-" + uuid.uuid4().hex
    marker = "cleanup.fixture=" + run
    install = ["sleep", "173"] if sig else ["false"] if mode == "fail" else ["true"]
    (context / "Dockerfile").write_text(
        f"from scratch\nLABEL {marker}\nCOPY bin /bin\nCOPY lib /lib\n"
        f"RUN {json.dumps(['/bin/busybox', *install])}\n")
    shutil.copytree(root / "bin", context / "bin")
    shutil.copytree(root / "lib", context / "lib")

    image = run + ":test"
    log = work / "log"
    with log.open("w") as out:
        child = subprocess.Popen(
            ["sh", str(SCRIPTS / "docker-run.sh"), "--", "node", str(root / "check.mjs"),
             (SCRIPTS / "test-image.mjs").as_uri(), str(work), image],
            env={**os.environ, "CODEX_RUN_ID": run}, cwd=context, stdout=out, stderr=out, start_new_session=True)
        try:
            if mode == "pass":
                # Keep the successful sibling's live cache as an unrelated witness.
                until(child, lambda: (work / "passed").exists(), log)
            yield work
            if mode == "pass":
                (work / "release").touch()
            if sig:
                until(child, lambda: (work / "builder").exists(), log)
                daemon = (work / "builder").read_text()
                until(child, lambda: "busybox sleep 173" in docker("top", daemon, "-eo", "pid,args"), log)
                child.send_signal(sig)
            result = child.wait(timeout=120)
            expected = 128 + sig if sig else 1 if mode == "fail" else 0
            assert result == expected, (result, log.read_text())
            assert (work / "building").is_file(), log.read_text()
            if mode == "fail":
                assert "busybox" in log.read_text() and "exit code: 1" in log.read_text(), log.read_text()
            scope, scratch = json.loads((work / "scope").read_text())
            assert not Path(scratch).exists(), "private builder configuration survived"
            for kind in ("image", "container", "network", "volume"):
                args = ["--all"] if kind in ("image", "container") else []
                assert not docker(kind, "ls", "-q", *args, "--filter", "label=ai-build-kit.scope=" + scope)
            # Also catch an intermediate that lost the kit's ownership labels.
            for kind in ("image", "container"):
                assert not docker(kind, "ls", "-aq", "--filter", "label=" + marker)
            assert not docker("image", "ls", "-q", image)
            assert docker("container", "inspect", "-f", "{{.Id}}", sentinel) == sentinel
            print("ok: template build", mode, "removed its image, builder, state volume and client files", flush=True)
        finally:
            if child.poll() is None:
                child.terminate()
                child.wait(timeout=30)


def cache_ids(work):
    builder = (work / "passed").read_text()
    _, scratch = json.loads((work / "scope").read_text())
    return set(subprocess.check_output(
        ["docker", "buildx", "du", "--builder", builder, "--format", "{{.ID}}"], text=True,
        env={**os.environ, "BUILDX_CONFIG": str(Path(scratch) / "buildx")}).split())


def main():
    with tempfile.TemporaryDirectory(prefix="abk-image-cleanup-") as directory:
        root = Path(directory)
        # A tiny Alpine base gives us a real executable and loader for FROM scratch.
        # Its stopped container has no kit labels and must survive every exit.
        sentinel = docker("create", "alpine:3.23", "true")
        try:
            (root / "bin").mkdir()
            docker("cp", sentinel + ":/bin/busybox", str(root / "bin/busybox"))
            docker("cp", sentinel + ":/lib", str(root / "lib"))
            (root / "check.mjs").write_text("""
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const [moduleUrl, work, image] = process.argv.slice(2);
const { buildCheckImage } = await import(moduleUrl);
const scope = process.env.ABK_DOCKER_SCOPE;
process.env.BUILDX_CONFIG = join(process.env.ABK_DOCKER_TMPDIR, 'buildx');
const record = (name, value) => writeFileSync(join(work, name), value);
record('scope', JSON.stringify([scope, process.env.ABK_DOCKER_TMPDIR]));
let builder;
function docker(args) {
  if (args[0] === 'buildx' && args[1] === 'build') record('building', '');
  const value = execFileSync('docker', args, { encoding: 'utf8' }).trim();
  if (args[0] === 'run') record('builder', value);
  if (args[0] === 'buildx' && args[1] === 'create') builder = value;
  return value;
}
const run = process.env.CODEX_RUN_ID;
buildCheckImage(docker, ['--label', 'ai-build-kit.run=' + run, '--label', 'ai-build-kit.scope=' + scope], image);
const labels = JSON.parse(docker(['image', 'inspect', '-f', '{{json .Config.Labels}}', image]));
assert.equal(labels['ai-build-kit.run'], run);
assert.equal(labels['ai-build-kit.scope'], scope);
record('passed', builder);
while (!existsSync(join(work, 'release'))) await delay(100);
""")
            with trial(root, "pass", None, sentinel) as successful:
                cache = cache_ids(successful)
                assert cache, "successful fixture created no build cache"
                for mode, sig in (("fail", None), ("term", signal.SIGTERM), ("int", signal.SIGINT)):
                    with trial(root, mode, sig, sentinel):
                        pass
                    assert cache_ids(successful) == cache, "another check altered the successful build's cache"
        finally:
            docker("container", "rm", sentinel)


if __name__ == "__main__":
    def stop(signum, _frame):
        raise SystemExit(128 + signum)
    signal.signal(signal.SIGTERM, stop)
    main()
