// Tapis de chaque île : feuilles, papiers, pétales, sel, poussière d'étoiles. Au repos ils ne coûtent rien ; un passage ou une onde les soulève (image seulement).
import * as T from 'three';
// [couleurs, largeur, épaisseur, longueur, pesanteur, envol, lumineux]
const GEN=[
 [[0xf2a0b8,0xf7c9d4,0xffe9a8,0xf6f1e4],.17,.04,.21,4,2.1],
 [[0xfff4f2,0xf3c9d2,0xe8a9b8,0xffffff],.13,.1,.13,12,2.3],
 [[0xffe28a,0xbfb0ff,0x9fe6ff,0xffffff],.11,.05,.11,2.2,1.5,1],
 [[0xfff6e2,0xf4e3c2,0xf0a58e,0xa9d3e0],.2,.025,.26,2.6,2.5],
 [[0xe07b2e,0xc9502a,0xe8ae3c,0x9c4a26],.2,.04,.25,3.6,2.2]];
export function tapis(L,zi,max){const G=GEN[zi];if(!G)return null;const R=Math.random,[co,w,e,l,pes,env,lum]=G,P=[],last=L.rooms.length-1,H=Math.hypot;
 const pris=(x,z)=>[...L.lamps,...L.pads,...L.fires,...L.npcs,...L.caches].some(o=>H(o.x-x,o.z-z)<1.3);
 const pose=(x,z)=>{const t=L.at(x,z);if(!t||t.room<0||t.room===last||t.hidden||!(t.up>0))return;P.push({x,z,y:e/2+R()*.12,vx:0,vy:0,vz:0,a:R()*6.283,b:0,s:.75+R()*.55,c:Math.floor(R()*co.length),t,k:.9+R()*.2})};
 // nappes serrées au pied du décor, puis semis léger partout
 const nap=(x,z,n,r)=>{if(!pris(x,z))for(let i=0;i<n;i++){const a=R()*6.283,d=r*Math.sqrt(R());pose(x+Math.sin(a)*d,z+Math.cos(a)*d)}};
 const T0=L.list.filter(t=>t.room>=0&&t.room!==last&&!t.hidden&&t.up>=1);if(!T0.length)return null;const nn=Math.round(max/40);
 for(let i=0;i<nn;i++){const t=T0[Math.floor(R()*T0.length)];nap(t.x,t.z,32,.95+R()*.5)}for(let k=0;k<max*3&&P.length<max;k++){const t=T0[Math.floor(R()*T0.length)];pose(t.x+R()*2-1,t.z+R()*2-1)}
 const N=P.length;if(!N)return null;const m=new T.InstancedMesh(new T.BoxGeometry(w*1.5,e*1.25,l*1.5),lum?new T.MeshBasicMaterial({color:0xffffff}):new T.MeshLambertMaterial({color:0xffffff}),N),M=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,A=new T.Vector3,D=new T.Vector3,C=new T.Color;m.frustumCulled=false;m.receiveShadow=!lum;
 const met=(p,i)=>m.setMatrixAt(i,M.compose(A.set(p.x,p.y,p.z),Q.setFromEuler(E.set(p.b,p.a,p.b*.7)),D.setScalar(p.s)));P.forEach(met);
 // cases d'un mètre et demi pour retrouver vite les pièces proches
 const g=new Map,cl=(x,z)=>Math.floor(x/1.5)*4096+Math.floor(z/1.5),met2=(p,i)=>{const k=cl(p.x,p.z);p.g=k;let s=g.get(k);if(!s)g.set(k,s=new Set);s.add(i)};P.forEach(met2);
 const vif=new Set,pres=(x,z,r,f)=>{for(let a=Math.floor((x-r)/1.5);a<=Math.floor((x+r)/1.5);a++)for(let b=Math.floor((z-r)/1.5);b<=Math.floor((z+r)/1.5);b++){const s=g.get(a*4096+b);if(s)for(const i of[...s]){const p=P[i],d=H(p.x-x,p.z-z);if(d<r)f(p,i,d)}}};
 const leve=(p,i,vx,vy,vz)=>{p.vx+=vx;p.vy=Math.max(p.vy,vy);p.vz+=vz;p.w=(R()-.5)*9;if(!vif.has(i)){vif.add(i);g.get(p.g)?.delete(i)}};
 const av=new Map;let vu=-1;L.g.add(m);
 return{n:N,vif,P,m,
  souffle(x,z,r,f=1){pres(x,z,r,(p,i,d)=>{const k=f*(1.2-d/r)*(.7+R()*.6),n=d||1;leve(p,i,(p.x-x)/n*k*4.5,env*(.8+k*1.3),(p.z-z)/n*k*4.5)})},
  step(t,dt,gens){dt=Math.min(dt,.05);
   for(const p of gens){let a=av.get(p);if(!a){av.set(p,{x:p.x,z:p.z});continue}const vx=(p.x-a.x)/Math.max(dt,.008),vz=(p.z-a.z)/Math.max(dt,.008),v=H(vx,vz);a.x=p.x;a.z=p.z;if(v<1.2||v>40||p.air||p.y>.4)continue;const f=Math.min(1,v/16),r=.55+f*.75;pres(p.x,p.z,r,(q,i)=>{if(q.y<.3&&R()<.55+f){const s=R()*2-1;leve(q,i,vx*.24+vz*.13*s,env*(.45+f*1.1+R()*.4),vz*.24-vx*.13*s)}})}
   if(vif.size){for(const i of vif){const p=P[i],k=Math.exp(-dt*(lum?1.6:2.4));p.vx*=k;p.vz*=k;p.vy=Math.max(-(lum?.5:pes*.34+.2),p.vy-pes*dt);p.x+=p.vx*dt+(pes<5?Math.sin(t*5+i)*.35*dt:0);p.z+=p.vz*dt;p.y+=p.vy*dt;p.b+=p.w*dt;p.a+=p.w*.4*dt;
     if(p.y<=e/2+.02&&p.vy<=0){const q=L.at(p.x,p.z);if(q&&q.up>0){p.y=e/2+R()*.04;p.vx=p.vy=p.vz=p.b=0;p.t=q;p.nc=1;vif.delete(i);met2(p,i)}else if(p.y<-4){p.s=0;vif.delete(i);p.y=-9}}
     met(p,i)}m.instanceMatrix.needsUpdate=true}
   if(vu<0||t-vu>.3){vu=t;let ch=0;for(let i=0;i<N;i++){const p=P[i],li=Math.round(p.t.lit*20)/20;if(p.li===li&&!p.nc)continue;p.li=li;p.nc=0;ch=1;m.setColorAt(i,C.set(co[p.c]).multiplyScalar(p.k*(lum?.16+.79*li:.24+.76*li)))}if(ch)m.instanceColor.needsUpdate=true}}}}
