
const fmt=(x,n=4)=>Math.abs(x)<1e-10?'0':Number(x.toPrecision(n)).toString()
const V=x=>fmt(x)+' V',ma=x=>fmt(1000*x)+' mA',mw=x=>fmt(x*1000)+' mW',mv=x=>fmt(1000*x)+' mV',W=x=>fmt(x)+' W'
const hz=x=>x>=1e6?fmt(x/1e6)+' MHz':x>=1e3?fmt(x/1e3)+' kHz':fmt(x)+' Hz'
const timeUnit=x=>x>=1?1:x>=.001?1e-3:x>=1e-6?1e-6:1e-9
const time=x=>fmt(x/timeUnit(x))+' '+({1:'s',.001:'ms',.000001:'µs',1e-9:'ns'})[timeUnit(x)]
function readings(){
 const id=labNow.id
 const shine=g=>t(g>=.98?'明亮|Bright':g>0?'微亮|Dim':'不亮|Off')
 const wireState=t(m.i>0?'接通|Closed':'断开|Open')
 const I='电流 I|Current I',P='功率 P|Power P',Va='端电压|Terminal V'
 switch(id){
 case 'loop':case 'link':return [['回路|Path',wireState],['小灯泡|Bulb',shine(m.glow)]]
 case 'series':case 'parallel':return [['灯泡 A|Bulb A',shine(m.ga)],['灯泡 B|Bulb B',shine(m.gb)]]
 case 'charge':return [[I,ma(m.i)],['通过电荷|Charge',fmt(m.q)+' C'],['转化能量|Energy',fmt(m.joules)+' J']]
 case 'meters':return [['电流表|Ammeter',ma(m.i)],['电压表|Voltmeter',V(m.v)],['U₁ + U₂',V(m.va+m.vb)]]
 case 'ohm':return [[I,ma(m.i)],['换成安培|In amperes',fmt(m.i)+' A'],[P,mw(m.power)]]
 case 'network':return [['总电阻|Total R',fmt(m.res)+' Ω'],['总电流|Total I',ma(m.i)],['总功率|Power',W(p.U*m.i)]]
 case 'heat':return [[I,ma(m.i)],[P,W(m.power)],['发热量 Q|Heat Q',fmt(m.joules)+' J']]
 case 'led':return [['LED 电流|LED current',ma(m.i)],['电阻压降|R drop',V(m.vr)],['电阻功耗|R loss',mw(m.power)]]
 case 'wire':return [[I,ma(m.i)],['样品电压|Sample V',V(m.v)],['样品电阻|Sample R',fmt(m.res)+' Ω']]
 case 'cell':return [[I,fmt(m.i)+' A'],[Va,V(m.v)],['负载功率|Load power',W(m.power)]]
 case 'divider':return [['空载输出|No load',V(m.v0)],['实际输出|Output',V(m.v)],['源电阻|Source R',fmt(m.req/1000)+' kΩ']]
 case 'plates':return [['电容 C|C',fmt(m.cap*1e12)+' pF'],['电荷量 Q|Charge',fmt(m.q*1e12)+' pC'],['板间电压|Voltage',V(m.v)]]
 case 'rc':return [['时间常数 τ|Time τ',time(m.tau)],['截止频率|Cutoff',hz(m.fc)],['初始电流|Initial I',(p.off?'−':'')+fmt(5/p.R)+' mA']]
 case 'gen':return [['周期 T|Period',time(m.period)],['峰值|Peak',V(m.peak)],['有效值|RMS',V(m.rms)]]
 case 'xfmr':return [['次级有效值|Output RMS',V(m.v)],['初级电流|Input RMS',ma(m.ia)],['次级电流|Load RMS',ma(m.ib)]]
 case 'sensor':return [['热敏电阻|NTC',fmt(m.rt/1000)+' kΩ'],['输出|Output',fmt(m.v,6)+' V'],['10 位码|10-bit code',m.code+'']]
 case 'rect':return [['输出峰值|Output peak',V(m.peak)],['电流峰值|Peak current',ma(m.peak/100)],['脉动频率|Ripple',m.peak?hz(p.full?100:50):'—']]
 case 'low':return [['输入频率|Frequency',hz(m.f)],['增益|Gain',fmt(20*Math.log10(m.gain))+' dB'],['输出相位|Phase',fmt(m.phase*180/Math.PI)+'°']]
 case 'rlc':return [['谐振 f₀|Resonance',hz(m.f0)],['电流峰值|Peak I',ma(m.peak)],['电流相位|Phase',fmt(m.phase*180/Math.PI)+'°']]
 case 'bridge':return [['左中点|Left',V(m.left)],['右中点|Right',V(m.right)],['左 − 右|Left − right',mv(m.v)]]
 case 'amp':return [['增益设定|Set gain',fmt(m.gain)+' ×'],['线性预测|Linear',V(m.ideal)],['实际输出|Output',V(m.out)]]
 case 'mos':return [[I,ma(m.i)],['VDS',V(m.v)],['开关损耗|Switch loss',mw(m.power)]]
 case 'adc':return [['采样间隔|Interval',time(1/p.fs)],['每格 LSB|LSB',mv(m.step)],['折叠后|Apparent',hz(m.alias)]]
 case 'logic':return [['输入 A|Input A',p.a+''],['输入 B|Input B',p.b+''],['输出 Y|Output Y',m.on+'']]
 case 'modes':return [['I₁ 系数|I₁ coeff.',(p.D+p.M)+' mA'],['I₂ 系数|I₂ coeff.',(p.M-p.D)+' mA'],['Σ 峰值|Σ peak',2*p.M+' mA']]
 case 'return':return [['频率|Frequency',hz(m.f)],['ωL',fmt(TAU*m.f*p.L*1e-9)+' Ω'],['ΔV 峰值|Peak ΔV',mv(m.peak)]]
 case 'stray':return [['频率|Frequency',hz(m.f)],['电压峰值|Peak V','5 V'],['电流峰值|Peak I',fmt(m.peak)+' mA']]
 case 'project':return [['分压输出|Divider',V(m.v)],['ADC',String(m.code)],['LED',ma(m.ledI)]]
 }
}
function feedback(){
 const voltage=V, sample=p.mat
 const b=x=>`<b>${x}</b>`
 switch(labNow.id){
 case 'loop':return !p.s&&!p.w?t('有两处断开。只合上开关够不够？|Two gaps. Is closing the switch enough?'):!p.s?t('开关两端分开了。点上面的开关让它们碰在一起。|The switch is open. Tap the top switch to make contact.'):!p.w?t('开关已合上，下面还有一个缺口。试着把线接回来。|The switch is closed, but the bottom wire has a gap. Reconnect it.'):t('看白点绕一圈，经过灯泡又回到电池。拔开下面的线，看看会怎样。|Follow the white dots through the bulb and back to the battery. What if you unplug the bottom lead?')
 case 'link':return t(['缺口还空着。挑一件东西放进去。|Pick something to fill the gap.','铜片让电流通过。换成石墨，灯还会一样亮吗？|Copper conducts. Will graphite be as bright?','石墨能导电，灯比用铜片时暗。|Graphite conducts, but the light is dimmer.','橡皮把缺口填满了，电流还是过不去。|Rubber fills the space but blocks current here.'][sample])
 case 'series':return t(['两盏灯共用一条路。拿掉 B，路还完整吗？|The bulbs share one path. Remove B. Is the path complete?','拿走 B 留下了一个缺口。试试换成一段线。|Removing B left a gap. Try a wire instead.','现在只有 A 用电，路仍然是通的。|A is now the only load on a complete path.'][p.state])
 case 'parallel':return t(p.a&&p.b?'白点在路口分开，走过两盏灯后又会合。|The flow splits, passes both bulbs and rejoins.':p.a||p.b?'一条路断开了，另一条路还通着。|One path is open. The other still works.':'两条路都断开了。打开你想点亮的那盏。|Both paths are open. Choose a lamp to light.')
 case 'charge':return t('每秒通过 '+fmt(m.i)+' 库仑。每库仑电荷经过小灯泡，转化 '+fmt(p.U)+' 焦耳的电能。',fmt(m.i)+' C passes each second. Each coulomb transfers '+fmt(p.U)+' joules to the bulb.')
 case 'meters':return t('电流表串联，电压表跨接两点。|Ammeter in series, voltmeter across two points. ')+` U₁ ${voltage(m.va)} + U₂ ${voltage(m.vb)} = ${voltage(p.U)}`
 case 'ohm':return `I = ${p.U} V ÷ ${p.R} Ω = ${b(ma(m.i))}`
 case 'network':return p.conn?`I₁ ${ma(m.ia)} + I₂ ${ma(m.ib)} = ${b(ma(m.i))}`:`U₁ ${V(m.va)} + U₂ ${V(m.vb)} = ${b(V(p.U))}`
 case 'heat':return `${W(m.power)} × ${p.sec} s = ${b(fmt(m.joules)+' J')} ≈ ${fmt(m.wh)} Wh`
 case 'led':return p.rev?t('反向截止。这里忽略反向击穿。|Reverse bias. Breakdown is outside this model.'):m.i===0?t('还没有超过假定的导通压降。|Below or at the assumed forward drop.'):`I = (${p.U} − ${p.vf}) V ÷ ${p.R} Ω = ${b(ma(m.i))}`
 case 'wire':return `ρ = ${fmt(m.res)} Ω × ${p.area} mm² ÷ ${p.len} m = ${b(fmt(m.rho)+' Ω·mm²/m')}`
 case 'cell':return historyHere.fit?`${t('两次记录反推|From two logs')} E ≈ ${V(historyHere.fit.E)} · r ≈ ${fmt(historyHere.fit.r)} Ω`:`U = ${p.E} V − ${fmt(m.i)} A × ${p.r} Ω = ${b(V(m.v))}`
 case 'divider':return `I₁ ${ma(m.i)} = I₂ ${ma(m.j)} + IL ${ma(m.h)}`
 case 'plates':return t(p.iso?'从 1 mm、εᵣ = 1、5 V 初态固定电荷。|Fixed charge from 1 mm, εᵣ = 1 and 5 V. ':'电源维持 5 V。|Source holds 5 V. ')+`W = ½CU² = ${b(fmt(m.energy*1e9)+' nJ')}`
 case 'sensor':return t('下臂 NTC · 供电和参考均为 3.3 V。|NTC below. Supply and reference 3.3 V. ')+` P = ${mw(m.power)}`
 case 'amp':return m.sat?t('已到输出上限。继续加增益只会增大预测偏差。|Output clipped. Raising gain only increases the prediction error.'):t('线性区，反馈电压跟随输入。|Linear region. Feedback tracks input.')
 case 'bridge':return `ΔV = ${V(m.left)} − ${V(m.right)} ≈ ${b(mv(m.v))}`
 case 'mos':return t('负载功率|Load power')+` ${W(m.load)} · ${t('开关损耗|Switch loss')} ${mw(m.power)}`
 case 'gen':return `P = Uᵣₘₛ²/R = ${mw(m.power)}`
 case 'xfmr':return `P₁ = P₂ = ${W(m.power)} · 50 Hz`
 case 'logic':return t('下表高亮行对应当前输入。|The highlighted row matches the current inputs.')
 case 'project':return `<b>${t(m.fault?'探头故障|Probe fault':m.lit?'温升指示亮|Indicator on':'温升指示灭|Indicator off')}</b> · ${t('设计检查|Checks')} ${m.checks.filter(Boolean).length}/3 · ${t('已试工况|Cases')} ${historyHere.cases?.size||0}/4`
 case 'return':return t('回路线形只标示预设情形。压降由 L 和电流变化率决定。|Route shape marks the preset. Voltage follows L and current slew rate.')
 case 'adc':return t(p.fs<=2*p.f?'采样率没有高于信号频率的两倍。试试提高采样率。|The rate does not exceed twice the signal frequency. Raise it.':'单频信号满足采样条件。观察位数怎样影响台阶。|Sampling condition met for this tone. Compare quantization steps.')
 default:return ''
 }
}

