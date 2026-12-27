from pathlib import Path
import os, zipfile, tempfile
root=Path(__file__).resolve().parents[2]
cache=root/'checks'/'tmp'
cache.mkdir(exist_ok=True)
os.environ.update(TEMP=str(cache),TMP=str(cache))
from playwright.sync_api import sync_playwright
with tempfile.TemporaryDirectory(dir=cache,prefix='课件 复制 ') as td, sync_playwright() as pw:
    with zipfile.ZipFile(root/'交付'/'Circuit-Atlas-0.2-离线试学.zip') as archive:
        assert set(archive.namelist())=={'先读我.txt','index.html','分级任务单.html'}
        archive.extractall(td)
    b=pw.chromium.launch(channel='msedge',headless=True)
    ctx=b.new_context(offline=True)
    page=ctx.new_page()
    page.set_default_timeout(4500)
    page.goto((Path(td)/'index.html').as_uri())
    page.click('#wireKit')
    for a in ['+','1','2','3','4','−']:page.click(f'[data-pin="{a}"]')
    assert page.evaluate('solveKit(kit.id,kit.wires,kit.on).complete')
    page.goto((Path(td)/'分级任务单.html').as_uri())
    with ctx.expect_page() as pop:
        page.click('a[href="index.html#project"]')
    exercise=pop.value
    exercise.wait_for_load_state()
    assert exercise.evaluate('labNow.id==="project" && !navigator.onLine')
    exercise.click('#designKit')
    exercise.click('#content button:text-is("50 Hz 干扰")')
    assert exercise.evaluate("!!$('designPlot')")
    b.close()
print('Portable archive passed offline extraction, wiring, worksheet link, final design')
