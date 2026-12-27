
// All illustrations are drawn locally. Components share the coordinate origin.
const ink='#17375c', cobalt='#146ce5',teal='#008579',amber='#cc6817',grey='#6a819b'
const traceColors=[cobalt,teal,amber,'#8051b8']
const g=(x,y,s,rot=0,scale=1)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})">${s}</g>`
const path=(d,color=ink,width=4,extra='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`
const shape=(d,color,stroke='none',w=2)=>`<path d="${d}" fill="${color}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`
const rect=(x,y,w,h,r,fill,stroke='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const dot=(x,y,r,fill,stroke='none',sw=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const word=(x,y,text,color=ink,size=20,wt=600,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${wt}">${text}</text>`
const grad=name=>`url(#ca-${name})`
const circlePin=(x,y)=>dot(x,y,14,'#a57934')+dot(x,y-2,12,grad('gold'),'#85591c')+dot(x,y-2,6,grad('steel'),'#af8a50',1)+path(`M${x-3} ${y+1}l6 -6`,'#65707a',2)
function defs(){
 let h=`<defs>
 <pattern id="ca-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1.35" fill="#c3d4e9"/></pattern>
 <radialGradient id="ca-glow"><stop stop-color="#fff8ad"/><stop offset=".4" stop-color="#ffe57d" stop-opacity=".8"/><stop offset="1" stop-color="#ffce38" stop-opacity="0"/></radialGradient>
 <radialGradient id="ca-lit" cx=".42" cy=".42" r=".6"><stop stop-color="white"/><stop offset=".43" stop-color="#fffbc3"/><stop offset=".86" stop-color="#ffdf64"/><stop offset="1" stop-color="#ffb636"/></radialGradient>
 <filter id="ca-shadow" x="-50%" y="-50%" width="210%" height="210%"><feDropShadow dx="0" dy="7" stdDeviation="5" flood-color="#0f3455" flood-opacity=".14"/></filter>`
 const list={steel:['#71849a','#e6f1fa','#a4b3c2','#56677c'],gold:['#bc792e','#fff3bc','#ffc455','#a55d21'],
  blue:['#1d4284','#4e9fff','#1674f0','#124797'],night:['#142943','#3e5979','#213c60','#102641'],ice:['#d3e7f9','#fff','#dceaf5','#9db9d2'],
  orange:['#b75511','#ffb051','#ef8321','#b95118'],sand:['#ce9354','#ffe7b7','#f3cf92','#b57937'],
  cherry:['#891b41','#fc7e78','#e53435','#a4102c'],pcb:['#fbfdff','#f6faff','#eaf3fe','#e1effd']}
 for(const [key,v] of Object.entries(list))h+=`<linearGradient id="ca-${key}" x2="${['sand','pcb'].includes(key)?0:1}" y2="${['sand','pcb'].includes(key)?1:0}">${v.map((z,i)=>`<stop offset="${i/3}" stop-color="${z}"/>`).join('')}</linearGradient>`
 return h+'</defs>'
}
function battery(){
 return `<g filter="url(#ca-shadow)">`+rect(-16,-97,32,19,5,grad('steel'))+rect(-31,74,62,18,5,grad('steel'))+rect(-39,-85,78,170,11,grad('night'))+rect(-39,-85,78,53,9,grad('orange'))+rect(-39,-42,78,12,0,grad('orange'))+path('M-38 -29h76','#ffd79b',3)+path('M-9 -56h18 M0 -65v18 M-8 64h16','white',5)+g(0,9,shape('M5 -22L-13 3H-2L-6 22L13 -5H3Z','#eaf7ff'))+'</g>'
}
function lamp(bright=1){
 const power=Math.min(1,Math.sqrt(bright))
 const bulb='M-27 37 C-27 15 -56 12 -56 -27 A56 56 0 1 1 56 -27 C56 12 27 15 27 37 Z'
 let h=rect(-63,63,126,33,14,grad('night'))+rect(-48,53,96,28,10,grad('steel'))
 h+=dot(0,-25,58,'#eef4fa')+shape(bulb,grad('ice'),'#89aac7',3)
 if(power>0){
  h+=`<g opacity="${power}">${dot(0,-25,132,grad('glow'))}${shape(bulb,grad('lit'),'#ec9a22',3)}`
  for(let i=-3;i<=3;i++)h+=g(0,-26,path('M0 -74v-13','#f8b729',5),i*32)
  h+='</g>'
 }
 h+=path('M-35 -43q6 -17 23 -22','white',9)+path('M-10 39l-9 -65 M10 39l9 -65','#916e41',4)
 h+=path('M-19 -26l7 8 6 -8 6 8 6 -8 6 8 7 -8',power?'#ee8526':'#708397',5)
 h+=rect(-30,32,60,35,8,grad('steel'),'#7b899e')+path('M-26 45l52 -5M-26 56l52 -5','#67788e',4)
 return h+circlePin(-48,79)+circlePin(48,79)
}
function knife(on=true){
 return `<g filter="url(#ca-shadow)">`+rect(-94,-29,188,66,16,'#728ca9')+rect(-94,-34,188,62,16,grad('ice'),'#a7bfd6')+
  rect(-79,-21,42,42,8,grad('gold'))+rect(37,-21,42,42,8,grad('gold'))+
  g(-58,0,rect(-6,-9,143,19,8,grad('gold'),'#ba863d',2)+rect(47,-18,52,37,8,grad('blue'))+path('M54 -10h36','#9ad0ff',4),on?0:-29)+
  circlePin(-58,0)+circlePin(58,0)+'</g>'
}
function physicalR(tag='R'){
 return rect(-83,-6,166,12,5,grad('steel'))+rect(-59,-20,118,40,15,grad('sand'),'#c89052',1.5)+path('M-40 -17v34 M40 -17v34','#b67d44',4)+word(0,7,tag,'#634123',19)
}
function physicalC(label='C'){
 return rect(-34,-44,68,89,8,grad('blue'))+`<ellipse cy="-43" rx="34" ry="12" fill="#d6e2ec" stroke="#829cb9" stroke-width="2"/>`+path('M-14 -47l28 8 M-14 -39l28 -8','#8999ab',2)+word(0,11,label,'white',24)
}
function physicalLED(on){
 return (on?dot(0,-13,82,grad('glow')):'')+path('M-14 22v36 M14 22v36','#76899f',7)+shape('M-33 18V-15A33 33 0 0 1 33 -15V18Z',on?'#ff5448':grad('cherry'),'#c42f36')+path('M-23 -15q1 -15 13 -20','#ffbfb9',7)+rect(-39,12,78,13,5,'#bd2540')+(on?dot(0,-13,16,'#fff5ae'):'')
}
function symbol(type,opt={}){
 const w=4,s=ink,bg='white',ln=(d)=>path(d,s,w)
 const ring=dot(0,0,31,bg,s,w)
 if(type==='ldo')return rect(-46,-28,92,56,8,bg,s,w)+word(0,7,'LDO',s,20)
 if(type==='fuse')return rect(-50,-14,100,28,2,bg,s,w)+ln(opt.on===false?'M-56 0h32 M24 0h32':'M-59 0H59')
 if(type==='relay')return g(0,-21,symbol('coil'),0,.63)+path('M0 -21V23',grey,2,'stroke-dasharray="3 4"')+g(0,27,symbol('switch'),0,.69)
 if(type==='bjt')return ln('M-55 0H-21M-21 -31V31 M-21 -10L14 -32V-52M-21 10L14 32V52')+shape('M12 31L-4 30L3 19Z',ink)+word(-40,-13,'B',ink,15)+word(33,-35,'C',ink,15)+word(33,42,'E',ink,15)
 if(type==='opto')return rect(-62,-38,124,76,5,bg,s,w)+g(-36,9,symbol('diode'),90,.55)+path('M-16 -18H8l-6 -5M-16 0H8l-6 -5',cobalt,3)+g(40,0,symbol('bjt'),0,.56)
 if(type==='comparator')return symbol('opamp')+path('M-12 8h9V-7H6',cobalt,3)
 if(type==='lamp')return (opt.on?dot(0,0,69,grad('glow')):'')+dot(0,0,33,opt.on?'#fff0a5':bg,s,w)+ln('M-23 -23L23 23 M23 -23L-23 23')
 if(type==='cell')return rect(-33,-12,66,24,0,bg)+ln('M-33 -11H33 M-17 11H17')+word(-48,-7,'+',cobalt,23)+word(-35,20,'−',grey,23)
 if(type==='switch')return rect(-50,-8,100,16,0,bg)+ln(opt.on?'M-44 0H44':'M-44 0L34 -39')+dot(-44,0,6,bg,s,3)+dot(44,0,6,bg,s,3)
 if(type==='wire')return ln('M-52 0H52')+dot(-52,0,5,s)+dot(52,0,5,s)
 if(type==='junction')return ln('M-49 0H49 M0 0V44')+dot(0,0,8,s)
 if(['cap','parasitic'].includes(type))return rect(-30,-10,60,20,0,bg)+ln('M-30 -10H30 M-30 10H30')
 if(['resistor','ntc','rheostat','load'].includes(type))return rect(-48,-17,96,34,1,bg,s,w)+(type==='ntc'?ln('M-48 33h20l58 -65')+word(44,-27,'−t',s,17):type==='rheostat'?ln('M0 -48V-17m-9 -10l9 10 9 -10'):opt.mark?word(0,7,opt.mark,s,18):'')
 if(type==='coil')return rect(-60,-5,120,10,0,bg)+ln('M-60 0a15 20 0 0 1 30 0a15 20 0 0 1 30 0a15 20 0 0 1 30 0a15 20 0 0 1 30 0')
 if(type==='led'||type==='diode')return (opt.on?dot(0,0,58,grad('glow')):'')+rect(-23,-25,46,50,0,bg)+shape('M-22 -24V24L21 0Z',opt.on?'#e95236':bg,s,w)+ln('M22 -25V25')+(type==='led'?ln('M-3 -30l20 -20m-10 0h10v10M19 -30l20 -20m-10 0h10v10'):'')
 if(type==='reference')return ln('M0 -36V0M-33 0H33M-22 12H22M-10 24H10')
 if(type==='opamp')return shape('M-42 -54V54L53 0Z',bg,s,w)+word(-24,-15,'+',s,21)+word(-24,28,'−',s,21)
 if(type==='mos')return rect(-29,-32,58,64,0,bg)+ln('M0 -47V-25H-16M0 47V25H-16M-16 -33V33M-26 -34V34M-26 0H-55')+word(19,-34,'D',s,15)+word(19,45,'S',s,15)
 if(type==='current')return ring+ln('M0 18V-18l-9 10m9 -10 9 10')
 if(type==='ac'||type==='generator')return ring+ln('M-19 0Q-9 -26 0 0T19 0')
 if(type==='ammeter'||type==='voltmeter')return ring+word(0,9,type==='ammeter'?'A':'V',s,27)
 if(type==='xfmr')return g(-17,0,symbol('coil'),90,.7)+g(17,0,symbol('coil'),-90,.7)+ln('M-4 -45V45M4 -45V45')
 if(type==='bridge'||type==='bridgeD')return ln('M0 -43L53 0 0 43 -53 0Z')+word(0,7,type==='bridge'?'ΔV':'±',s,20)
 return rect(-48,-29,96,58,9,bg,s,w)+word(0,7,opt.mark||({port:'S / Z',clock:'CLK',adc:'ADC',logic:'&'})[type]||'Z',s,21)
}

