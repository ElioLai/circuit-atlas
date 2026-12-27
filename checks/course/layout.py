# Exercise bilingual controls, all min/max selections and SVG data in a browser.
def inspect_all():
 return ev("""()=>{
 const issues=[]
 const isBad=q=>/NaN|Infinity|undefined|\\[object/.test(q)
 let count=0
 for(const l of course){
  enter(l.id,true)
  const tick=()=>{
   count++
   if(document.body.scrollWidth>innerWidth+1)issues.push([l.id,'page',JSON.stringify(p),innerWidth,document.body.scrollWidth])
   for(const [sel,el] of ['.head','.toolbar','#controls','#results','#tools','.sceneHead','#key','#feedback','#stage'].map(s=>[s,document.querySelector(s)])){
    if(el.clientWidth&&el.scrollWidth>el.clientWidth+2)issues.push([l.id,'overflow',sel,el.scrollWidth,el.clientWidth])
   }
   if(isBad($('board').innerHTML)||isBad($('chart').innerHTML)||isBad(document.body.innerText))issues.push([l.id,'NaN'])
   const unknown=[...$('board').querySelectorAll('[data-flow]')].some(el=>+el.dataset.flow>=(m.sample?m.sample(.2):m).flow.length)
   if(unknown)issues.push([l.id,'flow'])
   for(const node of $('board').querySelectorAll('text')){
    const box=node.getBoundingClientRect(),frame=$('board').getBoundingClientRect()
    if(box.left<frame.left-5||box.right>frame.right+5)issues.push([l.id,'label',node.textContent])
   }
  }
  tick()
  for(const [k,field] of Object.entries(l.fields)){
   if(Array.isArray(field[2])){for(const v of field[3]){edit(k,v);tick()}}
   else for(const v of [field[2],field[3]]){edit(k,v);tick()}
   edit(k,field[1])
  }
  if(m.sample){seek(.375);tick()}
  if(l.stage<2){changeView(true);tick()}
 }
 return {count,issues}
}""")
for lang in ['zh','en']:
 s=inspect_all()
 print(w,lang,s['count'],len(s['issues']),s['issues'][:8],flush=True)
 (base/f'{w}-{lang}-layout.json').write_text(json.dumps(s,ensure_ascii=False,indent=2),encoding='utf8')
 assert not s["issues"]
 for name in ['meter','logic','gen','amp','project','loop']:
  if name=='meter':name='meters'
  open_lab(name)
  shot('layout-'+lang+'-'+name)
 if lang=='zh':
  for name in ev('Object.keys(extraParts)'):
   ev("name=>partDetail(name)",name)
   for field in page.locator('#miniPanel input').all():field.press('End')
   for field in page.locator('#miniPanel select').all():field.select_option(index=1)
   shot('mini-'+name)
   assert ev("!!$('miniResult').innerText&&$('content').scrollWidth<=$('panel').clientWidth+2")
   click('#close')
  click('#lang')
 check()
assert not errors

