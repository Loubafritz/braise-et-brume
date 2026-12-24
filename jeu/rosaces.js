// Rosaces (image seulement) : une mosaïque incrustée au cœur de chaque salle, autour du lampadaire. Ternes, elles prennent leurs couleurs avec leur dalle (`t.lit`), donc du centre vers le bord.
// Toujours plus basses que les zones de danger (.07). Jamais de rouge, de rose vif ni d'orange : ces couleurs sont celles du danger.
import * as T from 'three';
import {lots} from './lots.js';
import {pixeler} from './pixels.js';
const S=Math.sin,C=Math.cos,PI=Math.PI,abs=Math.abs,mod=(a,b)=>((a%b)+b)%b;
// m(r 0..1, angle, x, z) → numéro de couleur, ou -1. La dernière couleur brille.
const GEN=[
 // fleur de verre : huit pétales, nervures de plomb, anneau de feuilles
 {c:[0x1f5a58,0xf2f0ff,0xa98ae6,0x4fb6a4,0x2f8a62,0xffdc6a],m(r,a){if(r<.13)return 5;if(r>.93)return 0;if(r>.76)return mod(a*12/PI,2)<1?4:3;if(r>.7)return 0;const p=abs(C(a*4)),q=abs(S(a*4));if(r<.24)return 1;if(r<.26+.42*p)return p>.93&&r>.32?5:r<.2+.34*p?1:2;return q>.93?0:3}},
 // rouage de cuivre pâle et cristaux
 {c:[0x8a5a52,0xfbeee4,0xe6cdbf,0x7fbfae,0xc9a07c,0xfff3c0],m(r,a){if(r<.15)return 5;if(r<.24)return 0;const d=mod(a*12/PI,2)<1;if(r>.86)return d?4:-1;if(r>.7)return 4;if(r>.64)return 0;const k=mod(a*3/PI,1);if(r<.6&&abs(k-.5)<.5*(1-r/.62)+.06)return r>.42?5:1;return mod(a*6/PI,2)<1?3:2}},
 // étoile à huit branches sur fond de nuit, croissants et points d'or
 {c:[0x2c2f78,0x4a54b8,0x7c86e0,0xd8d4ff,0x3a4098,0xffe28a],m(r,a){if(r>.94)return 5;if(r>.82)return mod(a*16/PI,2)<.5?5:0;if(r>.78)return 2;const k=abs(mod(a*4/PI,2)-1),l=abs(mod(a*4/PI+1,2)-1);/* grande et petite étoile */if(r<.12+.62*Math.max(0,1-k*(mod(a*2/PI+.25,1)<.5?2.2:2.8)))return k<.16?3:5;if(r<.3)return 3;return l<.12&&r>.5&&r<.6?5:r>.56?0:4}},
 // moulinet : quatre ailes courbes, crème et bleu, anneau de cordage
 {c:[0x3a4f70,0xfff4d8,0x5fa6e0,0x3474b8,0xd8b060,0xffdf80],m(r,a){if(r<.12)return 5;if(r>.93)return 0;if(r>.82)return mod(a*14/PI+r*8,2)<1?4:1;if(r>.77)return 0;const k=mod(a*4/PI+r*2.6,2);return abs(k-1)>.93?0:k<1?(k<.18?5:1):mod(a*2/PI+r*1.3,2)<1?2:3}},
 // flamme de bougie dans une couronne de feuilles
 {c:[0x5a4428,0xf7ebca,0xdcc48c,0x8f9a48,0x6d7a38,0xffe07a],m(r,a,x,z){if(r>.94)return 0;if(r>.7){const k=mod(a*10/PI,2);return abs(k-1)<.82-(abs(r-.82)*4)?(k<1?3:4):2}if(r>.65)return 0;const f=.34*Math.sqrt(Math.max(0,1-((z-.06)/.42)**2))*(z<0?1-(-z)*1.6:1);if(z>-.44&&z<.44&&abs(x)<f*.5)return 1;if(z>-.5&&z<.46&&abs(x)<f)return 5;return mod(Math.floor((x+9)*6)+Math.floor((z+9)*6),2)?2:1}},
 // flocon à six branches
 {c:[0x2f5a90,0xffffff,0x9fd0f2,0x5f9ed8,0x3f7cbc,0xf4fdff],m(r,a){if(r>.94)return 0;if(r>.84)return mod(a*12/PI,2)<1?1:2;if(r>.79)return 0;const k=mod(a+PI/6,PI/3)-PI/6,u=r*C(k),v=abs(r*S(k));if(v<.045)return 5;for(const[b,l]of[[.32,.16],[.52,.2],[.66,.1]])if(abs(u-b-v*.6)<.045&&v<l)return 1;if(r<.2)return 1;return r<.46?3:4}}];
