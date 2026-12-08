"""Rehearse release proof admission, command retirement and a crossed hosting boundary."""
# Guard command ownership, live-operation refusals, retirement and release proof admission.
import json
import contextlib
import io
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
    root=Path(work).resolve()
    inventory=root/'.agents/tools/kit-inventory.txt'
    inventory.parent.mkdir(parents=True)
    inventory.write_bytes((ROOT/'.agents/tools/kit-inventory.txt').read_bytes())
    skill=root/'.agents/skills/build-piece/SKILL.md'
    skill.parent.mkdir(parents=True)
    for line,expected in [('Review the Host Kit response.',0),('Deploy the app to production.',1),('Run a Coolify migration.',1),
                          ('Deploy the app to Cloudflare Workers.',1),('Deploy the app to Render.',1),
                          ('Deploy the app to render.',1),('Read render.com deployment steps.',1),
                          ('Use Playwright to render the page.',0),('Render the page with Playwright.',0),
                          ('Use Playwright to render the deployment page.',0),
                          ('Use Playwright to render dashboard previews.',0),('Render service cards.',0),
                          ('Host the app on render.',1),('Open the Render dashboard.',1),
                          ('Read the CloudflareWorkers component tests.',0),('Review the cloud flare animation.',0),
                          ('Cloudflare Workers hosts the app.',1),
                          ('The changed files render a screen.',0),('Run hosting:render.',0)]:
        skill.write_text(line)
        outcome=subprocess.run(['python3',str(check),str(root)],capture_output=True)
        assert outcome.returncode==expected, line
    # Plant operating instructions in every kind of active guidance. The guard
    # must reject each instruction and accept local work or optional referrals.
    live_faults = (
        'Once live, read the error alerts and bills.',
        'Read the live error alerts.', 'Inspect production spending.',
        'Monitor uptime.', 'Read the logs on the host.',
        'Check the live backups.', 'Restore the production database.',
        'Roll back the live release.', 'Configure previews on the host.',
        'Change the host deployment settings.', 'Run live migrations.',
        'Grant access on the host.', 'Revoke production access.',
        'Rotate the live secret.', 'Set the host token.',
        'Before retirement, export the data and read it back.',
        'Once live, read the error alerts\nand bills.',
        'Review local tests. Read the production logs.',
        'Ask AI Host Kit for evidence. Read the live bills.',
    )
    safe_steps = (
        'Read local error alerts and test bills.',
        'Run migrations on a throwaway test database.',
        'Check the host record to report whether a merge puts the change live.',
        'Ask AI Host Kit for a preview through the requests contract.',
        'Read the returned health and logs response.',
        'Read the host record before explaining whether merging releases the tool.',
        'Read the validated host record for this tool.',
        "Review a later Host Kit release's compatibility before updating to it.",
        "Live logs need the host: use AI Host Kit's `/check-live` if used, "
        "or the person checks their own host's console.",
        "Live restores need the host: point to AI Host Kit's `/change-live` if used, "
        "or the person's own host console otherwise.",
        "Hosting needs the host: point to AI Host Kit's `/setup-hosting` if used, "
        "or the person's own host console otherwise.",
        'Export synthetic records and read them back.',
        'Rotate the local test secret.',
    )
    for name in ('.agents/skills/build-piece/SKILL.md',
                 '.agents/skills/maintain/references/monthly.md',
                 '.agents/skills/setup-ai-build-kit/templates/foundation/AGENTS.md',
                 'templates/app/README.md', 'README.md',
                 'site/src/content/docs/maintaining-your-tool.md'):
        target = root/name
        target.parent.mkdir(parents=True, exist_ok=True)
        for text, expected in [(x, 1) for x in live_faults] + [(x, 0) for x in safe_steps]:
            target.write_text(text)
            result = subprocess.run(['python3',str(check),str(root)],capture_output=True)
            assert result.returncode == expected, (name, text, result.stderr)
        target.unlink()
    skill.write_text('Review the Host Kit response.')
    screen=root/'.agents/skills/screen-check/SKILL.md'
    screen.parent.mkdir(parents=True)
    screen.write_text('Vercel Web Interface Guidelines\ngithub.com/vercel-labs/web-interface-guidelines\n')
    assert subprocess.run(['python3',str(check),str(root)],capture_output=True).returncode == 0
    reader=root/'.agents/skills/maintain/scripts/draft-handover.cjs'
    reader.parent.mkdir(parents=True)
    reader.write_text("const legacyDataFolder = 'supabase';\n")
    assert subprocess.run(['python3',str(check),str(root)],capture_output=True).returncode == 0
    reader.write_text(reader.read_text()+'// Supabase deployment instructions.\n')
    assert subprocess.run(['python3',str(check),str(root)],capture_output=True).returncode == 1
    reader.unlink()
    # The service-name exception is a file allowlist, including names with underscores.
    for value in ('supabase', 'SUPABASE', 'NEXT_PUBLIC_SUPABASE_URL', 'supabase/'):
        skill.write_text(value)
        assert subprocess.run(['python3',str(check),str(root)],capture_output=True).returncode == 1
    skill.write_text('Review application requirements.')
    allowed = ('merge/scripts/handover-validator.cjs', 'maintain/scripts/draft-handover.cjs',
               'maintain/references/older-handover.md', 'maintain/scripts/upgrade-check.py')
    for name in allowed:
        target = root/'.agents/skills'/name
        target.parent.mkdir(parents=True, exist_ok=True)
        for value, expected in (('Supabase NEXT_PUBLIC_SUPABASE_URL supabase/', 0),
                                ('Deploy the app to production.', 1),
                                ('// Deploy the app to production.', 1),
                                ('Provision the application.', 1),
                                ('Publish the service.', 1),
                                ('Host the app.', 1),
                                ('Deploy Supabase.', 1),
                                ('Provision Supabase.', 1),
                                ('Publish Supabase.', 1),
                                ('Host Supabase.', 1),
                                ('Run terraform apply.', 1),
                                ('Restore the live database.', 1),
                                ('Back up the production database.', 1),
                                ('Roll back the production app.', 1),
                                ('Netlify', 1)):
            target.write_text(value)
            result = subprocess.run(['python3',str(check),str(root)],capture_output=True)
            assert result.returncode == expected, (name, value, result.stderr)
        target.unlink()

    for name in ('src/lib/requirements.ts', 'Dockerfile', 'db/migrations/change.sql', 'NOTES'):
        template=root/'templates/nextjs-postgres'/name
        template.parent.mkdir(parents=True, exist_ok=True)
        template.write_text('Coolify owns this application.\n')
        outcome=subprocess.run(['python3',str(check),str(root)],capture_output=True)
        assert outcome.returncode == 1 and b'templates/nextjs-postgres' in outcome.stderr
        template.write_text('Portable application requirements.\n')
        assert subprocess.run(['python3',str(check),str(root)],capture_output=True).returncode == 0
    for vendor in ('Cloudflare Workers', 'Render'):
        template.write_text(f'Deploy the app to {vendor}.\n')
        outcome=subprocess.run(['python3',str(check),str(root)],capture_output=True)
        assert outcome.returncode == 1 and b'templates/nextjs-postgres' in outcome.stderr, vendor
    template.write_text('Portable application requirements.\n')
    lock_template=root/'templates/nextjs-postgres/package-lock.json'
    lock_template.write_text(json.dumps({'dependencies':{'pg-cloudflare':'^1.4.1'},'packages':{
        'node_modules/pg-cloudflare':{'resolved':'https://registry.npmjs.org/pg-cloudflare/-/pg-cloudflare-1.4.1.tgz'}}}))
    assert subprocess.run(['python3',str(check),str(root)],capture_output=True).returncode == 0
    lock_template.write_text(lock_template.read_text()+'\nDeploy the app to Cloudflare Workers.\n')
    assert subprocess.run(['python3',str(check),str(root)],capture_output=True).returncode == 1
    lock_template.unlink()
    # Installed dependencies are outside the source boundary. A deliberately
    # staged dependency still reaches the release and must be checked.
    source=root/'source'
    (source/'.agents/tools').mkdir(parents=True)
    (source/'.agents/tools/kit-inventory.txt').write_bytes(inventory.read_bytes())
    (source/'templates/app/node_modules/dependency').mkdir(parents=True)
    (source/'.gitignore').write_text('node_modules/\n')
    dependency=source/'templates/app/node_modules/dependency/host.js'
    dependency.write_text('Vercel owns this service.\n')
    subprocess.run(['git','init','-q',str(source)],check=True)
    assert subprocess.run(['python3',str(check),str(source)],capture_output=True).returncode == 0
    subprocess.run(['git','-C',str(source),'add','-f',str(dependency)],check=True)
    assert subprocess.run(['python3',str(check),str(source)],capture_output=True).returncode == 1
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
    listed_adapters = leftovers['skill_findings'](str(root))
    adapter.write_text(adapter.read_text()+'A local edit\n')
    leftovers['remove'](str(root), listed_adapters)
    assert adapter.exists()
    assert ('adapter','.claude/commands/setup-hosting.md') not in leftovers['skill_findings'](str(root))
    # A stale Build lock can coexist with a replacement Host skill reached by a link.
    host_skill = root/'other/skills/setup-hosting'
    host_skill.mkdir(parents=True)
    (host_skill/'SKILL.md').write_text('---\nname: setup-hosting\ndescription: A different hosting kit\n---\n')
    (root/'.agents/skills/setup-hosting').symlink_to(host_skill, target_is_directory=True)
    lock.write_text(json.dumps({'skills':{'setup-hosting':{'source':'gwpicard/ai-build-kit'}}}))
    assert ('installer','setup-hosting') not in leftovers['skill_findings'](str(root))
    # Exercise complete-tree recording with a small release fixture. A missing
    # script is an edit even when every remaining file has its released bytes.
    alias = root/'.agents/skills/setup-hosting'
    alias.unlink()
    alias.mkdir()
    description = leftovers['known_descriptions']()['setup-hosting'][0]
    source = f'---\nname: setup-hosting\ndescription: {description}\n---\n'.encode()
    original = {'SKILL.md': source, 'check': b'released check\n'}
    for name, data in original.items():
        (alias/name).write_bytes(data)
    recorder = runpy.run_path(str(ROOT/'.agents/tools/record-released-copies.py'))
    signatures = set()
    recorder['remember_hosting_tree']({'.agents/skills/setup-hosting/' + name: data
                                      for name, data in original.items()}, signatures)
    assert len(signatures) == 1
    registry = root/'released.json'
    registry.write_text(json.dumps({'hosting_trees': sorted(signatures)}))
    globals_ = leftovers['hosting_folder_problem'].__globals__
    globals_['RELEASED'] = str(registry)
    def offers():
        return ('installer', 'setup-hosting') in leftovers['skill_findings'](str(root))
    assert offers()
    check_file = alias/'check'
    check_file.unlink()
    assert not offers()
    check_file.write_bytes(b'local edit')
    assert not offers()
    check_file.write_bytes(original['check'])
    extra = alias/'my-notes'
    extra.write_text('personal')
    assert not offers()
    extra.unlink()
    extra.mkdir()
    assert not offers()
    extra.rmdir()
    extra.symlink_to(check_file)
    assert not offers()
    extra.unlink()
    lock.unlink()
    found = leftovers['skill_findings'](str(root))
    assert ('folder', '.agents/skills/setup-hosting') in found
    check_file.unlink()
    leftovers['remove'](str(root), found)
    assert (alias/'SKILL.md').read_bytes() == source
    globals_['RELEASED'] = str(ROOT/'.agents/skills/maintain/scripts/kit-released-copies.json')
    # Every old hosting adapter needs released bytes, including the former
    # launch command and Gemini's different extension. Recheck after the offer.
    for path, frozen in (
        ('.claude/commands/setup-hosting.md', 'legacy-build-setup-hosting.fixture'),
        ('.cursor/commands/setup-hosting.md', 'legacy-build-setup-hosting-cursor.fixture'),
        ('.gemini/commands/setup-hosting.toml', 'legacy-build-setup-hosting-gemini.fixture'),
        ('.claude/commands/ship.md', 'legacy-build-ship-claude.fixture'),
        ('.cursor/commands/ship.md', 'legacy-build-ship.fixture'),
        ('.gemini/commands/ship.toml', 'legacy-build-ship-gemini.fixture'),
    ):
        command = root/path
        command.parent.mkdir(parents=True, exist_ok=True)
        released = (ROOT/'.agents/tests/fixtures'/frozen).read_bytes()
        command.write_bytes(released)
        found = leftovers['skill_findings'](str(root))
        assert ('adapter', path) in found, found
        leftovers['remove'](str(root), found)
        assert not command.exists(), path
        command.parent.mkdir(parents=True, exist_ok=True)
        command.write_bytes(released)
        found = leftovers['skill_findings'](str(root))
        edited = released + b'\nPersonal hosting notes\n'
        command.write_bytes(edited)
        leftovers['remove'](str(root), found)
        assert command.read_bytes() == edited
        assert any(f[:2] == ('left', path) for f in leftovers['skill_findings'](str(root)))
    print('Released hosting adapters are removed; edited copies and edits made after an offer stay for review.')
    ship = root/'.agents/skills/ship'
    ship.mkdir()
    shipped = (ROOT/'.agents/tests/fixtures/upgrade-v0.19.3/retired-skills/ship.md.txt').read_bytes()
    (ship/'SKILL.md').write_bytes(shipped)
    lock.write_text(json.dumps({'skills': {'ship': {'source': 'gwpicard/ai-build-kit'}}}))
    assert ('installer', 'ship') in leftovers['skill_findings'](str(root))
    edited = shipped+b'\nPersonal hosting instructions\n'
    (ship/'SKILL.md').write_bytes(edited)
    found = leftovers['skill_findings'](str(root))
    assert ('installer', 'ship') not in found
    assert any(f[:2] == ('left', 'ship') for f in found)
    leftovers['remove'](str(root), found)
    assert (ship/'SKILL.md').read_bytes() == edited
    lock.unlink()
    print('An edited shared-installer launch command stays for review despite its old Build ownership.')

    # Use the older foundation and a small recorded hosting tree. Its files
    # have frozen released bytes; the complete-tree signature models a release.
    older = root/'older-project'
    older.mkdir()
    for name in ('AGENTS.md', 'masterplan.md'):
        (older/name).write_bytes((ROOT/'.agents/tests/fixtures/upgrade-v0.19.3'/(name+'.txt')).read_bytes())
    hosting = older/'.agents/skills/setup-hosting'
    recipe = 'recipes/parts/starters/nextjs-supabase/next-env.d.ts'
    original = {
        'SKILL.md': (ROOT/'.agents/tests/fixtures/upgrade-v1.2.5/setup-hosting.md.txt').read_bytes(),
        recipe: (ROOT/'.agents/tests/fixtures/upgrade-v1.2.5/next-env.d.ts.txt').read_bytes(),
    }
    signatures = set()
    recorder['remember_hosting_tree']({'.agents/skills/setup-hosting/'+p: data
                                     for p, data in original.items()}, signatures)
    data = json.loads(Path(globals_['RELEASED']).read_text())
    data['hosting_trees'].extend(signatures)
    registry.write_text(json.dumps(data))
    globals_['RELEASED'] = str(registry)
    for folder in (hosting, older/'.claude/skills/setup-hosting'):
        for path, content in original.items():
            target = folder/path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(content)
    edited_recipe = older/'.claude/skills/setup-hosting'/recipe
    edited_recipe.write_bytes(edited_recipe.read_bytes()+b'\n// Local hosting change\n')
    # Application and deployment files are outside the retirement boundary.
    for path in ('src/app.ts', '.github/workflows/deploy.yml', '.env.local'):
        target = older/path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text('Project fixture\n')
    preserved = {path: path.read_bytes() for path in older.rglob('*') if path.is_file()
                 and not path.is_relative_to(hosting)}
    upgrade = runpy.run_path(str(ROOT/'.agents/skills/maintain/scripts/upgrade-check.py'))
    listing_globals = upgrade['listing'].__globals__
    listing_globals['findings'] = lambda project: leftovers['skill_findings'](project)
    def update(monthly=False):
        output = io.StringIO()
        with contextlib.redirect_stdout(output):
            code = upgrade['listing'](str(older), monthly)
        messages = [line.split('\t', 2)[1:] for line in output.getvalue().splitlines() if line.startswith('say\t')]
        return code, messages
    code, first = update()
    assert code == 1 and len([m for m in first if m[0] == 'kit']) == 1, first
    message = next(words for step, words in first if step == 'kit')
    assert 'AI Host Kit is optional' in message and 'hosting keeps working' in message
    assert 'deployment on merge if it did before' in message
    # Host Kit is offered, never required: the optional wording comes before the install route.
    assert 'If you want it:' in message, message
    assert message.index('AI Host Kit is optional') < message.index('If you want it:') < message.index('claude plugin marketplace add'), message
    marker = older/'.ai-build-kit-maintenance'
    marker.write_text('upgrade-offered|'+upgrade['installed_version']()+'\n')
    for monthly in (False, True):
        assert not any(step == 'kit' for step, words in update(monthly)[1])
    leftovers['remove'](str(older), leftovers['skill_findings'](str(older)))
    assert not hosting.exists()
    assert all(path.read_bytes() == content for path, content in preserved.items())
    for monthly in (False, True):
        code, messages = update(monthly)
        assert code == 0 and not any(step == 'kit' for step, words in messages), messages
    # A recorded offer for another version must not silence this update.
    marker.write_text('upgrade-offered|v0.0.0\n')
    assert len([m for m in update()[1] if m[0] == 'kit']) == 1
    print('An older project loses unchanged hosting recipes, keeps its edited copy and deployment files, and hears optional help once per update, including monthly visits.')
    record=root/'proof.md'
    areas=('Provision','Deploy','Company sign-in','Files','Jobs','Backup and restore','Previews','Rollback')
    rows=['Real run: 2026-01-15; versions: fixture=1.0']+[area+': passed - synthetic fixture' for area in areas]
    assert not proof(record)
    record.write_text('\n'.join(rows)+'\n')
    assert proof(record)
    for i,area in enumerate(areas,1):
        record.write_text('\n'.join(rows[:i]+rows[i+1:]))
        assert not proof(record)
    scope='Sign-in scope: invited-email; experimental: google-workspace, microsoft-entra'
    access='Access checks: invited-viewer=passed, signed-out=refused, outsider=refused'
    invited='\n'.join(rows).replace('Company sign-in:', 'Sign-in and access:')+'\n'+scope+'\n'+access+'\n'
    record.write_text(invited)
    assert proof(record)
    rejected=[invited.replace(scope,''), invited+scope+'\n', invited.replace('experimental:', 'supported:'),
              invited.replace('invited-email;', 'google-workspace;'), invited.replace(access,''), invited+access+'\n',
              invited+'Company sign-in: passed - viewer evidence is not corporate evidence\n',
              invited.replace('Sign-in and access:', 'Company sign-in:')]
    for value in ('invited-viewer=passed', 'signed-out=refused', 'outsider=refused'):
        rejected.append(invited.replace(value,value.split('=')[0]+'=unknown'))
    for area in ('Provision','Deploy','Sign-in and access','Files','Jobs','Backup and restore','Previews','Rollback'):
        line=next(line for line in invited.splitlines() if line.startswith(area+':'))
        rejected.extend((invited.replace(line,''),invited.replace(line,line.replace('passed','failed')),
                         invited.replace(line,line+'\n'+line),invited.replace(line,area+': passed - No real run yet')))
    for text in rejected:
        record.write_text(text)
        assert not proof(record), text
    print('Five commands, foreign and edited adapter retention, planted skill and template faults, and scoped proof refusals passed.')
