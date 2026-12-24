// Le Carillon des échos : quatre portiques à cloche posés en arc autour d'une dalle ronde. Images seulement ; game.js dit quand sonner.
import * as T from 'three';
import {mat,glow,bloc,souder,grain,halo} from './models.js';
export const COUL=[0x4f8cf0,0x3fc98a,0xffd24a,0xa77bf0],AR=[-1.2,-.4,.4,1.2],RC=2.9;
export const place=(x,z,base)=>AR.map(a=>[x+Math.sin(base+a)*RC,z+Math.cos(base+a)*RC]);
const G=new T.BoxGeometry(1,1,1);
export function carillon(zi,x,z,base){const g=new T.Group();g.position.set(x,0,z);const bo=mat([0x7a5136,0x6f4a34,0x3a3570,0x6b4a2e,0x5a3a26,0x55627e][zi]||0x7a5136),bo2=mat([0xa97b4e,0x9c6b4a,0x5f58a8,0x9a6f42,0x8a5c38,0x8397b8][zi]||0xa97b4e),pi=mat([0x9fb8a4,0xe8cfc8,0x8478c0,0xb59a7c,0xd8c090,0xdcebfb][zi]||0x9fb8a4),pi2=mat([0x7a9684,0xc79a92,0x5a5298,0x8d7459,0xb09868,0xa8c4e8][zi]||0x7a9684),or=mat(0xe0b352);grain(.24);
 const so=new T.Group();for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){const d=Math.hypot(i,j)*.36;if(d>2.05)continue;const an=Math.abs(d-1.62)<.2,k=(i*7+j*13&3);bloc(so,i*.36,.03+(k===1?.02:0),j*.36,.34,.1,.34,an?or:k?pi:pi2,false)}
 bloc(so,0,.35,0,.62,.6,.62,pi2);bloc(so,0,.72,0,.82,.18,.82,pi);
 // une note de musique dorée sur le socle, tournée vers la caméra
 const no=new T.Group(),gn=glow(0xffe08a);for(const[a,b,w,h]of[[-.2,0,.22,.18],[.2,.08,.22,.18],[-.13,.28,.08,.5],[.27,.36,.08,.5],[.07,.58,.48,.12]])bloc(no,a,b,0,w,h,.12,gn,false);no.position.y=1.12;no.rotation.y=base+Math.PI;g.add(so);souder(so);g.add(no);
 const cl=AR.map((a,i)=>{const q=new T.Group(),h=2.35-i*.2;q.position.set(Math.sin(base+a)*RC,0,Math.cos(base+a)*RC);q.rotation.y=base+a+Math.PI;grain(.24);const f=new T.Group();for(const s of[-1,1]){bloc(f,s*.72,h/2,0,.2,h,.24,bo);bloc(f,s*.72,.12,0,.36,.24,.42,pi2);bloc(f,s*.5,h-.26,0,.14,.14,.16,bo2)}bloc(f,0,h,0,1.84,.2,.32,bo2);bloc(f,0,h+.16,0,1.3,.12,.42,bo);
  // autant de petits cubes de couleur que le rang de la cloche
  const m=glow(COUL[i]);for(let k=0;k<=i;k++)bloc(f,(k-i/2)*.28,h+.02,.2,.17,.17,.1,m,false);q.add(f);souder(f);
  const c=new T.Group(),M=new T.MeshStandardMaterial({color:COUL[i],roughness:.35,metalness:.35,emissive:COUL[i],emissiveIntensity:.12}),e=1-i*.1,P=[];
  for(const[y,r]of[[-.24,.2],[-.4,.3],[-.56,.34],[-.72,.36],[-.88,.4],[-1.04,.52]])for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++){const d=Math.hypot(u,v)*.16;if(d<=r&&d>r-.2)P.push([u*.16*e,y*e,v*.16*e])}
  const I=new T.InstancedMesh(G,M,P.length),o=new T.Object3D(),k1=new T.Color();P.forEach((p,n)=>{o.position.set(...p);o.scale.setScalar(.165*e);o.updateMatrix();I.setMatrixAt(n,o.matrix);I.setColorAt(n,k1.setScalar(p[1]<-.98*e?1.25:.86+.2*((n*7)%5)/5))});I.castShadow=true;I.frustumCulled=false;c.add(I);bloc(c,0,-1.12*e,0,.16,.2,.16,or,false);bloc(c,0,-.1,0,.1,.2,.1,or,false);c.position.y=h-.1;q.add(c);const hl=halo(COUL[i],2.2,0);hl.position.y=h-.8;q.add(hl);g.add(q);return{q,c,M,hl,t:9,h}});
 return{g,sonne(i){cl[i].t=0},step(dt,time,etat){no.position.y=1.12+Math.sin(time*2)*.06;no.rotation.y=base+Math.PI+(etat===1?0:Math.sin(time*.8)*.25);gn.color.setHex(etat===2?0x8fffc0:etat===3?0xfff0b0:etat===1?0x9fdcff:0xffe08a);cl.forEach((b,i)=>{b.t+=dt;const k=Math.exp(-b.t*2.6);b.c.rotation.x=Math.sin(b.t*9)*.55*Math.exp(-b.t*1.5);b.M.emissiveIntensity=.12+1.5*k+(etat===3?.25+.15*Math.sin(time*3+i):0);b.hl.material.opacity=.75*k;b.hl.scale.setScalar(2.2+1.6*k)})},fin(){for(const b of cl)b.M.dispose()}}}
