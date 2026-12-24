// La Flamme fragile : un autel et quatre vasques, plus la flamme portée. Images seulement ; game.js décide (`fgF`).
import * as T from 'three';
import {mat,glow,bloc,souder,grain,halo} from './models.js';
const PAL=[[0x9fb8a4,0x6f8f80,0x4f9a52],[0xe8cfc8,0xb98a80,0x63aa98],[0x8478c0,0x5a5298,0xe0b84e],[0xb59a7c,0x8d7459,0x4f8cf0],[0xd8c090,0x8a6a44,0x8f9a48],[0xdcebfb,0x9dbbe0,0x4a8a68]];
// un feu de cubes : cœur blanc, corps d'or, langues qui montent et s'éteignent
const G=new T.BoxGeometry(1,1,1),C=[0xffffff,0xfff3c0,0xffe48a,0xffcf5a].map(c=>new T.Color(c));
function feu(n){const M=new T.MeshBasicMaterial(),I=new T.InstancedMesh(G,M,n),o=new T.Object3D(),h=halo(0xffdc7a,2.6,.6),g=new T.Group();I.frustumCulled=false;for(let i=0;i<n;i++)I.setColorAt(i,C[i%4]);h.position.y=.4;g.add(I,h);
 return{g,M,I,pose(t,k){g.visible=k>.02;if(!g.visible)return;for(let i=0;i<n;i++){const u=(t*(.9+i%3*.22)+i/n)%1,a=i*2.4+t*1.3,r=(1-u)*.24*k;o.position.set(Math.sin(a)*r,(u*1.15+.06)*k,Math.cos(a)*r);o.rotation.y=a;o.scale.setScalar(Math.max(.01,(.34*(1-u)+.05)*(.35+.65*k)));o.updateMatrix();I.setMatrixAt(i,o.matrix)}I.instanceMatrix.needsUpdate=true;h.material.opacity=(.5+.12*Math.sin(t*9))*Math.min(1,k);h.scale.setScalar(1.2+2*k)}}}
export function flammeFr(zi,x,z,V){const g=new T.Group(),so=new T.Group(),[a,b,c]=(PAL[zi]||PAL[0]).map(v=>mat(v)),or=mat(0xe0b352);grain(.22);
 // dalles rondes, autel à trois marches et coupe
 const rond=(X,Z1,R,y,m,m2)=>{const n=Math.ceil(R/.36);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const d=Math.hypot(i,j)*.36;if(d>R)continue;bloc(so,X+i*.36,y+((i*7+j*5)&3?0:.015),Z1+j*.36,.34,.09,.34,d>R-.34?m2:m,false)}};
 rond(x,z,1.9,.02,a,or);bloc(so,x,.2,z,1.5,.3,1.5,b);bloc(so,x,.46,z,1.1,.3,1.1,a);bloc(so,x,.8,z,.62,.5,.62,b);bloc(so,x,1.1,z,1.1,.16,1.1,or);for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){bloc(so,x+u*.52,1.27,z+v*.52,u?.16:1.2,.24,u?1.2:.16,a);bloc(so,x+u*.62,.42,z+v*.62,.24,.56,.24,c)}
 V.forEach(([X,Z1])=>{rond(X,Z1,.95,.02,a,b);bloc(so,X,.22,Z1,.8,.34,.8,b);bloc(so,X,.58,Z1,.36,.5,.36,a);bloc(so,X,.88,Z1,.86,.14,.86,or);for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]])bloc(so,X+u*.4,1.02,Z1+v*.4,u?.13:.93,.2,u?.93:.13,a)});
 g.add(so);souder(so);const fa=feu(14),fv=V.map(([X,Z1])=>{const f=feu(9);f.g.position.set(X,1,Z1);g.add(f.g);return f}),fp=feu(12);fa.g.position.set(x,1.2,z);g.add(fa.g,fp.g);const kv=V.map(()=>0);let ka=1;
 // le chemin de lumière : petits cubes au sol vers la prochaine vasque
 const pm=new T.MeshBasicMaterial({color:0xffe48a,transparent:true,opacity:.75,depthWrite:false}),pt=new T.InstancedMesh(G,pm,40),o=new T.Object3D();pt.frustumCulled=false;pt.count=0;g.add(pt);
 return{g,step(dt,t,s,bits,q,vie){ka+=((s===1?.25:s===3?1.35:1)-ka)*Math.min(1,dt*5);fa.pose(t,ka);V.forEach((v,i)=>{kv[i]+=((bits>>i&1?1:0)-kv[i])*Math.min(1,dt*6);fv[i].pose(t+i,kv[i])});fp.pose(t*1.3,q?.3+.75*vie:0);if(q)fp.g.position.set(q.x,q.y+2.05,q.z);
  let n=0;if(q)V.forEach(([X,Z1],i)=>{if(bits>>i&1)return;const d=Math.hypot(X-q.x,Z1-q.z);if(d<1.5)return;for(let k=0;k<5&&n<40;k++){const u=((t*.55+k/5)%1);o.position.set(q.x+(X-q.x)*u,.12,q.z+(Z1-q.z)*u);o.rotation.y=Math.atan2(X-q.x,Z1-q.z);o.scale.set(.15,.05,.3).multiplyScalar(Math.sin(u*Math.PI)+.1);o.updateMatrix();pt.setMatrixAt(n++,o.matrix)}});pt.count=n;pt.instanceMatrix.needsUpdate=true},
  fin(){for(const f of[fa,fp,...fv])f.M.dispose();pm.dispose()}}}
