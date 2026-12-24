// Reliefs : gradins de blocs derrière les salles, du côté opposé à la caméra. Hors du terrain (jamais sur une tuile), même forme chez l'hôte et l'invité (tout vient de L.seed).
import * as T from 'three';
import {lots} from './lots.js';
import {bloc,mat,glow,halo,souder} from './models.js';
import {pixeler} from './pixels.js';
import {ZONES} from './data.js';
// Minerai par île : [cœur, éclat]
const MI=[[0x4fd8a0,0xd8ffe8],[0x58c8e0,0xe6fcff],[0x9a8cff,0xf0eaff],[0xffd24a,0xfff6c8],[0xe8c840,0xfff3b0],[0x6ab8ff,0xeaf6ff]];
const C=1.5,K=(q,r)=>q+','+r;
// Buissons par île : [feuilles, fleurs, lueur ?]
const BU=[[0x2f9a58,0xff7fa8],[0xf2d9d4,0xffa25a],[0x6a5fd6,0xffd35c],[0xd9a748,0xff6a4e],[0xb5622c,0xffd27a],[0xe8f3ff,0x9fd8ff]];
// Lampion sauvage : un fruit de lumière sur sa tige, perché au bord d'une falaise.
function lampion(){const g=new T.Group(),p=new T.Group(),v=mat(0x4f7a3a),v2=mat(0x6b9a48),b=mat(0x7a5236),a=glow(0xffb43c),a2=glow(0xffe08a);
 for(const[x,z]of[[-.22,.05],[.2,.16],[.05,-.22]])bloc(p,x,.09,z,.26,.18,.26,v);bloc(p,0,.34,0,.12,.6,.12,b);bloc(p,.12,.5,0,.2,.08,.12,v2);souder(p,1);g.add(p);
 const f=new T.Group();bloc(f,0,0,0,.52,.5,.52,a,false);bloc(f,0,.02,0,.4,.6,.4,a2,false);for(const[x,z]of[[1,0],[-1,0],[0,1],[0,-1]])bloc(f,x*.27,0,z*.27,.12,.3,.12,a2,false);bloc(f,0,.36,0,.36,.12,.36,v);bloc(f,0,.45,0,.14,.12,.14,b);
 const h=halo(0xffc25a,2.3,.5);f.add(h);f.position.y=.86;g.add(f);
 return{g,f,h,anime(t,k,calme){f.rotation.z=calme?0:Math.sin(t*1.9+k)*.1;f.position.y=.86+(calme?0:Math.sin(t*1.4+k)*.03);h.material.opacity=.42+.1*Math.sin(t*2.6+k)},tombe(){f.visible=false}}}
