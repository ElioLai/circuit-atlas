
function drawBoard(){
 const id=labNow.id,d=diagram||labNow.stage>=2, basic=labNow.stage===0
 let layer='',items='',notes=''
 const W=d?6:15
 function wire(route,n=0,color=cobalt,thin=false){
  const weight=thin?3:W
  if(!d&&!thin)layer+=path(route,'#b9cde6',weight+5,'transform="translate(0 5)"')
  layer+=path(route,color,weight)
  if(!d&&!thin)layer+=path(route,'white',2,'opacity=".35" transform="translate(0 -4)"')
  if(n!==null)layer+=path(route,'white',d?3.7:6.8,`data-flow="${n}" stroke-dasharray="${d?'4 20':'2 22'}"`)
 }
 function act(x,y,svg,key,opt='',rot=0,scale=1){
  const isChange=typeof opt==='string'&&opt
  const label=isChange?t(labNow.fields[opt][0]):partName(key)
  const listen=isChange?`data-change="${opt}"`:`data-part="${key}"`
  items+=`<g class="hot" tabindex="0" role="button" aria-label="${label}" ${listen}>`+
   g(x,y,`<rect class="hit" x="-58" y="-51" width="116" height="102" rx="12" fill="transparent"/>`+svg,rot,scale)+`</g>`
 }
 function tag(x,y,str,color=ink,size=20){
  const l=[...str].reduce((n,c)=>n+(/[\u3400-\u9fff]/.test(c)?1:.59),0)
  let w=Math.ceil(l*size+21)
  notes+=g(x,y,rect(-w/2,-size*.82,w,size*1.64,8,'white','#d7e4f1')+word(0,size*.34,str,color,size))
 }
 function joint(x,y){items+=dot(x,y,7,ink)}
 function source(x=105,txt='3 V',type='cell',mid=214){
  const real=!d&&type==='cell'
  act(x,mid,real?battery():symbol(type),type)
  tag(real?x+91:(type==='cell'?x+63:x),real?mid:mid+65,txt,cobalt,19)
 }
 function resist(x,y,label,vert=false,real=!d,kind='resistor'){
  act(x,y,real?physicalR(label):symbol(kind,{mark:label}),kind,'',vert?90:0)
 }
 function sw(x,y,key,value,scale=1){
  act(x,y,d?symbol('switch',{on:value}):knife(value),'switch',key,0,scale)
 }
 function bulb(x,y,glow,key,scale=1){
  act(x,y,d?symbol('lamp',{on:glow>0}):lamp(glow),'lamp',key,0,scale)
 }
 function loopTop(y=92,x1=107,x2=575){
  wire(`M${x1} 211V${y+23}Q${x1} ${y} ${x1+23} ${y}H${x2-23}Q${x2} ${y} ${x2} ${y+23}V332Q${x2} 352 ${x2-20} 352H${x1+23}Q${x1} 352 ${x1} 329V211`)
 }
 if(id==='charge'){
  if(d){
   wire('M111 214V92H569V330H111V214')
   bulb(569,211,m.glow,'')
  }else{
   wire('M111 216V114Q111 92 138 92H432Q459 92 459 119V290H504')
   wire('M600 290H620Q647 290 647 319Q647 347 620 347H134Q111 347 111 324V216',0,'#29578c')
   bulb(552,211,m.glow,'')
  }
  source(111,p.U+' V')
  tag(335,50,t('观察线|Count here'),teal)
  notes+=path('M335 72V130',teal,4,'stroke-dasharray="5 5"')+word(335,180,fmt(m.i)+' C/s',teal,23)+word(334,228,'× '+p.sec+' s',ink,21)+word(335,277,'= '+fmt(m.q)+' C',cobalt,25)
 }else if(id==='loop'||id==='link'){
  const top=114,low=340
  if(!d){
   wire('M116 163V138Q116 114 140 114H289')
   wire('M411 114H449Q473 114 473 138V298Q473 310 489 310H511')
   wire('M607 310H625Q640 310 640 325V331Q640 350 620 350H420',0,'#29578c')
   wire('M280 350H138Q116 350 116 328V290',0,'#29578c')
   bulb(559,231,m.glow,'')
   tag(559,84,t('小灯泡|Bulb'),m.i?amber:grey)
   source(116,'3 V','cell',211)
  }else{
   wire(`M116 214V${top}H305 M395 ${top}H559V${low}H420 M280 ${low}H116V214`)
   source(116,'3 V')
   bulb(559,214,m.glow,'')
   tag(559,151,t('灯泡|Bulb'))
  }
  const y=d?low:350
  if(id==='loop'){
   sw(350,top,'s',p.s)
   tag(350,182,t(p.s?'开关闭合|Closed':'开关断开|Open'),p.s?teal:amber)
   const lead=p.w?path('M-71 0H71','#29578c',W)+path('M70 0H-69','white',d?3:6,'data-flow="0" stroke-dasharray="2 22"'):
    path('M-71 0H-19L8 23 M45 0H71',grey,W)
   act(350,y,lead+circlePin(-69,0)+circlePin(69,0),'wire','w')
   tag(350,y-48,t(p.w?'回路线|Return':'缺口|Gap'),p.w?ink:amber)
  }else{
   if(d)wire('M305 114H395')
   else wire('M289 114H411')
   const bar=p.mat===0?path('M-53 0H53',grey,3,'stroke-dasharray="4 9"'):rect(-66,-15,132,30,6,['white',grad('orange'),grad('night'),'#efa4aa'][p.mat])
   act(350,y,bar+circlePin(-70,0)+circlePin(70,0),'wire','mat')
   tag(350,y-51,t(labNow.fields.mat[2][p.mat]),ink)
  }
 }else if(id==='series'){
  if(!d){
   wire('M95 165V105Q95 80 120 80H225Q250 80 250 105V261H299')
   wire('M385 261H466',0,teal)
   wire('M552 261H596Q618 261 618 282V324Q618 348 595 348H116Q95 348 95 326V293',0,'#29578c')
   bulb(342,190,m.ga,'',.9)
   if(p.state===0)bulb(509,190,m.gb,'state',.9)
   else act(509,261,(p.state===2?path('M-43 0H43',cobalt,14)+path('M-43 0H43','white',6,'data-flow="0" stroke-dasharray="2 22"'):'')+circlePin(-43,0)+circlePin(43,0),'wire','state')
   tag(342,65,'A');tag(509,65,'B')
  }else{
   wire('M95 215V130H430 M540 130H604V325H95V215')
   bulb(294,130,m.ga,'');tag(294,65,'A')
   if(p.state===0){wire('M430 130H540',1);bulb(485,130,m.gb,'state')}
   else act(485,130,(p.state===2?path('M-55 0H55',cobalt,6)+path('M-55 0H55','white',3.7,'data-flow="0" stroke-dasharray="4 20"'):'')+circlePin(-55,0)+circlePin(55,0),'wire','state')
   tag(485,65,'B')
  }
  source(95)
 }else if(id==='parallel'){
  const x1=302,x2=548
  wire('M190 356H97V75H190')
  source(97)
  for(let [j,x,v] of [[1,x1,p.a],[2,x2,p.b]]){
   const color=j===1?cobalt:teal
   if(j===1){
    wire('M190 75H238',1,color)
    wire(d?'M366 75V356H190':'M366 75V287H335 M269 287V356H190',1,color)
   }else{
    wire('M190 75V31H449V75H484',2,color)
    wire(d?'M612 75V392H190V356':'M612 75V287H581 M515 287V392H190V356',2,color)
   }
   sw(x,75,j===1?'a':'b',v,.68)
   if(d)wire(`M${x-64} 75h35 M${x+29} 75h35`,j,color)
   bulb(d?x+64:x,233,v,j===1?'a':'b',d?1:.68)
   tag(x-44,147,j===1?'A':'B',color)
  }
  joint(190,75);joint(190,356)
 }else if(['meters','network','ohm','heat','led','wire','cell'].includes(id)){
  const parallel=id==='network'&&p.conn
  if(parallel){
   wire('M312 350H106V86H312')
   wire('M312 86V350',1,teal)
   wire('M312 86H566V350H312',2,amber)
   joint(312,86);joint(312,350)
   resist(312,218,'R₁',true);resist(566,218,'R₂',true)
   tag(390,216,p.A+' Ω',teal);tag(481,216,p.B+' Ω',amber)
  }else{
   if(id==='led'&&!d){
    wire('M106 211V110Q106 87 129 87H465Q488 87 488 110V258Q488 277 508 277H551')
    wire('M579 277H608Q627 277 627 296V333Q627 352 608 352H129Q106 352 106 329V211',0,'#29578c')
   }else loopTop(87,106,565)
   if(id==='meters'||id==='network'){
    resist(311,87,'R₁');resist(565,218,'R₂',true)
    if(id==='meters'){
     act(310,352,symbol('ammeter'),'ammeter')
     const [x,y,route]=[[310,213,'M219 87V213H410V87'],[397,219,'M565 128H397V306H565'],[286,210,'M106 115H286V310H106']][p.probe]
     wire(route,null,teal,true)
     act(x,y,symbol('voltmeter'),'voltmeter','probe')
     tag(x+(p.probe===1?-95:94),y,fmt(m.v)+' V',teal)
     tag(310,397,fmt(m.i*1000)+' mA',cobalt,18)
    }else{tag(311,151,p.A+' Ω');tag(461,218,p.B+' Ω')}
   }else if(id==='wire'){
    resist(311,87,'1 Ω')
    act(565,218,rect(-p.area*8-3,-85,6+p.area*16,170,5,grad(['orange','steel','night'][p.mat])),'wire','mat')
    tag(439,221,fmt(p.len)+' m');tag(438,268,p.area+' mm²')
    act(311,352,symbol('ammeter'),'ammeter')
   }else if(id==='cell'){
    resist(213,87,'r')
    sw(420,87,'open',!p.open)
    resist(565,218,'R',true)
    tag(219,150,p.r+' Ω');tag(468,218,p.R+' Ω')
    items+=rect(44,45,238,278,18,'none','#889fb8',2)
    tag(237,258,t('电源内部|Inside'),grey,17)
   }else{
    resist(326,87,'R')
    tag(326,154,p.R+' Ω')
    if(id==='led'){
     act(565,219,d?symbol('led',{on:m.i>0}):physicalLED(m.i>0)+circlePin(-14,58)+circlePin(14,58),'led','rev',d?(p.rev?-90:90):0)
     if(!d)notes+=word(531,313,p.rev?'K':'A',ink,18)+word(600,313,p.rev?'A':'K',ink,18)
     tag(391,227,p.rev?t('反向|Reverse'):'LED',m.i?amber:grey)
    }else{
     act(565,218,symbol('ammeter'),'ammeter')
     tag(432,218,fmt(m.i*1000)+' mA')
     if(id==='heat')notes+=word(326,272,fmt(m.joules)+' J',amber,29)
    }
   }
  }
  source(106,fmt(id==='cell'?p.E:id==='wire'?1:p.U)+' V')
 }else{
  advancedBoard({wire,act,sw,tag,joint,source,resist,loopTop,add:s=>items+=s,note:s=>notes+=s})
 }
 const pad=d?rect(15,14,670,398,22,'#fbfdff','#d7e6f5'):rect(15,19,670,399,26,'#afc6de')+rect(15,10,670,399,26,grad('pcb'),'#c2d5ed',2)
 const screw=(x,y)=>dot(x,y,9,'#f9fcff','#adc2d9',4)
 const face=pad+rect(15,12,670,397,26,grad('grid'))+(d?'':screw(41,37)+screw(659,37)+screw(41,381)+screw(659,381))
 const scale=1-Math.abs(angle)*.002
 $('board').innerHTML=`<g id="boardPlane" transform="translate(350 213) rotate(${angle}) scale(${scale}) translate(-350 -213)">${face}${layer}${items}<g pointer-events="none">${notes}</g></g>`
 $('board').setAttribute('aria-label',t(labNow.title))
}

