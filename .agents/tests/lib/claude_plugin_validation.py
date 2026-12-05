"""Accept only the known root-context warning in a strict Claude JSON report."""
import json
from pathlib import Path
import stat
import struct
import sys

ROOT_WARNING = ('CLAUDE.md at the plugin root is not loaded as project context. '
                'To ship context with your plugin, use a skill (skills/<name>/SKILL.md) instead.')
REPORT_FIELDS = {'success', 'strict', 'target', 'manifest', 'contents', 'provides',
                 'hosts', 'runs', 'advice', 'directory'}
RESULT_FIELDS = {'file', 'type', 'errors', 'warnings', 'notes', 'gatingHooks', 'wasm', 'modules'}


def require(value, message):
    if not value:
        raise ValueError(message)


def icon_ok(root):
    icon = root / '.claude-plugin/icon.png'
    mode = icon.lstat()
    require(stat.S_ISREG(mode.st_mode) and 24 <= mode.st_size < 2 * 1024 * 1024,
            'The assembled plugin needs its regular PNG icon under 2 MB.')
    with icon.open('rb') as stream:
        header = stream.read(24)
    require(header[:16] == b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR', 'The plugin icon is not a PNG.')
    width, height = struct.unpack('>II', header[16:24])
    require(width == height and 512 <= width <= 2048, 'The plugin icon must be square, 512 to 2048 px.')


def check(report, status, root):
    root = Path(root).resolve()
    icon_ok(root)
    require(isinstance(report, dict) and set(report) <= REPORT_FIELDS,
            'Unknown validation report fields; inspect the CLI contract.')
    require(report.get('strict') is True and type(report.get('success')) is bool,
            'The CLI did not return a strict validation verdict.')
    selected = root / '.claude-plugin/marketplace.json'
    if not selected.is_file():
        selected = root / '.claude-plugin/plugin.json'
    require(isinstance(report.get('target'), str) and Path(report['target']).resolve() == selected,
            'The CLI validated a different manifest.')
    manifest, contents = report.get('manifest'), report.get('contents')
    require(isinstance(manifest, dict) and isinstance(contents, list)
            and isinstance(manifest.get('file'), str) and Path(manifest['file']).resolve() == selected,
            'The manifest or content results are absent.')
    accepted = 0
    for row in [manifest, *contents]:
        require(isinstance(row, dict) and set(row) <= RESULT_FIELDS,
                'Unknown per-file validation diagnostics.')
        require(isinstance(row.get('file'), str) and isinstance(row.get('type'), str)
                and isinstance(row.get('errors'), list) and not row['errors']
                and isinstance(row.get('warnings'), list) and isinstance(row.get('notes'), list),
                'A validation error or malformed diagnostic was reported.')
        file = Path(row['file']).resolve()
        require(file.is_relative_to(root), 'A diagnostic is outside the assembled plugin.')
        for warning in row['warnings']:
            require(isinstance(warning, dict) and set(warning) == {'path', 'message', 'code'}
                    and file == root / 'CLAUDE.md'
                    and warning == {'path': 'root', 'message': ROOT_WARNING, 'code': None},
                    'Strict validation found a warning other than the known root CLAUDE.md warning.')
            accepted += 1
    require(accepted <= 1, 'The root-context warning is duplicated.')
    # Older CI versions omit these directory checks. Any finding in newer
    # versions still fails, including an otherwise advisory missing listing icon.
    if 'directory' in report:
        directory = report['directory']
        require(isinstance(directory, dict)
                and set(directory) == {'profile', 'findings', 'undecided', 'incomplete', 'failure', 'notes'}
                and directory['profile'] is None and directory['findings'] == []
                and directory['undecided'] == [] and directory['incomplete'] is False
                and directory['failure'] is None and isinstance(directory['notes'], list),
                'Plugin directory findings are present, incomplete or unrecognised.')
    require(status == (1 if accepted else 0) and report['success'] is (accepted == 0),
            'The CLI exit status and inspected diagnostics disagree.')


if __name__ == '__main__':
    try:
        require(len(sys.argv) == 4, 'Supply report, CLI exit status and assembled plugin folder.')
        path = Path(sys.argv[1])
        require(path.is_file() and not path.is_symlink() and path.stat().st_size <= 4 * 1024 * 1024,
                'The bounded JSON validation report is unavailable.')
        check(json.loads(path.read_text()), int(sys.argv[2]), Path(sys.argv[3]))
    except (OSError, ValueError, TypeError, KeyError) as error:
        print('FAIL: ' + str(error), file=sys.stderr)
        sys.exit(1)
