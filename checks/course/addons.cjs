
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const bundle=fs.readFileSync('审阅/index.html','utf8').split('<script>')[1].split('</script>')[0]
const {solveKit,measurePair,stepResponse,patchPlans,projectModel,labs,benchExtra}=vm.runInNewContext(
 bundle.slice(0,bundle.indexOf("$('defs').innerHTML=defs()"))+';({solveKit,measurePair,stepResponse,patchPlans,projectModel,labs,benchExtra})',{window:{matchMedia:()=>({matches:false})}})
let circuits=0,meterRuns=0,steps=0,pass=0
const check=(ok,msg)=>{assert.ok(ok,msg);pass++}
const near=(x,y,tol=1e-9)=>check(Math.abs(x-y)<=tol*Math.max(1,Math.abs(x),Math.abs(y)),`${x} ≠ ${y}`)
// All set partitions represent possible distinct zero-ohm connections.
// Verify paths against a separate classification by terminal equivalence.
function *groupings(xs){
 if(!xs.length){yield [];return}
 const [x,...rest]=xs
 for(const other of groupings(rest)){
  yield [[x],...other]
  for(let i=0;i<other.length;i++)yield other.map((c,j)=>i===j?[x,...c]:c)
 }
}
for(const id of Object.keys(patchPlans)){
 check(solveKit(id,patchPlans[id],true).complete,id)
 check(!solveKit(id,patchPlans[id],false).paths.length,id)
 const keys=id==='loop'?['+','−','1','2','3','4']:['+','−','1','2','3','4','5','6']
 for(const groups of groupings(keys)){
  const label=key=>groups.findIndex(g=>g.includes(key))
  if(label('1')===label('2'))continue
  const wires=groups.flatMap(([a,...xs])=>xs.map(b=>[a,b]))
  const labelOn=key=>label(key)===label('2')?label('1'):label(key)
  for(const on of [false,true]){
   circuits++
   const s=solveKit(id,wires,on),root=on?labelOn:label
   const P=root('+'),N=root('−')
   if(labelOn('+')===labelOn('−')){check(s.short,'short');continue}
   const arms=[[root('3'),root('4')],...(id==='loop'?[]:[[root('5'),root('6')]])]
   for(const [j,[a,b]] of arms.entries()){
    const direct=a===P&&b===N||a===N&&b===P
    const mid=(a===P||a===N)?b:a
    const opposite=(a===P||b===P)?N:P
    const other=arms[1-j]
    const series=a!==b&&[a,b].some(x=>x===P||x===N)&&mid!==P&&mid!==N&&other&&other.includes(mid)&&other.includes(opposite)
    near(Math.abs(s.flow[j?'B':'A']),direct?.1:series?.05:0)
   }
   if(s.complete)check(solveKit(id,wires,false).paths.length===0,'bypass')
  }
 }
}
for(const U of [0,3,6,9])for(const r1 of [50,100,10000])for(const r2 of [200,400,10000])for(const rin of [Infinity,10000,1000])for(const red of 'ABC')for(const black of 'ABC')for(const mode of [0,1,2])for(const range of [0,1]){
 const p={U,r1,r2,rin,red,black,mode,range,part:0},s=measurePair(p)
 meterRuns++
 near(s.raw,mode===1?U*1000/(r1+r2):mode===2?r1:-measurePair({...p,red:black,black:red}).raw)
 if(!mode){
  if(red===black)near(s.raw,0)
  if(red!==black&&(red==='B'||black==='B')){
   const th=r1*r2/(r1+r2)
   near(s.raw,s.ideal/(1+th/rin))
  }
 }
 if(!s.overload)check(Math.abs(+s.rounded-s.raw)<=s.step*.500000001,'rounding')
}
for(const pull of [4.7,10,22])for(const uf of [.1,1,4.7,10,22,47])for(const cut of [50,350,500,900]){
 const p={...labs.project.defaults,pull,uf,cut},m=projectModel(p),s=stepResponse(p,m)
 for(const step of [false,true]){
  for(let j=0;j<=80;j++){
   const t=j/200,{vin,vf,code,lit}=s.at(t,step)
   const dt=1e-8
   const dv=(s.at(t+dt,step).vf-s.at(t-dt,step).vf)/(2*dt)
   near(m.tau*dv,vin-vf,1e-7)
   check(lit===(code<=cut&&code>5&&code<1018),'decision')
   if(step&&lit)check(s.first<=t,'first')
   steps++
  }
 }
}





for(let n=1;n<=5;n++)for(let j=1;j<=20;j++){
 const f=benchExtra('fuse',n,j*.05)
 near(f.surge,6/(100/n))
 check(f.open===(.0036*n*n*j*.05>=.02))
}
for(const a of [0,1])for(const b of [0,1])check(benchExtra('relay',a,b).lit===Boolean(a^b))
for(const on of [0,1])for(let r=1;r<=20;r++){
 const k=benchExtra('opto',on,r)
 near(k.ma*r+k.out,3.3)
}
for(let i=0;i<=400;i+=10)for(let r=100;r<=500;r+=10){
 const b=benchExtra('bjt',i,r)
 near(b.i*r+b.vce,5)
 check(b.vce>=.2-1e-11&&b.i>=0)
}
for(let i=28;i<=50;i++)for(let load=10;load<=300;load+=10){
 const r=benchExtra('ldo',i/10,load)
 near(r.v*load/1e3+r.loss,i*load/1e4)
 check(r.reg===(i>=35))
}
for(let mv=0;mv<=120;mv+=5)for(let span=0;span<=160;span+=10){
 near(benchExtra('comparator',mv,span).switches,2*mv>span?8:0)
}
console.log({circuits,meterRuns,steps,pass})

