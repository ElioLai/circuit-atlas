
// Small teaching kit. All possible source paths contain at most two identical lamps.
// Strings identify terminals on a closed set of fixtures, not a general netlist.
const patchPlans={
 loop:[['+','1'],['2','3'],['4','−']],
 series:[['+','1'],['2','3'],['4','5'],['6','−']],
 parallel:[['+','1'],['2','3'],['3','5'],['4','6'],['6','−']]
}
const patchSeen=new Set()
let kit=null
function kitPaths(edges,from,to){
 const paths=[]
 function walk(now,seen,path){
  if(now===to){paths.push(path);return}
  for(const [a,b,k] of edges){
   if(a!==now&&b!==now)continue
   const next=now===a?b:a
   if(!seen.includes(next))walk(next,[...seen,next],[...path,[k,a===now?1:-1]])
  }
 }
 walk(from,[from],[])
 return paths
}
function solveKit(id,wires,on){
 const closed=[...wires.map(([a,b],i)=>[a,b,i]),['1','2','S']]
 // Proxy for the lowest-resistance case. Refuse a short even if the switch is open.
 const short=kitPaths(closed,'+','−').length>0
 const zero=on?closed:closed.slice(0,-1)
 // A closed switch can bypass one bulb without shorting the source.
 // Exclude that equal-potential bulb before enumerating conducting branches.
 const edges=[...zero]
 if(!kitPaths(zero,'3','4').length)edges.push(['3','4','A'])
 if(id!=='loop'&&!kitPaths(zero,'5','6').length)edges.push(['5','6','B'])
 const paths=short?[]:kitPaths(edges,'+','−')
 const flow={A:0,B:0,S:0}
 for(const branch of paths){
  const count=branch.filter(([k])=>k==='A'||k==='B').length
  const current=.1/count
  for(const [k,dir] of branch)flow[k]=(flow[k]||0)+dir*current
 }
 const controlled=paths.length&&paths.every(path=>path.some(([k])=>k==='S'))
 const complete=!!controlled&&(
  id==='loop'?Math.abs(flow.A)===.1:
  id==='series'?Math.abs(flow.A)===.05&&Math.abs(flow.B)===.05:
  Math.abs(flow.A)===.1&&Math.abs(flow.B)===.1)
 return {short,flow,controlled,complete,paths}
}
function beginKit(id=labNow.id){
 const nodes={'+':[80,119],'−':[80,323],1:[236,73],2:[371,73],3:[225,285],4:[321,285],5:[424,285],6:[520,285]}
 if(id==='loop'){
  nodes[3]=[360,285];nodes[4]=[456,285]
  delete nodes[5];delete nodes[6]
 }
 kit={id,nodes,wires:[],pick:null,on:true,hint:false,error:'',running:!reduceMotion.matches}
 paintKit()
}
function tapPin(pin){
 const k=kit
 k.error=''
 if(k.pick===null){k.pick=pin;paintKit();return}
 const pair=[k.pick,pin]
 k.pick=null
 if(pair[0]===pair[1]){paintKit();return}
 const next=[...k.wires,pair]
 const zero=[...k.wires,['1','2']]
 if(kitPaths(zero,...pair).length)k.error='这两端已经相通，或这条线会绕过开关。|These points already connect or the wire would bypass the switch.'
 else if(solveKit(k.id,next,true).short)k.error='这条线会让电流绕过所有灯泡，形成短路。没有接入，请换一个端点。|That wire could short the supply around every bulb. It was not connected. Choose a different terminal.'
 else k.wires=next
 paintKit()
}
function kitRoute(a,b,index){
 const {nodes,id}=kit
 const [x,y]=nodes[a],[ex,ey]=nodes[b]
 let start=`M${x} ${y}`
 if(y===285&&ey===285){
  const top=Math.abs(x-ex)<=110?320:(Math.min(x,ex)===225?345:372)
  return start+` C${x} ${top+18} ${ex} ${top+18} ${ex} ${ey}`
 }
 if(a==='−'||b==='−'){
  const to=a==='−'?b:a
  const [x2,y2]=nodes[to]
  const route=`M80 323 C80 413 ${x2} 437 ${x2} ${y2}`
  return a==='−'?route:`M${x2} ${y2} C${x2} 437 80 413 80 323`
 }
 if((a==='+'&&b==='1')||(b==='+'&&a==='1')){
  return a==='+'?'M80 119Q80 39 236 73':'M236 73Q80 39 80 119'
 }
 if(a==='2'&&b==='3'||a==='3'&&b==='2'){
  const d=id==='loop'?268:146
  const [xx,yy]=nodes[3]
  return a==='2'?`M371 73 C371 145 ${d} 71 ${d} 187Q${d} 285 ${xx} ${yy}`:
   `M${xx} ${yy}Q${d} 285 ${d} 187C${d} 71 371 145 371 73`
 }
 const offset=index%2?42:-40
 return start+` C${x+offset} ${y+50} ${ex+offset} ${ey+55} ${ex} ${ey}`
}
function toggleKit(){kit.on=!kit.on;kit.error='';paintKit()}
function paintKit(){
 const k=kit,s=solveKit(k.id,k.wires,k.on)
 if(s.complete)patchSeen.add(k.id)
 let pieces=g(80,221,battery(),0,1.105)+`<g style="cursor:pointer" onclick="toggleKit()" role="button" tabindex="0" aria-label="${t('开关|Switch')}" onkeydown="if(event.key==='Enter'){toggleKit()}">${g(303.5,73,knife(k.on),0,1.15)}</g>`
 let labels=''
 for(const [name,x] of [['A',k.nodes[3][0]+48],['B',472]]){
  if(k.id==='loop'&&name==='B')continue
  pieces+=g(x,206,lamp((s.flow[name]/.1)**2),0,.87)
  pieces+=path(`M${x-42} 275l-6 10 M${x+42} 275l6 10`,'#986b21',9)
  labels+=word(x,185,name,ink,23)
 }
 const plan=patchPlans[k.id]
 const notWired=plan.find(([a,b])=>!k.wires.some(w=>w.includes(a)&&w.includes(b)))
 const tips=k.hint&&!s.complete?notWired:[]
 let wires='',pins=''
 k.wires.forEach(([a,b],index)=>{
  const route=kitRoute(a,b,index)
  const color=[cobalt,teal,'#6d60be',amber,'#2b678f'][index%5]
  wires+=path(route,'white',17)+path(route,color,11)
  if(s.flow[index]){
   const secs=24/(Math.abs(s.flow[index])*1100)
   wires+=path(route,'white',5,`class="kitFlow" stroke-dasharray="2 22" style="animation-duration:${secs}s;animation-direction:${s.flow[index]<0?'reverse':'normal'};animation-play-state:${k.running?'running':'paused'}"`)
  }
 })
 for(const [pin,[x,y]] of Object.entries(k.nodes)){
  const active=k.pick===pin,tip=tips?.includes(pin)
  pins+=`<g class="pin" tabindex="0" role="button" aria-label="${t('接点|Terminal')} ${pin}" data-pin="${pin}" onclick="tapPin('${pin}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();tapPin('${pin}');document.querySelector('[data-pin=&quot;${pin}&quot;]').focus()}">`+
    dot(x,y,36,'transparent')+dot(x,y,24,active?cobalt:'white',active?'#1645b4':tip?'#e29714':cobalt,tip?6:3)+word(x,y+9,pin,active?'white':ink,26)+`</g>`
 }
 const win=s.complete?['接通了！开关能控制整圈。|It works. The switch controls the whole path.',
  '两盏灯在同一条路上，每盏得到了相同的电流。|Both bulbs share the same path and current.',
  '两盏灯各有一条路，开关可以一起控制它们。|Each bulb has its own branch. The switch controls both.'][Object.keys(patchPlans).indexOf(k.id)]:''
 const goal={loop:'让开关能控制一盏灯。|Control a bulb with the switch.',series:'让开关控制两盏串联的灯。|Put two bulbs in series under switch control.',parallel:'让两盏灯并联，用一个总开关。|Create parallel branches under one main switch.'}[k.id]
 let message=k.error?t(k.error):k.pick!==null?t('已选接点 '+k.pick+'，再点另一个接点。','Selected '+k.pick+'. Choose the other end.'):
  s.complete?t(win):!k.on?t('开关已断开。合上开关检查你的连接。|The switch is open. Close it to test.'):
  s.paths.length&&!s.controlled?t('灯亮了，但开关管不到所有的路。|A bulb lights but the switch does not control every branch.'):
  t('点两个圆圈接一条线。再次点同一圆圈可取消。|Tap two circles to add a wire. Tap the same one again to cancel.')
 let content=`<div class="line"><b>${t(goal)}</b><small>${k.wires.length} ${t('根线|wires')}</small></div>
 <svg viewBox="0 0 604 424" class="assembly" role="group">${rect(4,4,596,415,24,grad('pcb'),'#c9dbf0')}${rect(4,4,596,415,24,grad('grid'))}${pieces}${wires}${labels}${pins}</svg>
 <div class="callout ${s.complete?'success':''}" role="status">${s.complete?'✓ ':''}${message}</div>
 <div class="line" style="margin-top:10px">
 ${btn(t(k.on?'断开开关|Open switch':'合上开关|Close switch'),"toggleKit()",'primary')}
 ${btn(t('撤销|Undo'),"kit.wires.pop();kit.pick=null;kit.error='';paintKit()",'',k.wires.length?'':'disabled')}
 ${btn(t('重接|Restart'),"beginKit(kit.id)")}
 ${btn(t(k.hint?'收起提示|Hide hint':'提示|Hint'),"kit.hint=!kit.hint;paintKit()",'plain')}
 ${s.paths.length?btn(icon(k.running?'pause':'play'),"kit.running=!kit.running;paintKit()",'plain',`aria-label="${t(k.running?'暂停|Pause':'播放|Play')}"`):''}</div>`
 if(k.hint)content+=`<p>${t('一种接法，线与线交叉处不自动连接。|One option. Wire crossings do not form connections.')}</p><b>${plan.map(v=>v.join(' → ')).join('　')}</b>`
 content+=`<p class="subtle">${t('只在本屏幕内接线。这里用 3 V 理想电池和相同的 30 Ω 灯泡。|Screen only. An ideal 3 V source and identical 30 Ω bulbs.')}</p>`
 if(s.complete)content+=`<div class="line">${Object.keys(patchPlans).filter(id=>id!==k.id).map(id=>btn((patchSeen.has(id)?'✓ ':'')+t(labs[id].title)+icon('right'),`beginKit('${id}')`)).join('')}</div>`
 showDialog(t('自己接线|Wire it yourself'),content,'kit',null,currentMode!=='kit')
}

