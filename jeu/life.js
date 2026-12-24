// Petite vie de l'île, purement visuelle : oiseaux qui picorent puis s'envolent quand on approche.
import * as T from 'three';
import {mat} from './models.js';
const R=Math.random,M=new T.Matrix4,P=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,A=new T.Vector3,S=new T.Vector3;
export function birds(L,Z,n=14){const box=new T.BoxGeometry(1,1,1),mk=k=>{const m=new T.InstancedMesh(box,mat(0xffffff),k);m.frustumCulled=false;m.castShadow=true;L.g.add(m);return m},body=mk(n*4),wing=mk(n*2),cols=[Z.prop2,0xf4ead2,Z.lit||0xffd24a].map(c=>new T.Color(c).lerp(new T.Color(0xffffff),.25)),dark=new T.Color(0x2c2f3a),beak=new T.Color(0xf0a03c),list=[];
 const spots=()=>L.list.filter(t=>!t.hidden&&t.up>.9&&t.room>=0);
 const land=(near)=>{const s=spots();for(let i=0;i<30;i++){const t=near?{x:near.x+(R()-.5)*3.4,z:near.z+(R()-.5)*3.4}:s[Math.floor(R()*s.length)];if(t&&L.ok(t.x,t.z,.3)&&!L.obs.some(o=>Math.hypot(o.x-t.x,o.z-t.z)<o.r+.3))return{x:t.x,z:t.z}}return null};
 let lead=null;for(let i=0;i<n;i++){if(i%4===0)lead=land();const p=land(lead)||lead||{x:0,z:0},c=cols[Math.floor(i/4)%3];list.push({x:p.x,z:p.z,y:0,a:R()*6.283,st:0,t:R()*3,ph:R()*6,hop:0,k:.85+R()*.35});for(let j=0;j<4;j++)body.setColorAt(i*4+j,j===2?beak:j===3?c.clone().multiplyScalar(.7):c);for(let j=0;j<2;j++)wing.setColorAt(i*2+j,c.clone().multiplyScalar(.82))}
 // pièces : corps, tête, bec, queue
 const part=[[0,.2,0,.2,.2,.32],[0,.38,.15,.17,.17,.17],[0,.37,.28,.06,.06,.1],[0,.24,-.24,.13,.06,.2]];
 const put=(m,i,x,y,z,sx,sy,sz,rz=0)=>{M.compose(A.set(x,y,z),Q.setFromEuler(E.set(0,0,rz)),S.set(sx,sy,sz)).premultiply(P);m.setMatrixAt(i,M)};
 return{list,step(dt,scare,time){list.forEach((b,i)=>{b.t-=dt;
  if(b.st===0){b.y=b.hop>0?Math.sin(b.hop/.22*3.14)*.16:0;if(b.hop>0){b.hop-=dt;const x=b.x+Math.sin(b.a)*dt*1.3,z=b.z+Math.cos(b.a)*dt*1.3;if(L.ok(x,z,.2)){b.x=x;b.z=z}else b.a+=2}else if(b.t<=0){b.t=.5+R()*2.4;if(R()<.55){b.a+=(R()-.5)*2.2;b.hop=.22}else b.peck=.5}
   if(b.peck>0)b.peck-=dt;const s=scare.find(o=>Math.hypot(o.x-b.x,o.z-b.z)<3.6);if(s){b.st=1;b.peck=0;b.a=Math.atan2(b.x-s.x,b.z-s.z)+(R()-.5)*1.2;b.t=1.5+R()*.6;b.vy=4.5+R()*2}}
  else if(b.st===1){b.x+=Math.sin(b.a)*dt*6.5;b.z+=Math.cos(b.a)*dt*6.5;b.y+=b.vy*dt;b.a+=Math.sin(time+b.ph)*dt;if(b.t<=0){b.st=2;b.t=5+R()*7}}
  else if(b.st===2){if(b.t<=0){const p=land();if(p&&!scare.some(o=>Math.hypot(o.x-p.x,o.z-p.z)<9)){b.x=p.x;b.z=p.z;b.y=9;b.a=R()*6.283;b.st=3}else b.t=1}}
  else{b.y-=dt*4.2;b.a+=dt*1.6;if(b.y<=0){b.y=0;b.st=0;b.t=1}}
  const fly=b.st===1||b.st===3,k=b.st===2?0:b.k;P.compose(A.set(b.x,b.y,b.z),Q.setFromEuler(E.set(b.peck>0?.55+Math.sin(time*16+b.ph)*.3:fly?-.15:0,b.a,0,'YXZ')),S.setScalar(k));E.order='XYZ';
  part.forEach((p,j)=>put(body,i*4+j,...p));const w=fly?Math.sin(time*26+b.ph)*.95:0;for(let j=0;j<2;j++){const s=j?1:-1;fly?put(wing,i*2+j,s*(.1+.16*Math.cos(w)),.26+.16*Math.sin(w),0,.34,.05,.2,s*w):put(wing,i*2+j,s*.115,.22,-.03,.05,.13,.25)}});
  body.instanceMatrix.needsUpdate=wing.instanceMatrix.needsUpdate=true}}}
