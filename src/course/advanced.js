
function advancedBoard({wire,act,sw,tag,joint,source,resist,loopTop,add,note}){
 const id=labNow.id
 const addSym=(x,y,key,angle=0,size=1,mark)=>act(x,y,symbol(key,{mark}),key,'',angle,size)
 const box=(x,y,w,h,label,value,key,color=cobalt)=>{
  act(x,y,rect(-w/2,-h/2,w,h,13,'white',color,2)+word(0,-8,label,color,19)+word(0,19,value,ink,19),key)
 }
 if(id==='divider'||id==='sensor'){
  const divided=id==='divider'
  wire('M355 352H102V65H355V205')
  wire('M355 205V352',divided?1:0,teal)
  source(102,divided?p.U+' V':'3.3 V')
  resist(355,135,divided?'R₁':'R',true)
  resist(355,282,divided?'R₂':'',true,false,divided?'resistor':'ntc')
  tag(236,137,(divided?p.A:p.R)+' kΩ')
  tag(236,279,fmt(divided?p.B:m.rt/1000)+' kΩ',teal)
  joint(355,205);joint(355,352)
  if(divided&&p.load){
   wire('M355 205H570V352H355',2,amber)
   resist(570,279,'RL',true,false,'load')
   tag(575,159,p.load===1?'10 kΩ':'2 kΩ',amber)
  }else{
   wire('M355 205H570V352H355',null,teal,true)
   addSym(570,278,'voltmeter')
  }
  tag(467,255,fmt(m.v)+' V',teal)
  tag(454,158,'OUT',teal,17)
  return
 }
 if(id==='plates'){
  const gap=14*p.gap,up=214-gap,down=214+gap
  wire(`M106 213V71H537V${up} M537 ${down}V356H106V213`,null)
  source(106,'5 V')
  sw(300,71,'iso',!p.iso)
  act(537,214,rect(-81,-gap,162,gap*2,4,p.er===1?'#f4faff':'#dfe4ff')+rect(-89,-gap-8,178,9,2,grad('orange'))+rect(-89,gap,178,9,2,grad('steel')),'cap')
  for(let i=0;i<5;i++){
   note(word(470+i*33,up-14,'+',amber,21))
   note(word(470+i*33,down+26,'−',cobalt,21))
  }
  tag(326,217,p.gap+' mm');tag(325,272,'εᵣ = '+p.er)
  tag(320,150,fmt(m.v)+' V',teal)
  return
 }
 if(['rc','low','rlc','stray','return'].includes(id)){
  const ret=id==='return',rlc=id==='rlc',step=id==='rc'
  if(ret){
   const detour=p.L===50,short=p.L===5
   const track=detour?'M99 208V82H586V277H523V365H467V336H410 M290 336H226V365H169V277H99V208':short?'M99 208V82H586V274H410 M290 274H99V208':'M99 208V82H586V336H410 M290 336H99V208'
   const y=short?274:336
   wire(track)
   wire('M410 '+y+'a15 20 0 0 0 -30 0a15 20 0 0 0 -30 0a15 20 0 0 0 -30 0a15 20 0 0 0 -30 0',0,amber)
   addSym(99,199,'current');tag(171,209,fmt(p.A)+' A',cobalt,17)
   resist(586,194,'Z',true,false,'load')
   wire(`M244 ${y}V169H456V${y}`,null,grey,true)
   act(350,169,symbol('voltmeter'),'voltmeter')
   tag(271,129,'−',grey);tag(429,129,'+',teal)
   tag(350,222,'ΔV',teal);tag(350,y+44,p.L+' nH',amber)
   act(350,y-16,rect(-52,-30,104,50,0,'transparent'),'coil')
  }else{
   loopTop(84,102,574)
   if(step&&p.off)tag(167,216,'0 V',grey)
   else source(102,step?'5 V':rlc?'1 V pk':'5 V pk',step?'cell':'ac')
   if(id!=='stray'){
    resist(rlc?230:340,84,'R')
    tag(rlc?230:340,143,rlc?p.R+' Ω':p.R+' kΩ')
   }
   if(rlc){addSym(428,84,'coil');tag(428,143,p.L+' mH')}
   
   addSym(574,221,id==='stray'?'parasitic':'cap')
   tag(445,223,id==='stray'?p.P+' pF':p.C+' nF',teal)
   tag(346,303,t('参考端|Reference'),grey,18)
   note(word(187,58,'I →',cobalt,18))
   if(!rlc)note(word(629,197,'+',teal,24)+word(629,259,'−',teal,24))
  }
  return
 }
 if(id==='gen'){
  loopTop(67,101,588)
  source(101,t('发电机|Gen.'),'generator')
  resist(588,214,'R',true);tag(588,293,'100 Ω')
  add(rect(217,127,55,158,7,'#d95246')+word(244,212,'N','white',28)+rect(427,127,55,158,7,cobalt)+word(454,212,'S','white',28))
  for(let j=0;j<4;j++)add(g(350,146+40*j,path('M-66 0H64l-9 -6m9 6 -9 6','#8daed0',3)))
  add(`<g id="rotor">${g(350,207,rect(-68,-8,136,16,6,grad('gold'),amber,2)+path('M0 0V-51l-7 8m7 -8 7 8',ink,4)+dot(0,0,6,ink))}</g>`)
  tag(350,314,t('线圈俯视 · 法线箭头|Coil top view · normal'),ink,17)
  return
 }
 if(id==='xfmr'){
  wire('M89 212V81H296V124 M296 298V341H89V212')
  wire('M401 125V81H599V341H401V298',1,teal)
  addSym(89,212,'ac');tag(177,214,'6 V~')
  addSym(296,211,'coil',90,1.45);addSym(401,211,'coil',-90,1.45)
  add(path('M340 109V313 M358 109V313','#55728d',9))
  resist(599,211,'R',true)
  tag(199,143,'100');tag(498,143,''+p.N,teal)
  tag(499,213,fmt(m.v)+' V~',teal)
  tag(490,279,p.R+' Ω')
  joint(296,103);joint(401,103)
  note(word(348,379,t('两侧电压均为有效值|RMS voltages'),grey,18))
  return
 }
 if(id==='rect'){
  if(!p.full){
   wire('M108 216V92H357')
   wire('M357 92H580V340H108V216',1,teal)
   source(108,p.U+' V pk','ac');addSym(339,92,'diode')
   resist(580,214,'R',true);tag(458,216,'100 Ω')
   tag(344,174,'0.6 V')
  }else{
   wire('M439 213H161')
   wire('M300 74H577V352H300',1,teal)
   wire('M161 213L300 74 M300 352L439 213',2,cobalt)
   wire('M439 213L300 74 M300 352L161 213',3,amber)
   for(let [x,y,a] of [[231,144,-45],[369,282,-45],[369,144,-135],[231,282,-135]])addSym(x,y,'diode',a,.85)
   for(let [x,y] of [[161,213],[439,213],[300,74],[300,352]])joint(x,y)
   addSym(300,213,'ac');resist(577,213,'R',true)
   tag(105,212,'A');tag(483,211,'B');tag(577,300,'100 Ω')
   tag(300,40,'+',teal);tag(300,387,'−',teal)
  }
  return
 }
 if(id==='bridge'){
  wire('M283 354H87V67H283')
  wire('M283 67V354',1,teal)
  wire('M283 67H563V354H283',2,amber)
  source(87,'3.3 V')
  for(let [x,y,lbl] of [[283,138,'R₁'],[283,283,'R₂'],[563,138,'R₃'],[563,283,'R₄']])resist(x,y,lbl,true)
  for(let y of [138,283])tag(202,y,'10 kΩ',teal,17)
  tag(480,138,p.A+' kΩ',amber,18);tag(480,283,p.B+' kΩ',amber,18)
  wire('M283 212H563',null,grey,true)
  joint(283,212);joint(563,212);joint(283,67);joint(283,354)
  act(423,212,symbol('voltmeter'),'voltmeter')
  note(word(348,201,'+',teal,24)+word(503,201,'−',amber,24))
  return
 }
 if(id==='amp'){
  wire('M104 123H263 M263 167H198V294',null,cobalt,true)
  wire('M358 145H581',null,cobalt,true)
  wire('M501 145V294H98V364',0,teal)
  joint(198,294);joint(501,145)
  addSym(305,145,'opamp');addSym(98,364,'reference')
  resist(350,294,'Rf');resist(148,294,'Rg')
  tag(102,84,'Vin '+p.U+' V')
  tag(539,92,fmt(m.out)+' V',m.sat?amber:teal)
  tag(350,354,p.B+' kΩ');tag(152,238,p.A+' kΩ')
  tag(350,227,t('反馈|Feedback')+' '+fmt(m.fb)+' V',teal,18)
  note(word(350,45,t('供电 0–3.3 V · 空载|0–3.3 V · no load'),grey,18))
  return
 }
 if(id==='mos'){
  wire('M105 207V72H550V243 M550 307V354H105V207')
  if(p.gate)wire('M550 243V307')
  source(105,'5 V');resist(550,146,'RL',true,false,'load')
  tag(454,146,p.R+' Ω');addSym(550,275,'mos')
  wire('M244 275H496',null,grey,true)
  box(295,275,137,73,t('栅极 G|Gate'),t(p.gate?'高|High':'低|Low'),'mos')
  tag(319,152,fmt(m.v)+' V · DS')
  note(word(304,386,t('栅压相对源极 S|Gate drive relative to S'),grey,17))
  return
 }
 if(id==='adc'||id==='logic'){
  if(id==='adc'){
   wire('M156 205H533',null,grey,true)
   wire('M350 99V180',null,grey,true)
   box(124,205,144,93,t('输入|Input'),p.f+' Hz','ac')
   box(350,96,180,67,t('采样时钟|Clock'),p.fs+' Sa/s','clock')
   box(350,205,155,93,'ADC',p.bits+' bit','adc')
   box(570,205,139,93,t('码值|Code'),'','adc',teal)
   note(word(570,228,'',teal,24).replace('<text','<text id="liveCode"'))
   add(`<g id="bits"></g>`);tag(350,355,'Vref = 3.3 V')
  }else{
   wire('M119 130H248V186H302 M119 294H248V235H302 M394 210H566',null,grey,true)
   for(const [x,y,k] of [[119,130,'a'],[119,294,'b']])act(x,y,rect(-49,-36,98,72,12,p[k]?cobalt:'white',cobalt,2)+word(0,9,k.toUpperCase()+'  '+p[k],p[k]?'white':cobalt,26),'switch',k)
   act(350,210,rect(-56,-56,112,112,9,'white',ink,4)+word(0,10,['&','≥1','&'][p.kind],ink,40)+(p.kind===2?dot(415-350,0,9,'white',ink,3):''),'logic','kind')
   act(566,210,physicalLED(m.on),'led')
   tag(566,299,'Y = '+m.on,m.on?teal:grey)
   tag(350,114,['AND','OR','NAND'][p.kind])
  }
  return
 }
 if(id==='modes'){
  wire('M111 98H587')
  wire('M111 218H587',1,teal)
  wire('M587 218V343H111V218',2,amber)
  wire('M111 98V218 M587 98V218',null,grey)
  addSym(111,157,'port',0,.83,'S');addSym(587,157,'load',0,.85,'Z')
  tag(350,65,'I₁   →',cobalt);tag(350,183,'I₂   →',teal)
  tag(350,302,t('外部回流|External return')+'  ←',amber)
  return
 }
 if(id==='project'){
  // Signal chain only. Arrow links depict data transfer, not series current.
  const nodes=[[136,110,t('热敏分压|NTC divider'),fmt(m.v)+' V','ntc'],
   [350,110,t('缓冲与低通|Buffer + RC'),fmt(m.tau*1000)+' ms','cap'],
   [565,110,'ADC',String(m.code),'adc'],
   [565,300,t('故障检查|Fault check'),t(m.fault?'异常|Fault':'正常|Normal'),'logic'],
   [350,300,t('点亮条件|Light if'),'≤ '+p.cut,'logic'],
   [136,300,'LED',fmt(m.ledI*1000)+' mA','led']]
  for(const [x,y,a] of [[243,110,0],[457,110,0],[565,205,90],[457,300,180],[243,300,180]])add(g(x,y,path('M-24 0H19l-9 -8m9 8 -9 8',grey,4),a))
  for(const [x,y,a,b,k] of nodes)box(x,y,168,95,a,b,k,m.fault?amber:m.lit?teal:cobalt)
  tag(350,205,t(m.fault?'故障优先 · 抑制正常指示':m.lit?'温升指示灯亮':'温升指示灯灭',m.fault?'Fault overrides indicator':m.lit?'LED on':'LED off'),m.fault?amber:m.lit?teal:ink)
  note(word(350,390,t('信号流向图 · 箭头不表示电流|Signal flow, not current direction'),grey,17))
 }
}

