
// Small component experiments live in the part index and only change their own state.
const extraParts={}
function extra(key,lesson,name,desc,activity,source,fields){
 item(key,name,lesson,desc,activity)
 labs[lesson].parts.push(key)
 sources[key]=source
 labs[lesson].source.push(key)
 extraParts[key]=fields
}
extra('fuse','heat','熔断器|Fuse',
 '熔体发热到一定程度会断开回路。过电流越大，通常动作越快。熔断后不能靠开关复位。|A fuse link opens after sufficient heating. More overcurrent generally shortens the opening time. It does not reset like a switch.',
 '给一条 6 V 模拟支路并接更多 100 Ω 负载，观察同一根供电线的电流。|Add parallel 100 Ω loads to a 6 V model. Watch the supply current.',
 ['Littelfuse · Fuse Fundamentals','Time-current characteristics','https://www.littelfuse.com/assetdocs/fuse-fundamentals-at-the-heart-of-electrical-systems-fuses-keep-operations-live?assetguid=55d2e833-b53b-467f-a0c2-f15ff2316db3'],
 [input('并联负载数|Loads',2,1,5,1),input('脉冲时长|Pulse length',.5,.05,1,.05,'s')])
extra('relay','parallel','电磁继电器|Relay',
 '电磁线圈吸合衔铁，带动另一边的触点。控制回路和负载回路可以有各自的电源。|Energizing a coil moves an armature and switches a separate contact. The control and load loops can have separate sources.',
 '比较常开和常闭触点。「常」指线圈没有通电时的状态。|Compare normally open and normally closed contacts. “Normal” means the coil is de-energized.',
 ['Omron · Technical Guide for General-purpose Relays','General relay, p. 1','https://www.ia.omron.com/data_pdf/guide/36/generalrelay_tg_e_10_6.pdf'],
 [choices('线圈|Coil',0,['断电|Off','通电|On']),choices('触点|Contact',0,['常开|N.O.','常闭|N.C.'])])
extra('opto','stray','光耦合器|Photocoupler',
 '封装内的 LED 把电信号变成光，另一侧的光敏器件把它变成电信号。两侧不需要直接的导电连接。|An internal LED sends light to a sensor on the other side. The two sides need no direct conductive connection.',
 '光敏管接通时会把输出拉低。观察上拉电阻怎样决定关断状态的输出。|With a pull-up, the detector pulls the output low when illuminated. Check the dark state.',
 ['Toshiba · What Is a Photocoupler?','§5-4 · Light emission and detection','https://toshiba.semicon-storage.com/ap-en/semiconductor/knowledge/e-learning/discrete/chap5/chap5-4.html'],
 [choices('输入 LED|Input LED',0,['灭|Off','亮|On']),input('上拉 R|Pull-up',10,1,20,1,'kΩ')])
extra('bjt','mos','双极型晶体管 BJT|Bipolar transistor',
 '在简化的 NPN 放大区，较小的基极电流可以控制较大的集电极电流。结果还受电源和负载限制。|In a simplified active-region NPN model, small base current controls a larger collector current, limited by the supply and load.',
 '增加基极电流，看集电极电流从哪里开始不再成比例增加。|Raise base current until collector current stops increasing proportionally.',
 ['Analog Devices · BJT device as a switch','Activity · cutoff and saturation','https://wiki.analog.com/university/courses/eps/bjt-switch'],
 [input('基极电流|Base current',100,0,400,10,'µA'),input('集电极电阻|Collector R',200,100,500,10,'Ω')])
extra('ldo','cell','低压差线性稳压器 LDO|LDO regulator',
 '线性稳压器试图让输出电压保持在目标值。输入太低会失去调节余量，输入过高会增加发热。|A linear regulator aims for a fixed output. Too little headroom loses regulation. More input voltage increases heating.',
 '先降低输入，再提高负载电流，分别观察输出和损耗。|Lower input voltage, then increase current. Compare output and loss.',
 ['Analog Devices · The Fundamentals of LDO Design and Applications','Fig. 1 · dropout operation','https://www.analog.com/en/lp/001/fundamentals-of-ldo-design-and-applications.html'],
 [input('输入电压|Input',4,2.8,5,.1,'V'),input('负载电流|Load current',100,10,300,10,'mA')])
