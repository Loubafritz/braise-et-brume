// Portiques des ponts (visuel, sans collision) : une arche à l'entrée de chaque pont, propre à l'île ; ses lumières s'allument avec le lampadaire de la salle.
// Les pieds sont accrochés au flanc du pont, hors du passage. Jamais de `rnd` : tout vient de L et de Math.random.
import * as T from 'three';
import {pixeler} from './pixels.js';
const G=new T.BoxGeometry(1,1,1),W=2.95,PI=Math.PI,R=Math.random,pick=l=>l[Math.floor(R()*l.length)];
// b(x,y,z,w,h,d,couleur,rotation z) : pierre ou bois ; v(...) : verre ; f(...) : lumière ; m(x,y,c,[couleurs]) : moulinet.
const arc=(H,n,fn)=>{for(let i=0;i<=n;i++){const t=PI*i/n;fn(Math.cos(t)*W,1.1+Math.sin(t)*H,t,i,Math.atan2(Math.cos(t)*H,-Math.sin(t)*W))}};
const pied=(b,c,c2,w=.34,h=1.3)=>{for(const s of[-1,1]){b(s*W,h/2-.6,0,w,h+1.2,w,c);b(s*W,-1.1,0,w*1.7,.3,w*1.7,c2);b(s*(W-.3),-.25,0,.7,.2,w*.8,c2);b(s*W,h+.02,0,w*1.5,.18,w*1.5,c2)}};
const STY=[
 {f:0xffe6a0,g(b,v,f){const fe=0x4f9a92,fe2=0x86c8bc,or=0xd9b45a,fe3=[0x4f9a52,0x6cc05a,0x3f8648],fl=[0xf6c8dc,0xd9b4f0,0xffffff,0xc79ae8];
  for(const z of[-.55,.55]){for(const s of[-1,1]){b(s*W,.05,z,.2,2.4,.2,fe);b(s*W,-1.05,z,.36,.26,.36,fe2)}arc(2.7,20,(x,y,t,i,a)=>b(x,y,z,.5,.16,.16,i%5?fe:fe2,a))}
  arc(2.7,10,(x,y,t,i,a)=>{b(x,y,0,.14,.14,1.2,i%5?fe2:or)});arc(2.7,20,(x,y,t,i,a)=>{if(i%2)v(x,y,0,.44,.05,.92,0xbff6ea,a)});
  b(0,3.98,0,.34,.3,1.3,or);b(0,4.24,0,.2,.26,.2,or);
  arc(2.78,34,(x,y,t,i)=>{for(let k=0;k<2;k++)if(R()<.6)b(x+(R()-.5)*.3,y+.1+R()*.16,(R()-.5)*1.3,.24+R()*.16,.16,.24+R()*.16,R()<.42?pick(fl):pick(fe3))});
  for(let k=0;k<17;k++){const t=.25+R()*2.64,x=Math.cos(t)*W,y=1.1+Math.sin(t)*2.7,z=(R()-.5)*1.15,n=2+Math.floor(R()*3)+(Math.abs(x)>1.6?1:0),c=pick(fl);for(let i=0;i<n;i++)b(x,y-.12-i*.17,z,.22-i*.03,.17,.22-i*.03,i?c:pick(fe3))}
  for(const s of[-1,1])for(let i=0;i<8;i++)b(s*W+(R()-.5)*.3,-.7+i*.27,.55*(i%2?1:-1)+(R()-.5)*.2,.24,.2,.24,pick(fe3));
  for(const x of[-1.35,1.35]){b(x,3.2,0,.05,.34,.05,or);b(x,2.94,0,.3,.07,.3,or);f(x,2.78,0,.2,.26,.2);b(x,2.62,0,.26,.06,.26,or)}}},
 {f:0xffcf7a,g(b,v,f){const cu=0xc8784a,cu2=0x9a5230,vg=0x5fa892,or=0xe0b060,se=[0xffffff,0xf6e2e2,0xf0ccd2];pied(b,cu,cu2,.4);arc(2.3,22,(x,y,t,i,a)=>{b(x,y,0,.5,.36,.36,i%6===3?vg:cu,a);if(i%6===3)b(x,y,0,.2,.52,.52,cu2,a)});
  for(const s of[-1,1]){for(let i=0;i<7;i++){const h=.35+R()*.7;b(s*W+(R()-.5)*.7,h/2-.35,(R()-.5)*.8,.2+R()*.16,h,.2+R()*.16,pick(se),(R()-.5)*.5)}b(s*1.7,3.2,.32,.1,.1,.3,cu2);for(let k=0;k<8;k++){const a=k*.785;b(s*1.7+Math.cos(a)*.26,3.2+Math.sin(a)*.26,.46,.15,.15,.08,or)}b(s*1.7,3.2,.46,.12,.12,.12,cu2)}
  arc(2.05,16,(x,y,t,i)=>{if(i>1&&i<15){const h=.2+R()*.5;b(x,y-h/2+.05,(R()-.5)*.16,.15,h,.15,pick(se));if(h>.45)b(x,y-h-.02,0,.09,.14,.09,se[0])}});for(const x of[-.75,.75]){b(x,3.02,0,.05,.3,.05,cu2);f(x,2.74,0,.22,.28,.22);b(x,2.92,0,.3,.07,.3,cu2)}}},
 {f:0xffe9a0,g(b,v,f){const p=0x7a70c8,p2=0x9a90e0,p3=0xb8b0f0,or=0xe0b84e;pied(b,p,p2,.46);arc(2.6,15,(x,y,t,i,a)=>{b(x,y,0,.66,.42,.5,i%2?p:p2,a);if(i%3===0)b(x,y,0,.12,.52,.6,or,a)});arc(2.95,24,(x,y,t,i,a)=>{if(i%2)b(x*1.03,y-.02,0,.2,.1,.2,p3,a)});
  // grande étoile à la clé, petits astres suspendus
  for(const[x,y,w,h]of[[0,0,.34,1.1],[0,0,1.1,.34],[0,0,.62,.62]])f(x+0,4.05+y,.3,w,h,.14);b(0,4.05,.18,.9,.9,.12,or,.785);
  [[-1.9,.5,0],[-1.05,.8,1],[0,.5,2],[1.05,.95,1],[1.9,.4,0]].forEach(([x,l,k])=>{const y=1.1+Math.sqrt(1-(x/W)**2)*2.6-.2;b(x,y-l/2,0,.04,l,.04,or);if(k===1){f(x,y-l-.12,0,.26,.1,.1);f(x,y-l-.12,0,.1,.26,.1);f(x,y-l-.12,0,.17,.17,.12)}else if(k===2){for(const[a,e]of[[-.1,.14],[-.17,0],[-.1,-.14]])f(x+a,y-l-.2+e,0,.12,.14,.1);f(x,y-l+.02,0,.14,.1,.1);f(x,y-l-.42,0,.14,.1,.1)}else{b(x,y-l-.14,0,.28,.28,.28,0x9fc4f0);b(x,y-l-.14,0,.46,.06,.46,or,.3)}})}},
 {f:0xffe08a,g(b,v,f,m){const bo=0xa97b4e,bo2=0x7d5836,fer=0x5f6b78,D=[0x4f8cf0,0xffd24a,0x4fc08a,0xfff1cf,0x9a7bf0];pied(b,bo,fer,.34,2.9);for(const s of[-1,1]){b(s*W,3.15,0,.26,.7,.26,bo2);b(s*(W-.4),2.75,0,.9,.14,.16,bo2,-s*.7);m(s*W,3.65,.26,s>0?[D[0],D[3]]:[D[2],D[1]])}b(0,3.12,0,6.2,.24,.26,bo);b(0,3.3,0,6.4,.08,.36,bo2);for(let i=0;i<9;i++)b(-2.6+i*.65,3.12,.14,.07,.12,.04,fer);
  for(let i=0;i<13;i++){const u=i/12*2-1,x=u*2.7,y=2.9-(1-u*u)*.55,c=D[i%5];b(x,y,.2,.46,.05,.05,0xf6ecd8,u*.35);b(x,y-.12,.2,.34,.18,.05,c);b(x,y-.27,.2,.22,.13,.05,c);b(x,y-.38,.2,.1,.1,.05,c)}for(const x of[-1.4,0,1.4]){b(x,2.94,-.1,.05,.2,.05,fer);f(x,2.72,-.1,.24,.26,.24);b(x,2.88,-.1,.34,.07,.34,fer)}}},
 {f:0xffc85a,g(b,v,f){const br=[0x6b4526,0x7d5432,0x5a3a20],ci=0xf6e6bd,ci2=0xe0c48a,fe=[0xd8903a,0xe8b04a,0xb8662c];for(const s of[-1,1]){b(s*W,-.1,0,.5,2,.5,br[0]);for(let i=0;i<5;i++)b(s*W+(R()-.5)*.6,-.7+R()*.4,(R()-.5)*.7,.2,.7,.2,pick(br),(R()-.5)*.8)}arc(2.5,20,(x,y,t,i,a)=>{b(x,y+(R()-.5)*.08,(R()-.5)*.1,.56,.4-.12*Math.sin(t),.42-.1*Math.sin(t),pick(br),a);if(i%4===1)b(x*1.05,y+.3,(R()-.5)*.3,.12,.5,.12,pick(br),(R()-.5)*1.4)});
  for(let k=0;k<26;k++){const t=.2+R()*2.74;b(Math.cos(t)*W+(R()-.5)*.4,1.25+Math.sin(t)*2.5+R()*.3,(R()-.5)*.7,.26,.14,.26,pick(fe),(R()-.5))}
  for(const t of[.62,1.05,1.571,2.09,2.52]){const x=Math.cos(t)*W,y=1.3+Math.sin(t)*2.5,h=t===1.571?.62:.4;b(x,y+.02,0,.42,.1,.42,ci2);b(x,y+h/2,0,.24,h,.24,ci);b(x+.1,y+h*.3,.08,.1,h*.6,.1,ci);f(x,y+h+.13,0,.13,.22,.13);b(x-.14,y-.3,.1,.09,.34+R()*.3,.09,ci2)}}},
 {f:0xc8f0ff,g(b,v,f){const gl=[0xa8dcf6,0x8fcbee,0xc4eafc],n=0xffffff,n2=0xdcebfa,bo=0x7a5a48;for(const s of[-1,1]){for(let i=0;i<5;i++)b(s*W+(R()-.5)*.06,-.55+i*.42,0,.52,.42,.52,gl[i%3]);b(s*W,-.95,0,.8,.4,.8,n2);b(s*W,-.7,0,.62,.16,.62,n)}arc(2.5,15,(x,y,t,i,a)=>{b(x,y,0,.64,.46,.48,gl[i%3],a);if(t>.5&&t<2.64){b(x,y+.3,0,.62,.18,.6,n,a*.0+(a>PI/2?a-PI:a<-PI/2?a+PI:a));if(R()<.6)b(x,y+.42,(R()-.5)*.2,.36,.12,.36,n)}});
  arc(2.2,19,(x,y,t,i)=>{if(i>1&&i<18){const h=.22+R()*.55;b(x,y-h*.3,(R()-.5)*.2,.15,h*.6,.15,gl[2]);b(x,y-h*.75,(R()-.5)*.04,.09,h*.5,.09,n)}});
  // flocon de lumière à la clé
  for(const a of[0,1.047,2.094])f(0,4.15,.3,1.15,.12,.1,a);for(let k=0;k<6;k++){const a=k*1.047;f(Math.cos(a)*.42,4.15+Math.sin(a)*.42,.3,.24,.08,.08,a+1)}for(const x of[-1.5,1.5]){b(x,2.75,0,.05,.4,.05,bo);b(x,2.52,0,.3,.07,.3,bo);f(x,2.36,0,.2,.24,.2)}}}];
