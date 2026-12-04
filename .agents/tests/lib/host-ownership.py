"""Rehearse release proof admission, command retirement and a crossed hosting boundary."""
import json
from pathlib import Path
import runpy
import subprocess
import tempfile

ROOT=Path(__file__).resolve().parents[3]
check=ROOT/'.agents/tools/check-host-ownership.py'
leftovers=runpy.run_path(str(ROOT/'.agents/skills/maintain/scripts/kit-leftovers.py'))
proof=runpy.run_path(str(ROOT/'.agents/tools/check-host-record-vendor.py'))['complete_proof']
subprocess.run(['python3',str(check),str(ROOT)],check=True)
with tempfile.TemporaryDirectory() as work:
    root=Path(work)
    inventory=root/'.agents/tools/kit-inventory.txt'
    inventory.parent.mkdir(parents=True)
    inventory.write_bytes((ROOT/'.agents/tools/kit-inventory.txt').read_bytes())
    skill=root/'.agents/skills/build-piece/SKILL.md'
    skill.parent.mkdir(parents=True)
    for line,expected in [('Review the Host Kit response.',0),('Deploy the app to production.',1),('Run a Coolify migration.',1)]:
        skill.write_text(line)
        outcome=subprocess.run(['python3',str(check),str(root)],capture_output=True)
        assert outcome.returncode==expected
    adapter=root/'.claude/commands/setup-hosting.md'
    adapter.parent.mkdir(parents=True)
    adapter.write_text('<!-- GENERATED from .agents/skills/setup-hosting/. Do not edit; run .agents/tools/build-adapters.sh -->\nCurrent Host Kit copy\n')
    lock=root/'skills-lock.json'
    lock.write_text(json.dumps({'skills':{'setup-hosting':{'source':'gwpicard/ai-host-kit'},'shape':{'source':'gwpicard/ai-build-kit'}}}))
    assert ('adapter','.claude/commands/setup-hosting.md') not in leftovers['skill_findings'](str(root))
    # The fixture is a published Build adapter. Its byte hash must match exactly.
    fixture=ROOT/'.agents/tests/fixtures/legacy-build-setup-hosting.fixture'
    adapter.write_bytes(fixture.read_bytes())
    lock.unlink()
    assert ('adapter','.claude/commands/setup-hosting.md') in leftovers['skill_findings'](str(root))
    adapter.write_text(adapter.read_text()+'A local edit\n')
    assert ('adapter','.claude/commands/setup-hosting.md') not in leftovers['skill_findings'](str(root))
    # A stale Build lock can coexist with a replacement Host skill reached by a link.
    host_skill = root/'other/skills/setup-hosting'
    host_skill.mkdir(parents=True)
    (host_skill/'SKILL.md').write_text('---\nname: setup-hosting\ndescription: A different hosting kit\n---\n')
    (root/'.agents/skills/setup-hosting').symlink_to(host_skill, target_is_directory=True)
    lock.write_text(json.dumps({'skills':{'setup-hosting':{'source':'gwpicard/ai-build-kit'}}}))
    assert ('installer','setup-hosting') not in leftovers['skill_findings'](str(root))
    record=root/'proof.md'
    areas=('Provision','Deploy','Company sign-in','Files','Jobs','Backup and restore','Previews','Rollback')
    rows=['Real run: 2026-01-15; versions: fixture=1.0']+[area+': passed - synthetic fixture' for area in areas]
    assert not proof(record)
    record.write_text('\n'.join(rows)+'\n')
    assert proof(record)
    for i,area in enumerate(areas,1):
        record.write_text('\n'.join(rows[:i]+rows[i+1:]))
        assert not proof(record)
    print('Five commands, foreign and edited adapter retention, both planted hosting faults and eight missing-proof cases passed.')
