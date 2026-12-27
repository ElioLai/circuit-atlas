
function openMap(){
 const blocks=stages.map(([name,title,desc],j)=>{
  const rows=course.filter(x=>x.stage===j)
  return `<details ${j===labNow.stage?'open':''}><summary>${t(name)} · ${t(title)} <small>${rows.filter(r=>completed.has(r.id)).length}/${rows.length}</small></summary>
  <small>${t(desc)}</small>`+
  rows.map(r=>btn(`<small>${String(r.idx+1).padStart(2,'0')}</small>`+t(r.title)+(completed.has(r.id)?icon('check'):r===labNow?icon('right'):''),`enter('${r.id}')`,r===labNow?'courseRow on':'courseRow',`data-lab="${r.id}"`)).join('')+'</details>'
 }).join('')
 showDialog(t('课程地图|Course map'),`<div class="line"><b>${t('挑战进度|Challenges')} ${completed.size} / ${course.length}</b><small>${t('可以跳到任意一课。|All lessons are open.')}</small></div>${blocks}
 <p class="subtle">${t('学习阶段只表示建议顺序。当前浏览器允许时，仅保存语言和已完成的挑战。更换浏览器或移动文件后可能看不到旧进度。|Stages suggest an order. Only language and completed goals are stored if available. Progress may not follow a copied file or browser change.')}</p>
 ${completed.size?btn(t('清空挑战进度|Clear challenge history'),'confirmClear()','plain'):''}`,'map')
}
function confirmClear(){
 showDialog(t('重新开始？|Start over?'),`<p>${t('这会清空这台浏览器里本课程的挑战进度，不会删除记录本。|This clears challenge progress for this course in this browser. Notes remain.')}</p><div class="line">${btn(t('取消|Cancel'),'openMap()')}${btn(t('确认清空|Clear progress'),"clearProgress()")}</div>`,'clear',openMap)
}
function clearProgress(){
 completed.clear();safeWrite('done',[])
 states={};historyHere={};drawGoal();statusProject();$('feedback').innerHTML=feedback();openMap()
}
function partButton(key,origin='guide'){
 return btn(`<svg viewBox="-80 -64 160 128" class="partArt" aria-hidden="true">${symbol(key)}</svg><span>${partName(key)}${extraParts[key]?' · '+t('试一试|Try'):''}</span>`,`partDetail('${key}','${origin}')`,'',`data-item="${key}"`)
}
function partGrid(list,origin='guide'){
 return `<div class="partGrid">${list.map(k=>partButton(k,origin)).join('')}</div>`
}
function openParts(){
 showDialog(t('元件与电路图鉴|Parts & circuits'),`<input type="search" id="filterParts" placeholder="${t('输入名称或英文，如 电阻、LED、ADC|Search name, LED, ADC…')}" oninput="filterList(this.value)" aria-label="${t('查找元件|Search parts')}">
 <div id="partList"></div>`,'parts')
 filterList('')
}
function filterList(text){
 const search=text.trim().toLowerCase()
 const names=Object.keys(parts).filter(k=>(parts[k].name+' '+k).toLowerCase().includes(search))
 const miniKeys=names.filter(k=>extraParts[k])
 const here=names.filter(x=>labNow.parts.includes(x)&&!extraParts[x]),other=names.filter(x=>!here.includes(x)&&!extraParts[x])
 $('partList').innerHTML=(here.length?`<p><b>${t('本课用到|In this lesson')}</b></p>${partGrid(here,'parts')}`:'')+
  (miniKeys.length?`<p><b>${t('器件小实验|Component mini labs')}</b> · ${miniKeys.length}</p>${partGrid(miniKeys,'parts')}`:'')+
  (other.length?`<p><b>${t('更多元件和概念|Other parts and concepts')}</b> · ${other.length}</p>${partGrid(other,'parts')}`:'')+
  (names.length?'':`<p>${t('没有找到，试试简短的名称。|No match. Try a shorter name.')}</p>`)
}
function partDetail(key,origin='board'){
 const x=parts[key],lab=labs[x.lesson]
 const real={cell:()=>battery(),switch:()=>knife(false),lamp:()=>lamp(1),resistor:()=>physicalR(),led:()=>physicalLED(1),cap:()=>physicalC()}
 const before=origin==='parts'?openParts:origin==='guide'?guide:null
 const sample=real[key]?g(120,88,real[key](),0,.73)+word(120,193,t('外观示意|Model'),grey,18):''
 const sx=sample?351:235
 const illustration=`<svg viewBox="0 0 470 210" class="detailArt" aria-hidden="true">${sample}${g(sx,91,symbol(key),0,1.35)}${word(sx,193,t('图示|Diagram'),grey,18)}</svg>`
 const related=course.filter(l=>l.parts.includes(key)&&l!==lab)
 showDialog(partName(key),illustration+`<p>${t(x.role)}</p><div class="callout"><b>${t('试一下|Try it')}</b>　${t(x.tryIt)}</div>${miniPanel(key)}
 <p>${btn(t(lab.title)+icon('right'),`enter('${x.lesson}')`,'primary')}</p>`+
 (related.length?`<small>${t('同一元件还会出现在哪里？|Where else does it appear?')}</small><div class="line">${related.map(l=>btn(t(l.title),`enter('${l.id}')`,'plain')).join('')}</div>`:''),'part',before)
 showMiniResult()
}
function changeLevel(i){level=i;guide()}
function changeSub(i){sub=i;guide()}
function links(){
 return labNow.source.map(key=>{
  const [org,section,url]=sources[key]
  return `<p><a href="${url}" target="_blank" rel="noopener noreferrer">${org} ↗</a><br><small>${section}</small></p>`
 }).join('')
}
function guide(){
 const l=labNow
 let html=group('Level',['L1 元件|L1 Parts','L2 操作|L2 Try','L3 原理|L3 Theory','L4 复核|L4 Review'],level,'changeLevel')
 if(level===0)html+=`<p>${l.connection?t(l.connection):t('点一种元件，看看它负责什么，换掉它会怎样。|Choose a part to explore its role.')}</p>`+partGrid(l.parts)
 if(level===1)html+=`<p><b>1　</b>${t(l.prompt)}</p><p><b>2　</b>${t(l.method||l.quiz[0])}</p><p><b>3　</b>${t(l.goal)}</p><div class="callout">${t('在「记一笔」中留下当前设置。只改一个量，再记一次，打开记录本对照。|Log the current settings. Change one variable, log again and compare in Notes.')}</div>`
 if(level===2){
  html+=group('Depth',['通俗理解|Intuition','物理机制|Physics','技术依据|Sources'],sub,'changeSub')
  if(sub===0)html+=`<p>${t(l.intuition)}</p>`
  if(sub===1)html+=`<div class="callout">${t(l.equation)}</div>`+unitsGuide()
  if(sub===2)html+=`<p>${l.limits?t(l.limits):t(l.equation)}</p><small>${t('以下外链需联网。实验用的是自设示例值，推导和边界见本课说明。|External links require internet. Exercise values are illustrative.')}</small>`+links()
 }
 if(level===3)html+=`<p>${t(l.review)}</p><div class="callout">${t('复核时依次说清楚“我改了什么，哪个读数变了，为什么”。仿真结果只用于学习。|Explain what changed, which reading moved and why. Simulation results are for learning only.')}</div><p>${btn(t('打开记录本|Open notes'),'openBook()','plain')}</p>`
 showDialog(t(l.title),html,'guide')
}
function unitsGuide(){
 return `<details><summary>${t('字母和单位怎么看？|Symbols and units')}</summary>
 <p>${t('U 或 V 表示电压，单位伏特 V。I 是电流，单位安培 A。R 是电阻，单位欧姆 Ω。P 是功率，单位瓦 W。|U or V is voltage in volts (V). I is current in amperes (A). R is resistance in ohms (Ω). P is power in watts (W).')}</p>
 <p>${t('1 kΩ = 1000 Ω。1 mA = 0.001 A，1 µA = 0.000001 A。C 是电容，单位法 F。L 是电感，单位亨 H。|1 kΩ = 1000 Ω. 1 mA = 0.001 A, 1 µA = 0.000001 A. C is capacitance in farads, L inductance in henries.')}</p>
 <p>m = 10⁻³　µ = 10⁻⁶　n = 10⁻⁹　p = 10⁻¹²</p>
 <p>${t('f 是频率，单位赫兹 Hz。T = 1/f 是周期，τ 是时间常数，单位秒 s。pk 是峰值，RMS 是有效值。|Frequency f is in hertz. Period T = 1/f and time constant τ are in seconds. pk means peak. RMS means root mean square.')}</p></details>`
}
function about(){
 showDialog(t('模型与资料|Model & sources'),`<b>Circuit Atlas 0.2 · ${course.length} ${t('个实验|activities')}</b>
 <p>${t('白点表示约定电流，观察外电路时由正极经负载流向负极。运动已慢放，速度和明暗只用于比较，实际量值看读数。无电流时白点消失。图中器件外形、线长和比例不用于计算。|Dots follow conventional current. Motion and brightness are qualitative. Use readings for values. Dots disappear at zero current. Sizes and wire lengths are illustrative.')}</p>
 <p>${t('波形图中的两种颜色对应两条曲线。同单位共用一根坐标轴，单位不同时分别读左右同色刻度。虚线可能和实线重叠。10 秒动画对应显示窗口，实际时间见 t。|Traces share a scale for equal units. With unlike units read matching left and right colors. Traces may overlap. Ten animated seconds span the displayed window. Read model time at t.')}</p>
 <p>${t('不采集身份或健康信息。只运行本地解析模型，无设备接口。机箱传感器使用虚拟参数，不能用于诊断或判断产品合规。|No identity or health data. Local analytic models, no device interfaces. Synthetic enclosure data cannot determine diagnosis or compliance.')}</p>${unitsGuide()}
 <p><b>${t('本课资料 · 点击后联网|Sources for this lesson · online')}</b></p>${links()}
 <p><b>${t('选修 · 外部模拟器|Optional online simulator')}</b></p><a href="https://www.falstad.com/circuit/" target="_blank" rel="noopener noreferrer">CircuitJS ↗</a>
 <small> · ${t('仅外链，未打包第三方代码。|Link only, no third-party code bundled.')}</small>`,'about')
}
function logReading(){
 const id=labNow.id,h=historyHere
 if(id==='cell'){
  if(h.last&&h.last.E===p.E&&h.last.r===p.r&&!near(h.last.i,m.i)){
   const ri=(h.last.v-m.v)/(m.i-h.last.i)
   h.fit={r:ri,E:m.v+ri*m.i}
  }
  h.last={i:m.i,v:m.v,E:p.E,r:p.r}
  updateActivity();drawGoal();$('feedback').innerHTML=feedback()
 }
 const readingsNow=readings()
 let units=''
 if(spec&&m.sample)units=spec.names.map((name,i)=>name+' '+$('y'+i).textContent).join(' · ')+` · t = ${time(u*m.duration)}`
 if(id==='wire')units=`ρ = ${fmt(m.rho)} Ω·mm²/m`
 if(id==='cell'&&h.fit)units=`E ≈ ${V(h.fit.E)} · r ≈ ${fmt(h.fit.r)} Ω`
 if(id==='project')units=`${m.checks.map((item,i)=>['ADC','RC','LED'][i]+(item?' ✓':' ×')).join(' · ')} · ${t(m.fault?'探头故障|Fault':m.lit?'亮|On':'灭|Off')}`
 bookmarks.push({id,p:{...p},u,spectral,readings:readingsNow,units})
 toast(t('已记入记录本　|Logged · ')+bookmarks.length)
}
function logText(row){
 const l=labs[row.id]
 const knobs=Object.entries(l.fields).map(([k,f])=>t(f[0])+' '+unitReading(f,row.p[k])).join(' · ')
 const readings=row.readings.map(([name,v])=>t(name)+' '+v).join(' · ')
 return [t(l.title),knobs,readings,row.units]
}
function openBook(){
 const header=`<small>${t('保存在本次页面内，刷新后清空。可以导出表格留存。|Notes last until reload. Export a table to keep them.')}</small>`
 const rows=bookmarks.map((r,i)=>{
  const [title,params,read,out]=logText(r)
  return `<div class="record"><div class="line"><b>${i+1}　${title}</b>${btn(t('复现|Recall'),`recall(${i})`,'plain')}</div><small>${params}</small><p>${read}</p><b class="blue">${out}</b></div>`
 }).reverse().join('')
 showDialog(t('记录本|Notes'),header+(rows?`<div class="line">${btn(t('导出 CSV|Export CSV'),'exportBook()','primary')}${btn(t('打印|Print'),'window.print()','plain')}</div>`+rows:`<p>${t('还没有读数。回到实验，点「记一笔」留下第一组结果。|No readings yet. Return to a lesson and select Log.')}</p>`),'book')
}
function recall(index){
 const row=bookmarks[index]
 enter(row.id)
 p={...row.p};u=row.u;spectral=row.spectral;running=false;autoExample=false;historyHere={}
 paint()
}
function exportBook(){
 const escape=s=>'"'+String(s).replaceAll('"','""')+'"'
 const head=t('实验,参数,读数,补充|Lesson,Settings,Readings,Extra')
 const csv='\ufeff'+head+'\r\n'+bookmarks.map(r=>logText(r).map(escape).join(',')).join('\r\n')
 const link=document.createElement('a')
 link.download='Circuit-Atlas.csv'
 link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}))
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),2000)
}

