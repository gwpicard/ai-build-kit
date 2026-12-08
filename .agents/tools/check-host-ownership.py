"""Check which kit owns commands and detect deployment instructions in active Build skills."""
from pathlib import Path
import re
import subprocess
import sys

# These files describe an application dependency; they do not operate it.
SUPABASE_FILES = {
    'merge/scripts/handover-validator.cjs',
    'maintain/scripts/draft-handover.cjs',
    'maintain/references/older-handover.md',
    'maintain/scripts/upgrade-check.py',
}
SUPABASE = re.compile(r'supabase', re.I)
COMMANDS = {'setup-ai-build-kit','shape','implement','maintain','what-now'}
# Render is also a code operation; require its domain or a hosting context.
VENDORS = re.compile(
    r'\b(?:coolify|vercel|supabase|netlify|heroku|railpack|railway|hetzner|hostinger|firebase|digitalocean|cloudflare)\b'
    r'|\bfly\.io\b|\brender\.com\b'
    r'|\b(?:deploy(?:ment|ing|ed|s)?|host(?:ing|ed|s)?|provision(?:ing|ed)?|publish(?:ing|ed)?)\b'
    r'[^\n.!?]*\b(?:to|on|using|via)\s+render\b'
    r'|\b(?:the|your)\s+render\s+(?:deployment|hosting|dashboard|account|service)\b', re.I)
OPERATIONS = re.compile(r'(?im)^\s*(?:[-*]\s+|\d+\.\s+)?(?:run\s+`?(?:docker\s+stack\s+deploy|terraform\s+apply|tofu\s+apply)|deploy\s+(?:the\s+)?(?:app(?:lication)?|tool|service|release)\s+to\s+(?:the\s+)?(?:live|production)|(?:restore|back up)\s+(?:the\s+)?(?:live|production)\s+database|roll\s+back\s+(?:the\s+)?(?:production|live)\s+(?:app|release))')
HOSTING_STEPS = re.compile(
    r'''(?:^|['"`])\s*(?:(?://|[-*]|\d+\.)\s*)?(?:deploy|provision|publish|host)\s+(?:(?:the|a|an|your)\s+)?(?:app(?:lication)?|tool|service|release|server|infrastructure|supabase)\b'''
    r'|\b(?:deployment|hosting|provisioning|publishing)\s+(?:instructions|steps)\b', re.I | re.M)
# Catch direct operating instructions, including prose that wraps across lines.
# A request or a report from Host Kit is evidence, not an instruction to operate.
LIVE_STEP = re.compile(
    r'(?:^|[.!?]\s+)\s*(?:[-*]\s+|\d+\.\s+)?'
    r'(?P<context>(?:(?:once live|before retirement|on the host|in production),\s*)?)'
    r'(?P<action>(?:read|inspect|check|monitor|review|download|export|rotate|set|configure|'
    r'change|grant|revoke|remove|restore|back up|roll back|run|apply|deploy|arrange)\b'
    r'[^.!?]*)(?=[.!?]|$)', re.I)
LIVE_TARGET = re.compile(
    r'\b(?:live|production|uptime)\b|\bhost(?:ed)?\b(?!\s+(?:kit|record)\b)'
    r'|\bexternal trigger\b', re.I)
LIVE_RESOURCE = re.compile(
    r'\b(?:alerts?|bills?|spending|costs?|logs?|uptime|backups?|restores?|database|'
    r'data|files?|release|app|tool|previews?|deploy(?:ment)?|settings?|migrations?|'
    r'access|permissions?|secrets?|tokens?|credentials?|trigger)\b', re.I)


def live_steps(content):
    for paragraph in re.split(r'\n\s*\n', content):
        paragraph = re.sub(r'\s+', ' ', paragraph).strip()
        for step in LIVE_STEP.finditer(paragraph):
            action = step['action']
            if re.match(r'(?:read|check|review) (?:the )?(?:validated )?host record\b', action, re.I):
                continue
            if ((step['context'].lower().startswith('before retirement')
                 or LIVE_TARGET.search(step.group())) and LIVE_RESOURCE.search(action)):
                yield step.group().strip()


