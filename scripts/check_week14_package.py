#!/usr/bin/env python
"""Check the distributable ZIP. Optional --run requires its dependencies installed.

python check_week14_package.py path/to/ai-course-feedback-analyzer.zip
python check_week14_package.py path/to/ai-course-feedback-analyzer.zip --run

Default: stdlib-only archive/CSV/README/pin/syntax checks, no network or model call.
--run: extract into a temporary directory; run Django checks, migrations, offline
tests and demo_check with the current Python environment. It never installs.
"""
import argparse
import ast
import csv
import hashlib
import io
import json
import os
from pathlib import Path, PurePosixPath
import re
import subprocess
import sys
import tempfile
import zipfile

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive',type=Path)
    parser.add_argument('--run',action='store_true')
    args=parser.parse_args()
    root='feedback_analyzer/'
    checks=[]
    report={'artifact':str(args.archive), 'checks':checks, 'external_model_calls':0}
    try:
        raw=args.archive.read_bytes()
        report['sha256']=hashlib.sha256(raw).hexdigest()
        with zipfile.ZipFile(io.BytesIO(raw)) as archive:
            names=archive.namelist()
            if len(names)!=len(set(names)):
                raise ValueError('Duplicate ZIP members')
            required=['manage.py','requirements.txt','.env.example','README.md',
                      'README.zh-TW.md','README.en.md','README.ja.md','data/demo.csv',
                      'feedback/domain.py','feedback/services.py','feedback/views.py',
                      'feedback/tests.py','feedback/migrations/0001_initial.py',
                      'feedback/management/commands/demo_check.py','examples/README.md',
                      'examples/context-manifest.json']
            for member in names:
                path=PurePosixPath(member)
                if not member.startswith(root) or path.is_absolute() or '..' in path.parts or '\\' in member:
                    raise ValueError(f'Unsafe member: {member}')
                if any(x in path.parts for x in ('.venv','__pycache__','.git','.pytest_cache')) or path.name=='.env' or path.name.startswith('db.sqlite3') or path.suffix=='.pyc':
                    raise ValueError(f'Private/generated file: {member}')
            for member in required:
                if root+member not in names:
                    raise ValueError(f'Missing required file: {member}')
            checks.append({'name':'archive-members','passed':True,'files':len(names)})
            compiled=0
            for member in names:
                if member.endswith('.py'):
                    ast.parse(archive.read(member).decode('utf-8-sig'),filename=member)
                    compiled+=1
            checks.append({'name':'python-syntax','passed':True,'files':compiled})
            requirements=archive.read(root+'requirements.txt').decode('utf-8-sig').splitlines()
            pins=[line.strip() for line in requirements if line.strip() and not line.startswith('#')]
            if not pins or not all(re.fullmatch(r'[A-Za-z0-9_.-]+==[A-Za-z0-9_.+!-]+',line) for line in pins):
                raise ValueError('Main requirements must be exactly pinned')
            if not any(re.fullmatch(r'Django==5\.2\.[0-9]+',line,re.I) for line in pins):
                raise ValueError('Expected Django 5.2 pin')
            checks.append({'name':'dependency-pins','passed':True,'pins':len(pins)})
            records=list(csv.DictReader(io.StringIO(archive.read(root+'data/demo.csv').decode('utf-8-sig'))))
            if not 12<=len(records)<=18 or len({row['id'] for row in records})!=len(records):
                raise ValueError('Invalid synthetic demo data')
            checks.append({'name':'synthetic-csv','passed':True,'records':len(records)})
            for language in ['zh-TW','en','ja']:
                text=archive.read(root+f'README.{language}.md').decode('utf-8-sig')
                for token in ['python -m venv .venv','python manage.py migrate','python manage.py test','examples/','9055']:
                    if token not in text:
                        raise ValueError(f'Missing README instruction {language}: {token}')
            checks.append({'name':'trilingual-guides','passed':True})
            template=archive.read(root+'feedback/templates/feedback/dashboard.html').decode('utf-8')
            for token in ['htmx.org@2.0.4','chart.js@4.4.8','{% csrf_token %}','json_script']:
                if token not in template:
                    raise ValueError(f'Missing template protection/pin: {token}')
            checks.append({'name':'ui-contract','passed':True})
            if args.run:
                with tempfile.TemporaryDirectory(prefix='week14-check-') as directory:
                    archive.extractall(directory)
                    project=Path(directory)/'feedback_analyzer'
                    env=os.environ.copy()
                    env.update({'LLM_PROVIDER':'demo','PYTHONIOENCODING':'utf-8','PYTHONDONTWRITEBYTECODE':'1'})
                    for command in [['check'],['makemigrations','--check','--dry-run'],['migrate','--noinput'],['test'],['demo_check']]:
                        process=subprocess.run([sys.executable,'manage.py',*command],cwd=project,env=env,
                                               capture_output=True,text=True,encoding='utf-8',errors='replace',timeout=180)
                        checks.append({'name':'django-'+' '.join(command),'passed':process.returncode==0,
                                       'exit_code':process.returncode,'output':(process.stdout+process.stderr)[-5000:]})
                        if process.returncode:
                            raise ValueError('Django check failed: '+' '.join(command))
        report['passed']=True
    except Exception as exc:
        report['passed']=False
        report['error']=str(exc)
    print(json.dumps(report,indent=2,ensure_ascii=False))
    return 0 if report['passed'] else 1

if __name__=='__main__':
    raise SystemExit(main())
