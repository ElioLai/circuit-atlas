
// Measurement fixture: an ideal DC source, two resistors and a selectable input load.
function measurePair(model){
 const {red,black,mode,rin,range,U,r1,r2,part}=model
 const pair=[red,black].sort().join('')
 const ra=pair==='AB'&&mode===0?par(r1,rin):r1
 const rb=pair==='BC'&&mode===0?par(r2,rin):r2
 const mid=U*rb/(ra+rb),nodes={A:U,B:mid,C:0}
 const idealNode={A:U,B:U*r2/(r1+r2),C:0}
 const ideal=idealNode[red]-idealNode[black]
 const raw=mode===0?nodes[red]-nodes[black]:mode===1?U*1000/(r1+r2):[r1,r2,r1+r2][part]
 const limit=mode===0?[2,20][range]:mode===1?[20,2000][range]:[2000,200000][range]
 const step=limit/2000
 const overload=Math.round(Math.abs(raw)/step+1e-10)>=2000
 const rounded=String((Math.sign(raw)*Math.round(Math.abs(raw)/step+1e-10)*step).toFixed(Math.max(0,-Math.round(Math.log10(step)))))
 return {raw,overload,limit,rounded,unit:['V','mA','Ω'][mode],ideal,mid,step}
}
let meter
function beginMeter(){
 const scale=labNow.id==='divider'?1000:1
 meter={mode:0,red:'B',black:'C',range:1,rin:Infinity,U:p.U,r1:p.A*scale,r2:p.B*scale,part:0,next:'red',seen:new Set()}
 drawMeter()
}
function moveProbe(id){
 meter[meter.next]=id
 meter.next=meter.next==='red'?'black':'red'
 drawMeter()
}
function setMeterMode(i){meter.mode=i;meter.range=1;meter.part=0;drawMeter()}
function meterRange(i){meter.range=i;drawMeter()}
function meterImpedance(i){meter.rin=[Infinity,10000,1000][i];drawMeter()}
function meterPart(i){meter.part=i;drawMeter()}
function meterLead(i){meter.next=['red','black'][i];drawMeter()}
function drawMeter(){
 const z=meter,{raw,overload,limit,rounded,unit,ideal,step}=measurePair(z)
 if(!overload&&raw>0&&z.mode===0)z.seen.add(0)
 if(!overload&&raw<0&&z.mode===0)z.seen.add(1)
 if(!overload&&z.mode===1)z.seen.add(2)
 if(!overload&&z.mode===2)z.seen.add(3)
 const getR=x=>x>=1000?fmt(x/1000)+' kΩ':fmt(x)+' Ω'
 const points={A:[270,50],B:[270,184],C:[270,318]}
 const probe=(key,x,y)=>`<g class="pin" role="button" tabindex="0" onclick="moveProbe('${key}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();moveProbe('${key}');document.querySelector('#pin${key}').focus()}" id="pin${key}">`+
  dot(x,y,35,'transparent')+dot(x,y,22,'white',ink,3)+word(x,y+8,key,ink,21)+'</g>'
 const lead=(color,key,y,anchor)=>{
  const [a,b]=points[key]
  const endX=a+(z.mode===2?0:20)
  const wire=`M${anchor} 287C${anchor} 384 ${color===ink?387:342} 365 ${color===ink?387:342} ${b+y} Q${color===ink?387:342} ${b+y} ${endX} ${b+y}`
  return path(wire,'white',10)+path(wire,color,6)+dot(anchor,287,11,color,'white',2)+dot(endX,b+y,7,color,'white',2)
 }
 const cur=z.mode===1,ohm=z.mode===2
 const circuitDrawing=ohm?'':
  path('M270 50H72V318H270',cobalt,6)+g(72,184,symbol('cell'))+word(72,247,V(z.U),ink,21)
 const part1=(!ohm||z.part!==1)?path('M270 50V184',cobalt,6)+g(270,117,symbol('resistor',{mark:'R₁'}),90,.8)+word(177,125,getR(z.r1),ink,18):''
 const part2=(!ohm||z.part!==0)?path('M270 184V318',cobalt,6)+g(270,251,symbol('resistor',{mark:'R₂'}),90,.8)+word(177,259,getR(z.r2),ink,18):''
 const ports=ohm?[['A','B'],['B','C'],['A','C']][z.part]:[z.red,z.black]
 const connect=cur?g(157,z.part?318:50,symbol('ammeter'),0,.76)+word(484,286,t('串入支路|In series'),'white',18):
  lead(ink,ports[1],ports[0]===ports[1]?12:0,440)+lead('#cd3145',ports[0],ports[0]===ports[1]?-12:0,536)
 const tips=z.mode===0?Object.entries(points).map(([k,[x,y]])=>probe(k,x,y)).join(''):''
 const lcd=rect(385,61,205,243,19,'#243e5e')+rect(398,76,179,91,9,'#d9f3da')+
  word(487,122,overload?'OL':rounded,'#173f35',34,680)+word(487,150,unit,'#173f35',20)+
  word(487,205,limit+' '+unit,'white',20)+word(487,236,t('量程|Range'),'#ccdef2',16)+
  (cur?'':word(440,268,'COM','white',16)+word(536,268,unit,'white',16))
 const kitSvg=`<svg viewBox="0 0 610 366" class="assembly" aria-label="${t('模拟电表|Virtual meter')}">${rect(2,2,606,362,22,grad('pcb'))}${circuitDrawing}${part1}${part2}${lcd}${connect}${tips}</svg>`
 const band=z.mode===0?['2 V','20 V']:cur?['20 mA','2000 mA']:['2 kΩ','200 kΩ']
 let options=group('Range',band,z.range,'meterRange')
 if(z.mode===0){
  options+=group('Probe',[t('红笔|Red')+' '+z.red,t('黑笔|Black')+' '+z.black],z.next==='red'?0:1,'meterLead')+
   group('Input R',['理想 ∞|Ideal ∞','10 kΩ','1 kΩ'],[Infinity,10000,1000].indexOf(z.rin),'meterImpedance')
 }else options+=group('Measurement point',cur?['R₁ 前|Before R₁','R₂ 后|After R₂']:['R₁','R₂','R₁ + R₂'],z.part,'meterPart')
 const desc=z.mode===0?t('点 A、B、C 移动表笔。读数 = 红笔电势 − 黑笔电势。','Tap A, B or C. Reading = red potential minus black potential.'):
  cur?t('电流表已串入电路，选不同位置比较。|Ammeter inserted in series. Compare its two positions.'):
   t('已从电源和其他支路分离，只测选中的电阻。|Supply removed. Only the selected isolated resistors are measured.')
 let result=overload?t('OL 表示超过本挡显示范围。试试较大的量程。|OL means the reading exceeds display range. Choose a wider range.'):
  z.mode===0?`${t('理想值|Ideal')} ${V(ideal)} · ${t('负载偏差|Loading error')} ${mv(raw-ideal)}`:
  cur?t('理想电流表不分压，两处电流相同。|Same series current with an ideal ammeter.'):
  t('电阻挡在此只用于已分离的无源样品。|Resistance mode is only for isolated passive samples.')
 let html=group('Mode',['直流电压|DC voltage','电流|Current','电阻|Resistance'],z.mode,'setMeterMode')+`<div>${desc}</div>`+kitSvg+
  `<div class="line meterOptions">${options}</div><div class="callout" role="status">${result}<br>${t('一格|Step')} ${fmt(step)} ${unit}</div>
  <p>${z.U===0?t('请先回到实验，把电源调到非零电压。|Set a nonzero supply back in the main lab.'):''}<b>${t('试着读出|Try reading')}</b>　${['正电压|Positive V','负电压|Negative V','电流|Current','电阻|Resistance'].map((v,i)=>(z.seen.has(i)?'✓ ':'○ ')+t(v)).join('　')}</p>
  <small>${t('仅取本课电源和 R₁、R₂，去掉额外负载。教学表按 2000 计数，量程上限不含端点。电压挡可选输入电阻，故意降低它可看到分压被改变。只在屏幕上练习。','Uses only the source and two resistors, with external loads removed. Simulated 2000-count meter. The top endpoint is excluded. Lower input resistance to see loading. Screen practice only.')}</small>`
 showDialog(t('自己测量|Use a meter'),html,'meter',null,currentMode!=='meter')
}