root=Path(sys.argv[1])
skills=root/'.agents/skills'
errors=[]
inventory=(root/'.agents/tools/kit-inventory.txt').read_text().splitlines()
if {x.split()[1] for x in inventory if x.startswith('command ')} != COMMANDS or (skills/'setup-hosting').exists():
    errors.append('Build command inventory or command folder differs')
# Match the release builder's source boundary, including new source files but
# excluding ignored dependency and build folders. Staged ignored files count.
try:
    listed=subprocess.run(['git','-C',str(root),'ls-files','-z','--cached','--others','--exclude-standard','--','.agents/skills','templates'],capture_output=True,check=False)
except OSError:
    listed=None
if listed is not None and listed.returncode == 0:
    paths=[root/entry.decode() for entry in listed.stdout.split(b'\0') if entry]
else:
    paths=list(skills.rglob('*')) + list((root/'templates').rglob('*'))
# Public guidance can also send a Build user into a live account. These files
# are outside the provider-name check because they explain hosting choices.
public = [root/name for name in ('README.md', 'CONTRIBUTING.md', 'SECURITY.md',
                                'docs/COMPATIBILITY.md', 'docs/PHILOSOPHY.md',
                                'docs/PROMISES.md')]
for folder in ('site/src/content/docs', 'site/data'):
    public.extend((root/folder).rglob('*.md'))
    public.extend((root/folder).rglob('*.mdx'))
for path in public:
    if path.is_file() and any(live_steps(path.read_text())):
        errors.append(path.relative_to(root).as_posix() + ': direct live operating step')
for path in paths:
    is_template=path.is_relative_to(root/'templates')
    if not path.is_file() or (not is_template and path.suffix not in {'.md','.mdx','.sh','.py','.cjs','.mjs','.js','.jsx','.ts','.tsx','.yml','.yaml','.json','.toml'}):
        continue
    rel=path.relative_to(skills).as_posix() if path.is_relative_to(skills) else path.relative_to(root).as_posix()
    if rel in {'maintain/scripts/kit-released-copies.json','maintain/scripts/kit-retired-skills.json',
               'setup-ai-build-kit/templates/foundation/claude-settings.json'}:
        continue
    if is_template:
        data=path.read_bytes()
        if b'\0' in data:
            if path.suffix in {'.md','.sh','.py','.mjs','.js','.ts','.tsx','.sql','.json','.yml','.yaml','.toml','.css'} or path.name in {'Dockerfile','.env.example'}:
                errors.append(rel + ': text template contains a null byte')
            continue
        content=data.decode('utf-8', errors='replace')
    else:
        content=path.read_text()
    # PostgreSQL's optional adapter is a dependency, not a hosting instruction.
    if is_template and path.name == 'package-lock.json':
        content=re.sub(r'"(?:pg-cloudflare|node_modules/pg-cloudflare)"(?=\s*:)|https://registry\.npmjs\.org/pg-cloudflare/-/pg-cloudflare-[0-9.]+\.tgz', '', content)
    if any(live_steps(content)):
        errors.append(rel + ': direct live operating step')
    operation_content=content
    if rel in SUPABASE_FILES:
        content=SUPABASE.sub('', content)
    elif SUPABASE.search(content):
        errors.append(rel)

    if rel=='screen-check/SKILL.md':
        content=content.replace('Vercel Web Interface Guidelines','').replace('github.com/vercel-labs/web-interface-guidelines','')
    if VENDORS.search(content) or OPERATIONS.search(operation_content) or HOSTING_STEPS.search(operation_content):
        errors.append(rel)
for issue in errors:
    print(issue,file=sys.stderr)
raise SystemExit(bool(errors))
