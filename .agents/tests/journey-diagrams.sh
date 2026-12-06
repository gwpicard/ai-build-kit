#!/usr/bin/env sh
# journey-diagrams.sh: both journeys render existing SVG assets and retain a text alternative.
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
python3 - "$ROOT" <<'PY'
from pathlib import Path
import re
import sys
import xml.etree.ElementTree as ET
root = Path(sys.argv[1])
for name in ('new-tool','existing-tool'):
    page = (root / f'site/src/content/docs/{name}.md').read_text()
    match = re.search(r'!\[([^\]]+)\]\(/ai-build-kit/([^)]*\.svg)\)',page)
    assert match and len(match[1]) > 20
    asset = root / 'site/public' / match[2]
    svg = ET.fromstring(asset.read_text())
    assert svg.tag == '{http://www.w3.org/2000/svg}svg'
    assert svg.attrib['viewBox']
    assert svg.find('{http://www.w3.org/2000/svg}title').text
    assert svg.find('{http://www.w3.org/2000/svg}desc').text
    assert 'Text alternative:' in page
    print(f'{name}: rendered SVG exists, is labelled and has a text alternative.')
PY
