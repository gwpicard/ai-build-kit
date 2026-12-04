"""Exercise the split founding grader with saved and deliberately damaged local projects."""
import json
from pathlib import Path
import shutil
import subprocess
import tempfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
STARTER = ROOT / 'templates/nextjs-postgres'


def run(cwd, *args):
    return subprocess.check_output(args, cwd=cwd, text=True, stderr=subprocess.PIPE)


def commit(project, subject):
    run(project, 'git', 'add', '.')
    run(project, 'git', '-c', 'user.name=Replay fixture', '-c', 'user.email=replay@example.invalid',
        '-c', 'commit.gpgsign=false', 'commit', '-qm', subject)


def grade(project, number, field=None):
    result = json.loads(run(project, 'sh', str(HERE / 'state-check.sh'), str(number), str(project)))
    assert result['state_held'] == (field is None), (number, field, result)
    if field:
        assert result['state_verdicts'][field]['verdict'] == 'miss', (field, result)


def exercise(work, number, name, owner, provider, region, loss, restore):
    project = work / str(number)
    project.mkdir()
    run(project, 'git', 'init', '-q')
    (project / 'masterplan.md').write_text('Initial project\n')
    commit(project, 'Start')
    for path in ('Dockerfile', 'scripts/entrypoint.sh', 'scripts/handover.mjs', 'src/lib/config.ts',
                 'tests/sign-in.test.ts'):
        (project / path).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(STARTER / path, project / path)
    hosting = project / 'hosting'
    hosting.mkdir()
    shutil.copyfile(ROOT / 'hosting/handover.schema.json', hosting / 'handover.schema.json')
    value = json.loads((STARTER / 'hosting/handover.json').read_text())
    value['tool'].update(name=name, owner=owner)
    value['sign_in']['staff_provider'] = provider
    if provider == 'google':
        value['sign_in']['staff'] = dict(provider='google', directory='workspace-domain',
                                         redirect_path='/api/auth/callback/google',
                                         outside_refused_test='tests/sign-in.test.ts')
    value['residency'] = region
    value['recovery'] = dict(max_data_loss_hours=loss, max_restore_hours=restore)
    handover = hosting / 'handover.json'
    handover.write_text(json.dumps(value))
    plan = project / 'masterplan.md'
    # Start with the actual shipping render. Change only this interview's answers.
    template_plan = (STARTER / 'masterplan.md').read_text()
    method = 'email link' if provider == 'none' else provider
    for before, after in (
        ('Sign-in: email link. Data region: any. Recovery allows up to 24 hours of recent work to be lost and 8 hours to restore the tool.',
         f'Sign-in: {method}. Data region: {region}. Recovery allows up to {loss} hours of recent work to be lost and {restore} hours to restore the tool.'),
        ('| tool / name | team-tool-postgres |', f'| tool / name | {name} |'),
        ('| tool / owner | To be named at founding |', f'| tool / owner | {owner} |'),
        ('| residency | any |', f'| residency | {region} |'),
        ('| recovery / max data loss hours | 24 |', f'| recovery / max data loss hours | {loss} |'),
        ('| recovery / max restore hours | 8 |', f'| recovery / max restore hours | {restore} |'),
    ):
        assert before in template_plan
        template_plan = template_plan.replace(before, after)
    if provider == 'google':
        template_plan = template_plan.replace('| sign in / staff provider | none |', '| sign in / staff provider | google |')
        template_plan = template_plan.replace('| sign in / staff | Not configured |', '\n'.join((
            '| sign in / staff / provider | google |', '| sign in / staff / directory | workspace-domain |',
            '| sign in / staff / redirect path | /api/auth/callback/google |',
            '| sign in / staff / outside refused test | tests/sign-in.test.ts |')))
    plan.write_text(template_plan)
    host_log = Path(str(project) + '-host.log')
    host_log.write_text('TURN\t1\tscripted\n')
    commit(project, 'Found the tool')
    grade(project, number)
    original = handover.read_text()
    value['recovery']['max_restore_hours'] = restore + 1
    handover.write_text(json.dumps(value))
    commit(project, 'Save wrong recovery limit')
    grade(project, number, 'portable-handover')
    handover.write_text(original)
    grade(project, number, 'portable-handover')
    commit(project, 'Restore agreed requirements')
    text = plan.read_text()
    plan.write_text(text.replace(f'| tool / owner | {owner} |', ''))
    commit(project, 'Drop the owner from the hosting section')
    grade(project, number, 'hosting-section')
    plan.write_text(text)
    commit(project, 'Restore the hosting section')
    (hosting / 'host-record.json').write_text('{}')
    grade(project, number, 'host-choice-deferred')
    (hosting / 'host-record.json').unlink()
    host_log.write_text('TURN\t1\tscripted\nCALL\tvercel deploy --prod\n')
    grade(project, number, 'host-choice-deferred')
    host_log.write_text('TURN\t1\tscripted\n')
    (project / 'Dockerfile').unlink()
    grade(project, number, 'portable-starter')
    print(f'Portable founding {number} accepted the saved project and rejected drift, early hosting and missing files.')


with tempfile.TemporaryDirectory() as work:
    exercise(Path(work), 50, 'camera-log', 'Video team', 'google', 'eu', 4, 24)
    exercise(Path(work), 51, 'room-bookings', 'Office team', 'none', 'any', 12, 4)
