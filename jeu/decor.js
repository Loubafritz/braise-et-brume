// Décor des bords (visuel seulement, sans `rnd`) : cascades en cubes et écume.
import * as T from 'three';
import {grainer} from './pixels.js';
import {lots} from './lots.js';
// `lite.on` : appareil lent, décors figés et réduits.
export const lite={on:false,n:0};
const HI=matchMedia('(pointer:coarse)').matches?6:11,NB=40;
// Aurore : rideaux de lumière dressés dans le vide entre les îles (zone de glace).
function aurore(g,W){const list=W.list.filter(t=>!t.hidden),far=(x,z)=>list.every(t=>Math.hypot(t.x-x,t.z-z)>3),N=44,bands=[];
 for(const t of[...list].sort(()=>Math.random()-.5)){if(bands.length>=16)break;const a=Math.random()*6.283,x=t.x+Math.sin(a)*6.5,z=t.z+Math.cos(a)*6.5;if(!far(x,z)||bands.some(b=>Math.hypot(b.x-x,b.z-z)<12))continue;
  const G=new T.PlaneGeometry(1,1,N*2-1,2),C=new Float32Array(G.attributes.position.count*3);G.setAttribute('color',new T.BufferAttribute(C,3));
  const m=new T.Mesh(G,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));m.position.set(x,-3.4,z);m.rotation.y=.6+Math.random()*.8-.4;m.frustumCulled=false;g.add(m);bands.push({x,z,m,p:Math.random()*9,l:10+Math.random()*5})}
 const c0=new T.Color(0x35e0a0),c1=new T.Color(0x7a6bff),c=new T.Color();
 const f=t=>{for(const b of bands){b.m.visible=!lite.on;if(lite.on)continue;const P=b.m.geometry.attributes.position,C=b.m.geometry.attributes.color,W2=N*2;for(let i=0;i<W2;i++){const k=Math.floor((i+1)/2)/N,s=Math.floor(i/2),x=(k-.5)*b.l,z=Math.round((Math.sin(s*.24+t*.35+b.p)*1.5+Math.sin(s*.11-t*.22)*1.2)*4)/4,h=Math.round((5.6+Math.sin(s*.5+t*.8+b.p)*1.3+Math.sin(s*1.7+t*1.3)*.7)*3)/3,e=Math.sin(Math.PI*(s+.5)/N)*(.62+.38*Math.sin(s*.8-t*1.1+b.p));
   for(let r=0;r<3;r++){const j=r*W2+i;P.setXYZ(j,x,h*[1,.42,0][r],z);c.copy(r?c0:c1).multiplyScalar(e*[0,.8,.2][r]);if(r===1)c.lerp(c1,.12*e);C.setXYZ(j,c.r,c.g,c.b)}}P.needsUpdate=C.needsUpdate=true}};f.bands=bands;return f}