export function rosaces(L,zi,petit){const G=GEN[zi];if(!G||L.hub)return null;const R=Math.random,H=Math.hypot,cc=G.c.map((c,i)=>{const q=new T.Color(c),h={};q.getHSL(h);return q.setHSL(h.h,Math.min(1,h.s*1.15),h.l*(i===5?.8:.8))/* la lampe les éclaire déjà beaucoup */}),P=[],ro=[],pas=petit?.42:.3,bord=[...L.pads,...L.fires,...L.caches],last=L.rooms.length-1;
 L.rooms.forEach((o,i)=>{const la=L.lamps.find(l=>l.room===i);if(!la||i===last&&L.boss)return;const Ra=Math.min(4.2,o.r*.47),n=Math.ceil(Ra/pas);ro.push({x:la.x,z:la.z,r:Ra});
  for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){const x=a*pas,z=b*pas,d=H(x,z)/Ra;if(d>1||d>.9&&R()<.12||R()<.018)continue;const X=la.x+x,Z=la.z+z,t=L.at(X,Z);if(!t||t.room<0||t.hidden||L.obs.some(q=>q.r>.55&&H(q.x-X,q.z-Z)<q.r)||bord.some(q=>H(q.x-X,q.z-Z)<1))continue;
   const u=(x*C(.6)-z*S(.6))/Ra,v=(x*S(.6)+z*C(.6))/Ra,k=G.m(d,Math.atan2(u,v),u,v);if(k<0)continue;P.push({x:X,z:Z,t,c:cc[k].clone().multiplyScalar((k===5?1.12:.93)+R()*.1),e:R()*.012,k})}});
 if(!P.length)return null;
 const mt=pixeler(new T.MeshStandardMaterial({roughness:.7}),4),lo=lots(new T.BoxGeometry(1,1,1),mt,P,{marge:2}),M=new T.Matrix4,K=new T.Color,N=new T.Color(.4,.44,.54),moy=cc.reduce((a,b)=>a.add(b),new T.Color(0,0,0)).multiplyScalar(1/cc.length);/* éteinte : teintes resserrées et sourdes */L.g.add(lo.g);lo.g.userData.nu=1;
 const met=(p,i)=>lo.setMatrixAt(i,M.makeScale(pas-.035,.08,pas-.035).setPosition(p.x,p.t.h+(p.t.o||0)-(1-p.t.up)*7+p.e,p.z)),teinte=(p,i)=>lo.setColorAt(i,K.copy(p.c).lerp(moy,.55).multiply(N).lerp(p.c,p.t.lit));
 P.forEach((p,i)=>{met(p,i);teinte(p,i);p.l=p.t.lit;p.o=p.t.o||0;p.u=p.t.up});
 return{n:P.length,ro,g:lo.g,dans:(x,z,m=0)=>ro.some(q=>H(q.x-x,q.z-z)<q.r+m),step(){for(let i=0;i<P.length;i++){const p=P[i],t=p.t;if(t.lit!==p.l){p.l=t.lit;teinte(p,i)}const o=t.o||0;if(o!==p.o||t.up!==p.u){p.o=o;p.u=t.up;met(p,i)}}}}}
