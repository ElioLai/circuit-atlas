from pathlib import Path
import os, sys, json, traceback, time, csv
base=Path(__file__).resolve().parent
root=base.parents[1]
cache=root/'checks'/'tmp'
cache.mkdir(exist_ok=True)
os.environ.update(TEMP=str(cache),TMP=str(cache))
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
action=sys.argv[1] if len(sys.argv)>1 else 'basic'
url=(root/'审阅/index.html').as_uri()
def shot(label):
 path=base/f'{w}-{label}.png'
 page.screenshot(path=str(path),full_page=True)
 im=Image.open(path)
 im.thumbnail((990,900));im.save(path.with_stem(path.stem+'-sm'))
def open_lab(k):
 ev('k=>enter(k)',k)
def check():
 assert not errors,errors
 assert ev('document.documentElement.scrollWidth <= innerWidth+1'),ev('[innerWidth,document.documentElement.scrollWidth,labNow.id]')
 assert not ev(r'/undefined|NaN|Infinity|\[object/.test(document.body.innerText)'),ev('document.body.innerText')
def visit():
 page.goto(url)
 page.wait_for_timeout(260)
 print('open',errors, flush=True)
 check()
 assert ev('!navigator.onLine && course.length===30')
 if action=='basic':
  shot('first')
  click('#map');shot('map')
  click('#close')
  for k in ['series','parallel','meters','wire','ohm','rc','project']:
   open_lab(k);check();shot(k)
 elif action=='gallery':
  for k in ev('course.map(x=>x.id)'):
   open_lab(k)
   check()
   shot(k)
   if ev('labNow.stage<2'):
    ev('changeView(1)');shot(k+'-symbol')
    check()
   print(k,end=' ',flush=True)
 elif action=='extra':
  exec((base/'extra.py').read_text(encoding='utf-8'),globals().copy())
 elif action=='layout':
  exec((base/'layout.py').read_text(encoding='utf-8'),globals().copy())
 elif action=='kit':
  exec((base/'kit.py').read_text(encoding='utf-8'),globals().copy())
 elif action=='release':
  shot('first')
  for suite in ['suite','kit']:
   exec((base/(suite+'.py')).read_text(encoding='utf-8'),globals().copy())
   page.goto(url);ev('enter("loop",true)')
 elif action=='full':
  exec((base/'suite.py').read_text(encoding='utf-8'),globals().copy())
 print('pass',w,flush=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='msedge',headless=True)
 print(b.version,flush=True)
 for w in ([int(x) for x in sys.argv[2:]] or [1366,390]):
  page=b.new_page(viewport={'width':w,'height':844 if w<500 else 820},offline=True,has_touch=w<500,is_mobile=w<500,accept_downloads=True)
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)+' '+str(e.stack)))
  page.on('request',lambda r:errors.append(r.url) if not r.url.startswith('file:') else None)
  page.set_default_timeout(2500)
  ev,click=page.evaluate,page.click
  try:visit()
  except Exception:
   print('ERRORS',errors)
   shot('failure')
   raise
  page.close()
 b.close()






