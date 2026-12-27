
// A deliberately small, analytic extension of the final design on healthy inputs.
// Ripple is present long before the ideal temperature step at time zero.
function stepResponse(p,d){
 const w=TAU*50,t=d.tau,delta=d.sense(25)-d.sense(50)
 const attenuation=1/Math.hypot(1,w*t),phase=-Math.atan(w*t)
 const plateau=d.sense(50),boundary=3.3*(p.cut+1)/1024
 const lsb=3.3/1024
 function at(sec,step=true){
  const dc=step?plateau: d.sense(35)
  const vin=dc+.1*Math.sin(w*sec)
  const vf=dc+(step?delta*Math.exp(-sec/t):0)+.1*attenuation*Math.sin(w*sec+phase)
  const code=adcCode(vf)
  return {vin,vf,code,lit:code>5&&code<1018&&code<=p.cut,mid:(code+.5)*lsb}
 }
 let first=null
 for(let n=0;n<=80;n++)if(at(n/200).lit){first=n/200;break}
 return {attenuation,phase,boundary,first,at}
}
let designView=0,designMoment=.25
function selectDesign(i){
 designView=i;designMoment=.25;designPanel()
}
function circuitSteps(){
 const knot=(x,y)=>dot(x,y,5,cobalt)
 let s=rect(1,1,638,413,20,'#f5f9ff')
 const line=(d,c=cobalt)=>path(d,c,4)
 const resistance=(x,y,v,rot=0)=>g(x,y,symbol('resistor',{mark:v}),rot,.85)
 const ground=(x,y)=>g(x,y,symbol('reference'),0,.58)
 s+=line('M90 49V205 M90 111H200 M278 130H532 M307 130V221H166V148H200 M437 130V206')
 s+=knot(90,111)+knot(307,130)+knot(437,130)
 s+=g(90,66,symbol('resistor',{mark:'R'}),90,.7)+g(90,156,symbol('ntc'),90,.7)
 s+=ground(90,208)+ground(437,206)
 s+=g(236,130,symbol('opamp'),0,.84)+g(437,170,symbol('cap'),0,.73)
 s+=resistance(367,130,'10 kΩ')
 s+=word(90,25,'3.3 V')+word(156,76,p.pull+' kΩ',ink,17)+word(39,165,'NTC',teal,16)
 s+=word(247,59,t('单位增益|Gain = 1'),teal,18)+word(502,181,p.uf+' µF',teal,18)
 s+=g(558,130,symbol('adc'))+word(557,75,'10 bit',grey,18)
 s+=line('M558 160V281H443 M325 281H90V344',teal)+shape('M460 272l-16 9 16 9Z',teal)
 s+=rect(315,246,130,72,10,'white',teal,3)+word(380,276,t('有效且|Valid and'),ink,18)+word(380,301,'≤ '+p.cut,teal,20)
 s+=resistance(224,281,'R')+word(224,335,p.lim+' Ω',ink,19)
 s+=g(90,311,symbol('led',{on:m.lit}),90,.75)+ground(90,353)
 s+=word(377,365,t('理想数字驱动 · 高电平 3.3 V|Ideal output driver · 3.3 V high'),teal,18)
 return `<svg viewBox="0 0 640 415" aria-label="${t('指示器简图|Indicator circuit')}">${s}</svg>`
}
function designPlot(){
 const x=stepResponse(p,m),step=designView===2,period=step?.4:.08
 const low=step?Math.min(m.sense(50)-.13,x.boundary-.05):m.sense(35)-.13
 const high=step?Math.max(m.sense(25)+.13,x.boundary+.05):m.sense(35)+.13
 const gx=t=>64+504*t/period,gy=v=>222-193*(v-low)/(high-low)
 let h=''
 for(let i=0;i<=4;i++){
  const a=i/4,yy=29+193*a,xx=64+504*a
  h+=path(`M64 ${yy}H568 M${xx} 29V222`,'#d8e1ef',1.4)
  h+=word(57,yy+5,fmt(high-(high-low)*a,3),grey,15,500,'end')
  h+=word(xx,243,fmt(a*period*1000),grey,16)
 }
 h+=word(35,18,'V',grey,15)+word(594,245,'ms',grey,15)
 if(step)h+=path(`M64 ${gy(x.boundary)}H568`,amber,2,'stroke-dasharray="7 6"')
 for(const [name,color] of [['vin',cobalt],['vf',teal]]){
  let d=''
  for(let i=0;i<=960;i++){
   const s=i*period/960,v=x.at(s,step)[name]
   d+=(i?'L':'M')+gx(s).toFixed(2)+' '+gy(v).toFixed(2)
  }
  h+=path(d,color,2.6)
 }
 if(step)for(let i=0;i<=80;i++){
  const hit=x.at(i/200,true)
  h+=dot(gx(i/200),gy(hit.mid),2.6,hit.lit?amber:teal,'white',.7)
 }
 return `<svg viewBox="0 0 612 252" id="designPlot" data-min="${low}" data-max="${high}" role="img" aria-label="${t('滤波前后|Before and after filtering')}">${h}<g id="designCursor"></g></svg>`
}
function designRead(at){
 designMoment=Number(at)
 const step=designView===2,span=step?.4:.08,period=designMoment*span,slide=stepResponse(p,m)
 const hit=slide.at(period,step),axis=$('designPlot').dataset
 const gx=64+504*designMoment,gy=v=>222-193*(v-axis.min)/(axis.max-axis.min)
 $('designCursor').innerHTML=path(`M${gx} 29V222`,grey,1.5)+dot(gx,gy(hit.vin),5,cobalt,'white')+dot(gx,gy(hit.vf),5,teal,'white')
 $('designValues').textContent=`${time(period)}　${V(hit.vin)} → ${V(hit.vf)}　`+(step?`ADC ${hit.code} · ${t(hit.lit?'亮|On':'灭|Off')}`:'')
}
function designEdit(value){
 edit('uf',Number(value))
 designPanel()
}
function designPanel(){
 const step=designView===2,model=stepResponse(p,m)
 let s=group('Design',['电路简图|Circuit','50 Hz 干扰|Ripple','温度阶跃|Heat step'],designView,'selectDesign')
 if(!designView){
  s+=circuitSteps()+`<p>${t('图中为探头正常连接的电路。分压点经过单位增益缓冲器后再送给 RC，避免分压器的源电阻直接改变时间常数。ADC 码值有效且不超过设定上限时，数字驱动器点亮 LED。','Healthy probe shown. The unity buffer prevents the divider resistance from changing the RC time constant. The driver lights the LED only for valid codes at or below the setpoint.')}</p>
  <div class="callout">${t('试着点「50 Hz 干扰」，比较两种电容；再看「温度阶跃」，同样的改动会改变点灯时间。','Compare capacitors under Ripple, then switch to Heat step to see when the light turns on.')}</div>
  <p class="subtle">${t('省略器件供电、参考旁路和保护电路，仅作信号关系示意。|Supply pins, reference bypass and protection circuits are omitted.')}</p>`
 }else{
  const field=labNow.fields.uf
  s+=`<div class="line"><b style="color:${cobalt}">${t('输入|Input')}</b><b style="color:${teal}">${t('滤波后|Filtered')}</b>${step?`<b style="color:${amber}">${t('虚线为判定边界|Dashed trip boundary')}</b>`:''}</div>
  ${designPlot()}
  <label class="line"><input type="range" id="designScrub" aria-label="t" min="0" max="1" step="${step?.0125:.001}" value="${designMoment}" oninput="designRead(this.value)"></label>
  <div id="designValues"></div><div class="line" style="margin:12px 0">
   <label>${t('滤波电容|Filter C')} <select id="designC" onchange="designEdit(this.value)">${field[3].map((v,i)=>`<option ${v===p.uf?'selected':''} value="${v}">${field[2][i]}</option>`).join('')}</select></label>
   <small>${t('同步修改当前设计|Changes the main design')}</small></div>`
  if(step){
   s+=`<div class="callout">${t('首次点亮样点|First on sample')}　<b>${model.first==null?t('400 ms 内未亮|None by 400 ms'):time(model.first)}</b><br>${t('标称 RC 达到 95% 的时间|Nominal RC 95% time')}　${time(-Math.log(.05)*m.tau)}</div>
   <p>${t('假定探头温度在零时刻从 25 °C 突变到 50 °C，50 Hz 干扰始终存在。按 200 Sa/s 采样，橙色点表示判为亮。第一次点亮后仍可能再次熄灭，本例没有加滞回。','An ideal probe jumps from 25 °C to 50 °C at zero, with continuous 50 Hz interference. Orange samples at 200 Sa/s indicate on. The first crossing need not be permanent. No hysteresis here.')}</p>`
  }else{
   s+=`<div class="callout">${t('标称残余峰值|Nominal ripple peak')}　<b>${mv(.1*model.attenuation)}</b>　${t('最坏组合|Worst case')} ${mv(m.ripple)}</div>
   <p>${t('35 °C 稳态，缓冲输出含 50 Hz、100 mV 峰值干扰。滤波电容增大能降低残余干扰，同时使电压跟随温度变化更慢。','Steady 35 °C with a 50 Hz, 100 mV peak disturbance at the buffer output. More capacitance reduces ripple but slows the response.')}</p>`
  }
  s+=`<small>${t('仅模拟正常探头，图线取标称值。复核卡用公差边界。|Healthy probe with nominal values. The checks below the bench use tolerance limits.')}</small>`
 }
 showDialog(t('温度指示器 · 设计复核|Indicator design review'),s,'design',null,currentMode!=='design')
 if(designView)designRead(designMoment)
}

