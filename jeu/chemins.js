// Chemins des îles (image seulement) : pavés, carreaux ou planches posés d'un pont à l'autre, usés sur les bords, qui s'éclairent avec leur dalle.
import * as T from 'three';
import {lots} from './lots.js';
import {pixeler} from './pixels.js';
// [genre, couleurs, couleur rare, part de la rare, couleur des bordures] ; genre 0 pavés irréguliers, 1 carreaux réguliers, 2 planches en travers
const GEN=[
 [0,[0xd6d2b8,0xbfbca4,0xe6e0c8],0x8fae6c,.12,0x8d8a78],
 [1,[0xf4e6d6,0xe3cdb8,0xf9f0e4],0x63aa98,.3,0xb9764f],
 [0,[0x3f4a9c,0x4b57b0,0x35407f],0xffd777,.1,0x2c3570],
 [2,[0x8a5a36,0x774a2b,0x9c6a42],0x7fb2c2,.09,0x5a3a24],
 [0,[0xf0dcb0,0xe0c48e,0xf8ebcc],0x8a5a34,.12,0x6f4a2c],
 [2,[0x9a7b62,0x86684f,0xad8f76],0xe8f2fa,.2,0x5f4a3a]];
export function chemins(L,zi,max=1500){const G=GEN[zi];if(!G||!L.segs?.length)return null;const[ge,co,rare,pr,bord]=G,R=Math.random,H=Math.hypot,P=[],last=L.rooms.length-1,cc=co.map(c=>new T.Color(c)),cr=new T.Color(rare),cb=new T.Color(bord),moy=cc.reduce((a,b)=>a.add(b),new T.Color(0,0,0)).multiplyScalar(1/3);/* teintes resserrées : le chemin se lit comme une surface, pas comme des confettis */for(const c of cc)c.lerp(moy,.45);cr.lerp(moy,ge===1?.25:.4);
 const gros=L.obs.filter(o=>!(o.r<.1)),pris=(x,z,r)=>gros.some(o=>H(o.x-x,o.z-z)<o.r+r)||[...L.pads,...L.fires,...L.caches].some(o=>H(o.x-x,o.z-z)<1.1+r);
 const cote=(x,z)=>{for(const[a,b]of[[.4,0],[-.4,0],[0,.4],[0,-.4]]){const t=L.at(x+a,z+b);if(!t||t.room<0)return false}return true};
 const vus=new Set,cle=(x,z)=>Math.round(x/.42)+','+Math.round(z/.42);let ici=[];const pose=(x,z,w,h,d,a,c)=>{if(P.length>=max)return;const t=L.at(x,z);if(!t||t.room<0||t.room===last||t.sp>.5||!cote(x,z)||pris(x,z,.25)||L.ros?.dans(x,z,.2))return;/* deux chemins qui se croisent ne se superposent pas */if(vus.has(cle(x,z)))return;for(let q=-w/2+.2;q<=w/2-.1;q+=.35)ici.push(cle(x+Math.cos(a)*q,z-Math.sin(a)*q));P.push({x,z,w,h,d,a,c,t,l:-1,y:t.h});return true};
 for(const s of L.segs){for(const k of ici)vus.add(k);ici=[];const l=H(s[2]-s[0],s[3]-s[1]),ux=(s[2]-s[0])/l,uz=(s[3]-s[1])/l,A=Math.atan2(ux,uz),f=R()*6,v=(t,w)=>{const q=w+Math.sin(t*.42+f)*.42*Math.min(1,t/4,(l-t)/4);return[s[0]+ux*t+uz*q,s[1]+uz*t-ux*q]};
  if(ge===2)for(let t=.4;t<l;t+=.47){if(R()<.09)continue;const[x,z]=v(t,0),c=(R()<pr?cr:cc[Math.floor(R()*3)]).clone().multiplyScalar(.9+R()*.18),a=A+(R()-.5)*.09;if(!pose(x,z,2+R()*.5,.1,.38,a,c))for(const k of[-.75,.75]){const[X,Z]=v(t,k);pose(X,Z,.8+R()*.3,.1,.38,a,c)}}
  else for(let t=.4,i=0;t<l;t+=.56,i++)for(let k=-2;k<=2;k++){const e=Math.abs(k)===2;if(R()<(e?ge?.55:.62:.06))continue;const j=ge?0:.09,[x,z]=v(t+(R()-.5)*j*2+(ge?0:(k&1)*.26),k*.54+(R()-.5)*j),g=ge?.49:.38+R()*.13;
   pose(x,z,g,.1,ge?.49:.38+R()*.13,A+(ge?0:(R()-.5)*.3),(ge?(i+k)&1?cr:cc[Math.floor(R()*3)]:R()<pr?cr:cc[Math.floor(R()*3)]).clone().lerp(cb,e?.5:0).multiplyScalar(.93+R()*.12))}
  // bordures basses, par endroits
  for(let t=1;t<l;t+=.62)for(const k of[-1,1])if(R()<.3){const[x,z]=v(t,k*1.62);pose(x,z,.24,.13+R()*.05,.5,A+(R()-.5)*.2,cb.clone().multiplyScalar(.85+R()*.3))}}
 for(const k of ici)vus.add(k);if(!P.length)return null;
 const mt=new T.MeshStandardMaterial({roughness:.95});pixeler(mt,ge===2?6:2);const lo=lots(new T.BoxGeometry(1,1,1),mt,P,{marge:2}),M=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,V=new T.Vector3,D=new T.Vector3,C=new T.Color,N=new T.Color(.3,.33,.47);L.g.add(lo.g);lo.g.userData.nu=1;
 const met=(p,i)=>{const o=(p.t.o||0)-(1-p.t.up)*7;lo.setMatrixAt(i,M.compose(V.set(p.x,p.y+o+p.r,p.z),Q.setFromEuler(E.set(0,p.a,0)),D.set(p.w,p.h,p.d)))},teinte=(p,i)=>lo.setColorAt(i,C.copy(p.c).multiply(N).lerp(p.c,p.t.lit));
 P.forEach((p,i)=>{p.r=R()*.025;met(p,i);teinte(p,i);p.l=p.t.lit;p.o=p.t.o||0;p.u=p.t.up});
 L.pave=(x,z)=>{if(L.ros?.dans(x,z))return true;for(const[a,b]of[[0,0],[.35,0],[-.35,0],[0,.35],[0,-.35]])if(vus.has(cle(x+a,z+b)))return true;return false};
 return{n:P.length,P,g:lo.g,step(){for(let i=0;i<P.length;i++){const p=P[i],t=p.t;if(t.lit!==p.l){p.l=t.lit;teinte(p,i)}const o=t.o||0;if(o!==p.o||t.up!==p.u){p.o=o;p.u=t.up;met(p,i)}}}}}
