// Fête des lumières du Refuge : du 10 décembre au 6 janvier. Neige posée sur le décor fixe, grand arbre à lanternes, cadeaux.
import * as T from 'three';
import {bloc,mat,glow,halo,souder,grain} from './models.js';
export const enFete=(d=new Date())=>{const m=d.getMonth(),j=d.getDate();return m===11&&j>=10||m===0&&j<=6};
export const NBL=24; // lanternes de l'arbre
const N={value:0};
// Copie d'un matériau, avec de la neige sur les faces tournées vers le ciel (et un peu de givre éparpillé sur les côtés).
const cache=new WeakMap();
function givre(m){let c=cache.get(m);if(c)return c;c=m.clone();c.defines=m.defines&&{...m.defines};const av=m.onBeforeCompile,k=m.customProgramCacheKey();
 c.onBeforeCompile=(s,r)=>{av.call(c,s,r);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vNg;varying vec3 vNp;').replace('#include <project_vertex>',`#include <project_vertex>
  {vec4 w=vec4(transformed,1.);vec3 n=objectNormal;
  #ifdef USE_INSTANCING
  w=instanceMatrix*w;n=mat3(instanceMatrix)*n;
  #endif
  vNp=(modelMatrix*w).xyz;vNg=normalize(mat3(modelMatrix)*n);}`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vNg;varying vec3 vNp;\nfloat nH(vec2 v){return fract(sin(dot(v,vec2(27.1,113.7)))*9631.13);}').replace('#include <normal_fragment_begin>',`
  {vec3 q=abs(vNg);float a=nH(floor(vNp.xz*5.3333+.001)),k=smoothstep(.35,.6,vNg.y);
  float co=q.y<.35?step(.93,nH(floor(vec2(q.x>q.z?vNp.z:vNp.x,vNp.y)*5.3333+.01))):0.;
  vec3 nei=vec3(.55,.64,.80)*(.93+.07*step(.45,a)+.05*step(.93,a));
  diffuseColor.rgb=mix(diffuseColor.rgb,nei,max(k*step(.05,a),co*.55));}
  #include <normal_fragment_begin>`)};
 c.customProgramCacheKey=()=>'nei'+k;cache.set(m,c);return c}
// Pose la neige sur tout le décor fixe du Refuge, sauf les habitants, les pavés et ce qui brille.
export function enneige(L,sol=true){const non=new Set(L.npcs.map(n=>n.m).filter(Boolean)),va=o=>{if(non.has(o)||o.userData.nu)return;if(o.isMesh&&!Array.isArray(o.material)&&(o.material.isMeshStandardMaterial||o.material.isMeshLambertMaterial)&&!o.material.transparent&&!o.material.userData.nu&&(sol||!/^px\d/.test(o.material.customProgramCacheKey()))){o.material=givre(o.material);N.value++}for(const c of o.children)va(c)};va(L.g);return N.value}
// Grand arbre à lanternes : étages de cubes, lanternes éteintes puis allumées une à une, étoile et cadeaux au pied.
export function sapin(){const g=new T.Group(),b=new T.Group();grain(.2);const v=[mat(0x2f7a55),mat(0x276847),mat(0x3b8c62)],tr=mat(0x6a452e),or=mat(0xe0b040);
 bloc(b,0,.5,0,.7,1,.7,tr);bloc(b,0,.14,0,1.5,.28,1.5,mat(0x8a5c3c));
 const et=[[2.05,1.15],[1.72,1.85],[1.4,2.55],[1.08,3.2],[.76,3.8],[.42,4.35]];
 for(const[r,y]of et){const n=Math.max(4,Math.round(r*6));for(let i=0;i<n;i++){const a=i*6.283/n+y,q=(i%2?.92:1)*r;bloc(b,Math.sin(a)*q*.72,y+(i%3)*.07,Math.cos(a)*q*.72,.62,.42,.62,v[i%3])}bloc(b,0,y+.16,0,r*1.25,.5,r*1.25,v[1])}
 const CC=[0xc0504a,0x3f7fb0,0xe0b040,0x6b4fc0,0x2f9aa0];for(let i=0;i<7;i++){const a=i*.9+.3,r=1.25+(i%3)*.22,s=.34+(i*5%4)*.07,x=Math.sin(a)*r,z=Math.cos(a)*r;bloc(b,x,s/2,z,s,s,s,mat(CC[i%5]));bloc(b,x,s/2,z,s+.03,s+.03,.08,mat(CC[(i+2)%5]));bloc(b,x,s+.05,z,.16,.1,.12,mat(CC[(i+2)%5]))}
 const m=souder(b,1);g.add(m);
 const st=new T.Group();st.position.y=5.05;const e1=glow(0xffd65c),e2=glow(0xfff2b8);for(const[x,y,w,h]of[[0,0,.24,.8],[0,.06,.8,.24],[0,0,.46,.46]])bloc(st,x,y,0,w,h,.18,e1,false);bloc(st,0,0,0,.2,.2,.24,e2,false);const he=halo(0xffd977,2.6,.55);st.add(he);g.add(st);
 // lanternes : un seul lot, la couleur dit si elles brillent
 const G=new T.BoxGeometry(.3,.36,.3),I=new T.InstancedMesh(G,new T.MeshBasicMaterial({color:0xffffff}),NBL),P=[],M=new T.Matrix4,C=new T.Color,LC=[0xffc85a,0xff9f6a,0x7fe8d0,0xfff0b8,0xc7a0ff];I.frustumCulled=false;
 for(let i=0;i<NBL;i++){const u=i/NBL,a=i*2.4,y=1.05+u*3.25,r=2.24-u*1.62;P.push([Math.sin(a)*r,y,Math.cos(a)*r]);I.setMatrixAt(i,M.makeTranslation(...P[i]))}g.add(I);
 const lum=halo(0xffc46a,6.5,0);lum.position.y=2.4;g.add(lum);
 let n=-1,ne=0;return{g,P,st,pose(k){k=Math.min(NBL,k);if(k===n)return;n=k},step(t,dt,calme){ne+=(n-ne)*(1-Math.exp(-dt*3));const w=calme?0:t;for(let i=0;i<NBL;i++){const on=Math.max(0,Math.min(1,ne-i+.4));I.setColorAt(i,on>.02?C.set(LC[i%5]).multiplyScalar(.35+on*(.72+Math.sin(w*2.1+i*1.7)*.16)):C.set(0x46536a))}I.instanceColor.needsUpdate=true;lum.material.opacity=.1+.3*Math.min(1,ne/NBL);st.rotation.y=w*.7;he.material.opacity=.45+Math.sin(w*2)*.1}}}

// Congères : petits tas de neige au bord des salles et au pied du décor (image seulement, on marche dedans).
export function congeres(L,max=170){const R=Math.random,P=[],bord=t=>[[2,0],[-2,0],[0,2],[0,-2]].filter(([a,b])=>{const o=L.at(t.x+a,t.z+b);return!o||!(o.up>0)});
 const tas=(x,z,k)=>{const n=2+Math.floor(R()*3);for(let i=0;i<n&&P.length<max*3;i++){const a=R()*6.283,d=i?.3+R()*.35:0,w=(i?.45:.8)*k*(.8+R()*.4);P.push([x+Math.sin(a)*d,z+Math.cos(a)*d,w,(i?.16:.3)*k*(.8+R()*.5),Math.floor(R()*4)*.785,L.at(x,z)])}};
 const pris=(x,z)=>L.pave?.(x,z)||[...L.lamps,...L.pads,...L.fires,...L.npcs,...L.caches].some(o=>Math.hypot(o.x-x,o.z-z)<1.5);
 for(const t of L.list){if(t.room<0||t.hidden||t.up<1)continue;const b=bord(t);if(b.length&&R()<.34){const[a,c]=b[Math.floor(R()*b.length)],x=t.x+a*.22+(R()-.5)*.8,z=t.z+c*.22+(R()-.5)*.8;if(!pris(x,z))tas(x,z,.7+R()*.5)}}
 for(const o of L.obs)if(o.r>.3&&o.r<1.6&&R()<.7){const a=R()*6.283,x=o.x+Math.sin(a)*(o.r+.15),z=o.z+Math.cos(a)*(o.r+.15);if(L.at(x,z)?.up>=1&&!pris(x,z))tas(x,z,.6+R()*.3)}
 if(!P.length)return null;const m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial({color:0xffffff}),P.length),M=new T.Matrix4,Q=new T.Quaternion,Y=new T.Vector3(0,1,0),A=new T.Vector3,D=new T.Vector3,C=new T.Color;
 P.forEach(([x,z,w,h,a],i)=>{m.setMatrixAt(i,M.compose(A.set(x,h*.42,z),Q.setFromAxisAngle(Y,a),D.set(w,h,w)))});m.receiveShadow=true;m.frustumCulled=false;L.g.add(m);
 // plus sombres tant que la salle est éteinte
 let vu=-1;return{n:P.length,step(t){if(t-vu<.4&&vu>=0)return;vu=t;P.forEach((p,i)=>{const l=p[5]?.lit??1,v=.95+(i%5)*.02;m.setColorAt(i,C.setRGB((.40+.42*l)*v,(.50+.36*l)*v,(.72+.20*l)*v))});m.instanceColor.needsUpdate=true}}}
