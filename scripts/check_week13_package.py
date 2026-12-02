"""Validate the exact Week 13 student download and its three setup guides."""
from pathlib import Path
import ast,os,subprocess,sys,tempfile,zipfile
ROOT=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory(prefix='oo2026-week13-') as temporary:
    folder=Path(temporary)
    with zipfile.ZipFile(ROOT/'public/materials/lab_monitor_week13.zip') as archive:
        for name in archive.namelist():
            assert (folder/name).resolve().is_relative_to(folder.resolve()),name
            assert not any(part in name.split('/') for part in ('instructor','.venv','__pycache__','.mypy_cache','.pytest_cache')),name
            if name.endswith('.py'):ast.parse(archive.read(name).decode('utf-8'))
        archive.extractall(folder)
    project=folder/'lab_monitor'
    env={**os.environ,'PYTHONUTF8':'1','PYTHONDONTWRITEBYTECODE':'1','PYTHONPATH':str(project/'src')}
    def run(*args):
        p=subprocess.run([sys.executable,*args],cwd=project,env=env,capture_output=True,text=True,encoding='utf-8')
        assert p.returncode==0,p.stdout+p.stderr
        return p.stdout
    assert '72 passed' in run('-m','pytest','-q','-p','no:cacheprovider')
    assert 'Success' in run('-m','mypy','src/lab_monitor','--cache-dir',str(folder/'mypy-cache'))
    run('.github/skills/solid-review/scripts/check_dependencies.py')
    run('-m','lab_monitor')
    for lang in ('zh-TW','en','ja'):
        guide=(project/f'README.{lang}.md').read_text(encoding='utf-8')
        assert 'python -m venv .venv' in guide and 'python -m lab_monitor' in guide and 'python -m pytest' in guide
print('PASS: Week 13 ZIP, 72 tests, typing, dependency boundaries, demo and trilingual setup guides.')
