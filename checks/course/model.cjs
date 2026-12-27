
const fs=require('node:fs')
const vm=require('node:vm')
const path=require('node:path')
const assert=require('node:assert/strict')
const file=path.resolve(__dirname,'../../审阅/index.html')
const bundle=fs.readFileSync(file,'utf8').split('<script>')[1].split('</script>')[0]
const scope={window:{matchMedia:()=>({matches:false})}}
const api=vm.runInNewContext(bundle.slice(0,bundle.indexOf("$('defs').innerHTML=defs()"))+`
;({circuit,course,labs,ntc,adcCode,parts,sources,projectModel,
setModel(id,state){p=state;labNow=labs[id];m=circuit(id,p);historyHere={}},
evaluatePlot(freq=false){spectral=freq;return graphSpec()},readings,feedback})`,scope)
const {circuit,course,labs,ntc,adcCode,parts,sources,projectModel}=api
let n=0,variants=0,plots=0
function check(x,why){assert.ok(x,why);n++}
function near(a,b,tol=1e-9){check(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),`${a} != ${b}`)}
const sim=(k,setup={})=>circuit(k,{...labs[k].defaults,...setup})
function walk(keys,p,test){
 if(!keys.length)return test(p)
 const [[key,field],...tail]=keys
 const [label,def,min,max]=field
 const domain=Array.isArray(min)?max:Array.from(new Set([min,def,max]))
 for(const value of domain)walk(tail,{...p,[key]:value},test)
}
check(course.length===30)
for(const lesson of course){
 const {id,fields}=lesson
 for(const key of lesson.parts)check(!!parts[key],key)
 for(const key of lesson.source)check(!!sources[key],key)
 for(const [key,v] of Object.entries(lesson.example)){
  if(key==='_u')continue
  const field=fields[key]
  check(Array.isArray(field[2])?field[3].includes(v):v>=field[2]&&v<=field[3],id+':'+key)
 }
 walk(Object.entries(fields),{},p=>{
  variants++
  const m=circuit(id,p)
  for(const [key,x] of Object.entries(m))if(typeof x==='number')check(Number.isFinite(x),id+':'+key)
  api.setModel(id,p)
  check(!/undefined|NaN|Infinity/.test(JSON.stringify(api.readings())+api.feedback()),id)
  const plot=api.evaluatePlot()
  if(plot){
   plots++
   const samples=[0,.011,.125,.25,.375,.5,.667,.875,1]
   if(!plot.timed)samples.push(plot.at)
   for(const u of samples)plot.fn(u).forEach((val,i)=>{
    const [low,high]=plot.bounds[i]
    check(val>=low-1e-8&&val<=high+1e-8,`${id} at ${u} = ${val} outside ${low}..${high}`)
   })
  }
  switch(id){
  case 'loop':near(m.i,p.s*p.w*.1);break
  case 'link':near(m.i,[0,.1,1/30,0][p.mat]);break
  case 'series':near(m.i,[.05,0,.1][p.state]);near(m.j,[.05,0,0][p.state]);break
  case 'parallel':near(m.flow[0],(p.a+p.b)*.1);break
  case 'charge':near(m.q,p.U*p.sec/30);near(m.joules,p.U*p.U*p.sec/30);break
  case 'ohm':near(m.i*p.R,p.U);near(m.power,m.i**2*p.R);break
  case 'wire':near(m.v+m.i,1);near(m.v/m.i*p.area/p.len,[.02,.1,.5][p.mat]);break
  case 'meters':case 'network':
   near(m.i*p.U,m.ia**2*p.A+m.ib**2*p.B)
   if(p.conn){near(m.i,m.ia+m.ib);near(m.va,m.vb)}
   else{near(m.va+m.vb,p.U);near(m.ia,m.ib)}
   if(id==='meters')near(m.v,[m.va,m.vb,p.U][p.probe])
   break
  case 'heat':near(m.joules,p.U**2/p.R*p.sec);near(m.wh,m.joules/3600);break
  case 'led':if(p.rev||p.U<=p.vf)near(m.i,0);else near(m.i*p.U,m.power+p.vf*m.i);break
  case 'cell':near(m.v+p.r*m.i,p.E);near(p.E*m.i,m.power+m.loss);near(m.i,p.open?0:m.v/p.R);break
  case 'divider':near(m.i,m.j+m.h);near(m.v,m.v0-m.h*m.req);break
  case 'plates':near(m.cap*1e12,88.541878128*p.er/p.gap);near(m.q*1e12,p.iso?442.70939064:m.cap*5e12);near(m.energy,m.cap*m.v*m.v/2);break
  case 'gen':near(m.peak,2*Math.PI*.002*p.N*p.f);near(m.rms,m.peak/Math.sqrt(2));near(m.sample(.125).v,m.peak);break
  case 'xfmr':near(m.ia*6,m.ib*m.v);near(m.ia*100,m.ib*p.N);near(m.v,p.N*.06);break
  case 'sensor':near(m.i*p.R*1e3+m.v,3.3);near(m.v/m.i,m.rt);check(m.code>=0&&m.code<1024);break
  case 'rect':near(m.sample(.125).out,m.peak);near(m.sample(.375).out,p.full?m.peak:0);break
  case 'rc':near(m.sample(.2).y[0],p.off?5/Math.E:5-5/Math.E);near(m.fc*m.tau,1/(2*Math.PI));break
  case 'low':case 'rlc':{
   const gain=api.evaluatePlot(true)
   near(gain.fn(gain.at)[0],id==='low'?20*Math.log10(m.gain):1000*m.peak)
   if(id==='rlc'){
    near(4*Math.PI*Math.PI*m.f0**2*p.L*p.C*1e-12,1)
    if(p.X===0){near(m.phase,0);near(m.peak*p.R,1)}
    else check(Math.sign(m.phase)===-Math.sign(p.X))
   }
   break
  }
  case 'bridge':near(m.v,3.3*(p.A-p.B)/(2*(p.A+p.B)));break
  case 'amp':near(m.out,Math.min(3.3,p.U+p.U*p.B/p.A));near(m.fb/p.A,(m.out-m.fb)/p.B);break
  case 'mos':near(m.v+p.R*m.i,5);near(m.load+m.power,m.i*5);break
  case 'logic':near(m.on,Number([p.a&&p.b,p.a||p.b,!(p.a&&p.b)][p.kind]));break
  case 'adc':
   for(let i=0;i<=p.fs;i++){
    const a=m.at(i)
    check(a.code>=0&&a.code<2**p.bits)
    check(Math.abs(a.v-a.mid)<=m.step/2+1e-12)
    near(a.v,1.65+1.5*Math.cos(2*Math.PI*i*m.alias/p.fs))
   }
   break
  case 'modes':{const a=m.sample(.125).y;near(a[0]+a[1],a[2]);near(a[2],2*p.M);break}
  case 'return':near(m.peak,2*Math.PI*p.F*p.L*p.A*.001);break
  case 'stray':near(m.peak,2*Math.PI*p.F*p.P*.005);break
  case 'project':
   if(p.event>=2)check(m.fault&&!m.lit)
   if(m.checks[0]&&p.event<2)check(m.lit===Boolean(p.event))
   break
  }
 })
}
near(ntc(25),10000)
near(sim('sensor',{temp:45}).v,1.0000498151881496)
near(sim('sensor',{temp:46}).v,.9731451707952992)
for(let i=1;i<=80;i++)check(ntc(i)<ntc(i-1))
for(let b=2;b<=12;b++){
 near(adcCode(-1,b),0);near(adcCode(3.3,b),2**b-1);near(adcCode(1.65,b),2**(b-1))
}
for(const [t,k] of Object.entries(parts))check(labs[k.lesson].parts.includes(t),t)
for(const pull of [4.7,10,22])for(const uf of [.1,1,4.7,10,22,47])for(const lim of [150,220,270,330,470,680]){
 const s=projectModel({pull,uf,lim,cut:350,event:0})
 const cool=[],hot=[],residual=[],delay=[],currents=[]
 for(const a of [-1,1])for(const b of [-1,1]){
  const tau=uf*.01*(1+a*.01)*(1+b*.1)
  residual.push(.1/Math.sqrt(1+(100*Math.PI*tau)**2))
  delay.push(Math.log(20)*tau)
  currents.push((3.3-(2+a*.2))/(lim*(1+b*.05)))
 }
 for(const t of [35,45])for(const a of [-1,1])for(const b of [-1,1])for(const c of [-1,1]){
  const ratio=(pull*1000*(1+b*.01))/(ntc(t)*(1+a*.05))
  const v=3.3/(1+ratio)+c*Math.max(...residual)
  ;(t===35?cool:hot).push(Math.floor(1024*v/3.3))
 }
 near(s.ripple,Math.max(...residual));near(s.settle,Math.max(...delay))
 near(s.lowI,Math.min(...currents));near(s.highI,Math.max(...currents))
 near(s.coldMin,Math.min(...cool));near(s.hotMax,Math.max(...hot))
}
let sampledPairs=0
for(let f=1;f<=20;f++)for(let fs=4;fs<=60;fs++){
 const tone=sim("adc",{f,fs,bits:12}),folded=sim("adc",{f:tone.alias,fs,bits:12})
 for(let i=0;i<=fs;i++){
  const a=tone.at(i),b=folded.at(i)
  near(a.code,b.code)
  if((4*i*f)%fs===0&&((4*i*f)/fs)%2===1)near(a.code,2048)
  sampledPairs++
 }
}
console.log(JSON.stringify({sampledPairs,lessons:course.length,parts:Object.keys(parts).length,variants,plots,checks:n}))