// Traces de pas dans la neige : une paire de cubes plats tous les 45 cm, qui s'effacent en douze secondes.
export function traces(L){const N=140,m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0x2c4468,transparent:true,opacity:.42,depthWrite:false}),N),M=new T.Matrix4,Q=new T.Quaternion,Y=new T.Vector3(0,1,0),A=new T.Vector3,D=new T.Vector3,Z=new T.Matrix4().makeScale(0,0,0),F=[],av=new Map;for(let i=0;i<N;i++)m.setMatrixAt(i,Z);m.frustumCulled=false;L.g.add(m);let k=0;
 return{F,step(dt,gens){for(const p of gens){let a=av.get(p);if(!a){av.set(p,{x:p.x,z:p.z,c:1});continue}const dx=p.x-a.x,dz=p.z-a.z,d=Math.hypot(dx,dz);if(d<.45)continue;a.x=p.x;a.z=p.z;if(d>2.5||p.air||p.y>.1||!(L.at(p.x,p.z)?.up>=1)||L.at(p.x,p.z).room===-1&&!L.hub||L.pave?.(p.x,p.z))continue;a.c=-a.c;const an=Math.atan2(dx,dz),q=.17*a.c*(p.pied||1);F[k]={x:p.x+Math.cos(an)*q,z:p.z-Math.sin(an)*q,a:an,t:12,s:p.pied||1};k=(k+1)%N}
  let ch=0;for(let i=0;i<F.length;i++){const f=F[i];if(!f||f.t<=0)continue;ch=1;f.t-=dt;const e=Math.min(1,f.t/4);if(f.t<=0)m.setMatrixAt(i,Z);else m.setMatrixAt(i,M.compose(A.set(f.x,.015,f.z),Q.setFromAxisAngle(Y,f.a),D.set(.17*f.s*e,.02,.3*f.s*e)))}if(ch)m.instanceMatrix.needsUpdate=true}}}