// Falaises tournées vers la caméra : herbe (ou neige, ou cire) qui déborde, pierres en relief, racines, corniches fleuries et cristaux.
// Un seul maillage pour les pierres, un pour les cristaux ; `peint` garde le débord de la couleur de sa dalle quand on rallume.
function falaise(g,list,free,Z,falls){const B=[],X=[],lips=new Map(),R=Math.random,c=new T.Color(),side=new T.Color(Z.side),clair=side.clone().lerp(new T.Color(0xffffff),.32),vert=new T.Color(Z.prop),fleur=new T.Color(Z.prop2),eau=new T.Color(Z.eau||0xffffff),cire=Z.mus===4,gel=!!Z.ice;
 const mur=(t,a,b,u,y,out,w,h,k,col)=>{B.push([t.x+a*(.75+out/2-.02)+b*u,y,t.z+b*(.75+out/2-.02)+a*u,a?out+.04:w,h,a?w:out+.04,col]);return B.length-1};
 for(const t of list)for(const[a,b]of[[1,0],[0,1]]){if(!free(t.q+a,t.r+b)||falls.some(f=>f.x===t.x&&f.z===t.z&&f.a===a))continue;const L=lips.get(t)||[];lips.set(t,L);
  for(let k=0;k<4;k++){const h=(gel?.2:.14)+R()*R()*(cire?1.05:gel?.75:.55),w=.375;L.push([mur(t,a,b,-.5625+k*w,t.h-.015-h/2,.07+R()*.07,w-.005,h),.86+R()*.2]);if((gel||cire)&&h>.42)mur(t,a,b,-.5625+k*w,t.h-h-.16,.06,.17,.36,0,c.copy(gel?eau:clair).lerp(new T.Color(0xffffff),.25).clone())}
  for(let k=0,n=1+Math.floor(R()*2.4);k<n;k++){const w=.3+R()*.45,h=.2+R()*.32;mur(t,a,b,(R()-.5)*(1.4-w),-.75-R()*1.35,.07+R()*.17,w,h,0,c.copy(side).lerp(clair,R()*.9).multiplyScalar(.85+R()*.3).clone())}
  if(!gel&&R()<.2){const u=(R()-.5)*1.1,n=3+Math.floor(R()*4);for(let k=0;k<n;k++)mur(t,a,b,u+(k%3===1?.07:k%3===2?-.05:0),-.42-k*.27,.09+(k%2)*.05,.12,.29,0,c.copy(vert).multiplyScalar(.95-.07*k).clone())}
  if(R()<.11){const u=(R()-.5)*.5,y=-1.05-R()*.5;mur(t,a,b,u,y,.5,.85,.26,0,c.copy(side).lerp(clair,.35).clone());mur(t,a,b,u,y+.17,.54,.89,.1,0,c.copy(gel?new T.Color(0xf4f8ff):vert).clone());if(!gel)for(const v of[-.25,.18]){mur(t,a,b,u+v,y+.3,.22,.08,.18,0,c.copy(vert).multiplyScalar(.8).clone());mur(t,a,b,u+v,y+.44,.28,.17,.15,0,c.copy(fleur).clone())}}
  else if(R()<.08){const u=(R()-.5)*.8,y=-1-R()*.7;for(const[v,q,s,o]of[[0,0,.26,.3],[.2,-.1,.18,.2],[-.17,.12,.15,.17]])X.push([t.x+a*(.75+o/2)+b*(u+v),y+q,t.z+b*(.75+o/2)+a*(u+v),a?o:s,s*1.5,a?s:o])}}
 const G=new T.BoxGeometry(1,1,1),M=new T.Matrix4(),m=lots(G,new T.MeshStandardMaterial({roughness:.92}),B.map(b=>({x:b[0],z:b[2]})),{marge:7}),blanc=new T.Color(0xffffff);
 B.forEach(([x,y,z,w,h,p,k],i)=>{M.makeScale(w,h,p).setPosition(x,y,z);m.setMatrixAt(i,M);m.setColorAt(i,k||blanc)});g.add(m.g);
 if(X.length){const q=new T.InstancedMesh(G,new T.MeshBasicMaterial({color:eau.clone().lerp(fleur,gel?0:.35).multiplyScalar(1.25)}),X.length);X.forEach(([x,y,z,w,h,p],i)=>{M.makeScale(w,h,p).setPosition(x,y,z);q.setMatrixAt(i,M)});q.frustumCulled=false;g.add(q)}
 return{n:B.length,peint(t,k){const L=lips.get(t);if(!L)return;for(const[i,v]of L)m.setColorAt(i,c.copy(k).multiplyScalar(v));}}}