export function reliefs(L,zi,Z,grand){
 if(L.hub||!L.list.length)return null;const T0=new Map(L.list.map(t=>[K(t.q,t.r),t])),last=L.rooms.length-1;
 const h=(q,r,k)=>{const v=Math.sin(q*127.1+r*311.7+k*74.7+(L.seed%977)*.37)*43758.5453;return v-Math.floor(v)},H=new Map;
 // Une case convient si une salle est devant elle (vers la caméra) et si rien ne se trouve derrière, là où elle le cacherait.
 const pres=(q,r,n,f)=>{for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){const t=T0.get(K(q+a,r+b));if(t&&f(t))return true}return false};
 for(const t of L.list){if(t.room<0||t.hidden)continue;for(const[a,b]of[[0,-1],[-1,0],[-1,-1]])for(let k=1;k<=4;k++){const q=t.q+a*k,r=t.r+b*k,id=K(q,r);if(T0.has(id))break;const o=H.get(id);if(o&&o.k<=k)continue;H.set(id,{q,r,k,t})}}
 for(const[id,o]of H){const{q,r}=o,x=q*C,z=r*C,S=o.t.room;
  let ok=!pres(q,r,1,t=>t.room!==S)&&!L.monu?.liste?.some(m=>Math.hypot(m.x-x,m.z-z)<8.5);
  let lib=0;while(ok&&lib<5){const k=lib+1;if(T0.has(K(q,r-k))||T0.has(K(q-k,r-k))||T0.has(K(q-k,r))||T0.has(K(q-k,r-k-1)))break;lib=k}if(lib<2)ok=false;o.lib=lib;// place libre derrière : elle borne la hauteur
  if(!ok)H.delete(id)}
 // bouquets : le relief ne fait pas un mur continu, il respire
 const px=L.seed%83,pierre=new T.Color(Z.dead).lerp(new T.Color(0xd8cdb8),.6);for(const[id,o]of H){if(o.t.room===last){o.ar=1;o.n=0;continue}const n=Math.sin(o.q*.42+px)+Math.cos(o.r*.37-px)+.6*Math.sin((o.q-o.r)*.8+px);if(n<-.95||o.k===4&&n<.5)H.delete(id);else o.n=n}
 // rien de détaché de l'île : on garde ce qui touche une salle, par groupes d'au moins cinq cases
 const vu=new Set;for(const[id,o]of[...H]){if(vu.has(id))continue;const G=[],p=[o];vu.add(id);let au=0;while(p.length){const e=p.pop();G.push(e);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=K(e.q+a,e.r+b),f=H.get(k);if(T0.get(k)?.room>=0)au++;if(f&&!vu.has(k)){vu.add(k);p.push(f)}}}if(G.length<5||au<2)for(const e of G)H.delete(K(e.q,e.r))}
 const l=[...H.values()].map(o=>({...o,x:o.q*C,z:o.r*C,y:o.ar?Math.min(o.lib*.85,.25+o.k*.65):Math.min(o.lib*.85,Math.max(.5,Math.round((o.k*.66+o.n*.42+h(o.q,o.r,1)*.9-.1)/.5)*.5))}));if(l.length<4)return null;
 // Filons : quatre au plus, un par salle, sur une face droite au premier rang ; le premier est riche.
 const FI=[];for(const o of l.filter(o=>o.k===1&&!o.ar&&o.t.room>0&&o.lib*.85>=1.6&&(o.q===o.t.q||o.r===o.t.r)).sort((a,b)=>h(a.q,a.r,31)-h(b.q,b.r,31))){if(FI.length>=4)break;const fx=(o.x+o.t.q*C)/2,fz=(o.z+o.t.r*C)/2;if(FI.some(p=>p.o.t.room===o.t.room)||[...L.obs,...L.lamps.map(p=>({x:p.x,z:p.z,r:.8}))].some(p=>Math.hypot(p.x-fx,p.z-fz)<p.r+1.5))continue;o.y=Math.max(o.y,1.6);o.fi=1;FI.push({o,t:o.t,x:fx,z:fz,ux:o.t.q-o.q,uz:o.t.r-o.r,hp:3,riche:!FI.length,c:[]})}
 const g=new T.Group(),st=zi>5?2:zi,box=new T.BoxGeometry(1,1,1),M=new T.Matrix4(),c=new T.Color(),c2=new T.Color(),side=new T.Color(Z.side).lerp(new T.Color(Z.dead),.55),P=l.map(o=>({x:o.x,z:o.z}));
 // buissons : trois à cinq cubes par touffe, sur les gradins du fond
 const B=[];l.forEach((o,i)=>{if(o.ar||h(o.q,o.r,2)>.42)return;const n=3+Math.floor(h(o.q,o.r,3)*3);for(let k=0;k<n;k++){const a=k*2.4+o.q,s=k?.34+.22*h(o.q,o.r,k+4):.72,d=k?.42:0;B.push({x:o.x+Math.sin(a)*d,z:o.z+Math.cos(a)*d,y:o.y+s*.42+(k%2?.0:.12),s,i,f:k===n-1})}});
 // un seul lot pour tout : flancs (0…n), dessus (n…2n), buissons (2n…), soit trois fois moins d'appels de dessin
 const N=l.length,tout=lots(box,pixeler(new T.MeshLambertMaterial({color:0xeeeeee}),st),[...P,...P,...B],{marge:5,taille:20}),[cb,cf]=(BU[zi]||BU[0]).map(v=>new T.Color(v)),par=new Map;
 const teint=i=>{const o=l[i],t=o.t,v=.93+.14*h(o.q,o.r,9);L.couleur(t,c);if(o.ar)c.lerp(pierre,.45).multiplyScalar(o.k%2?.92:1.08);tout.setColorAt(N+i,c2.copy(c).multiplyScalar(v*(1+.04*o.k)));tout.setColorAt(i,c2.copy(side).multiplyScalar((.72+.5*t.lit)*v));for(const j of o.b||[]){const b=B[j];tout.setColorAt(2*N+j,c2.copy(b.f?cf:cb).multiplyScalar((.42+.58*t.lit)*(.9+.2*h(o.q,j,5))))}};
 B.forEach((b,j)=>(l[b.i].b||=[]).push(j));
 l.forEach((o,i)=>{const e=.32,b=-2.6;M.makeScale(C*.985,o.y-e-b,C*.985).setPosition(o.x,(o.y-e+b)/2,o.z);tout.setMatrixAt(i,M);M.makeScale(C,e,C).setPosition(o.x,o.y-e/2,o.z);tout.setMatrixAt(N+i,M);const a=par.get(o.t);a?a.push(i):par.set(o.t,[i])});
 B.forEach((b,j)=>{M.makeScale(b.s,b.s*.9,b.s).setPosition(b.x,b.y,b.z);tout.setMatrixAt(2*N+j,M)});
 l.forEach((_,i)=>teint(i));g.add(tout.g);if(grand)tout.g.traverse(o=>{if(o.isMesh)o.castShadow=true});
 // Quatre lampions au plus, un par salle, au premier rang et bien visibles
 const lamp=[],cand=l.filter(o=>o.k===1&&o.y<=2&&o.t.room>0&&!o.ar&&!o.fi).sort((a,b)=>h(a.q,a.r,21)-h(b.q,b.r,21));for(const o of cand){if(lamp.length>=4)break;if(lamp.some(p=>p.t.room===o.t.room)||L.lamps.some(p=>Math.hypot(p.x-o.x,p.z-o.z)<3)||L.obs.some(p=>Math.hypot(p.x-o.x,p.z-o.z)<p.r+1.8))continue;const m=lampion();m.g.position.set(o.x,o.y,o.z);g.add(m.g);lamp.push({x:o.x,z:o.z,y:o.y,t:o.t,m,on:1})}
 // Corps des filons : deux lots pour toute l'île (gangue, minerai). Couronne `n` : les bords tombent au premier coup, le cœur au dernier.
 let fr=null,fm=null;const mi=MI[zi]||MI[2],roche=new T.Color(Z.side).lerp(new T.Color(0xb8ad9c),.55);
 if(FI.length){const R=[],O=[];FI.forEach((f,k)=>{for(let i=-2;i<=2;i++)for(let j=0;j<5;j++){if(Math.abs(i)===2&&(j===0&&h(k,i,40)<.5||j===4))continue;const a=h(f.o.q+i*7,f.o.r+j*13,41),b=h(f.o.q+i*5,f.o.r+j*3,42),n=Math.max(Math.abs(i),Math.abs(j-2)),or=n===0||a>.52,p=.1+.22*b+(2-n)*.05,w=i*.29,q={f,n,k,or,x:f.x+f.ux*p*.5+f.uz*w,z:f.z+f.uz*p*.5+f.ux*w,y:.16+j*.29,s:.3,p,v:.8+.4*b,cl:a>.9};f.c.push(q);q.i=(or?O:R).push(q)-1}
   const d={f,n:-1,x:f.x+f.ux*.012,z:f.z+f.uz*.012,y:.75,fond:1};d.i=R.push(d)-1});
  const pose=(m,q,on)=>{if(q.fond)M.makeScale(q.f.uz?1.02:.05,1.2,q.f.uz?.05:1.02);else M.makeScale(q.f.uz?q.s:q.p+.1,q.s,q.f.uz?q.p+.1:q.s);if(!on)M.makeScale(0,0,0);M.setPosition(q.x,q.y,q.z);m.setMatrixAt(q.i,M);m.instanceMatrix.needsUpdate=true};
  fr=new T.InstancedMesh(box,pixeler(new T.MeshLambertMaterial({color:0xffffff}),st),R.length);fm=new T.InstancedMesh(box,new T.MeshBasicMaterial({color:0xffffff}),Math.max(1,O.length));
  const tf=f=>{for(const q of[...f.c,R.find(d=>d.fond&&d.f===f)])if(!q.or){fr.setColorAt(q.i,q.fond?c.set(0x241c26):c.copy(roche).multiplyScalar(q.v*(.42+.58*f.t.lit)));q.rgb=[c.r,c.g,c.b]}fr.instanceColor.needsUpdate=true};
  for(const q of R)pose(fr,q,1);for(const q of O){pose(fm,q,1);fm.setColorAt(q.i,c.set(mi[q.cl?1:0]).multiplyScalar(q.cl?1:q.v));q.rgb=[c.r,c.g,c.b]}
  for(const f of FI){tf(f);f.h=halo(mi[0],f.riche?3.4:2.4,.4);f.h.position.set(f.x+f.ux*.5,.8,f.z+f.uz*.5);g.add(f.h);
   // passe à `hp` et rend les cubes tombés
   f.va=hp=>{const t=f.c.filter(q=>q.n>=hp&&q.n<f.hp);f.hp=hp;for(const q of t)pose(q.or?fm:fr,q,0);if(!hp)f.h.visible=false;return t}}
  g.add(fr,fm);const t1=L.teint;L.teint=t=>{t1?.(t);for(const f of FI)if(f.t===t)tf(f)}}
 // Amphithéâtre du gardien : une lanterne une case sur trois, éteinte jusqu'à la victoire
 const lan=l.filter(o=>o.ar&&(o.k===2||o.k===4)&&(o.q+o.r)%3===0),lm=lan.length?new T.InstancedMesh(box,new T.MeshLambertMaterial({color:0xffffff}),lan.length*2):null,lv=lan.length?new T.InstancedMesh(box,new T.MeshBasicMaterial({color:0x3a3550}),lan.length):null;
 if(lm){lan.forEach((o,i)=>{M.makeScale(.42,.16,.42).setPosition(o.x,o.y+.08,o.z);lm.setMatrixAt(i*2,M);lm.setColorAt(i*2,c.set(0x6a5a4c));M.makeScale(.46,.12,.46).setPosition(o.x,o.y+.66,o.z);lm.setMatrixAt(i*2+1,M);lm.setColorAt(i*2+1,c.set(0x8a6a3c));M.makeScale(.32,.46,.32).setPosition(o.x,o.y+.38,o.z);lv.setMatrixAt(i,M);lv.setColorAt(i,c.set(0xffffff))});g.add(lm,lv)}
 let fete=0;
 L.g.add(g);const t0=L.teint;L.teint=t=>{t0?.(t);par.get(t)?.forEach(teint)};
 // On ne saute pas dans la roche.
 const roc=(x,z)=>H.has(K(Math.round(x/C),Math.round(z/C))),mv=L.move;L.move=function(o,dx,dz,q,fly){const x=o.x,z=o.z,r=mv.call(this,o,dx,dz,q,fly);if(roc(o.x,o.z)&&!roc(x,z)){if(!roc(o.x,z))o.z=z;else if(!roc(x,o.z))o.x=x;else{o.x=x;o.z=z}}return r};
 const hy=new Map(l.map(o=>[K(o.q,o.r),o.y]));
 return{fete(dt,on){if(!lv||!on||fete>2.2)return;fete+=dt;lv.material.color.set(0xffffff);lan.forEach((o,i)=>lv.setColorAt(i,c.set(fete>i/lan.length*1.8?0xffd070:0x3a3550)));lv.instanceColor.needsUpdate=true},ar:l.filter(o=>o.ar).length,n:l.length,b:B.length,roc,g,lamp,fil:FI,mi,haut:(x,z)=>hy.get(K(Math.round(x/C),Math.round(z/C)))||0}}
