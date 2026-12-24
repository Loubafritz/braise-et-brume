// Réactions des gardiens (images) : glace qui les prend, court-circuit, corps qui fond. `effet(objet,durée,fn(o,k))` vient du jeu ; `e` donne la position suivie.
import * as T from 'three';
import {eclairs} from './foudre.js';
const B=new T.BoxGeometry(1,1,1),O=new T.Object3D();
const C={froid:[0x8fd4f2,0xe8f8ff,0x58b6ea],foudre:[0xfffbe0,0x9fd8ff,0xc9b8ff],feu:[0xffb84a,0xfff0b0,0xff8a2c]};
export function reaction(scene,effet,el,e,D,h,calme){const n=el==='foudre'?16:26,f=el==='froid',m=new T.InstancedMesh(B,f?new T.MeshStandardMaterial({roughness:.15,emissive:0x2f86c4,emissiveIntensity:.35,transparent:true,opacity:.86}):new T.MeshBasicMaterial({fog:false}),n);m.frustumCulled=false;for(let i=0;i<n;i++)m.setColorAt(i,new T.Color(C[el][i%3]));scene.add(m);const R=(e.r||1)+.25;let te=0;
 effet(m,D,(m,k)=>{const t=k*D,fin=Math.min(1,(D-t)/.45),deb=Math.min(1,t*6);m.position.set(e.x,e.y||0,e.z);
  if(el==='foudre'&&t>=te&&!e.dead){te=t+(calme?1.2:.42);const a=Math.random()*6.283;eclairs(scene,effet,[{x:e.x+Math.sin(a)*R*2.2,y:.3,z:e.z+Math.cos(a)*R*2.2},{x:e.x,y:h*.9,z:e.z},{x:e.x-Math.sin(a+.8)*R*2.2,y:.3,z:e.z-Math.cos(a+.8)*R*2.2}],1)}
  for(let i=0;i<n;i++){const a=i*2.4,q=(i*7%n)/n;
   if(f){const H=(.5+((i*5)%7)/7)*h*.55*deb*fin,w=.34+((i*3)%5)*.08;O.position.set(Math.sin(a)*R*(.86+q*.3),H*.45+(i%4===0?h*.45:0),Math.cos(a)*R*(.86+q*.3));O.rotation.set(Math.cos(a)*.3,a,-Math.sin(a)*.3);O.scale.set(w,Math.max(.001,H),w)}
   else if(el==='feu'){const u=(t*.8+q)%1,s=(.18+(i%4)*.07)*deb*fin*(u<.12?u*8:1);O.position.set(Math.sin(a)*R*(.9+u*.25),h*(1-u*u)*.9+.08,Math.cos(a)*R*(.9+u*.25));O.rotation.set(0,a,0);O.scale.set(s,s*(1.5-u),s)}
   else{const w=t*7+a,s=(.1+(i%3)*.06)*deb*fin;O.position.set(Math.sin(w)*R*1.15,h*q+Math.sin(t*9+i)*.12,Math.cos(w)*R*1.15);O.rotation.set(w,w,0);O.scale.setScalar(s)}
   O.updateMatrix();m.setMatrixAt(i,O.matrix)}m.instanceMatrix.needsUpdate=true;if(k>=1||e.dead)m.visible=false;if(k>=1)m.dispose()})}
