"""Install the recipe workflow's pinned Supabase CLI in an empty rehearsal folder."""
import hashlib
import pathlib
import platform
import re
import shutil
import sys
import tarfile
import urllib.request


def download(url, target):
    with urllib.request.urlopen(url, timeout=60) as response, target.open("xb") as out:
        shutil.copyfileobj(response, out)


def install(version, folder):
    if not re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+", version):
        raise ValueError("invalid version")
    system = {"Darwin": "darwin", "Linux": "linux"}[platform.system()]
    cpu = {"arm64": "arm64", "aarch64": "arm64", "x86_64": "amd64"}[platform.machine()]
    name = f"supabase_{version}_{system}_{cpu}.tar.gz"
    base = f"https://github.com/supabase/cli/releases/download/v{version}/"
    sums, archive, binary = folder / "checksums.txt", folder / name, folder / "supabase"
    download(base + "checksums.txt", sums)
    hashes = [line.split()[0] for line in sums.read_text().splitlines()
              if len(line.split()) == 2 and line.split()[1] == name]
    if len(hashes) != 1 or not re.fullmatch("[a-f0-9]{64}", hashes[0]):
        raise ValueError("no unique checksum for this platform")
    download(base + name, archive)
    digest = hashlib.sha256()
    with archive.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    if digest.hexdigest() != hashes[0]:
        raise ValueError("archive checksum mismatch")
    with tarfile.open(archive, "r:gz") as package:
        members = [m for m in package.getmembers() if m.name in ("supabase", "./supabase") and m.isfile()]
        if len(members) != 1:
            raise ValueError("CLI missing from release archive")
        with package.extractfile(members[0]) as source, binary.open("xb") as out:
            shutil.copyfileobj(source, out)
    binary.chmod(0o700)


if __name__ == "__main__":
    try:
        install(sys.argv[1], pathlib.Path(sys.argv[2]))
    except (OSError, ValueError, UnicodeError, KeyError, tarfile.TarError) as error:
        sys.exit(f"could not run: pinned Supabase CLI download or verification failed ({type(error).__name__})")
