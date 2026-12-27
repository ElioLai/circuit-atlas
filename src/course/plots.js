
// Axes use the displayed quantity, including units. Opposite axes are color-coded.
function graphSpec(){
 const id=labNow.id
 function scan(xName,end,x0,yName,unit,top,fn,lo=0){
  return {title:xName,end,at:x0/end,names:[yName],units:[unit],bounds:[[lo,top]],fn:u=>[fn(u*end)]}
 }
 if(id==='charge')return scan('t / s',20,p.sec,'Q','C',2,t=>m.i*t)
 if(id==='ohm')return scan('U / V',9,p.U,'I','mA',9000/p.R,x=>1000*x/p.R)
 if(id==='heat')return scan('t / s',600,p.sec,'Q','J',Math.max(1,600*m.power),x=>x*m.power)
 if(id==='led')return scan('U / V',9,p.U,'I','mA',1000*(9-p.vf)/p.R,x=>p.rev?0:1000*Math.max(0,x-p.vf)/p.R)
 if(id==='wire')return scan('ℓ / m',10,p.len,'R','Ω',m.rho*10/p.area,x=>m.rho*x/p.area)
 if(id==='cell')return scan('I / A',p.E/p.r,m.i,'U','V',p.E,x=>p.E-p.r*x)
 if(id==='sensor')return scan('T / °C',80,p.temp,'U','V',3.3,x=>3.3*ntc(x)/(ntc(x)+1000*p.R))
 if(id==='amp')return scan('Vin / V',2,p.U,'Vout','V',3.3,x=>Math.min(3.3,x*m.gain))
 if(id==='plates')return {...scan('d / mm',4,p.gap-1,'U','V',25,x=>p.iso?5*(x+1)/p.er:5),offset:1}
 if(id==='bridge')return scan('R₄ / kΩ',12,p.B,'ΔV','mV',1650,x=>1650-3300*x/(p.A+x),-1650)
 if(id==='mos')return scan('Ron / Ω',5,p.ron,'P','mW',125000/(p.R+5)**2,x=>p.gate?25000*x/(p.R+x)**2:0)
 if(!m.sample)return null
 if((id==='low'||id==='rlc')&&spectral){
  const low=id==='low'
  const fn=u=>{
   const x=10**(u*4-2)
   return [low?-10*Math.log10(1+x*x):1000/p.R/Math.hypot(1,m.quality*(x-1/x))]
  }
  return {title:low?'f / fc':'f / f₀',end:1,at:(p.X+2)/4,names:[low?t('增益|Gain'):'I pk'],units:[low?'dB':'mA'],bounds:[low?[-40.01,0]:[0,1000/p.R]],fn,log:true}
 }
 const wave=(names,units,bounds)=>{
  const timeScale=id==='rc'?5:id==='adc'?1:2
  return {title:id==='rc'?'t / τ':id==='adc'?'t / s':'t / T',end:timeScale,names,units,bounds,fn:u=>m.sample(u).y,timed:true}
 }
 const pm=x=>[-x,x],shared=x=>[pm(x),pm(x)]
 switch(id){
 case 'rc':return wave(['Vc','I'],['V','mA'],[[0,5],p.off?[-5/p.R,0]:[0,5/p.R]])
 case 'low':return wave(['Vin','Vc'],['V','V'],shared(5))
 case 'rlc':return wave(['Vin','I'],['V','mA'],[pm(1),pm(1000*m.peak)])
 case 'modes':return wave(['I₁','I₂','Σ'],['mA','mA','mA'],m.scale.map(pm))
 case 'return':return wave(['I','ΔV'],['A','V'],m.scale.map(pm))
 case 'stray':return wave(['V','I'],['V','mA'],m.scale.map(pm))
 case 'gen':return wave(['U','I'],['V','mA'],[pm(m.peak),pm(10*m.peak)])
 case 'xfmr':return wave(['U₁','U₂'],['V','V'],shared(Math.max(6,m.v)*Math.SQRT2))
 case 'rect':return wave(['Vin','Vout'],['V','V'],shared(p.U))
 case 'adc':return wave(['Vin',t('保持|Hold')],['V','V'],[[0,3.3],[0,3.3]])
 }
}
const graphX=q=>54+292*q
function graphY(y,i){
 const [a,b]=spec.bounds[i]
 return 119-(y-a)/(b-a)*108
}
function makePlot(){
 spec=graphSpec()
 $('chartbox').hidden=!spec&&labNow.id!=='logic'
 $('chart').toggleAttribute('hidden',!spec)
 $('key').innerHTML=$('readline').innerHTML=''
 $('chart').innerHTML=''
 if(!spec){
  if(labNow.id==='logic'){
   $('key').innerHTML='<table class="truth"><thead><tr><th>A</th><th>B</th><th>Y</th></tr></thead><tbody>'+
    [0,1,2,3].map(j=>{const a=j>>1,b=j%2
     return `<tr class="${a===p.a&&b===p.b?'on':''}"><td>${a}</td><td>${b}</td><td>${circuit('logic',{...p,a,b}).on}</td></tr>`}).join('')+'</tbody></table>'
  }
  return
 }
 const {names,units,bounds,fn,end,log,title}=spec
 const dual=names.length>1&&units[0]!==units[1]
 let h=''
 for(let j=0;j<5;j++){
  const u=j/4,x=graphX(u),y=119-108*u
  h+=path(`M54 ${y}H346 M${x} 11V119`,'#dbe6f3',1)
  for(let a=0;a<=(dual?1:0);a++){
   const [l,r]=bounds[a]
   let val=l+(r-l)*u
   if(log&&labNow.id==='low')val=Math.round(val)
   h+=word(a?350:49,y+4,fmt(val,3),dual?traceColors[a]:grey,12,500,a?'start':'end')
  }
  h+=word(x,136,log?['0.01','0.1','1','10','100'][j]:fmt(end*u+(spec.offset||0),3),grey,12,500)
 }
 h+=word(388,152,title,grey,12,600,'end')
 if(bounds[0][0]<0&&bounds[0][1]>0)h+=path(`M54 ${graphY(0,0)}H346`,'#90abc6',1.4)
 const resolution=labNow.id==='rlc'&&spec.log?2400:600
 names.forEach((name,i)=>{
  let d='',markers=''
  const adc=labNow.id==='adc'&&i===1
  if(adc){
   for(let n=0;n<=p.fs;n++){
    const x=graphX(n/p.fs),y=graphY(m.at(n).mid,i)
    d+=n?`H${x}V${y}`:`M${x} ${y}`
    markers+=dot(x,y,2.6,teal)
   }
  }else{
   for(let j=0;j<=resolution;j++){
    const u=j/resolution,y=fn(u)[i]
    d+=(j?'L':'M')+graphX(u).toFixed(2)+' '+graphY(y,i).toFixed(3)
   }
  }
  h+=path(d,traceColors[i],adc?1.5:i===0?2.8:2.3,i&&!adc?`stroke-dasharray="${i===1?'7 4':'2 6'}"`:'')+markers
 })
 h+=path('M0 7V122','#587795',1.2,'id="cursor"')
 names.forEach((name,i)=>h+=`<circle id="point${i}" r="${5.3-i}" fill="${traceColors[i]}" stroke="white" stroke-width="1.2"/>`)
 $('chart').innerHTML=h
 $('chart').setAttribute('aria-label',names.map((v,i)=>v+' / '+units[i]).join(', ')+' · '+title)
 $('key').innerHTML=names.map((v,i)=>`<span style="color:${traceColors[i]}">${['━','┄','··'][i]} ${v} <b id="y${i}"></b></span>`).join('')
 let bottom=''
 if(labNow.id==='low')bottom=`fc = ${hz(m.fc)} · Vc pk = ${V(5*m.gain)}`
 else if(labNow.id==='rlc')bottom=`f = ${hz(m.freq)} · Q = ${fmt(m.quality)}`
 else if(labNow.id==='rc')bottom=t('τ 为时间常数|τ is one time constant')
 else if(spec.timed&&labNow.id!=='adc')bottom=`T = ${time(m.duration/2)}`
 else if(labNow.id==='cell')bottom=t('负斜率的大小就是内阻|Slope = −r')
 else if(labNow.id==='ohm')bottom=t('横轴为电压，纵轴为电流|Horizontal U, vertical I')
 $('readline').innerHTML=`<span>${bottom}</span><span id="chartTime"></span>`
}
function plotCursor(s){
 if(!spec)return
 const z=spec.timed?u:spec.at,y=spec.timed?s.y:spec.fn(z)
 $('cursor').setAttribute('transform',`translate(${graphX(z)} 0)`)
 y.forEach((v,i)=>{
  const node=$('point'+i)
  node.setAttribute('cx',graphX(z));node.setAttribute('cy',graphY(v,i))
  $('y'+i).textContent=fmt(v,labNow.id==='sensor'?6:4)+' '+spec.units[i]
 })
 if(spec.timed)$('chartTime').textContent='t = '+time(u*m.duration)
 if(labNow.id==='adc')$('chartTime').textContent=`n = ${s.n} · ${t('码|Code')} ${s.code} · ${time(u)}`
}

