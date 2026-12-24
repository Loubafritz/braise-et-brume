// La salle de bal du château de Mélusine : un rayon de lune, des prismes à tourner, un cristal à remplir.
import * as T from 'three';
import {mat,glow,bloc,add,souder,grain,halo} from './models.js';
import {tour,PAL} from './chateau.js';
const S=Math.sin,C=Math.cos,PI4=Math.PI/4,G=4.4,PX=[0,1,1,1,0,-1,-1,-1],PZ=[1,1,0,-1,-1,-1,0,1];
// Murs de la salle : hauts au fond, bas devant la caméra (vx,vz = direction de la caméra).
export function salle(L,b,vx,vz){const g=new T.Group(),c=PAL(),R=16.6,n=30,so=new T.Group();grain(.5);for(let i=0;i<n;i++){const a=i*6.2832/n,x=S(a)*R,z=C(a)*R,av=S(a)*vx+C(a)*vz,q=new T.Group();q.position.set(x,0,z);q.rotation.y=a+Math.PI;so.add(q);bloc(q,0,-2,0,3.7,3,1.7,i%2?c.p2:c.p);bloc(q,0,-.42,.1,3.7,.4,1.9,c.t);
  if(av>.12){for(const k of[-1,0,1])bloc(q,k*1.15,.1,0,.6,.75,.6,k?c.p:c.p3);bloc(q,0,.55,0,3.7,.24,.8,c.or);continue}
  bloc(q,0,2.6,-.2,3.7,5.8,.8,i%2?c.p:c.p2);bloc(q,0,.45,.3,3.7,1.1,.4,c.p2);bloc(q,0,1.1,.36,3.7,.2,.5,c.or);bloc(q,0,5.4,0,3.7,.4,1.2,c.p3);for(const k of[-1,1])bloc(q,k*.92,5.95,0,.9,.7,.9,c.p);
  if(i%3===0){bloc(q,0,2.7,.24,1.5,2.7,.14,c.or);bloc(q,0,2.7,.32,1.16,2.36,.1,c.fe,false);bloc(q,0,2.7,.4,.12,2.4,.08,c.or);bloc(q,0,2.9,.4,1.2,.12,.08,c.or)}
  else if(i%3===1){bloc(q,0,3.3,.26,1.25,2.9,.1,c.v);bloc(q,0,1.75,.27,.6,.5,.1,c.v);bloc(q,0,4.8,.3,1.6,.2,.2,c.or);bloc(q,0,3.4,.34,.5,.5,.06,c.or);bloc(q,0,3.4,.38,.24,.24,.06,c.p3)}
  else{bloc(q,0,2.6,.3,1.1,4.4,.12,c.eau);for(const k of[-.32,.05,.36])bloc(q,k,2.6,.38,.16,4.3,.08,c.eau2);bloc(q,0,4.9,.42,1.5,.4,.6,c.or)}}
 for(const k of[-1,0,1]){const a=Math.atan2(-vx,-vz)+k*.95;tour(so,c,S(a)*(R+1.6),C(a)*(R+1.6),1.7,-2,k?8.4:10,5,[.7])}
 // Balcon de Mélusine, au fond
 const ba=Math.round(Math.atan2(-vx,-vz)/.20944)*.20944,q=new T.Group();q.position.set(S(ba)*15.5,0,C(ba)*15.5);q.rotation.y=ba+Math.PI;so.add(q);bloc(q,0,-.6,-.2,1.6,5,1.4,c.p2);bloc(q,0,2,0,4.6,.5,3,c.p3);bloc(q,0,1.7,0,3.4,.4,2.3,c.or);for(let i=-2;i<=2;i++)bloc(q,i*1.05,2.6,1.35,.3,.75,.3,c.p);bloc(q,0,3.02,1.35,4.7,.18,.42,c.or);for(const k of[-1,1]){bloc(q,k*2.15,2.7,0,.3,.9,2.7,c.p);bloc(q,k*2.15,3.4,1.3,.46,.5,.46,c.fe,false);bloc(q,k*2.15,3.75,1.3,.62,.16,.62,c.or)}bloc(q,0,1.3,1.42,1.5,1.5,.12,c.v);bloc(q,0,1.3,1.5,.5,.5,.08,c.or);
 souder(so);g.add(so);grain(.16);g.position.set(b.x,0,b.z);L.g.add(g);return{g,x:b.x+S(ba)*15.3,y:2.25,z:b.z+C(ba)*15.3,a:ba+Math.PI}}
