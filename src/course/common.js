
const $=id=>document.getElementById(id)
const t=(str,en)=>{
 if(en!==undefined)return english?en:str
 const words=Array.isArray(str)?str:String(str).split('|')
 return words[english?1:0]??words[0]
}
const iconPaths={
 map:'M3 5h3v3H3z M10 6.5h11 M3 11h3v3H3z M10 12.5h11 M3 17h3v3H3z M10 18.5h11',
 parts:'M5 5h14v14H5z M9 2v3m6 -3v3M2 9h3m-3 6h3m4 4v3m6 -3v3m4 -13h3m-3 6h3M9 9h6v6H9z',
 book:'M5 3h15v18H5z M3 8h4m-4 8h4m3 -8h6m-6 4h6m-6 4h4',
 globe:'M22 12a10 10 0 1 1 -20 0 10 10 0 1 1 20 0 M2 12h20 M12 2q-9 10 0 20q9 -10 0 -20',
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7 -7 7',down:'M5 9l7 7 7 -7',
 guide:'M12 6Q6 3 2 5V19Q6 17 12 20Q18 17 22 19V5Q18 3 12 6V20',
 check:'M3 12l6 6 12 -13',close:'M5 5l14 14 M5 19L19 5',
 plus:'M12 4v16 M4 12h16',reset:'M3 10a9 9 0 1 1 2 8 M3 4v6h6',
 rotate:'M6 7C-5 11 5 18 15 16M18 8C28 13 19 17 11 16 M5 3l3 4 -4 3M12 4v16',
 play:'M7 4v16l13 -8z',pause:'M8 5v14M16 5v14',
 path:'M3 12h18m-6 -6 6 6 -6 6M6 6V4M6 18v2',
 quiz:'M9 18h6M10 21h4M9 15Q1 6 9 3Q17 0 19 8Q19 12 15 15Z',
 goal:'M12 21a9 9 0 1 1 1 -18 M20 10a8 8 0 0 1 -8 11 M12 16a4 4 0 1 1 0 -8 M12 12l9 -9m-4 0v4h4',
 info:'M22 12a10 10 0 1 1 -20 0 10 10 0 1 1 20 0 M12 11v6 M12 7v.3',
 star:'M12 2l3 7h7l-5 5 1 8 -6 -4 -6 4 1 -8 -5 -5h7z'
}
function icon(key){
 return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${key==='pause'?3.3:1.8}" stroke-linecap="round" stroke-linejoin="round"><path d="${iconPaths[key]}"/></svg>`
}
function btn(label,fn,classes='',extra=''){
 return `<button class="${classes}" onclick="${fn}" ${extra}>${label}</button>`
}
const pageStart=()=>window.scrollTo({top:0,behavior:'instant'})
let noticeTimer
function toast(msg){
 clearTimeout(noticeTimer);$('toast').textContent=msg
 noticeTimer=setTimeout(()=>$('toast').textContent='',2400)
}
function safeRead(key,fall){
 try{return JSON.parse(localStorage.getItem('circuit2-'+key))??fall}catch{return fall}
}
function safeWrite(key,value){
 try{localStorage.setItem('circuit2-'+key,JSON.stringify(value));return true}catch{return false}
}
let english=safeRead('en',false)===true
const readProgress=safeRead('done',[])
let completed=new Set(Array.isArray(readProgress)?readProgress.filter(k=>typeof k==='string'&&Object.hasOwn(labs,k)):[])
let bookmarks=[],states={},labNow,p,m,spec,historyHere
let u=0,spectral=false,diagram=false,angle=0,answer=-1,hintShown=false,autoExample=false
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)')
let running=!reduceMotion.matches,phaseOffset=[],prevFrame=0
let currentMode='',backFn=null,level=0,sub=0
const validId=id=>Object.hasOwn(labs,id)?id:'loop'
const sameLesson=()=>course.filter(x=>x.stage===labNow.stage)
const labIndex=()=>sameLesson().findIndex(x=>x.id===labNow.id)
const isAnimated=()=>m.sample||!['logic','plates','project'].includes(labNow.id)
function setLanguage(){
 english=!english
 safeWrite('en',english)
 paint()
}
function group(key,opts,selected,handler){
 return `<div class="segment" role="group" aria-label="${key}">`+opts.map((v,j)=>btn(t(v),`${handler}(${j})`,j===selected?'on':'',`aria-pressed="${j===selected}"`)).join('')+'</div>'
}
function showDialog(title,html,mode='',back=null,scroll=true){
 currentMode=mode;backFn=back
 $('modalTitle').textContent=title
 $('back').hidden=!back;$('back').innerHTML=icon('left')
 $('back').setAttribute('aria-label',t('返回|Back'))
 $('close').innerHTML=icon('close')
 $('close').setAttribute('aria-label',t('关闭|Close'))
 $('content').innerHTML=html
 if(!$('panel').open)$('panel').showModal()
 if(scroll)$('panel').scrollTop=0
}
function unitReading(field,value){
 const [name,def,options,vals,step,unit]=field
 if(Array.isArray(options))return t(options[vals.indexOf(value)])
 return `${unit.startsWith('×')?fmt(10**value):fmt(value,6)} ${unit}`.trim()
}
function statusProject(){
 if(labNow.id!=='project'){$('review').innerHTML='';return}
 const span=(key,zh,en)=>`<div><h3 class="${m.checks[key]?'good':'bad'}">${m.checks[key]?'✓':'○'} ${t(zh,en)}</h3>`
 const values=[t('25 °C 灭|25 °C off'),t('50 °C 亮|50 °C on'),t('开路报错|Open flagged'),t('短路报错|Short flagged')]
 const seen=historyHere.cases||new Set()
 const expanded=$('review').querySelector('details')?.open
 $('review').innerHTML=`<div class="line"><h2>${t('设计复核|Design checks')}</h2><small>${t('练习指标 · 与真实产品无关|Fictional exercise targets')}</small></div>
 <div class="designGrid">${span(0,'区分温度','Temperature separation')}
 ${t('35 °C 灭，45 °C 亮。允许的点亮码上限为','Off at 35 °C, on at 45 °C. Allowed trip codes')} <b>${m.hotMax}–${m.coldMin-1}</b>。</div>
 ${span(1,'抗干扰与响应','Ripple and response')}
 ${t('残余峰值|Residual peak')} ${mv(m.ripple)} / 10 mV<br>${t('到 95%|95% time')} ${time(m.settle)} / 400 ms</div>
 ${span(2,'指示灯电流','LED current')}
 ${t('要求 3–6 mA，计算范围|Target 3–6 mA. Range')} <b>${fmt(m.lowI*1000)}–${fmt(m.highI*1000)} mA</b></div></div>
 <div class="line">${values.map((v,i)=>btn((seen.has(i)?'✓ ':'')+v,`edit('event',${i})`,p.event===i?'on':'')).join('')}</div>
 <details ${expanded?'open':''}><summary>${t('怎么算最不利的组合？|How are the limits checked?')}</summary>
 <p>${t('固定供电 3.3 V。热敏电阻取标称的 ±5%，上拉电阻 ±1%。35 °C 取最低电压减残余峰值，45 °C 取最高电压加残余峰值，再换算成码值。图中四种工况展示标称直流终值。','Fixed 3.3 V. NTC ±5%, pull-up ±1%. Subtract ripple at the lowest 35 °C voltage and add it at the highest 45 °C voltage, then quantize. Four displayed cases use nominal DC endpoints.')}</p>
 <p>${t('假设缓冲器输出叠加 50 Hz、100 mV 峰值的干扰。取滤波电阻 10 kΩ ±1%，电容 ±10%。最小 RC 算最大残余 100 mV/√[1+(2π·50·RC)²]，最大 RC 算最慢响应 −ln(0.05)·RC。响应只算滤波器。','Assume 100 mV peak at 50 Hz on the buffer output. Filter R = 10 kΩ ±1%, C ±10%. Smallest RC gives maximum ripple 100 mV/√[1+(2π·50·RC)²]. Largest RC gives slowest settling −ln(0.05)·RC. Filter only.')}</p>
 <p>${t('独立理想驱动高电平 3.3 V，LED 正向压降 1.8–2.2 V，限流电阻 ±5%。最小电流为 1.1 V/(1.05R)，最大为 1.5 V/(0.95R)。码值 ≤ 5 或 ≥ 1018 报探头故障。','Ideal 3.3 V driver, LED drop 1.8–2.2 V, limiter ±5%. Min 1.1 V/(1.05R), max 1.5 V/(0.95R). Codes ≤ 5 or ≥ 1018 flag a fault.')}</p>
 <p>${t('每次改动设计参数后重新检查四种工况。没有模拟探头热惯性、参考源漂移或临床报警。','Repeat the four cases after any design change. Thermal lag, reference drift and clinical alarm behavior are outside this model.')}</p></details>`
}

