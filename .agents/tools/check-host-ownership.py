"""Check which kit owns commands and detect deployment instructions in active Build skills."""
from pathlib import Path
import re
import sys

COMMANDS = {'setup-ai-build-kit','shape','implement','maintain','what-now'}
VENDORS = re.compile(r'\b(?:coolify|vercel|supabase|netlify|heroku|railpack|railway|hetzner|hostinger|firebase|digitalocean)\b|\bfly\.io\b',re.I)
OPERATIONS = re.compile(r'(?im)^\s*(?:[-*]\s+|\d+\.\s+)?(?:run\s+`?(?:docker\s+stack\s+deploy|terraform\s+apply|tofu\s+apply)|deploy\s+(?:the\s+)?(?:app(?:lication)?|tool|service|release)\s+to\s+(?:the\s+)?(?:live|production)|(?:restore|back up)\s+(?:the\s+)?(?:live|production)\s+database|roll\s+back\s+(?:the\s+)?(?:production|live)\s+(?:app|release))')
root=Path(sys.argv[1])
skills=root/'.agents/skills'
errors=[]
inventory=(root/'.agents/tools/kit-inventory.txt').read_text().splitlines()
if {x.split()[1] for x in inventory if x.startswith('command ')} != COMMANDS or (skills/'setup-hosting').exists():
    errors.append('Build command inventory or command folder differs')
for path in skills.rglob('*'):
    if not path.is_file() or path.suffix not in {'.md','.sh','.py','.cjs','.yml','.json'}:
        continue
    rel=path.relative_to(skills).as_posix()
    if rel in {'maintain/scripts/kit-released-copies.json','maintain/scripts/kit-retired-skills.json',
               'setup-ai-build-kit/templates/foundation/claude-settings.json'}:
        continue
    content=path.read_text()
    # Only the legacy application's data-folder name is allowed in this reader.
    if rel=='maintain/scripts/draft-handover.cjs':
        content=content.replace("const legacyDataFolder = 'supabase';", '')
    if rel=='screen-check/SKILL.md':
        content=content.replace('Vercel Web Interface Guidelines','').replace('github.com/vercel-labs/web-interface-guidelines','')
    if VENDORS.search(content) or (path.suffix=='.md' and OPERATIONS.search(content)):
        errors.append(rel)
for issue in errors:
    print(issue,file=sys.stderr)
raise SystemExit(bool(errors))
