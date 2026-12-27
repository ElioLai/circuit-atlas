function solve(k,p){
 const {R=1,C=100,F=1,D=0,M=0,L=0,P=0,A=.1}=p, tau=R*C*1e-6,fc=1/(2*Math.PI*tau),
 f=k===1?fc*10**p.X:F*1e6,w=2*Math.PI*f,x=w*tau,gain=1/Math.hypot(1,x),phase=-Math.atan(x),
 peak=k===3?w*L*1e-9*A:w*P*1e-12*5*1e3
 function sample(u){
 const a=4*Math.PI*u,s=Math.sin(a),c=Math.cos(a)
 if(!k){
 const e=Math.exp(-5*u),i=(p.off?-1:1)*5/R*e
 return {y:[5*(p.off?e:1-e),i],flow:[i]}
 }
 if(k===1){
 const i=5/R*x*gain*Math.cos(a+phase)
 return {y:[5*s,5*gain*Math.sin(a+phase)],flow:[i]}
 }
 if(k===2)return {y:[(M+D)*s,(M-D)*s,2*M*s],flow:[(M+D)*s,(M-D)*s,2*M*s]}
 return {y:[(k===3?A:5)*s,peak*c],flow:[k===3?A*s:peak*c]}
 }
 return {tau,fc,f,gain,phase,peak,sample,duration:k?2/f:5*tau,
 scale:[[5,5/R],[5,5],[1,1,1].map(()=>Math.max(1,D+M,2*M)),[A,Math.max(.001,peak)],[5,Math.max(.001,peak)]][k],
 flowMax:[5/R,5/R,20,A,Math.max(.001,peak)][k]}
}