const libre=(i,j)=>Math.hypot(i,j)*G<=10.4;
// Tirage d'une énigme : un chemin en huit directions du hublot au cristal, passant par n prismes ; `faux` prismes inutiles.
export function tirage(n,faux,rnd){const N=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(libre(i,j))N.push([i,j]);const bord=N.filter(([i,j])=>Math.hypot(i,j)>=2),k=([i,j])=>i+','+j;
 for(let e=0;e<4000;e++){const ch=[bord[Math.floor(rnd()*bord.length)]],di=[];let ok=1;const pris=new Set([k(ch[0])]);for(let s=0;s<=n;s++){let mis=0;for(let t=0;t<14&&!mis;t++){const d=Math.floor(rnd()*8),l=1+Math.floor(rnd()*3),[i,j]=ch.at(-1),q=[i+PX[d]*l,j+PZ[d]*l];if(!libre(...q)||di.length&&(d-di.at(-1)+8)%8===4)continue;let bon=1;for(let u=1;u<=l;u++){const m=[i+PX[d]*u,j+PZ[d]*u];if(!libre(...m)||pris.has(k(m))){bon=0;break}}if(!bon)continue;for(let u=1;u<=l;u++)pris.add(k([i+PX[d]*u,j+PZ[d]*u]));ch.push(q);di.push(d);mis=1}if(!mis){ok=0;break}}
  if(!ok||di.every(d=>d===di[0]))continue;const fx=N.filter(q=>!pris.has(k(q)));for(let i=fx.length;--i>0;){const j=Math.floor(rnd()*(i+1));[fx[i],fx[j]]=[fx[j],fx[i]]}if(fx.length<faux)continue;
  const pr=ch.slice(1,-1).map((q,i)=>({q,sol:di[i+1]})).concat(fx.slice(0,faux).map(q=>({q,sol:-1})));for(const p of pr)p.k=(p.sol<0?Math.floor(rnd()*8):p.sol+2+Math.floor(rnd()*5))%8;return{src:ch[0],d0:di[0],fin:ch.at(-1),pr}}return null}
const EF=glow(0x8fe8ff);
function prisme(){const g=new T.Group(),c=PAL(),so=new T.Group(),t=new T.Group();grain(.2);add(so,'cyl',c.p2,0,.2,0,.62,.4,.62);add(so,'cyl',c.or,0,.45,0,.5,.14,.5);souder(so);
 bloc(t,0,1.15,0,.34,.95,.34,c.p3);for(const k of[-1,1]){bloc(t,k*.34,1.15,.05,.16,1.15,.5,c.or);bloc(t,k*.2,1.15,.34,.2,.72,.16,c.t2)}bloc(t,0,1.82,0,.84,.16,.5,c.or);bloc(t,0,.6,0,.84,.16,.5,c.or);bloc(t,0,.56,.62,.24,.12,.8,EF,false);bloc(t,0,.56,1,.62,.12,.18,EF,false);bloc(t,0,.56,1.17,.38,.12,.18,EF,false);bloc(t,0,.56,1.33,.16,.12,.16,EF,false);souder(t);
 const v=bloc(t,0,1.15,.16,.4,.66,.3,glow(0x5f7f96),false);g.add(so,t);return{g,t,v}}
