"""Use the real invocation reader and Git revisions to gate an approved migration merge."""
import importlib.util
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
from unittest.mock import patch

root = Path(__file__).resolve().parents[3]
spec = importlib.util.spec_from_file_location('merge',root/'.agents/skills/merge/scripts/merge.py')
merge = importlib.util.module_from_spec(spec)
spec.loader.exec_module(merge)
reader = root/'.agents/skills/merge/scripts/request-result.cjs'
with tempfile.TemporaryDirectory() as work:
    os.chdir(work)
    def git(*args):
        return subprocess.check_output(['git',*args],text=True).strip()
    git('init','-q','-b','main')
    git('config','user.name','Migration test')
    git('config','user.email','merge@example.invalid')
    git('config','commit.gpgsign','false')
    Path('hosting').mkdir()
    shutil.copyfile(root/'.agents/tests/fixtures/host-record/valid.json','hosting/host-record.json')
    tool = json.loads(Path('hosting/host-record.json').read_text())['tool']
    Path('hosting/handover.json').write_text(json.dumps({'tool':{'name':tool}}))
    git('add','hosting')
    git('commit','-qm','Before migration')
    base = git('rev-parse','HEAD')
    git('switch','-qc','feature')
    Path('db/migrations').mkdir(parents=True)
    Path('db/migrations/001.sql').write_text('select 1;')
    git('add','db'); git('commit','-qm','Proposed migration')
    head = git('rev-parse','HEAD')
    data = dict(headRefOid=head,baseRefOid=base,headRefName='feature',body='')
    def gh(*args):
        value = data if args[:2]==('pr','view') else []
        return subprocess.CompletedProcess(args,0,json.dumps(value),'')
    class ReachedApproval(Exception):
        pass
    def allowed(exchange=None):
        args = ['--approved','7'] + (['--preview-exchange',exchange] if exchange else [])
        with patch.object(merge,'gh',gh),patch.object(merge,'newest_main',return_value=base), \
             patch.object(merge,'review_held'),patch.object(merge,'check_sensitive_area'), \
             patch.object(merge,'billing_fallback',return_value=([],False)),patch.object(merge,'check_hold'), \
             patch.object(merge,'approved_yes',side_effect=ReachedApproval):
            try:
                merge.main(args)
            except ReachedApproval:
                return True
            except SystemExit as exc:
                assert exc.code in (1,2)
                return False
    assert not allowed()
    def response(branch, revision=head, migration=True):
        exchange = subprocess.check_output(['node',reader,'prepare-preview',work,branch,revision,
                                            str(migration).lower()],text=True).strip()
        folder=Path(exchange)
        inv=json.loads((folder/'invocation.json').read_text())
        ref=exchange+'/evidence.json'
        rehearsal='passed' if migration else 'not-needed'
        record=dict(action='preview',status='passed',location=ref,evidence=ref,commit=revision,migration=migration,
                    rehearsal=dict(status=rehearsal,evidence=ref))
        evidence=dict(inv,tool=tool,checked_ms=inv['created_ms'],status='passed',commit=revision,migration=migration,
                      rehearsal=rehearsal,branch=branch,running_commit=revision,loopback_port=3107,migrations=1)
        (folder/'response.json').write_text(json.dumps(record))
        (folder/'evidence.json').write_text(json.dumps(evidence))
        return exchange
    assert not allowed(response('another'))
    assert not allowed(response('feature',revision=base))
    assert not allowed(response('feature',migration=False))
    correct=response('feature')
    assert allowed(correct)
    Path(correct,'closed.json').write_text('{"closed":true}')
    assert not allowed(correct)
    changed=response('feature')
    Path('hosting/handover.json').write_text('{}')
    assert not allowed(changed)
print('The approved merge reaches the approval gate only for a current, open migration preview of the PR branch and commit.')