export function portiques(L,zi,vx,vz){const S=STY[zi]||STY[0],o=new T.Object3D(),k1=new T.Color(),l=[],di=[],last=L.rooms.length-1;
 L.segs.forEach((s,i)=>{const dx=s[2]-s[0],dz=s[3]-s[1],n=Math.hypot(dx,dz),ux=dx/n,uz=dz/n;let d=0,vu=0;/* début du pont : première dalle de pont après la salle de départ */for(d=1;d<n;d+=.25){const t=L.at(s[0]+ux*d,s[1]+uz*d);if(t&&t.room===-1){vu=1;break}}if(!vu)return;d+=.9;const x=s[0]+ux*d,z=s[1]+uz*d;if(l.some(q=>Math.hypot(q.x-x,q.z-z)<5))return;
  // pieds libres : rien d'autre qu'un bord de pont dessous
  const px=-uz,pz=ux,sol=[-1,1].map(k=>L.at(x+px*W*k,z+pz*W*k)),genant=[...L.obs,...L.lamps].some(q=>Math.hypot(q.x-x,q.z-z)<1.6+(q.r||0)||[-1,1].some(k=>Math.hypot(q.x-x-px*W*k,q.z-z-pz*W*k)<.5+(q.r||0)));if(genant||sol.some(t=>t&&t.room>=0&&t.room!==undefined&&false))return;
  const g=new T.Group(),B=[],V=[],F=[],M=[],push=a=>(...q)=>a.push(q);S.g(push(B),push(V),push(F),push(M));const mk=(a,mat)=>{const m=new T.InstancedMesh(G,mat,a.length);a.forEach(([x,y,z,w,h,p,c,r=0],i)=>{o.position.set(x,y,z);o.rotation.set(0,0,r);o.scale.set(w,h,p);o.updateMatrix();m.setMatrixAt(i,o.matrix);if(c!==undefined&&a!==F)m.setColorAt(i,k1.set(c).multiplyScalar(.9+R()*.18))});m.computeBoundingSphere();di.push(m,mat);g.add(m);return m};
  // les barres du feu gardent leur rotation (7e valeur)
  for(const q of F)if(q.length===7)q.splice(6,0,undefined);
  const m=mk(B,pixeler(new T.MeshStandardMaterial({roughness:.85}),6));m.castShadow=true;m.receiveShadow=true;if(V.length)mk(V,new T.MeshBasicMaterial({transparent:true,opacity:.42,depthWrite:false}));const fm=new T.MeshBasicMaterial({color:0x6a6458});mk(F,fm);
  const mo=M.map(([X,Y,Z1,C])=>{const h=new T.Group();h.position.set(X,Y,Z1);const a=[];for(let k=0;k<4;k++)for(let j=0;j<3;j++){const t=k*PI/2,e=.18+j*.17,w=.12*j;a.push([Math.cos(t)*e-Math.sin(t)*w,Math.sin(t)*e+Math.cos(t)*w,0,.2,.2,.07,C[k%2],t])}a.push([0,0,.05,.16,.16,.14,0xffe9b0]);const q=new T.InstancedMesh(G,new T.MeshStandardMaterial({roughness:.8}),a.length);a.forEach(([x,y,z,w,h2,p,c,r=0],i)=>{o.position.set(x,y,z);o.rotation.set(0,0,r);o.scale.set(w,h2,p);o.updateMatrix();q.setMatrixAt(i,o.matrix);q.setColorAt(i,k1.set(c))});di.push(q,q.material);h.add(q);g.add(h);return h});
  // l'avant de l'arche regarde vers la caméra
  let a=Math.atan2(ux,uz);if(ux*vx+uz*vz<0)a+=PI;g.position.set(x,0,z);g.rotation.y=a;L.g.add(g);const cach=i===L.segs.length-1&&L.boss;g.visible=!cach;L.ecrans.push({x,z,h:4.3,r:2.7,g,o:1});
  l.push({x,z,g,fm,mo,cach,k:0,room:L.rooms.findIndex(r=>Math.hypot(r.x-s[0],r.z-s[1])<.1)})});
 const c0=new T.Color(0x5d584e),c1=new T.Color(S.f);
 return{l,step(dt,time,lit){for(const p of l){if(p.cach&&!p.g.visible&&L.open)p.g.visible=true;const on=lit(p.room);if(on&&p.k<.02&&p.vu)p.neuf=1;p.vu=1;p.k+=((on?1:0)-p.k)*(1-Math.exp(-dt*2.2));p.fm.color.copy(c0).lerp(c1,p.k).multiplyScalar(1+p.k*(.12+.07*Math.sin(time*2.6+p.x)));for(let i=0;i<p.mo.length;i++)p.mo[i].rotation.z+=dt*(1.2+p.k*2.4)*(i?-1:1)}},fin(){for(const q of di)q.dispose()}}}