const EO=glow(0x5f7f96),EA=glow(0xeafcff),EC=glow(0xffe9a8);
// `op` : G = pas de la grille, R = portée du rayon, vit = secondes pour remplir le cristal, dort = visible mais éteint tant que `al` vaut 0.
export function manche(L,b,base,e,{G:G1=G,R:RA=15.6,vit=5,dort=0}={}){const g=new T.Group(),c=PAL();g.position.set(b.x,0,b.z);L.g.add(g);const pos=([i,j])=>{const x=i*G1,z=j*G1;return[x*C(base)+z*S(base),-x*S(base)+z*C(base)]};
 const mk=q=>{const[x,z]=pos(q);return{x,z,wx:b.x+x,wz:b.z+z}},obs=[];
 const pr=e.pr.map(p=>{const o={...mk(p.q),...prisme(),k:p.k,sol:p.sol,a:base+p.k*PI4,on:0};o.g.position.set(o.x,0,o.z);g.add(o.g);const ob={x:o.wx,z:o.wz,r:.55};L.obs.push(ob);obs.push(ob);return o});
 // Hublot de lune : l'arche d'où part le rayon
 const s=mk(e.src),sg=new T.Group();s.a=base+e.d0*PI4;grain(.2);add(sg,'cyl',c.p2,0,.2,0,.9,.4,.9);for(const k of[-1,1])bloc(sg,k*.72,1.1,0,.34,1.8,.5,c.p);for(let i=0;i<5;i++){const a=(i-2)*.62;bloc(sg,S(a)*.78,1.9+C(a)*.5,0,.44,.36,.56,i%2?c.or:c.p3).rotation.z=-a}bloc(sg,0,2.75,0,.3,.36,.3,c.or);bloc(sg,0,1.25,0,.95,1.1,.16,EA,false);souder(sg,1);sg.position.set(s.x,0,s.z);sg.rotation.y=s.a;g.add(sg);
 // Cristal : se remplit cube par cube (absent si `e.fin` est nul : le rayon sert alors d'arme)
 const SF=!e.fin,f=mk(e.fin||[0,0]),fg=new T.Group(),cu=[];add(fg,'cyl',c.p2,0,.2,0,1,.4,1);add(fg,'cyl',c.or,0,.46,0,.8,.16,.8);souder(fg);for(let i=0;i<8;i++){const w=[.8,.94,1.02,.96,.84,.66,.46,.24][i],o=bloc(fg,0,.75+i*.32,0,w,.33,w,EO,false);o.rotation.y=.785;cu.push(o)}fg.position.set(f.x,0,f.z);g.add(fg);const fh=halo(0xffe0a0,7,0);fh.position.set(f.x,1.8,f.z);g.add(fh);fg.visible=fh.visible=!SF;for(const[o,r]of SF?[[s,.85]]:[[s,.85],[f,.85]]){const ob={x:o.wx,z:o.wz,r};L.obs.push(ob);obs.push(ob)}
 const N=12,geo=new T.BoxGeometry(1,1,1),ray=new T.InstancedMesh(geo,glow(0xf2fdff),N),lu=new T.InstancedMesh(geo,new T.MeshBasicMaterial({color:0x7fdcff,transparent:true,opacity:.26,depthWrite:false,blending:T.AdditiveBlending}),N),M=new T.Matrix4(),Q=new T.Quaternion(),P=new T.Vector3(),Sc=new T.Vector3(),U=new T.Vector3(0,1,0);for(const m of[ray,lu]){m.frustumCulled=false;m.count=0;g.add(m)}
 const NV=pr.length*6,vi=new T.InstancedMesh(geo,new T.MeshBasicMaterial({color:0xbdf0ff,transparent:true,opacity:.5,depthWrite:false}),NV);vi.frustumCulled=false;g.add(vi);
 const o={g,pr,s,f,charge:0,segs:[],touche:false,al:0,
  // Trajet du rayon, d'après les angles affichés : il balaie la salle pendant qu'un prisme tourne.
  trace(){const l=[],vus=new Set;let x=s.x,z=s.z,a=s.a,t=false;for(const p of pr)p.on=0;for(let i=0;i<N;i++){const dx=S(a),dz=C(a);let m=null,md=1e9,fin=0;for(const p of SF?pr:[...pr,f]){const u=(p.x-x)*dx+(p.z-z)*dz,w=Math.abs((p.x-x)*dz-(p.z-z)*dx);if(u>.6&&w<.34&&u<md){md=u;m=p;fin=p===f}}if(!m){const q=x*dx+z*dz,r=RA,d=-q+Math.sqrt(Math.max(0,q*q-(x*x+z*z-r*r)));l.push([x,z,x+dx*d,z+dz*d]);break}l.push([x,z,m.x,m.z]);if(fin){t=true;break}m.on=1;if(vus.has(m))break;vus.add(m);x=m.x;z=m.z;a=m.a}o.segs=l;o.touche=t;return t},
  // Distance d'un point du monde au rayon
  pres(X,Z){X-=b.x;Z-=b.z;let d=1e9;for(const[x,z,u,v]of o.segs){const dx=u-x,dz=v-z,k=Math.max(0,Math.min(1,((X-x)*dx+(Z-z)*dz)/(dx*dx+dz*dz||1)));d=Math.min(d,Math.hypot(X-x-dx*k,Z-z-dz*k))}return d},
  tourne(p){p.k=(p.k+1)%8;p.but=(p.but??p.a)+PI4},
  step(dt){for(const p of pr)if(p.but!==undefined){const d=p.but-p.a;if(Math.abs(d)<.01){p.a=p.but}else p.a+=Math.sign(d)*Math.min(Math.abs(d),dt*4.2)}o.al=Math.min(1,o.al+dt*1.1);o.trace();o.charge=Math.max(0,Math.min(1,o.charge+(o.touche&&o.al>=1?dt/vit:o.charge<1?-dt/9:0)))},
  draw(t){g.scale.y=dort?1:Math.max(.01,o.fini?1:Math.min(1,o.al*1.3));for(const p of pr){p.t.rotation.y=p.a;p.v.material=p.on&&o.al>=1?EA:EO}const n=o.al>=1?o.segs.length:0;o.segs.slice(0,n).forEach(([x,z,u,v],i)=>{const l=Math.hypot(u-x,v-z);Q.setFromAxisAngle(U,Math.atan2(u-x,v-z));P.set((x+u)/2,1.2,(z+v)/2);const w=.17+.03*S(t*9+i);ray.setMatrixAt(i,M.compose(P,Q,Sc.set(w,w,l)));lu.setMatrixAt(i,M.compose(P,Q,Sc.set(w*3.6,w*3.6,l)))});ray.count=lu.count=n;ray.instanceMatrix.needsUpdate=lu.instanceMatrix.needsUpdate=true;pr.forEach((p,j)=>{Q.setFromAxisAngle(U,p.a);for(let i=0;i<6;i++){const d=1.75+((i+t*.9)%6)*.52,k=p.on||o.fini?0:.17*S(Math.min(1,(d-1.75)/3.12)*3.14);vi.setMatrixAt(j*6+i,M.compose(P.set(p.x+S(p.a)*d,.62,p.z+C(p.a)*d),Q,Sc.set(k,k*.6,k*1.6)))}});vi.instanceMatrix.needsUpdate=true;cu.forEach((q,i)=>{const on=o.charge*8>i+.02||o.charge>=1;q.material=on?EC:EO;q.position.y=.75+i*.32+(on?S(t*3+i)*.03:0)});fh.material.opacity=.1+.5*o.charge},
  fin(){g.removeFromParent();for(const q of obs){const i=L.obs.indexOf(q);if(i>=0)L.obs.splice(i,1)}}};o.trace();return o}
