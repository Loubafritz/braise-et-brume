// Lieu du final (visuel seulement) : anneau de brume en cubes autour de l'arène, lanternes avalées qui y dérivent, puis s'envolent à la victoire.
import * as T from 'three';
import {lite} from './decor.js';
const COL=[0xe6ecff,0xaebcf0,0x7d8ed6,0x5463a8,0x3a4580];
export function antre(L,vx,vz){const o=L.boss,g=new T.Group(),G=new T.BoxGeometry(1,1,1),M=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,A=new T.Vector3,D=new T.Vector3,c=COL.map(v=>new T.Color(v));
 let gr=L.seed%9973;const al=()=>(gr=(gr*7919+13)%9973)/9973;const N=420,B=[];
 // devant la caméra la brume reste basse, pour ne jamais cacher l'arène
 for(let i=0;i<N;i++)B.push({a:al()*6.283,r:o.r*1.22+al()*al()*13,h:al(),s:.55+al()*al()*1.7,v:.5+al()*.7,p:al()*6.283,k:Math.floor(al()*3)});
 const m=new T.InstancedMesh(G,new T.MeshLambertMaterial({emissive:0x5a68a8,emissiveIntensity:.6,transparent:true,opacity:.82}),N);B.forEach((b,i)=>m.setColorAt(i,c[Math.min(4,b.k+(b.h<.45?2:b.h<.7?1:0))]));m.frustumCulled=false;g.add(m);
 const NL=16,li=[];for(let i=0;i<NL;i++)li.push({a:i*6.283/NL+al()*.3,r:o.r*1.16+al()*3,y:1+al()*1.8,p:al()*6.283,v:.8+al()*.5,s:.75+al()*.5});
 const f=new T.InstancedMesh(G,new T.MeshStandardMaterial({color:0x6a4a38,roughness:.8}),NL*2),w=new T.InstancedMesh(G,new T.MeshBasicMaterial({color:0xffc861}),NL);const hl=new T.InstancedMesh(G,new T.MeshBasicMaterial({color:0xffa83a,transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false}),NL);for(const x of[f,w,hl]){x.frustumCulled=false;g.add(x)}L.g.add(g);
 let ang=0,vit=.05,lib=0,part=0;
 return{g,step(dt,time,rage,fin,asp,calm){const but=calm?.02:asp?.55:rage?.17:.07;vit+=(but-vit)*(1-Math.exp(-dt*1.6));ang+=vit*dt;if(fin)lib+=dt;else lib=0;part+=((fin?1:0)-part)*(1-Math.exp(-dt*.55));
  const n=lite.on?130:lite.n>1?240:N;m.count=n;for(let i=0;i<n;i++){const b=B[i],a=b.a+ang*b.v*4,r=(b.r-(asp?1.2:0))*(1+part*.9),sx=Math.sin(a),sz=Math.cos(a),fd=sx*vx+sz*vz,haut=Math.max(0,.35-fd)*3.6,s=b.s*(1-part*.92)*(1+.08*Math.sin(time*1.1+b.p));E.set(0,a+b.p*.2,0);m.setMatrixAt(i,M.compose(A.set(o.x+sx*r,-2.6+b.h*(1.2+haut)+Math.sin(time*.7+b.p)*.25,o.z+sz*r),Q.setFromEuler(E),D.set(s*1.35,s*.8,s)))}m.instanceMatrix.needsUpdate=true;
  li.forEach((l,i)=>{const a=l.a+ang*l.v*3,k=Math.max(0,lib-i*.16),x=o.x+Math.sin(a)*l.r,z=o.z+Math.cos(a)*l.r,y=l.y-.9+Math.sin(time*1.3+l.p)*.3+k*k*.9+k*.6,s=l.s*(y>16?0:1),t=k?0:Math.sin(time*1.1+l.p)*.35;E.set(t,a,t*.7);Q.setFromEuler(E);w.setMatrixAt(i,M.compose(A.set(x,y,z),Q,D.set(s*.66,s*.6,s*.66)));hl.setMatrixAt(i,M.compose(A.set(x,y,z),Q,D.setScalar(s*1.5)));f.setMatrixAt(i*2,M.compose(A.set(x,y+s*.36,z),Q,D.set(s*.42,s*.16,s*.42)));f.setMatrixAt(i*2+1,M.compose(A.set(x,y-s*.36,z),Q,D.set(s*.8,s*.16,s*.8)))});w.instanceMatrix.needsUpdate=hl.instanceMatrix.needsUpdate=f.instanceMatrix.needsUpdate=true}}}
