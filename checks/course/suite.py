# Driven from browser.py. Only synthetic data and local downloads are used here.
tasks=json.loads((base/'solutions.json').read_text(encoding='utf8'))
assert ev('course.map(l=>l.id)')==list(tasks)
tap=page.tap if w<500 else page.click
def change_knob(key,val):
 if key=='seek':
  click('#tools button:text-is("1τ")')
 elif key=='log':click('#save')
 else:
  loc=page.locator('#control-'+key)
  kind=loc.evaluate('el=>el.tagName')
  if kind=='DIV':tap(f'#control-{key} button[data-value="{val}"]')
  elif kind=='SELECT':loc.select_option(str(val))
  else:
   loc.fill(str(val))
   loc.dispatch_event('input')
  assert ev('key=>p[key]',key)==val,(key,val,ev('p'))
def close_panel():
 click('#close')
def test_switch():
 tap('#board [data-change=s]')
 assert not ev('p.s')
 tap('#board [data-change=s]')
 assert ev('p.s&&completed.has("loop")')
assert ev('running')
before=ev('document.querySelector("[data-flow]").style.strokeDashoffset')
page.wait_for_timeout(220)
assert before!=ev('document.querySelector("[data-flow]").style.strokeDashoffset')
test_switch()
tap('#board [data-change=w]')
assert ev('m.i===0')
shot('gap')
tap('#board [data-change=w]')
click('#play')
assert not ev('running')
click('#angle')
assert ev('angle===0')
click('#parts')
page.fill('#filterParts','LED')
click('[data-item=led]')
assert 'LED' in page.locator('#modalTitle').inner_text()
close_panel()
for id,steps in tasks.items():
 click('#map')
 ev('name=>document.querySelector("[data-lab="+name+"]").closest("details").open=true',id)
 click(f'[data-lab={id}]')
 assert ev('labNow.id')==id
 click('#reset')
 check()
 assert ev('!historyHere.pass')
 click('#predict button:first-of-type')
 click('#predict .plain')
 assert ev('autoExample && !historyHere.pass')
 if id in ['rect','led','parallel','project']:shot('example-'+id)
 click('#reset')
 if id=='meters':
  click('#view button:nth-child(2)')
  assert ev('diagram')
 if id=='rc':
  click('#control-off button:nth-child(2)')
  assert ev('m.sample(u).flow[0]<0')
  click('#reset')
 for k,v in steps:change_knob(k,v)
 assert ev('completed.has(labNow.id)&&historyHere.pass'),(id,ev('p'),ev('historyHere'))
 if id in ['project','cell','low','sensor','charge','rc','amp','rect','returns','modes','ohm','led','parallel']:shot('goal-'+id)
 if ev('!!m.sample'):
  ev('seek(.125)')
  assert ev('m.sample(.125).y.every((v,i)=>Math.abs(+$("point"+i).getAttribute("cy")-graphY(v,i))<1e-7)')
 if id in ['low','rlc']:
  click('#togglePlot')
  assert ev('spec.log')
  if id=='low':
   click('#tools button:text-is("fc")')
   assert abs(ev('spec.fn(spec.at)[0]')+3.01029995664)<1e-7
  shot(id+'-frequency')
 if id=='cell':
  assert ev('Math.abs(historyHere.fit.r-2)<1e-10&&Math.abs(historyHere.fit.E-6)<1e-10')
 if id=='project':
  assert ev('m.checks.every(Boolean)&&historyHere.cases.size===4')
  change_knob('lim',150)
  assert ev('!historyHere.pass&&historyHere.cases.size===0')
  click('#review summary')
  shot('limits')
 click('#guide')
 for l in (2,3,4):
  click(f'#content .segment:first-child button:nth-child({l})')
  if l==3:
   click('#content .segment:nth-child(2) button:nth-child(2)')
   assert ev('sub===1')
   click('#content .segment:nth-child(2) button:nth-child(3)')
   assert ev('!!$("content").querySelector("a")')
   if id=='low':shot('low-guide')
  check()
 close_panel()
 click('#lang')
 assert ev('english')
 check()
 if id in ['loop','sensor','project','rect','low']:shot('en-'+id)
 click('#lang')
 print(id,end=' ',flush=True)
assert ev('completed.size===course.length')
click('#book')
shot('notes')
with page.expect_download() as file:
 click('#content .primary')
csvpath=base/f'{w}-book.csv'
file.value.save_as(csvpath)
with csvpath.open(encoding='utf-8-sig') as stream:
 data=list(csv.reader(stream))
 assert len(data)==3 and all(len(row)==4 for row in data)
 assert '2 Ω' in data[-1][-1]
click('#content .record:first-of-type .plain' if page.locator('#content .record:first-of-type .plain').count() else '#content .record .plain >> nth=0')
assert ev("labNow.id==='cell'&&p.R===4&&!running")
page.reload()
assert ev('completed.size===course.length&&!bookmarks.length')
click('#map')
shot('all-complete')
close_panel()
check()


