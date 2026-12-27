
// SI units internally, except for the explicit units in the activity controls.
// Each case is a closed-form exercise. No netlist solver or physical I/O.
const TAU = 2 * Math.PI
const par = (a,b) => (a === Infinity ? b : b === Infinity ? a : a*b/(a+b))
const ntc = temp => 10000*Math.exp(3950*(1/(temp+273.15)-1/298.15))
function adcCode(v,bits=10,ref=3.3){
 const n=2**bits,raw=v/ref*n
 // At an analytic transition the upper bin starts here. Compensate only
 // sub-nanocode roundoff (e.g. cosine evaluated at an odd multiple of π/2).
 const edge=Math.round(raw)
 return Math.max(0,Math.min(n-1,Math.abs(raw-edge)<1e-10?edge:Math.floor(raw)))
}
const legacyIds=['rc','low','modes','return','stray']

function circuit(id,p){
 const {U,R,A,B,E,r,f,L,C,N,H}=p
 if(id==='loop'||id==='link'){
  const path = id==='loop' ? (p.s && p.w ? 0 : Infinity) : [Infinity,0,60,Infinity][p.mat]
  const i=3/(30+path)
  return {i,v:30*i,glow:(i/.1)**2,flow:[i],ref:.1}
 }
 if(id==='series'){
  const i=[.05,0,.1][p.state], j=p.state===2?0:i
  return {i,j,ga:(i/.1)**2,gb:(j/.1)**2,flow:[i,j],ref:.1}
 }
 if(id==='parallel'){
  const i=.1*p.a,j=.1*p.b
  return {i,j,ga:p.a,gb:p.b,flow:[i+j,i,j],ref:.2}
 }
 if(id==='charge'){
  const i=U/30,q=i*p.sec
  return {i,q,joules:q*U,glow:(i/.1)**2,flow:[i],ref:.1}
 }
 if(id==='ohm'){
  const i=U/R
  return {i,power:i*U,flow:[i],ref:.15}
 }
 if(id==='wire'){
  // Resistivity in Ω·mm²/m. Three hypothetical samples at fixed temperature.
  const rho=[.02,.1,.5][p.mat],res=rho*p.len/p.area,i=1/(1+res)
  return {rho,res,i,v:i*res,flow:[i],ref:1}
 }
 if(id==='meters'||id==='network'){
  const parallel=id==='network'&&p.conn
  const res=parallel?par(A,B):A+B, i=U/res
  const va=parallel?U:i*A,vb=parallel?U:i*B,ia=va/A,ib=vb/B
  return {res,i,ia,ib,va,vb,v:[va,vb,U][p.probe??0],flow:parallel?[i,ia,ib]:[i],ref:.2}
 }
 if(id==='heat'){
  const i=U/R,power=i*U,joules=power*p.sec
  return {i,power,joules,wh:joules/3600,flow:[i],ref:.3}
 }
 if(id==='led'){
  const i=p.rev?0:Math.max(0,U-p.vf)/R
  return {i,vr:i*R,power:i*i*R,flow:[i],ref:.025}
 }
 if(id==='cell'){
  const i=p.open?0:E/(R+r),v=E-r*i,power=v*i
  return {i,v,power,loss:r*i*i,eff:i?v/E:null,flow:[i],ref:1.5}
 }
 if(id==='divider'){
  const load=p.load?[Infinity,10000,2000][p.load]:Infinity
  const low=par(B*1000,load),i=U/(A*1000+low),v=i*low,j=v/(B*1000)
  return {i,v,j,h:v/load,v0:U*B/(A+B),req:1000*par(A,B),flow:[i,j,v/load],ref:.001}
 }
 if(id==='plates'){
  const base=8.8541878128e-12*.01/.001,cap=base*p.er/p.gap
  const q=p.iso?base*5:cap*5,v=q/cap
  return {cap,q,v,energy:q*v/2,flow:[],ref:1}
 }
 if(id==='gen'){
  const peak=N*.2*.01*TAU*f,rms=peak/Math.SQRT2
  return {peak,rms,period:1/f,power:rms*rms/100,duration:2/f,ref:peak/100,
   sample:u=>{const angle=2*TAU*u,v=peak*Math.sin(angle);return {angle,v,y:[v,1000*v/100],flow:[v/100]}}}
 }
 if(id==='xfmr'){
  const ratio=N/100,v=6*ratio,ib=v/R,ia=ib*ratio,power=v*ib
  return {v,ib,ia,power,ratio,duration:2/50,ref:Math.max(ia,ib)*Math.SQRT2,
   sample:u=>{const t=Math.sin(2*TAU*u)*Math.SQRT2;return {y:[6*t,v*t],flow:[ia*t,ib*t]}}}
 }
 if(id==='rect'){
  const drops=p.full?2:1,peak=Math.max(0,U-drops*.6)
  return {peak,duration:2/50,ref:U/100,sample:u=>{
   const v=U*Math.sin(2*TAU*u),out=Math.max(0,(p.full?Math.abs(v):v)-drops*.6)
   const i=out/100,ia=Math.sign(v)*i
   return {v,out,y:[v,out],flow:[ia,i,Math.max(ia,0),Math.max(-ia,0)]}
  }}
 }
 if(id==='rlc'){
  const l=L*1e-3,c=C*1e-9,f0=1/(TAU*Math.sqrt(l*c)),freq=f0*10**p.X,w=TAU*freq
  const x=w*l-1/(w*c),z=Math.hypot(R,x),peak=1/z,phase=-Math.atan2(x,R)
  return {f0,freq,phase,peak,z,quality:TAU*f0*l/R,duration:2/freq,ref:1/R,
   sample:u=>{const a=2*TAU*u,i=peak*Math.sin(a+phase);return {y:[Math.sin(a),1000*i],flow:[i]}}}
 }
 if(id==='mos'){
  const i=p.gate?5/(R+p.ron):0,v=5-i*R
  return {i,v,power:i*v,load:i*i*R,flow:[i],ref:.5}
 }
 if(id==='amp'){
  const gain=1+B/A,ideal=U*gain,out=Math.min(3.3,ideal),fb=out*A/(A+B)
  const i=out/((A+B)*1000)
  return {gain,ideal,out,fb,sat:ideal>3.3,flow:[i],ref:.001}
 }
 if(id==='sensor'){
  const rt=ntc(p.temp),i=3.3/(rt+R*1000),v=i*rt
  return {rt,i,v,code:adcCode(v),power:i*i*rt,flow:[i],ref:.0004}
 }
 if(id==='bridge'){
  const left=1.65,right=3.3*B/(A+B),v=left-right,i=3.3/20000,j=3.3/(A+B)/1000
  return {left,right,v,i,j,flow:[i+j,i,j],ref:.0005}
 }
 if(id==='adc'){
  const alias=Math.abs(f-p.fs*Math.round(f/p.fs)),step=3.3/2**p.bits
  const valueAtPhase=x=>1.65+1.5*Math.cos(TAU*x)
  const value=t=>valueAtPhase(f*t)
  const at=n=>{
   // Fold the phase in integer sample coordinates before evaluating the cosine.
   const phase=(n*f)%p.fs
   const v=valueAtPhase(Math.min(phase,p.fs-phase)/p.fs)
   const code=adcCode(v,p.bits)
   return {v,code,mid:(code+.5)*step}
  }
  return {alias,step,duration:1,ref:1,at,sample:u=>{
   const n=Math.floor(u*p.fs+1e-9),hit=at(n)
   return {n,...hit,raw:value(u),y:[value(u),hit.mid],flow:[]}
  }}
 }
 if(id==='logic'){
  const on=p.kind===0?p.a*p.b:p.kind===1?Math.max(p.a,p.b):1-p.a*p.b
  return {on,flow:[],ref:1}
 }
 if(id==='project')return projectModel(p)
 const k=legacyIds.indexOf(id)
 if(k<0)throw Error(id)
 const pre=solve(k,p)
 return {...pre,ref:pre.flowMax}
}