extra('comparator','logic','比较器与滞回|Comparator & hysteresis',
 '比较器把输入和门槛比较，输出高或低。把上升和下降的门槛分开，可以减少噪声导致的来回跳变。|A comparator produces a high or low output. Separate rising and falling thresholds can suppress noise chatter.',
 '把噪声峰值保持在 30 mV，将两个门槛的间距从 0 增大到 100 mV。|Hold ripple at 30 mV peak and widen the threshold gap from zero to 100 mV.',
 ['TI · Inverting Comparator With Hysteresis Circuit','SNOA997A · two thresholds, here modeled non-inverting','https://www.ti.com/document-viewer/lit/html/SNOA997'],
 [input('噪声峰值|Ripple peak',30,0,120,5,'mV'),input('门槛间距|Hysteresis',0,0,160,10,'mV')])

function benchExtra(key,a,b){
 if(key==='fuse'){
  const surge=.06*a,tripTime=.02/(surge**2)
  return {surge,tripTime,open:b>=tripTime,i2t:surge**2*Math.min(b,tripTime)}
 }
 if(key==='relay')return {lit:a!==b}
 if(key==='opto')return {out:a?0:3.3,ma:a?3.3/b:0}
 if(key==='bjt'){
  const i=Math.min(a*1e-6*100,4.8/b)
  return {i,vce:5-i*b,sat:100*a*1e-6>=4.8/b-1e-12}
 }
 if(key==='ldo'){
  const v=Math.min(3.3,a-.2)
  return {v,loss:(a-v)*b/1000,reg:a>=3.5}
 }
 if(key==='comparator'){
  let on=0,switches=0,points=[]
  for(let j=0;j<=400;j++){
   const x=-a*Math.cos(8*Math.PI*j/400)
   const next=x>b/2+1e-8?1:x< -b/2-1e-8?0:on
   if(next!==on)switches++
   on=next;points.push([x,on])
  }
  return {switches,points}
 }
}
let extraKey='',mini=[]
function changeMini(i,v){
 mini[i]=Number(v)
 $('miniVal'+i).textContent=unitReading(extraParts[extraKey][i],mini[i])
 showMiniResult()
}
function miniPanel(key){
 if(!extraParts[key])return ''
 extraKey=key;mini=extraParts[key].map(f=>f[1])
 return `<div id="miniPanel"><div id="miniResult"></div>`+extraParts[key].map((f,i)=>{
  const [label,n,min,max,step]=f
  if(Array.isArray(min))return `<label class="choice">${t(label)} <select aria-label="${t(label)}" id="mini${i}" onchange="changeMini(${i},this.value)">${min.map((s,j)=>`<option value="${j}">${t(s)}</option>`).join('')}</select><output id="miniVal${i}" hidden></output></label>`
  return `<label class="field"><span>${t(label)}</span><input id="mini${i}" type="range" min="${min}" max="${max}" value="${n}" step="${step}" oninput="changeMini(${i},this.value)"><output id="miniVal${i}">${unitReading(f,n)}</output></label>`
 }).join('')+`<small id="miniNote"></small><small><a href="${sources[key][2]}" target="_blank" rel="noopener noreferrer">${sources[key][0]} ↗</a></small></div>`
}
function showMiniResult(){
 if(!$('miniResult'))return
 const [a,b]=mini,h=benchExtra(extraKey,a,b)
 let art='',label='',more=''
 const link=(x,y,w=75,col=cobalt)=>path(`M${x} ${y}h${w}l-9 -7m9 7 -9 7`,col,4)
 if(extraKey==='fuse'){
  art=word(85,53,'6 V',ink,24)+link(119,45)+g(275,45,symbol('fuse',{on:!h.open}))+link(340,45)+word(480,53,a+' × 100 Ω',ink,19)
  label=`${t('初始|Initial')} ${ma(h.surge)} · ${t('脉冲结束|End')} ${ma(h.open?0:h.surge)} · ${h.open?t('已断开|Open'):t('未断开|Intact')}`
  more=t('短脉冲练习，假定累计 I²t 达 0.02 A²s 时断开，此后电流为零。忽略散热和电弧。不能用来选真实熔断器。|Pulse model opens at an assumed 0.02 A²s. No cooling or arcing. Not for selecting a fuse.')
 }else if(extraKey==='relay'){
  art=g(101,52,symbol('coil'))+path('M175 50h77',a?cobalt:grey,3,'stroke-dasharray="5 6"')+g(313,51,symbol('switch',{on:h.lit}))+link(372,50,45)+g(478,48,symbol('lamp',{on:h.lit}),0,.79)
  label=t(h.lit?'触点闭合，灯亮|Contact closed, lamp on':'触点断开，灯灭|Contact open, lamp off')
  more=t('虚线表示机械联动。假定线圈已充分吸合或释放，省略触点弹跳和完整的电源回路。|Dashed mechanical linkage. Fully engaged or released. Contact bounce and supply loops omitted.')
 }else if(extraKey==='opto'){
  art=g(89,61,symbol('led',{on:a}),0,.74)+link(152,48,92,a?amber:grey)+path('M267 10v78',grey,2,'stroke-dasharray="5 4"')+g(342,52,symbol('switch',{on:a}))+word(472,55,V(h.out),teal,22)
  label=`OUT ${V(h.out)} · ${t('上拉电流|Pull-up current')} ${fmt(h.ma)} mA`
  more=t('光敏三极管近似为理想开关，上拉到 3.3 V。没有计算传输比和绝缘性能。|Ideal detector switch with 3.3 V pull-up. No transfer ratio or insulation rating.')
 }else if(extraKey==='bjt'){
  art=word(78,52,a+' µA',ink,21)+link(136,45,63)+g(271,45,symbol('bjt'),0,.82)+link(327,45,66)+word(474,52,ma(h.i),teal,22)
  label=`${t(!a?'截止|Cutoff':h.sat?'饱和|Saturation':'放大区|Active')} · VCE = ${V(h.vce)}`
  more=t('只算静态。假定 β = 100、供电 5 V、饱和压降 0.2 V。Ic 取 βIb 与 4.8 V/R 中的较小值。|Static model with β = 100, supply 5 V and 0.2 V saturation. Ic = min(βIb, 4.8 V/R).')
 }else if(extraKey==='ldo'){
  art=word(83,52,V(a),ink,22)+link(135,45)+g(275,45,symbol('ldo'))+link(340,45)+word(483,52,V(h.v),teal,22)
  label=t(h.reg?'稳压|Regulated':'压差不足|Dropout')+' · '+t('损耗|Loss')+' '+mw(h.loss)
  more=t('假定最低压差 0.2 V，Vout = min(3.3 V, Vin − 0.2 V)。忽略静态电流，损耗近似为压差乘电流。|Approximate dropout 0.2 V. Vout = min(3.3 V, Vin − 0.2 V). Loss ≈ voltage drop × load current, ignoring quiescent current.')
 }else{
  const route=i=>h.points.map(([x,on],j)=>(j?'L':'M')+(75+j*1.16)+' '+(i?127-30*on:46-x*.32)).join('')
  art=path('M75 46h464',grey,1)+path(`M75 ${46-b*.16}h464 M75 ${46+b*.16}h464`,amber,1.8,'stroke-dasharray="5 5"')+path(route(0),cobalt,2)+path(route(1),teal,2.8)+word(34,52,'IN',cobalt,18)+word(34,119,'OUT',teal,18)
  label=t('四周期内输出翻转|Transitions over four cycles')+' '+h.switches
  more=t('初始为低。输入高于 1.65 V 加半个间距时置高，低于减半个间距时置低，其余保持。采用同相判断，门槛相等处不变。|Initially low. High above 1.65 V plus half the gap, low below 1.65 V minus half the gap. Holds state otherwise. Non-inverting.')
 }
 $('miniResult').innerHTML=`<svg viewBox="0 0 560 ${extraKey==='comparator'?145:100}" aria-label="${partName(extraKey)}">${art}</svg><b class="blue">${label}</b>`
 $('miniNote').textContent=more
}

