// Tyroliennes (visuel) : un mât près du belvédère, un mât d'arrivée, le câble et ses fanions, la poignée. Les règles sont dans game.js (`tyr`).
import * as T from 'three';
import {bloc,mat,glow,halo,souder} from './models.js';
// Hauteur du câble à la fraction u, pour une longueur l.
export const HA=5.1,HB=3.9,cable=(u,l)=>HA+(HB-HA)*u-Math.sin(u*Math.PI)*Math.min(1.1,l*.035);
function mat_(side,h,a){const g=new T.Group(),b=mat(0x7a5236),b2=mat(0x573824),p=mat(new T.Color(side).lerp(new T.Color(0x99938a),.7).getHex()),l=mat(0xd9a441),f=mat(0x3a4550);
 bloc(g,0,.12,0,.9,.24,.9,p);bloc(g,0,.32,0,.6,.2,.6,p);bloc(g,0,h/2+.1,0,.26,h,.26,b);for(let y=.9;y<h-.4;y+=.9)bloc(g,0,y,0,.34,.1,.34,b2);bloc(g,0,h+.06,0,.2,.3,.62,f);bloc(g,0,h+.3,0,.46,.16,.46,l);for(const s of[-1,1])bloc(g,s*.3,h-.42,0,.36,.1,.1,b2);
 souder(g);const w=bloc(g,0,h+.5,0,.2,.24,.2,glow(0xffd98a),false),q=halo(0xffc870,1.8,.4);q.position.copy(w.position);g.add(q);g.rotation.y=a;return g}
export function tyrolienne(A,B,side){const g=new T.Group(),dx=B.x-A.x,dz=B.z-A.z,l=Math.hypot(dx,dz),a=Math.atan2(dx,dz),n=Math.ceil(l/.9),M=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler(0,0,0,'YXZ'),V=new T.Vector3,S=new T.Vector3,c=new T.Color;
 for(const[p,h]of[[A,HA],[B,HB]]){const m=mat_(side,h,a);m.position.set(p.x,0,p.z);g.add(m)}
 const box=new T.BoxGeometry(1,1,1),co=new T.InstancedMesh(box,mat(0x4a3a30),n),F=[0xffc85a,0xe8705a,0x5fc9b0,0xfff0d0],nf=Math.floor(l/1.8),fa=new T.InstancedMesh(box,mat(0xffffff,{side:T.DoubleSide}),nf*2),fl=[];
 for(let i=0;i<n;i++){const u=(i+.5)/n,y=cable(u,l),d=(cable((i+1)/n,l)-cable(i/n,l)),s=l/n;E.set(-Math.atan2(d,s),a,0);co.setMatrixAt(i,M.compose(V.set(A.x+dx*u,y,A.z+dz*u),Q.setFromEuler(E),S.set(.08,.08,Math.hypot(d,s)+.03)))}
 for(let i=0;i<nf;i++){const u=(i+.6)/nf;fl.push([A.x+dx*u,cable(u,l)-.05,A.z+dz*u,i]);fa.setColorAt(i*2,c.set(F[i%4]));fa.setColorAt(i*2+1,c.set(F[i%4]).multiplyScalar(.8))}
 co.castShadow=true;co.frustumCulled=fa.frustumCulled=false;g.add(co,fa);
 const vent=t=>{fl.forEach(([x,y,z,i])=>{const r=t?Math.sin(t*2.4+i)*.35:0;E.set(0,a,r);Q.setFromEuler(E);fa.setMatrixAt(i*2,M.compose(V.set(x,y-.2,z),Q,S.set(.07,.34,.5)));fa.setMatrixAt(i*2+1,M.compose(V.set(x+Math.cos(a)*Math.sin(r)*.3,y-.48,z-Math.sin(a)*Math.sin(r)*.3),Q,S.set(.07,.24,.26)))});fa.instanceMatrix.needsUpdate=true};vent(0);
 return{g,l,a,vent}}
export function poignee(){const g=new T.Group(),l=mat(0xd9a441),b=mat(0x573824);bloc(g,0,0,0,.16,.26,.4,l);bloc(g,0,-.3,0,.07,.5,.07,b);bloc(g,0,-.56,0,.7,.1,.12,b);for(const s of[-1,1])bloc(g,s*.3,-.56,0,.14,.14,.16,l);souder(g);return g}
