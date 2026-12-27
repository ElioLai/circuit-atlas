
function enter(id,reset=false){
 id=validId(id)
 if($('panel').open)$('panel').close()
 const previous=labNow?.id
 if(labNow&&!reset)states[previous]={p,historyHere,u,spectral,diagram,angle,answer,hintShown,autoExample}
 if(reset)delete states[id]
 labNow=labs[id]
 const hasRC=['rc','low'].includes(id)&&['rc','low'].includes(previous)
 const shared=hasRC&&!reset?{R:p.R,C:p.C}:{}
 if(states[id]){
  ;({p,historyHere,u,spectral,diagram,angle,answer,hintShown,autoExample}=states[id])
  if(hasRC&&(p.R!==shared.R||p.C!==shared.C)){Object.assign(p,shared);autoExample=false}
 }else{
  p={...labNow.defaults,...shared}
  historyHere={};u=0;angle=labNow.stage<=1?-3:0;diagram=false;spectral=false
  answer=-1;hintShown=false;autoExample=false
 }
 phaseOffset=[];level=0;sub=0
 running=!reduceMotion.matches
 if(id!==location.hash.slice(1)&&!(id==='loop'&&!location.hash)){
  try{history.pushState(null,'','#'+id)}catch{location.hash=id}
 }
 paint()
 if(!reset)pageStart()
}
function updateActivity(){
 const id=labNow.id,h=historyHere
 if(id==='loop'&&!m.i)h.dark=true
 if(id==='link'){
  if(p.mat===1)h.copper=true
  if(p.mat===2)h.graphite=true
 }
 if(id==='parallel'){
  if(p.a&&!p.b)h.left=true
  if(!p.a&&p.b)h.right=true
 }
 if(id==='meters'&&p.U===6&&p.A===100&&p.B===200)(h.probes??=new Set()).add(p.probe)
 if(id==='project'){
  const sig=[p.pull,p.cut,p.uf,p.lim].join('/')
  if(h.design!==sig){h.design=sig;h.cases=new Set()}
  if(m.checks.every(Boolean))h.cases.add(p.event)
 }
 const ok=!!labNow.pass(p,m,h,u)
 if(ok&&!completed.has(id)){
  completed.add(id)
  const saved=safeWrite('done',[...completed])
  toast(t(saved?'挑战完成，已记录 ✓|Challenge complete ✓':'挑战完成，本次有效 ✓|Challenge complete for this visit ✓'))
 }
 h.pass=ok
}
function formControls(){
 $('controls').innerHTML=Object.entries(labNow.fields).map(([key,field])=>{
  const [name,def,min,max,step,unit]=field
  if(Array.isArray(min)){
   let pick
   if(min.length>=5){
    pick=`<select aria-label="${t(name)}" id="control-${key}" onchange="edit('${key}',Number(this.value),true)">`+min.map((lbl,i)=>`<option value="${max[i]}" ${p[key]===max[i]?'selected':''}>${t(lbl)}</option>`).join('')+'</select>'
   }else{
    pick=`<div class="segment" id="control-${key}" role="group" aria-label="${t(name)}">`+
    min.map((lbl,i)=>btn(t(lbl),`edit('${key}',${max[i]})`,p[key]===max[i]?'on':'',`data-value="${max[i]}" aria-pressed="${p[key]===max[i]}"`)).join('')+'</div>'
   }
   return `<div class="choice"><span>${t(name)}</span>${pick}</div>`
  }
  return `<label class="field"><span>${t(name)}</span><input aria-label="${t(name)}" id="control-${key}" type="range" min="${min}" max="${max}" step="${step}" value="${p[key]}" oninput="edit('${key}',Number(this.value),true)"><output id="value-${key}">${unitReading(field,p[key])}</output></label>`
 }).join('')
}
function edit(key,value,fromInput=false){
 const field=labNow.fields[key]
 if(!field)return
 p[key]=value
 const control=$('control-'+key)
 if(Array.isArray(field[2])){
  if(control.tagName==='SELECT')control.value=value
  else control.querySelectorAll('button').forEach(b=>{
   const on=+b.dataset.value===value
   b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))
  })
 }else{
  if(!fromInput)control.value=value
  $('value-'+key).textContent=unitReading(field,value)
  control.setAttribute('aria-valuetext',unitReading(field,value))
 }
 if(key==='off')u=0
 if(labNow.id==='cell'&&['E','r'].includes(key)){historyHere.fit=null;historyHere.last=null}
 if(autoExample){autoExample=false;drawPrediction()}
 refresh(true)
}
function cycleKey(key){
 const f=labNow.fields[key]
 if(f&&Array.isArray(f[2]))edit(key,f[3][(f[3].indexOf(p[key])+1)%f[3].length])
}
function drawTools(){
 const id=labNow.id
 let html=''
 if(id==='project')html+=btn(icon('parts')+t('电路与滤波波形|Circuit & ripple'),'selectDesign(0)','primary','id="designKit"')
 if(['meters','divider'].includes(id))html+=btn(icon('parts')+t('自己测量|Use meter'),'beginMeter()','primary','id="meterKit"')
 if(Object.hasOwn(patchPlans,id))html+=btn(icon('parts')+t('自己接线|Wire it yourself'),'beginKit()','primary','id="wireKit"')
 if(id==='low'||id==='rlc'){
  const label=id==='low'?'fc':'f₀'
  html+=btn(t(spectral?'看时域|Time':'看频域|Frequency'),'togglePlot()','plain','id="togglePlot"')
  html+=[-1,0,1].map((v,i)=>btn(['0.1 '+label,label,'10 '+label][i],`edit('X',${v})`,p.X===v?'on':'')).join('')
 }else if(id==='modes'){
  html+=['差模|DM','共模|CM','叠加|Mixed'].map((x,i)=>btn(t(x),`presetMode(${i})`)).join('')
 }else if(id==='return'||id==='stray'){
  const ret=id==='return'
  html+=(ret?['短回流 5 nH|Short 5 nH','绕行 50 nH|Detour 50 nH']:['弱耦合 2 pF|Weak 2 pF','强耦合 20 pF|Strong 20 pF']).map((x,i)=>btn(t(x),`edit('${ret?'L':'P'}',${(ret?[5,50]:[2,20])[i]})`)).join('')
 }
 if(id==='rc')html+=[0,1,3,5].map(j=>btn(j+'τ',`seek(${j/5})`)).join('')
 if(m.sample&&!['rc','adc','rlc','low'].includes(id))html+=btn('T/4','seek(.125)')+btn('3T/4','seek(.375)')
 $('tools').innerHTML=html
}
function presetMode(i){
 p.D=[10,0,10][i];p.M=[0,5,5][i];autoExample=false;formControls();refresh(true);drawPrediction()
}
function togglePlot(){spectral=!spectral;refresh()}
function changeView(v){diagram=!!v;viewButtons();drawBoard();frame(0)}
function viewButtons(){
 $('view').innerHTML=labNow.stage<2?['实物图|Models','电路图|Circuit'].map((txt,i)=>btn(t(txt),`changeView(${i})`,+diagram===i?'on':'',`aria-pressed="${+diagram===i}"`)).join(''):''
}
function paint(){
 document.documentElement.lang=english?'en':'zh-CN'
 document.body.classList.toggle('kids',labNow.stage===0)
 document.title=t(labNow.title)+' · Circuit Atlas'
 $('subtitle').textContent=t('电子电路实验室|Circuit lab')
 $('lang').innerHTML=icon('globe')+t('English|中文')
 for(const [k,l] of [['map','课程地图|Courses'],['parts','元件图鉴|Parts'],['book','记录本|Notes']])$(k).innerHTML=icon(k)+t(l)
 $('stage').innerHTML=t(stages[labNow.stage][0])+' · '+(labIndex()+1)+'/'+sameLesson().length+icon('down')
 $('title').textContent=t(labNow.title)
 $('question').textContent=t(labNow.prompt)
 $('prev').innerHTML=icon('left')+`<span>${t('上一课|Previous')}</span>`
 $('next').innerHTML=`<span>${t(labNow.idx===course.length-1?'总览|Map':'下一课|Next')}</span>`+icon('right')
 $('prev').ariaLabel=t('上一课|Previous')
 $('prev').disabled=labNow.idx===0
 $('next').ariaLabel=$('next').textContent
 $('direction').innerHTML=icon('path')+t(['logic','adc','project'].includes(labNow.id)?'信号流向|Signal flow':labNow.id==='plates'?'静态示意|Static view':labNow.stage===0||labNow.id==='charge'?'白点表示电流|Dots show current':'约定电流 · 慢放|Conventional current')
 $('angle').innerHTML=icon('rotate')+t('旋转|Turn')
 $('reset').innerHTML=icon('reset')+t('重置|Reset')
 $('guide').innerHTML=icon('guide')+t('组件解说|Guide')
 $('save').innerHTML=icon('plus')+t('记一笔|Log')
 $('timeLabel').textContent=t('时间|Time')
 $('notice').textContent=t('仅在屏幕上实验，不连接真实电源、设备或人体。|Screen simulation only. No physical power, hardware or body connections.')
 $('why').innerHTML=icon('info')+t('模型与资料|Model & sources')
 viewButtons();formControls();refresh();drawPrediction()
}
function refresh(manual=false){
 m=circuit(labNow.id,p)
 if(manual)updateActivity()
 const animated=isAnimated()
 $('play').hidden=$('speed').hidden=!animated
 $('timebox').hidden=!m.sample
 $('indicator').textContent=t(labNow.stage===0?'观察结果|What happened?':labNow.id==='project'?'标称工况|Nominal case':spectral?'幅频响应|Frequency response':m.sample?'时域波形|Time response':'实验读数|Measurements')
 $('results').innerHTML=readings().map(([name,v])=>`<div class="read"><small>${t(name)}</small><b>${v}</b></div>`).join('')
 drawBoard();makePlot();drawTools()
 $('feedback').innerHTML=feedback()
 drawGoal();statusProject();frame(0)
}
function drawPrediction(){
 const [q,a,b,correct,why]=labNow.quiz
 $('predict').innerHTML=`<h3>${icon('quiz')}${t('先猜一猜|Predict')}</h3><p>${t(q)}</p><div class="line">`+
 [a,b].map((v,i)=>btn(t(v),`chooseAnswer(${i})`,answer===i?i===correct?'good':'bad':'',`aria-pressed="${answer===i}"`)).join('')+
 (answer>=0?btn(t(autoExample?'已载入例子|Example loaded':'看这个例子|Show example'),'example()','plain'):'')+'</div>'+
 (answer<0?'':`<div class="explain"><b class="${answer===correct?'good':'bad'}">${t(answer===correct?'猜对了。|Correct. ':'再想想。|Think again. ')}</b>${t(why)}</div>`)
}
function chooseAnswer(i){answer=i;drawPrediction()}
function example(){
 const {_u=0,...preset}=labNow.example
 p={...labNow.defaults,...preset};u=_u;autoExample=true;spectral=false;historyHere={}
 phaseOffset=[]
 running=!reduceMotion.matches&&!legacyIds.includes(labNow.id)
 paint();$('question').scrollIntoView({block:'start'})
}
function drawGoal(){
 const complete=completed.has(labNow.id)
 $('practice').innerHTML=`<div class="lessonHead"><h3>${icon('goal')}${t('动手挑战|Try it')}</h3>${complete?`<span class="success">${icon('check')} ${t('已完成|Done')}</span>`:''}</div><p>${t(labNow.goal)}</p>
 <div class="line">${btn(t(hintShown?'收起提示|Hide hint':'给我提示|Hint'),'hintShown=!hintShown;drawGoal()','plain')}
 ${historyHere.pass?btn(t('继续学习|Continue')+icon('right'),'nextLab()','primary'):''}<small>${goalStatus()}</small></div>`+
 (hintShown?`<div class="explain">${t(labNow.hint)}</div>`:'')
 const next=course[labNow.idx+1]
 $('follow').innerHTML=`<small>${t('已完成挑战|Challenges')} ${completed.size} / ${course.length}</small>`+btn(next?t('下一课　|Next · ')+t(next.title)+icon('right'):t('返回课程地图|Course map')+icon('right'),'nextLab()')
}
function goalStatus(){
 if(historyHere.pass)return t('达成目标|Goal met')
 const h=historyHere
 switch(labNow.id){
 case 'link':return `${Number(!!h.copper)+Number(!!h.graphite)} / 2`
 case 'parallel':return `${Number(!!h.left)+Number(!!h.right)} / 2`
 case 'meters':return `${h.probes?.size||0} / 3`
 case 'cell':return `${h.last?1:0} / 2`
 case 'project':return `${h.cases?.size||0} / 4`
 default:return t('改变设置后自动核对|Checked as you adjust')
 }
}
function nextLab(){
 if(labNow.idx+1<course.length)enter(course[labNow.idx+1].id)
 else openMap()
}
function seek(v){
 running=false;u=v
 if(labNow.id==='rc'){updateActivity();drawGoal()}
 frame(0)
}
function frame(dt){
 const speed=Number($('speed').value)
 if(running&&m.sample)u=(u+dt*speed/10)%1
 const s=m.sample?m.sample(u):m
 if(!dt||running){
  if(dt)s.flow.forEach((value,i)=>{
   const normalized=value/m.ref
   const velocity=Math.sign(normalized)*Math.min(1,Math.abs(normalized)**.65)
   phaseOffset[i]=((phaseOffset[i]||0)-Math.min(.042,dt)*114*speed*velocity)%24
  })
  $('board').querySelectorAll('[data-flow]').forEach(el=>{
   const j=+el.dataset.flow
   el.style.strokeDashoffset=phaseOffset[j]||0
   el.style.opacity=Math.abs(s.flow[j]||0)<1e-12?0:1
  })
  if(labNow.id==='gen')$('rotor').setAttribute('transform',`rotate(${90+s.angle*180/Math.PI} 350 207)`)
  if(labNow.id==='adc'){
   $('liveCode').textContent=s.code
   const bits=s.code.toString(2).padStart(p.bits,'0')
   if($('bits').dataset.bits!==bits){
    $('bits').innerHTML=[...bits].map((x,i)=>g(350+(i-(bits.length-1)/2)*34,287,rect(-14,-17,28,34,5,x==='1'?cobalt:'#e6eefa')+word(0,7,x,x==='1'?'white':ink,19))).join('')
    $('bits').dataset.bits=bits
   }
  }
  plotCursor(s)
  if(m.sample){
   $('stamp').textContent=labNow.id==='rc'?fmt(5*u)+' τ':labNow.id==='adc'?time(u):fmt(2*u)+' T'
   $('scrub').value=Math.round(u*10000)
   $('scrub').setAttribute('aria-valuetext',$('stamp').textContent)
  }
 }
 if(!dt){
  $('play').innerHTML=icon(running?'pause':'play')
  $('play').ariaLabel=t(running?'暂停|Pause':'播放|Play')
 }
}
function animate(now){
 if(now-prevFrame>=31){
  if(!document.hidden&&running&&isAnimated()&&!$('panel').open)frame(Math.min(.1,(now-prevFrame)/1000))
  prevFrame=now
 }
 requestAnimationFrame(animate)
}

