"""Names of the required project and application checks in kit workflows."""

import re


def required_jobs(workflow):
    required = ["project-check"]
    inside_jobs = False
    job_indent = None
    for line in workflow.splitlines():
        content = line.lstrip(" ")
        if not content or content.startswith("#"):
            continue
        indent = len(line) - len(content)
        if indent == 0:
            inside_jobs = bool(re.fullmatch(r"""(?:jobs|'jobs'|"jobs"):\s*(?:#.*)?""", content))
            job_indent = None
        elif inside_jobs:
            if job_indent is None:
                job_indent = indent
            if indent == job_indent:
                key = re.fullmatch(r"""(['"]?)(build-check|recipe-check)\1:\s*(?:#.*)?""", content)
                if key and key[2] not in required:
                    required.append(key[2])
    return required