// Synthetic enclosure indicator. Limits below are teaching goals only.
// Extreme values are monotonic at each end of the specified component intervals.
function projectModel(p){
 const rp=1000*p.pull,rf=10000,c=p.uf*1e-6,tau=rf*c
 const tauLo=tau*.99*.90,tauHi=tau*1.01*1.10
 const ripple=.1/Math.hypot(1,TAU*50*tauLo)
 const settle=-Math.log(.05)*tauHi
 const lowI=1.1/(p.lim*1.05),highI=1.5/(p.lim*.95)
 function sense(t,k=1,j=1){
  const rt=ntc(t)*k
  return 3.3*rt/(rt+rp*j)
 }
 const coldMin=adcCode(sense(35,.95,1.01)-ripple)
 const hotMax=adcCode(sense(45,1.05,.99)+ripple)
 const checks=[hotMax<=p.cut&&p.cut<coldMin,ripple<=.01&&settle<=.4,lowI>=.003&&highI<=.006]
 const v=[sense(25),sense(50),3.3,0][p.event],code=adcCode(v)
 const fault=code<=5||code>=1018
 const lit=!fault&&code<=p.cut
 const ledI=lit?1.3/p.lim:0
 return {v,code,fault,lit,ledI,checks,tau,ripple,settle,hotMax,coldMin,lowI,highI,
  flow:[p.event===2?0:(3.3-v)/rp,ledI],ref:.01,sense}
}