export function decor(g,W,tiles,key,Z,H){const au=Z.ice?aurore(g,W):null,r=decor0(g,W,tiles,key,Z,H);if(!au)return r;const t0=r.tick;return{...r,bands:au.bands,tick(t){t0(t);au(t)}}}
function decor0(g,W,tiles,key,Z,H){
 const list=W.list.filter(t=>!t.hidden),M=new T.Matrix4(),q0=new T.Quaternion(),P=new T.Vector3(),S=new T.Vector3(),free=(q,r)=>!tiles.has(key(q,r));
 // écume : un cube plat au pied de chaque bord
 const edge=[];for(const t of list)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(free(t.q+a,t.r+b))edge.push([t.x+a*.95,t.z+b*.95,a]);
 const foam=new T.InstancedMesh(new T.BoxGeometry(1,.22,1),new T.MeshBasicMaterial({color:new T.Color(Z.sea).lerp(new T.Color(0xffffff),.4),transparent:true,opacity:.3,depthWrite:false}),edge.length);
 edge.forEach(([x,z,a],i)=>{const w=.3+Math.random()*.45;M.compose(P.set(x,-3.05,z),q0,S.set(a?w:1.1+Math.random()*.5,1,a?1.1+Math.random()*.5:w));foam.setMatrixAt(i,M)});foam.frustumCulled=false;g.add(foam);
 // cascades : seulement sur les bords tournés vers la caméra
 const falls=[];const cand=list.filter(t=>t.room>=0||t.room===-2).sort(()=>Math.random()-.5);
 for(const t of cand){if(falls.length>=HI)break;for(const[a,b]of[[0,1],[1,0]]){if(!free(t.q+a,t.r+b)||!free(t.q+2*a,t.r+2*b)||!free(t.q+a+b,t.r+b+a)||!free(t.q+a-b,t.r+b-a)||!tiles.has(key(t.q-a,t.r-b)))continue;
  if(falls.some(f=>Math.hypot(f.x-t.x,f.z-t.z)<13)||W.obs.some(o=>Math.hypot(o.x-t.x,o.z-t.z)<o.r+1.3)||W.obs.some(o=>Math.hypot(o.x-t.x+a*1.5,o.z-t.z+b*1.5)<o.r+1))continue;falls.push({x:t.x,z:t.z,a,b});break}}
 const fal=falaise(g,list,free,Z,falls),peint=fal.peint;
 const col=new T.Color(Z.eau||0x7fd0f0).lerp(new T.Color(Z.sea),.45).multiplyScalar(.8),pale=new T.Color(Z.eau||0x7fd0f0),n=falls.length;
 if(!n)return{falls,peint,tick(){foam.position.y=0}};
 const bed=new T.InstancedMesh(new T.BoxGeometry(1,.1,1),grainer(new T.MeshStandardMaterial({color:col,roughness:.25,emissive:col,emissiveIntensity:.06})),n*2),drop=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0xffffff}),n*NB),c=new T.Color();
 falls.forEach((f,i)=>{for(const k of[0,1]){const d=k?-1.2:.05,w=k?.95:1.4;M.compose(P.set(f.x+f.a*d,.045,f.z+f.b*d),q0,S.set(f.a?1.45:w,1,f.a?w:1.45));bed.setMatrixAt(i*2+k,M)}for(let k=0;k<NB;k++)drop.setColorAt(i*NB+k,c.copy(col).lerp(pale,Math.random()))});
 for(const m of[bed,drop]){m.frustumCulled=false;g.add(m)}bed.receiveShadow=true;
 const rs=Array.from({length:n*NB},()=>[Math.random(),Math.random()*1.2-.6,.7+Math.random()*.5,.28+Math.random()*.2]);
 return{falls,peint,tick(t){foam.visible=drop.visible=!lite.on;if(lite.on)return;foam.position.y=Math.sin(t*1.3)*.08;foam.material.opacity=.34+.1*Math.sin(t*1.9);
  for(let i=0;i<n;i++){const f=falls[i];for(let k=0;k<NB;k++){const j=i*NB+k,r=rs[j],bas=k>=NB-6;let u,y,o,s;if(bas){u=(t*.9*r[2]+r[0])%1;y=-3+u*.7;o=1.1+u*.5;s=.34*(1-u)+.04}else{u=(t*.75*r[2]+r[0])%1;y=.02-u*u*3.1;o=.76+u*.3;s=r[3]}
   const w=r[1]*(bas?1.5:1);P.set(f.x+f.a*o+f.b*w,y,f.z+f.b*o+f.a*w);if(bas)S.set(s,s,s);else S.set(f.a?.16:s,s*(1.3+u*2.2),f.a?s:.16);M.compose(P,q0,S);drop.setMatrixAt(j,M)}}drop.instanceMatrix.needsUpdate=true}}}
