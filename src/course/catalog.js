
const stages=[
 ['启蒙|Discover','让灯亮起来|Light it up','先看现象，跟着白点找回路。|Follow the dots around a loop.'],
 ['初中|Foundations','从读数到欧姆定律|From meters to Ohm’s law','试着只变一个量，比较前后的读数。|Change one variable and compare.'],
 ['高中|High school','测量、能量与感应|Measurement & induction','从多组数据推断参数，区分模型与实物。|Infer parameters and test assumptions.'],
 ['大学入门|College','信号与电路设计|Signal circuits','从输入追到输出，找出电路能工作的范围。|Follow the signal and find its limits.'],
 ['工程|Engineering','回流与电磁兼容|Return paths & EMC','从干扰现象判断应该追踪哪条路径。|Identify the path behind a disturbance.'],
 ['综合设计|Design','机箱温度指示器|Enclosure indicator','用前面学到的元件，完成一条模拟测量链。|Build a simulated sensing chain.']
]
const course=[],labs={}
function lab(stage,id,title,parts,fields,source){
 const defaults={}
 for(const [code,d] of Object.entries(fields))defaults[code]=d[1]
 labs[id]={id,stage,title,parts:parts.split(' '),fields,defaults,source:source.split(' '),idx:course.length}
 course.push(labs[id])
}
const input=(label,value,min,max,step,unit='')=>[label,value,min,max,step,unit]
const choices=(label,value,list,values=null)=>[label,value,list,values||list.map((_,i)=>i)]
const toggle=(label,value=1)=>choices(label,value,['断开|Open','闭合|Closed'])
const voltage=(n=3)=>input('电压 U|Voltage U',n,0,9,.5,'V')
const resistor=(n=100)=>input('电阻 R|Resistance R',n,20,300,10,'Ω')
const pair={U:voltage(6),A:input('电阻 R₁|R₁',100,50,400,10,'Ω'),B:input('电阻 R₂|R₂',200,50,400,10,'Ω')}
const rcPair={R:input('电阻 R|Resistance',1,.1,10,.1,'kΩ'),C:input('电容 C|Capacitance',100,1,500,1,'nF')}
const mhz=input('频率 f|Frequency',1,.1,10,.1,'MHz')
const logRatio=(sub)=>input(`频率比|Frequency ratio`,0,-2,2,.01,'× '+sub)