// Cristal de lune d'une île : hublot, deux prismes et cristal glissés entre les décors de la salle `o` (angles de 45°, longueurs libres). Positions en mètres (G = 1).
export function loge(L,o,rnd,gene){const sd=(x,z,a,b,c,d)=>{const u=c-a,v=d-b,k=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return Math.hypot(x-a-u*k,z-b-v*k)},r2=v=>Math.round(v*100)/100,
  ob=L.obs.filter(q=>Math.hypot(q.x-o.x,q.z-o.z)<o.r+3),ge=gene.filter(q=>Math.hypot(q.x-o.x,q.z-o.z)<o.r+3),sg=L.segs.filter(s=>sd(o.x,o.z,...s)<o.r),
  bon=(x,z)=>{const X=o.x+x,Z=o.z+z;return L.ok(X,Z,.9)&&!sg.some(s=>sd(X,Z,...s)<1.75)&&!ob.some(q=>Math.hypot(q.x-X,q.z-Z)<q.r+.95)&&!ge.some(q=>Math.hypot(q.x-X,q.z-Z)<1.9)},
  // `base` est repris tel quel par `manche` : ici, coordonnées déjà tournées vers le monde
  tour=(q,b)=>[r2(q[0]*C(b)-q[1]*S(b)),r2(q[0]*S(b)+q[1]*C(b))];
 for(let t=0;t<1400;t++){const base=r2(rnd()*6.28),P=[],D=[];const a=rnd()*6.283,d=o.r*(.35+rnd()*.6);let x=S(a)*d,z=C(a)*d;if(!bon(x,z))continue;P.push([x,z]);
  for(let k=0;k<3;k++){let ok=0;for(let u=0;u<9&&!ok;u++){const h=Math.floor(rnd()*8),l=2.5+rnd()*5.5,X=x+S(base+h*PI4)*l,Z=z+C(base+h*PI4)*l;if(D.length&&(h===D.at(-1)||(h-D.at(-1)+8)%8===4)||!bon(X,Z)||P.some(p=>Math.hypot(p[0]-X,p[1]-Z)<2.3)||P.slice(0,-1).some(p=>sd(p[0],p[1],x,z,X,Z)<.8)||P.some((p,i)=>i&&sd(X,Z,...P[i-1],...p)<.8)||ob.some(q=>sd(q.x-o.x,q.z-o.z,x,z,X,Z)<q.r+.12))continue;P.push([X,Z]);D.push(h);x=X;z=Z;ok=1}if(!ok)break}
  if(P.length<4)continue;const w=P.map(q=>tour(q,base)),pr=[1,2].map(i=>({q:w[i],sol:D[i],k:(D[i]+2+Math.floor(rnd()*5))%8}));return{e:{src:w[0],d0:D[0],fin:w[3],pr},base,G:1}}return null}
