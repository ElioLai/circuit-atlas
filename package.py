"""Package reviewed assets only. Never include temporary profiles or earlier projects."""
from pathlib import Path
import hashlib, zipfile, re
root=Path(__file__).resolve().parent
output=root/'交付'
output.mkdir(exist_ok=True)
review=[root/'审阅'/name for name in ['index.html','分级任务单.html','先读我.txt']]
review.append(root/'LICENSE')
sources=[root/p for p in ('README.md','依据与边界.md','资料索引.md','build.ps1','package.py','local.py','checks/release.md','checks/math.cjs','.gitignore','.gitattributes')]
sources+=review
for folder in ('src','pwa'):
    sources.extend(p for p in (root/folder).rglob('*') if p.is_file() and '__pycache__' not in p.parts)
sources.extend(p for p in (root/'checks/course').glob('*') if p.suffix in ['.py','.cjs','.json'])
for img in re.findall(r'\((course/[^)]+\.png)\)',(root/'checks/release.md').read_text(encoding='utf8')):
    sources.append(root/'checks'/img)
for name,items in [('离线试学',review),('源码与核验',sources)]:
    target=output/f'Circuit-Atlas-0.2-{name}.zip'
    with zipfile.ZipFile(target,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as archive:
        for file in sorted(set(items)):
            assert file.is_file() and file.resolve().is_relative_to(root),file
            content=file.read_bytes()
            if file.suffix not in ['.png']:
                text=content.decode('utf-8-sig')
                assert not re.search(r'(?i)([a-z]:[\\/](?:users|projects|tools|tests|github)\b|codex:/{2}|drive\.google\.com|api[_-]?key\s*=)',text),file
            archive.write(file,file.name if name=='离线试学' else file.relative_to(root).as_posix())
    with zipfile.ZipFile(target) as archive:
        assert archive.testzip() is None
        for f in archive.namelist():
            assert not f.startswith('/') and '..' not in f.split('/')
        index='index.html' if name=='离线试学' else '审阅/index.html'
        assert archive.read(index)==review[0].read_bytes()
        print(name,len(archive.namelist()),target.stat().st_size,hashlib.sha256(target.read_bytes()).hexdigest())