lab(0,'loop','点亮小灯泡|Light the bulb','cell switch lamp wire',{
 s:toggle('开关|Switch'),w:choices('回来的线|Return wire',1,['拔开|Unplug','接好|Connect'])
},'dc')
lab(0,'link','什么能接通电路？|Which material works?','cell wire lamp resistor',{
 mat:choices('把它放进缺口|Bridge the gap',0,['空着|Gap','铜片|Copper','石墨|Graphite','橡皮|Eraser'])
},'res')
lab(0,'series','两盏灯排成一队|Two bulbs in series','cell lamp wire switch',{
 state:choices('第二盏灯|Second bulb',0,['装上|In place','取下|Remove','换成线|Use wire'])
},'dc')
lab(0,'parallel','两盏灯各走一条路|Parallel paths','cell lamp switch junction',{
 a:toggle('左灯 A|Bulb A'),b:toggle('右灯 B|Bulb B')
},'dc')
lab(1,'charge','一秒通过多少电荷？|Charge per second','cell lamp wire resistor',{
 U:input('电压 U|Voltage',3,0,3,.3,'V'),sec:input('观察时间|Duration',5,1,20,1,'s')
},'res')
lab(1,'meters','电流表和电压表|Reading meters','ammeter voltmeter cell resistor',{
 probe:choices('电压表接在哪？|Voltmeter across',0,['R₁','R₂','电源|Source']),U:voltage(6),A:pair.A,B:pair.B
},'meter dc')
lab(1,'ohm','欧姆定律|Ohm’s law','resistor rheostat cell ammeter voltmeter',{
 U:voltage(),R:resistor()
},'res')
lab(1,'network','串联分压，并联分流|Series & parallel','resistor junction cell',{
 conn:choices('接法|Connection',0,['串联|Series','并联|Parallel']),...pair
},'dc')
lab(1,'heat','电功率和发热|Power and heat','cell resistor load',{
 U:voltage(6),R:resistor(),sec:input('通电时间|Run time',60,0,600,10,'s')
},'res')
lab(1,'led','给指示灯选电阻|Protect an LED','led diode resistor cell',{
 rev:choices('方向|Polarity',0,['正向|Forward','反向|Reverse']),U:voltage(5),
 R:input('限流 R|Limit R',100,50,1000,10,'Ω'),vf:input('导通压降|Forward drop',2,1.6,3.2,.1,'V')
},'led diode')
lab(2,'wire','测一段导线的电阻率|Measure resistivity','wire resistor ammeter voltmeter',{
 mat:choices('样品|Specimen',1,['甲|A','乙|B','丙|C']),len:input('长度 ℓ|Length',2,.5,10,.5,'m'),area:input('截面积 S|Area',.5,.1,2,.1,'mm²')
},'res')
lab(2,'cell','电动势与内阻|EMF & internal resistance','cell resistor load voltmeter ammeter',{
 open:choices('负载开关|Load',0,['接入|Closed','断开|Open']),R:input('负载 R|Load R',10,1,30,1,'Ω'),
 E:input('电动势 E|EMF E',6,1,9,.5,'V'),r:input('内阻 r|Internal r',2,.5,8,.5,'Ω')
},'dc')
lab(2,'divider','分压器接上负载后|A loaded divider','resistor load junction voltmeter',{
 load:choices('输出负载|Output load',0,['空载|Open','10 kΩ','2 kΩ']),
 U:voltage(6),A:input('上臂 R₁|Top R₁',10,1,30,1,'kΩ'),B:input('下臂 R₂|Bottom R₂',10,1,30,1,'kΩ')
},'dc meter')
lab(2,'plates','电容器里存了什么？|Charge and energy','cap cell switch',{
 iso:choices('充电后|After charging',0,['接着电源|Connected','切断电源|Isolated']),
 gap:input('板间距 d|Spacing',1,1,5,.5,'mm'),er:choices('相对介电常数|Relative permittivity',1,['1','3'],[1,3])
},'capacitor energy')
lab(2,'rc','电容的充放电|RC step response','cap resistor cell',{
 off:choices('阶跃|Step',0,['充电|Charge','放电|Discharge']),...rcPair
},'smu dc')
lab(2,'gen','转动线圈产生交流|Generate AC','generator ac coil load',{
 f:input('每秒转数|Turns per second',5,1,20,1,'Hz'),N:input('线圈匝数 N|Turns N',50,10,100,10)
},'faraday ac')
lab(2,'xfmr','变压器能放大功率吗？|Transformer power','xfmr coil ac load',{
 N:input('次级匝数|Secondary turns',50,25,200,25),R:input('负载 R|Load R',100,50,300,10,'Ω')
},'ac')
lab(2,'sensor','把温度变成电压|Temperature to voltage','ntc resistor voltmeter adc',{
 temp:input('温度 T|Temperature',25,0,80,1,'°C'),R:input('上拉电阻|Pull-up R',10,1,30,1,'kΩ')
},'ntc dc')
lab(3,'rect','交流变成单向电流|Rectification','diode bridgeD ac load',{
 full:choices('整流|Rectifier',0,['半波|Half wave','全桥|Full bridge']),U:input('输入峰值|Peak voltage',5,.5,10,.1,'V')
},'diode full')
lab(3,'low','RC 低通滤波器|RC low-pass filter','cap resistor ac',{
 ...rcPair,X:logRatio('fc')
},'filter')
lab(3,'rlc','RLC 串联谐振|Series resonance','resistor coil cap ac',{
 R:input('电阻 R|Resistance',100,10,500,10,'Ω'),L:input('电感 L|Inductance',10,1,50,1,'mH'),
 C:input('电容 C|Capacitance',100,10,500,10,'nF'),X:logRatio('f₀')
},'rlc ac')
lab(3,'bridge','用电桥找微小变化|Balance a bridge','bridge resistor voltmeter junction',{
 A:input('右上 R₃|Upper R₃',10,8,12,.01,'kΩ'),B:input('右下 R₄|Lower R₄',10.2,8,12,.01,'kΩ')
},'bridge dc')
lab(3,'amp','放大器也会到顶|Gain and clipping','opamp resistor reference',{
 U:input('输入 Vin|Input',.5,0,2,.05,'V'),A:input('接地 Rg|Ground Rg',10,1,30,1,'kΩ'),B:input('反馈 Rf|Feedback Rf',10,1,100,1,'kΩ')
},'amp')
lab(3,'mos','用信号控制负载|MOSFET switch','mos load resistor cell',{
 gate:choices('栅极状态|Gate drive',1,['关断|Off','充分导通|Fully on']),
 R:input('负载 R|Load R',20,5,100,1,'Ω'),ron:input('导通电阻|On resistance',.5,.1,5,.1,'Ω')
},'mos')
lab(3,'adc','采样与量化|Sampling & quantization','adc clock ac reference',{
 f:input('信号频率|Signal',7,1,20,1,'Hz'),fs:input('采样率|Sample rate',10,4,60,1,'Sa/s'),bits:input('位数|Bits',4,2,12,1,'bit')
},'adc alias')
lab(3,'logic','信号怎样做判断？|Logic gates','logic switch led',{
 kind:choices('逻辑门|Gate',0,['与 AND|AND','或 OR|OR','与非 NAND|NAND']),
 a:choices('输入 A|Input A',1,['0','1']),b:choices('输入 B|Input B',0,['0','1'])
},'logic')
lab(4,'modes','差模与共模|Differential & common mode','port load reference junction',{
 D:input('差模峰值|DM peak',10,0,20,1,'mA'),M:input('每线共模|CM per wire',0,0,10,1,'mA'),F:mhz
},'modes')
lab(4,'return','共享回流电感|Shared return inductance','coil load current reference',{
 A:input('电流峰值|Peak current',.1,.01,.5,.01,'A'),L:input('回流电感|Return L',10,0,100,1,'nH'),F:mhz
},'return')
lab(4,'stray','寄生电容耦合|Stray capacitance','parasitic ac reference',{
 P:input('寄生电容|Stray C',10,0,100,1,'pF'),F:mhz
},'stray')
lab(5,'project','设计机箱温度指示器|Design a temperature indicator','ntc resistor opamp cap adc logic led',{
 event:choices('工况|Case',0,['25 °C','50 °C','探头开路|Open','探头短路|Short']),
 pull:choices('上拉 R|Pull-up R',10,['4.7 kΩ','10 kΩ','22 kΩ'],[4.7,10,22]),
 cut:input('点亮码上限|Trip code',500,50,900,5),
 uf:choices('滤波 C|Filter C',1,['0.1 µF','1 µF','4.7 µF','10 µF','22 µF','47 µF'],[.1,1,4.7,10,22,47]),
 lim:choices('限流 R|LED R',150,['150 Ω','220 Ω','270 Ω','330 Ω','470 Ω','680 Ω'],[150,220,270,330,470,680])
},'ntc filter adc led')

