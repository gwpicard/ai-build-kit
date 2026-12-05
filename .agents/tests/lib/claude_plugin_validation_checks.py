"""Fault checks for the one permitted warning in strict plugin validation."""
import copy
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

import claude_plugin_validation as reader


class Checks(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(prefix='plugin-report-')
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        folder = self.root / '.claude-plugin'
        folder.mkdir()
        (folder / 'plugin.json').write_text('{}')
        shutil.copyfile(Path(__file__).resolve().parents[3] / '.claude-plugin/icon.png', folder / 'icon.png')
        (self.root / 'CLAUDE.md').write_text('Synthetic root context.\n')
        result = dict(file=str(folder / 'plugin.json'), type='plugin', errors=[], warnings=[], notes=[])
        self.report = dict(success=False, strict=True, target=result['file'], manifest=result,
                           contents=[dict(result, file=str(self.root / 'CLAUDE.md'),
                               warnings=[dict(path='root', message=reader.ROOT_WARNING, code=None)])])

    def check(self, report=None, status=1):
        reader.check(self.report if report is None else report, status, self.root)

    def test_old_ci_and_new_informational_sections_accept_only_root_warning(self):
        self.check()
        self.report.update(provides={'commands': ['fixture:example']}, hosts={}, runs={}, advice=[])
        self.report['directory'] = dict(profile=None, findings=[], undecided=[], incomplete=False,
                                        failure=None, notes=[])
        self.check()

    def test_no_diagnostics_requires_success_and_zero_exit(self):
        self.report.update(success=True, contents=[])
        self.check(status=0)
        with self.assertRaises(ValueError):
            self.check(status=1)

    def test_errors_in_manifest_or_component_refuse(self):
        for component in (False, True):
            row = copy.deepcopy(self.report)
            target = row['contents'][0] if component else row['manifest']
            target['errors'] = [dict(path='schema', message='Synthetic invalid manifest or skill')]
            with self.assertRaises(ValueError):
                self.check(row)

    def test_unknown_warning_changed_message_or_wrong_file_refuse(self):
        for mutation in ('message', 'file', 'code', 'shape', 'duplicate'):
            row = copy.deepcopy(self.report)
            if mutation == 'message': row['contents'][0]['warnings'][0]['message'] += ' changed'
            if mutation == 'file': row['contents'][0]['file'] = str(self.root / 'skills/other/SKILL.md')
            if mutation == 'code': row['contents'][0]['warnings'][0]['code'] = 'UNKNOWN'
            if mutation == 'shape': row['contents'][0]['warnings'][0]['extra'] = True
            if mutation == 'duplicate': row['contents'] *= 2
            with self.assertRaises(ValueError):
                self.check(row)

    def test_directory_icon_and_other_findings_refuse(self):
        for severity in ('warning', 'error', 'unknown'):
            row = copy.deepcopy(self.report)
            row['directory'] = dict(profile=None, findings=[dict(code='ICON_MISSING', severity=severity)],
                                    undecided=[], incomplete=False, failure=None, notes=[])
            with self.assertRaises(ValueError):
                self.check(row)

    def test_unknown_or_incomplete_diagnostic_sections_refuse(self):
        for mutation in ('top', 'result', 'directory', 'incomplete', 'undecided', 'failure'):
            row = copy.deepcopy(self.report)
            row['directory'] = dict(profile=None, findings=[], undecided=[], incomplete=False,
                                    failure=None, notes=[])
            if mutation == 'top': row['diagnostics'] = []
            if mutation == 'result': row['contents'][0]['unknown'] = []
            if mutation == 'directory': row['directory']['unknown'] = []
            if mutation == 'incomplete': row['directory']['incomplete'] = True
            if mutation == 'undecided': row['directory']['undecided'] = ['unread']
            if mutation == 'failure': row['directory']['failure'] = 'unread'
            with self.assertRaises(ValueError):
                self.check(row)

    def test_wrong_target_strict_or_exit_contract_refuse(self):
        for mutation in ('target', 'strict', 'success', 'contents'):
            row = copy.deepcopy(self.report)
            if mutation == 'target': row['target'] = str(self.root / 'other.json')
            if mutation == 'strict': row['strict'] = False
            if mutation == 'success': row['success'] = True
            if mutation == 'contents': row['contents'] = None
            with self.assertRaises(ValueError):
                self.check(row)
        with self.assertRaises(ValueError):
            self.check(status=2)

    def test_missing_linked_wrong_format_or_small_icon_refuse(self):
        icon = self.root / '.claude-plugin/icon.png'
        original = icon.read_bytes()
        for mutation in ('missing', 'link', 'format', 'dimensions'):
            icon.unlink()
            if mutation == 'link': icon.symlink_to(self.root / 'CLAUDE.md')
            if mutation == 'format': icon.write_bytes(b'x' * 24)
            if mutation == 'dimensions': icon.write_bytes(original[:16] + b'\x00\x00\x00@' * 2 + original[24:])
            with self.assertRaises((ValueError, OSError)):
                self.check()
            if icon.exists() or icon.is_symlink(): icon.unlink()
            icon.write_bytes(original)

    def test_malformed_report_cli_refuses(self):
        report = self.root / 'report.json'
        report.write_text('{')
        result = subprocess.run([sys.executable, '-B', str(Path(reader.__file__)), str(report),
                                 '1', str(self.root)], capture_output=True)
        self.assertEqual(result.returncode, 1)


if __name__ == '__main__':
    unittest.main()
