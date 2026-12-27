const assert=require('node:assert/strict'),fs=require('node:fs')
const solve=new Function(fs.readFileSync('src/model.js','utf8')+';return solve')()
const p={R:1,C:100,X:0,F:1,A:.1,L:50,P:20,D:10,M:5}
let n=0
function close(x,y){assert.ok(Math.abs(x-y)<1e-10*Math.max(1,Math.abs(y)),x+' != '+y);n++}
for(const off of [false,true]){
 const a=solve(0,{...p,off})
 close(a.tau,.0001);close(a.fc,1591.549430919)
 for(const t of [0,.2,1]){
 const [v,i]=a.sample(t).y
 close(i,(off?-5:5)*Math.exp(-5*t));close(v+i,off?0:5)
 }
}
for(const X of [-2,0,2]){
 const a=solve(1,{...p,X})
 close(a.gain,1/Math.sqrt(1+10**(2*X)))
 if(!X){close(a.phase,-Math.PI/4); close(a.sample(.1875).y[1],Math.sqrt(12.5))}
 for(let j=0;j<=100;j++){
 const {y,flow}=a.sample(j/100)
 close(y[0]-y[1],flow[0])
 }
}
close(solve(3,p).sample(0).y[1],.0314159265359)
close(solve(4,p).sample(0).y[1],.628318530718)
for(const D of [0,10,20])for(const M of [0,5,10])for(let j=0;j<=100;j++){
 const [a,b,c]=solve(2,{...p,D,M}).sample(j/100).y
 close(a+b,c)
}
for(let k=0;k<5;k++)for(const R of [.1,10])for(const C of [1,500])for(const X of [-2,2])for(const F of [.1,10])for(const L of [0,100])for(const P of [0,100])for(const A of [.01,.5]){
 const a=solve(k,{...p,R,C,X,F,L,P,A})
 for(let j=0;j<=32;j++){
 const {y,flow}=a.sample(j/32)
 y.forEach((v,i)=>{assert.ok(Math.abs(v)<=a.scale[i]+1e-9);n++})
 flow.forEach(v=>{assert.ok(Math.abs(v)<=a.flowMax+1e-9);n++})
 if(k===3&&!L||k===4&&!P)close(y[1],0)
 }
}
console.log(n,'checks passed')
