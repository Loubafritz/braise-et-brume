// Ponts entre les salles (visuel) : planches en travers, rambardes au bord du vide, lanternes. Posés sur les dalles `room===-1`.
import * as T from 'three';
import {pixeler} from './pixels.js';
// Par île : planches [3 teintes], montants, lisse, lanterne.
const STY=[
 [[0x9a7448,0x866239,0xad8656],0x5f7f4a,0x7fa35c,0xffd27a],
 [[0xc08a72,0xa87460,0xd4a088],0xf0e2da,0xb8673c,0xffc27a],
 [[0x5d5596,0x4c4580,0x7069ab],0x3a3468,0xd9b45a,0xc8a8ff],
 [[0xa07a50,0x8a6640,0xb68e60],0x5f6b78,0xc9964a,0xffd070],
 [[0xc9a868,0xb39253,0xdcbd80],0x6b4526,0xead6a4,0xffb84a],
 [[0x9c7a62,0x85664f,0xb08d74],0xe4eefa,0x4a8a68,0xbfe8ff]];
export function ponts(L,zi){const S=STY[zi]||STY[0],col=v=>new T.Color(v),G=new T.BoxGeometry(1,1,1),M=new T.Matrix4,Q=new T.Quaternion,UP=new T.Vector3(0,1,0),A=new T.Vector3,D=new T.Vector3,R=Math.random,C=1.5;
 const pris=new Set(L.list.map(t=>t.q+','+t.r)),pl=S[0].map(col),mo=col(S[1]),li=col(S[2]),fe=col(S[3]);let n=0,lan=0;
 // direction du pont sous une dalle, ramenée à un axe de la grille
 const axe=t=>{let b=null,bd=1e9;for(const s of L.segs){const dx=s[2]-s[0],dz=s[3]-s[1],l=Math.hypot(dx,dz),u=Math.max(0,Math.min(1,((t.x-s[0])*dx+(t.z-s[1])*dz)/l/l)),d=Math.hypot(t.x-s[0]-dx*u,t.z-s[1]-dz*u);if(d<bd){bd=d;b=Math.abs(dx)>Math.abs(dz)}}return b};
 const lot=T0=>{const B=[],F=[],N=[],put=(x,y,z,w,h,d,c)=>B.push([x,y,z,w,h,d,c]);
  for(const t of T0){const ax=axe(t),y=t.h;n++;
   for(let k=0;k<4;k++){const o=(k-1.5)*C/4,c=pl[Math.floor(R()*3)].clone().multiplyScalar(.9+R()*.2),e=.09,ty=y+.02+R()*.025-e/2,/* sommet sous .05 : les cercles de danger (.07) passent au-dessus */w=C/4-.035;N.push(ax?[t.x+o,ty,t.z,w,e,C-.02,c]:[t.x,ty,t.z+o,C-.02,e,w,c])}
   for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){if(pris.has((t.q+a)+','+(t.r+b)))continue;const ex=t.x+a*(C/2-.09),ez=t.z+b*(C/2-.09),bas=a>0||b>0,H=bas?.5:.85;/* côté caméra : plus bas */
    put(ex,y+H/2,ez,.17,H,.17,mo);put(ex,y+H+.04,ez,.25,.09,.25,li);a?put(ex,y+H*.72,t.z,.08,.1,C,li):put(t.x,y+H*.72,ez,C,.1,.08,li);if(!bas)a?put(ex,y+H*.36,t.z,.06,.07,C,mo):put(t.x,y+H*.36,ez,C,.07,.06,mo);
    if((t.q*3+t.r*5)%4===0){lan++;put(ex,y+H+.34,ez,.24,.06,.24,mo);F.push([ex,y+H+.21,ez])}}}
  const pose=(m,l,f)=>{l.forEach((b,i)=>{f(b);m.setMatrixAt(i,M.compose(A,Q.identity(),D));if(b[6])m.setColorAt(i,b[6])});m.frustumCulled=false;L.g.add(m);return m};
  const bois=(l,o)=>{const m=pose(new T.InstancedMesh(G,o?new T.MeshStandardMaterial({roughness:.9}):pixeler(new T.MeshStandardMaterial({roughness:.9}),6),Math.max(1,l.length)),l,b=>{A.set(b[0],b[1],b[2]);D.set(b[3],b[4],b[5])});m.count=l.length;m.castShadow=o;m.receiveShadow=true;return m},m=bois(B,true),p=bois(N,false);/* les planches, à ras du sol, ne projettent pas d'ombre */
  const f=pose(new T.InstancedMesh(G,new T.MeshBasicMaterial({color:fe,fog:false}),Math.max(1,F.length)),F,b=>{A.set(b[0],b[1],b[2]);D.set(.17,.2,.17)});f.count=F.length;return[m,p,f]};
 const deb=L.g.children.length,P=L.list.filter(t=>t.room===-1),cache=P.filter(t=>t.hidden);lot(P.filter(t=>!t.hidden));const gar=cache.length?lot(cache):[];let ouvert=false;for(const m of gar)m.visible=false;
 return{n,lan,meshes:L.g.children.slice(deb),step(){if(!ouvert&&cache.length&&cache.every(t=>t.up>=1)){ouvert=true;for(const m of gar)m.visible=true}}}}
