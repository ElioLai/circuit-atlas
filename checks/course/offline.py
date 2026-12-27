from pathlib import Path
import os, sys, threading, tempfile, shutil, time, json
base=Path(__file__).resolve().parent
root=base.parents[1]
sys.path.insert(0,str(root))
from local import Preview,ThreadingHTTPServer
cache=root/'checks'/'tmp'
cache.mkdir(exist_ok=True)
os.environ.update(TEMP=str(cache),TMP=str(cache))
from playwright.sync_api import sync_playwright

def preview():
    server=ThreadingHTTPServer(('127.0.0.1',0),Preview)
    thread=threading.Thread(target=server.serve_forever,daemon=True)
    thread.start()
    return server

with tempfile.TemporaryDirectory(dir=cache,prefix='offline-') as d, sync_playwright() as pw:
    tmp=Path(d)
    copy=tmp/'assets'
    shutil.copytree(root/'pwa',copy)
    Preview.root=copy
    # Simulate an earlier cache, preserving the real project files.
    (copy/'sw.js').write_text((copy/'sw.js').read_text(encoding='utf8').replace('const version=prefix+', "const version=prefix+'older-'+"),encoding='utf8')
    (copy/'index.html').write_text((copy/'index.html').read_text(encoding='utf8').replace('<body>','<body data-test="older">'),encoding='utf8')
    server=preview()
    url=f'http://127.0.0.1:{server.server_port}/'
    rooturl=url+'index.html'
    opts=dict(user_data_dir=str(tmp/'edge'),channel='msedge',headless=True,viewport=dict(width=1366,height=820))
    ctx=pw.chromium.launch_persistent_context(**opts)
    page=ctx.pages[0]
    page.set_default_timeout(9000)
    page.goto(url)
    page.wait_for_function('!!navigator.serviceWorker.controller')
    assert page.evaluate('document.body.dataset.test')=='older'
    assert page.evaluate("async()=>{const n=await caches.keys();return (await (await caches.open(n[0])).keys()).length}")==4
    page.evaluate("async()=>{await caches.open('unrelated-check');enter('ohm');edit('R',150);setLanguage()}")
    assert page.evaluate("completed.has('ohm')&&english")
    shutil.copy2(root/'pwa'/'sw.js',copy/'sw.js')
    shutil.copy2(root/'pwa'/'index.html',copy/'index.html')
    page.evaluate('''async()=>{
      const reg=await navigator.serviceWorker.ready
      const next=new Promise(res=>navigator.serviceWorker.addEventListener("controllerchange",()=>res(true),{once:true}))
      await reg.update()
      return Promise.race([next,new Promise(res=>setTimeout(()=>res(false),8000))])
    }''')
    page.reload()
    page.wait_for_function("!document.body.dataset.test")
    keys=page.evaluate('caches.keys()')
    assert len(keys)==2 and 'unrelated-check' in keys and all('older-' not in name for name in keys)
    print('Cache upgrade, scope, asset count and progress OK',flush=True)
    ctx.close()
    server.shutdown()
    server.server_close()
    ctx=pw.chromium.launch_persistent_context(**opts,offline=True)
    page=ctx.pages[0]
    page.set_default_timeout(9000)
    page.on('requestfailed',lambda req:print('blocked',req.url,req.failure,flush=True))
    page.on('pageerror',lambda err:print('error',str(err),flush=True))
    page.on('response',lambda resp:print('response',resp.url,resp.status,resp.from_service_worker,flush=True))
    page.goto(rooturl+'#project',wait_until='domcontentloaded',timeout=20000)
    assert page.evaluate("!navigator.onLine&&labNow.id==='project'&&english&&completed.has('ohm')")
    page.click('#designKit')
    page.click('button:text-is("Heat step")')
    page.screenshot(path=str(base/'offline-restart.png'))
    page.goto(url+'#loop',wait_until='domcontentloaded',timeout=20000)
    assert page.evaluate("!navigator.onLine&&labNow.id==='loop'")
    ctx.close()
    print('Offline restart, file and root URLs, English and deep links OK',flush=True)

