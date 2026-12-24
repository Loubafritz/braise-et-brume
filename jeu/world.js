// Génération des îles en cubes.
import * as T from 'three';
import {lots} from './lots.js';
import {OMB,OMBG,nuees} from './nuages.js';
import {LUM} from './data.js';
const ENVC=[0x2a1158,0x7a3fc0,0xb98af0].map(c=>new T.Color(c));
import {decor,lite} from './decor.js';
import {pixeler} from './pixels.js';
import {add,mat,glow,streetlamp,cocoon,prop,halo,house,gate,tree,npc,bomb,pad,slab,brazier,lighthouse,folk,souder} from './models.js';
const C=1.5,hypot=Math.hypot;
// Tirage reproductible : la même graine donne la même île chez l'hôte et chez l'invité.
let sd=1;const rnd=()=>{sd=sd+0x6d2b79f5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const key=(q,r)=>q+','+r;
const cell=(x,z)=>[Math.round(x/C),Math.round(z/C)];
const segD=(x,z,s)=>{const dx=s[2]-s[0],dz=s[3]-s[1],t=Math.max(0,Math.min(1,((x-s[0])*dx+(z-s[1])*dz)/(dx*dx+dz*dz)));return Math.hypot(x-s[0]-dx*t,z-s[1]-dz*t)};
function plan(Z){const rooms=[{x:0,z:0,r:7,kind:'start'}],segs=[];
 const grow=(from,r,kind)=>{for(let k=0;k<60;k++){const a=rnd()*6.283,d=from.r+r+6+rnd()*4,x=from.x+Math.sin(a)*d,z=from.z+Math.cos(a)*d;
  if(rooms.some(o=>Math.hypot(o.x-x,o.z-z)<o.r*1.15+r*1.15+4))continue;const s=[from.x,from.z,x,z];
  if(rooms.some(o=>o!==from&&segD(o.x,o.z,s)<o.r*1.15+4)||segs.some(q=>segD(x,z,q)<r*1.15+4))continue;
  const o={x,z,r,kind};rooms.push(o);segs.push(s);return o}return null};
 let cur=rooms[0];for(let i=0;i<Z.rooms-2;i++){cur=grow(cur,8+rnd()*2.5,'fight');if(!cur)return null}
 const last=cur;for(let i=0;i<2;i++)if(!grow(rooms[1+Math.floor(rnd()*(Z.rooms-3))],6.5,'cache'))return null;
 const boss=grow(last,13,'boss');return boss&&{rooms,segs,boss}}
const hubPlan=ng=>{const rooms=[{x:0,z:0,r:13,kind:'start'}],segs=[];for(let i=0;i<ng;i++){const a=Math.PI+(i-(ng-1)/2)*.54,x=Math.sin(a)*24,z=Math.cos(a)*24;rooms.push({x,z,r:4.5,kind:'gate'});segs.push([0,0,x,z])}return{rooms,segs,boss:null}};
const NUIC=new T.Color(0x18204c);
export function build(zi,Z,H,seed=Math.floor(Math.random()*2**31),lost=null){sd=seed;let P;if(H)P=hubPlan(H.gates.length);else while(!(P=plan(Z)));
 const g=new T.Group(),tiles=new Map(),{rooms,segs,boss}=P,ph=rooms.map(()=>rnd()*6);
 const put=(x,z,room,hidden)=>{const[q,r]=cell(x,z),k=key(q,r);if(tiles.has(k))return;tiles.set(k,{q,r,x:C*q,z:C*r,room,hidden,h:-rnd()*.12,up:hidden?0:1,lit:0,seen:false,v:((q+r)&1?.95:1.01)+rnd()*.1-.03})};
 rooms.forEach((o,i)=>{const R=o.r*1.15;for(let z=-R;z<=R;z+=.7)for(let x=-R;x<=R;x+=.7){const a=Math.atan2(x,z);if(Math.hypot(x,z)<o.r*(1+.12*Math.sin(3*a+ph[i])))put(o.x+x,o.z+z,i)}});
 segs.forEach((s,i)=>{const L=Math.hypot(s[2]-s[0],s[3]-s[1]);for(let t=0;t<=L;t+=.6)for(const o of[-1.9,-1,0,1,1.9])put(s[0]+(s[2]-s[0])*t/L+(s[3]-s[1])/L*o,s[1]+(s[3]-s[1])*t/L-(s[2]-s[0])/L*o,-1,boss&&i===segs.length-1)});
 const main=[...tiles.values()],islets=[];
 if(boss)for(let k=0;k<200&&islets.length<2;k++){const t=main[Math.floor(rnd()*main.length)],a=rnd()*6.283,x=t.x+Math.sin(a)*6.6,z=t.z+Math.cos(a)*6.6;if(t.hidden||t.room===rooms.length-1||hypot(boss.x-x,boss.z-z)<boss.r+11||islets.some(o=>hypot(o.x-x,o.z-z)<12))continue;const d=Math.min(...main.map(q=>hypot(q.x-x,q.z-z)));if(d<4.9||d>6)continue;const was=new Set(tiles.keys());for(let u=-2.4;u<=2.4;u+=.7)for(let v=-2.4;v<=2.4;v+=.7)if(hypot(u,v)<2.6)put(x+u,z+v,-2);islets.push({x,z,found:false})}
 const list=[...tiles.values()],geo=slab(1.5,.6,matchMedia('(pointer:coarse)').matches?2:3),low=slab(1.5,1.5,2),fm=lots(geo,pixeler(mat(0xffffff,{vertexColors:true}),H?0:zi>5?2:zi),list);g.add(fm.g);
 const deep=lots(low,pixeler(mat(Z.side,{vertexColors:true}),H?0:zi>5?2:zi),list,{ombre:false});g.add(deep.g);
 const M=new T.Matrix4(),c=new T.Color(),way=new T.Color(H?0xf3d08a:0xfff0c0),dead=new T.Color(Z.dead),lit=new T.Color(Z.lit);
 list.forEach((t,i)=>t.i=i);
 const setM=t=>{const y=t.h-.3-(1-t.up)*7+(t.o||0);M.makeRotationY((t.i*7%4)*Math.PI/2);M.setPosition(t.x,y,t.z);if(t.up===0)M.scale(new T.Vector3(.001,.001,.001));fm.setMatrixAt(t.i,M);if(t.up>0)M.makeTranslation(t.x,y-1.05-(t.v>1.02?.6:0),t.z);deep.setMatrixAt(t.i,M)};
 // taches de terrain : bruit doux, bords francs, à la couleur `sol` de la zone
 const sol=new T.Color(Z.sol||Z.dead),so2=sol.clone().multiplyScalar(Z.ice?.85:.62),dk=new T.Color(),px=seed%97;for(const t of list){const n=Math.sin(t.x*.31+px)*Math.cos(t.z*.27-px)+.55*Math.sin(t.x*.73-t.z*.61+px*2)+(t.v-1)*3;t.sp=t.room===-1?0:n>.62?.62:n>.42?.3:n<-.95?-.14:0}
 // mosaïque de l'arène du gardien : anneaux sombres, rayons clairs
 if(boss)for(const t of list){const x=t.x-boss.x,z=t.z-boss.z,d=hypot(x,z);if(t.room!==rooms.length-1||d>12)continue;t.sp=0;const ray=Math.min(Math.abs(x),Math.abs(z),Math.abs(x-z)*.707,Math.abs(x+z)*.707)<.75;t.mo=d<3.6?.6:d>5.2&&d<6.8?.7:d>9.9&&d<11.5?.62:ray&&d<10?1.2:0}
 const orH=new T.Color(0xffd257);let peint=null,W0=null;const setC=t=>{c.copy(dead)
 .lerp(lit,t.lit).lerp(way,t.room===-1?.12+.3*t.lit:0);if(t.sp>0)c.lerp(dk.copy(so2).lerp(sol,t.lit),t.sp);else if(t.sp<0)c.multiplyScalar(1+t.sp);if(t.mo){if(Z.ice&&t.mo<1)c.lerp(dk.set(0x5fa9dc),.5);else c.multiplyScalar(t.mo)}c.multiplyScalar(t.v);if(t.o)c.lerp(orH,Math.min(.75,t.o*2));fm.setColorAt(t.i,c);peint?.(t,c);W0?.teint?.(t)};
 list.forEach(t=>{setM(t);setC(t)});
 // mer de brume
 let teinte=null;const sea=new T.Mesh(new T.PlaneGeometry(500,500),new T.ShaderMaterial({uniforms:{t:{value:0},a:{value:new T.Color(Z.fog)},b:{value:new T.Color(Z.sea)},v:{value:1},br:{value:new T.Vector4()},nu:{value:OMB},te:{value:new T.Color(1,1,1)},lp:{value:[0,1,2].map(()=>new T.Vector3())}},vertexShader:'varying vec2 p;varying vec3 q;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xz;q=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:'uniform vec3 nu;'+OMBG+'uniform float t,v;uniform vec3 a,b,te,lp[3];uniform vec4 br;varying vec2 p;varying vec3 q;float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5);}float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float fl(vec2 x){vec2 y=x*.09;return n(y+t*.06)*.62+n(y*2.3-t*.08)*.38;}\nvec3 lisse(){return mix(a,b,smoothstep(.25,.85,fl(p))*.75);}\nvoid main(){vec3 r=normalize(q-cameraPosition);float far=max(smoothstep(42.,70.,distance(q,cameraPosition)),smoothstep(.42,.2,-r.y));vec3 col=lisse();\nif(v>.5&&far<1.){const float S=1.7;vec2 g=p/S,d=r.xz/S/max(.05,-r.y);d+=vec2(equal(d,vec2(0.)))*1e-4;vec2 c=floor(g),st=sign(d),td=abs(1./d),tm=(c+max(st,0.)-g)/d;float z=0.,H=0.,k=0.,cote=0.;\nfor(int i=0;i<5;i++){k=fl((c+.5)*S);H=1.05*(1.-smoothstep(.22,.8,k))+.42+.4*sin(t*.9+h(c)*40.)*(.35+.65*h(c+7.));if(z>=H&&i>0){H=z;break;}cote=0.;float e=min(tm.x,tm.y);if(e>=H)break;z=e;if(tm.x<tm.y){c.x+=st.x;tm.x+=td.x;cote=1.;}else{c.y+=st.y;tm.y+=td.y;cote=2.;}}\nvec3 m=mix(a,b,smoothstep(.22,.85,k)*.72)*(.9+.12*h(c)-.16*(H-.8));if(cote>1.5)m*=.8;else if(cote>.5)m*=.66;else{m=mix(m,b*1.15+.05,smoothstep(.68,.84,k)*.3);}\n{vec2 u=g+d*H;float lo=1.-smoothstep(.25,.95,far);if(cote>.5){vec2 x=vec2(floor((cote>1.5?u.x:u.y)*8.+.01),floor(H*8.));float w=h(x+c);m*=1.+lo*(.1*step(.74,w)-.09*step(w,.24));}else{vec2 x=floor(u*8.);float w=n(vec2(x.x*.17+t*.42,x.y*.46-t*.13)),y=h(x);m*=1.+lo*(.15*step(.64,w)+.14*step(.79,w)-.11*step(w,.28)+.07*(y-.5));float e=fract(y*7.+t*.33);m+=lo*(b*.55+.12)*step(.986,h(x+3.))*step(.84,e);float r0=0.;for(int i=0;i<3;i++)r0+=lp[i].z*smoothstep(17.,5.,distance(x*S/8.,lp[i].xy));m=mix(m,vec3(1.,.56,.17),lo*min(r0,1.1)*(.05+.2*step(.62,w)+.38*step(.77,w)));}}\ncol=mix(m*.87,col*.93,far);}\ncol*=mix(1.,ombreN(p-1.6,nu),.4);col=mix(col*te,br.rgb,br.a*smoothstep(48.,135.,distance(q,cameraPosition)));\ngl_FragColor=vec4(col,1.);\n#include <colorspace_fragment>\n}'}));
 sea.rotation.x=-Math.PI/2;sea.position.y=-3.2;g.add(sea);
 // `ecrans` : décors assez hauts pour cacher quelqu'un, rendus translucides par `voir` (game.js).
 const ecrans=[],haut=(m,x,z)=>{const b=new T.Box3().setFromObject(m),h=b.max.y;if(h>1.3)ecrans.push({x,z,h,r:Math.min(b.max.x-b.min.x,b.max.z-b.min.z)*.42,g:m,o:1})};
 const obs=[],lamps=[],caches=[],bombs=[],pads=[],fires=[];
 rooms.forEach((o,i)=>{if(o.kind==='gate')return;if(o.kind==='cache'){for(let k=0,q=rnd()*6;k<3;k++){for(let tr=0;tr<20;tr++){const a=q+k*2.094+(tr*.13),d=o.r*.68,x=o.x+Math.sin(a)*d,z=o.z+Math.cos(a)*d;if(segs.some(s=>segD(x,z,s)<2.3)||obs.some(b=>hypot(b.x-x,b.z-z)<1.9))continue;const b=brazier();b.g.position.set(x,0,z);g.add(b.g);obs.push({x,z,r:.45,fire:1});fires.push({x,z,...b,t:0,room:i});break}}const own=fires.filter(f=>f.room===i);if(own.length<3)for(const f of own){f.g.removeFromParent();fires.splice(fires.indexOf(f),1);obs.splice(obs.findIndex(b=>b.x===f.x&&b.z===f.z),1)}}
  const n=H||Z.nu&&o.kind==='boss'?0:o.kind==='boss'?8:o.kind==='start'?5:Math.round(o.r*.9);
  for(let k=0,tr=0;k<n&&tr<80;tr++){const a=rnd()*6.283,d=o.r*(o.kind==='boss'?.88:o.kind==='start'?.84:.5+rnd()*.38),x=o.x+Math.sin(a)*d,z=o.z+Math.cos(a)*d;if(segs.some(s=>segD(x,z,s)<3)||obs.some(b=>Math.hypot(b.x-x,b.z-z)<2.8))continue;const p=souder(prop(zi,Z,rnd));p.position.set(x,0,z);p.rotation.y=rnd()*6;g.add(p);haut(p,x,z);obs.push({x,z,r:.8});k++}
  if(!H&&(o.kind==='fight'||o.kind==='boss'&&!Z.nu)){for(const type of['b','b','p'])for(let tr=0;tr<30;tr++){const a=rnd()*6.283,d=o.r*(.4+rnd()*.4),x=o.x+Math.sin(a)*d,z=o.z+Math.cos(a)*d;if(segs.some(s=>segD(x,z,s)<2.6)||obs.some(b=>hypot(b.x-x,b.z-z)<2.6)||pads.some(b=>hypot(b.x-x,b.z-z)<2.6))continue;const m=type==='b'?bomb():pad();m.position.set(x,0,z);g.add(m);if(type==='b'){const ob={x,z,r:.5};obs.push(ob);bombs.push({x,z,m,ob})}else pads.push({x,z,m});break}}
  if(o.kind!=='boss'){const L=streetlamp();L.g.position.set(o.x,0,o.z);g.add(L.g);obs.push({x:o.x,z:o.z,r:.5});lamps.push(o.lamp={...L,x:o.x,z:o.z,room:i,on:false});if(!H)ecrans.push({x:o.x,z:o.z,h:3.6,r:.75,g:L.g,o:1})}
  if(o.kind==='cache'){const m=cocoon(),x=o.x+2,z=o.z+1.5;m.position.set(x,0,z);g.add(m);caches.push({x,z,m,hp:3})}});
 for(const o of islets){const m=cocoon();m.position.set(o.x,0,o.z);m.scale.setScalar(1.15);g.add(m);caches.push({x:o.x,z:o.z,m,hp:3,rich:1});const h=halo(0xffe08a,4,.5);caches[caches.length-1].h=h;h.position.set(o.x,1,o.z);g.add(h)}
 const npcs=[];let phare=null;
 const foyers=[];if(H){phare=lighthouse(H.shards,H.echarpe);souder(phare.g,1);phare.g.position.set(0,0,-8.8);g.add(phare.g);haut(phare.g,0,-8.8);obs.push({x:0,z:-8.8,r:2.5});[[-7.5,-4.5,0xff6f4d],[7.5,-4.5,0x35b8c9],[-9,3.5,0xffb03b],[9,3.5,0xb16bff]].forEach(([x,z,k],i)=>{const mh=house(k,rnd,i),fu=mh.fumee,m=souder(mh,1);m.position.set(x,0,z);m.rotation.y=Math.atan2(-x,6-z)*.6;g.add(m);m.updateMatrixWorld(true);foyers.push(m.localToWorld(new T.Vector3(...fu)));haut(m,x,z);obs.push({x,z,r:1.7})});
  for(let i=0;i<9;i++){const a=-1.3+i*.33,x=Math.sin(a)*11.5,z=Math.cos(a)*11.5;const m=tree([0x3fbf6a,0xff8fb5,0xffb84a][i%3],rnd);souder(m);m.position.set(x,0,z);g.add(m);haut(m,x,z);obs.push({x,z,r:.6})}
  [['forge','Suif, le forgeron','Renforcer'],['glass','Bulle, la souffleuse','Changer les effets'],['quest','Pli, le facteur','Voir les missions']].forEach(([kind,name,verb],i)=>{const x=[-5,5,0][i],z=[.2,.2,6][i],m=souder(npc(i),1);m.position.set(x,0,z);m.rotation.y=i===2?.6:-x*.12;g.add(m);obs.push({x,z,r:.6});npcs.push({kind,name,verb,x,z,m})});
  H.gates.forEach((q,i)=>{const o=rooms[i+1],m=souder(gate(q.c,q.open),1);m.position.set(o.x,0,o.z);m.rotation.y=Math.atan2(-o.x,-o.z);g.add(m);npcs.push({kind:'gate',i,name:q.name,verb:q.open?'Partir':'Fermé',x:o.x,z:o.z})})}
 // habitants : un perdu par zone, les autres au Refuge
 const live=(i,x,z,o)=>{const m=souder(folk(i),1),ob={x,z,r:.5};m.position.set(x,0,z);m.rotation.y=.6;g.add(m);obs.push(ob);npcs.push({...o,i,x,z,m,ob})};
 if(H)(H.folk||[]).forEach(f=>{const[x,z]=[[-7.6,.6],[-3.4,-4.8],[3.4,-5.2],[-3.6,8.2],[3.4,4.2],[7.4,.7]][f.i];live(f.i,x,z,{kind:'folk',name:f.n,verb:'Discuter'})});
 else if(lost)for(const o of rooms.filter(q=>q.kind==='cache').slice(0,1))for(let k=0;k<12;k++){const a=3.9+k*.52,x=o.x+Math.sin(a)*2.5,z=o.z+Math.cos(a)*2.5;if(obs.some(b=>hypot(b.x-x,b.z-z)<b.r+1)||hypot(o.x+2-x,o.z+1.5-z)<1.6)continue;live(zi,x,z,{kind:'lost',name:lost,verb:'Aider'});break}
 const wings=[];g.traverse(o=>{if(o.name==='aile')wings.push(o)});
 // petites pousses
 const fl=new T.InstancedMesh(new T.BoxGeometry(.13,.5,.13),mat(Z.prop),500),e=new T.Euler();for(let i=0;i<500;i++){const t=list[Math.floor(rnd()*list.length)];if(t.hidden){M.makeScale(0,0,0)}else{const s=.5+rnd();M.makeRotationFromEuler(e.set(0,0,0));M.scale(new T.Vector3(s,s,s));M.setPosition(t.x+rnd()-.5,.12*s,t.z+rnd()-.5);if(boss?hypot(t.x-boss.x,t.z-boss.z)<(Z.nu?17:9):H&&hypot(t.x,t.z)<5.6)M.makeScale(0,0,0)}fl.setMatrixAt(i,M)}fl.frustumCulled=false;g.add(fl);
 // fleurs et nuages en cubes
 const blT=[],bl=new T.InstancedMesh(new T.BoxGeometry(.26,.2,.26),mat(0xffffff),260),pal=[Z.prop2,0xfff3d0,0xffd24a].map(v=>new T.Color(v));for(let i=0;i<260;i++){fl.getMatrixAt(i,M);const p=new T.Vector3().setFromMatrixPosition(M),s=fl.instanceMatrix.array[i*16+5];if(s){M.makeScale(1,1,1);M.setPosition(p.x,p.y+.25*s+.08,p.z)}else M.makeScale(0,0,0);bl.setMatrixAt(i,M);bl.setColorAt(i,pal[i%3]);if(s)blT.push([i,list.find(t=>Math.abs(t.x-p.x)<.76&&Math.abs(t.z-p.z)<.76),-1])}bl.frustumCulled=false;g.add(bl);
 // elles restent ternes tant que leur dalle est éteinte
 const blC=new T.Color;let blN=0;const blEt=()=>{if(++blN%12)return;let ch=0;for(const q of blT){const l=q[1]?Math.round((q[1].lit??1)*20)/20:1;if(l===q[2])continue;q[2]=l;ch=1;bl.setColorAt(q[0],blC.copy(pal[q[0]%3]).multiplyScalar(.25+.75*l))}if(ch)bl.instanceColor.needsUpdate=true};
 // (les tirages `rnd` ci-dessous fixent aussi la suite du plan : ne pas en ajouter ni en ôter)
 const nuB=[];
 for(let i=0,n=0;n<600;i++){const o=rooms[i%rooms.length],a=rnd()*6.283,d=o.r+6+rnd()*20,x=o.x+Math.sin(a)*d,z=o.z+Math.cos(a)*d,free=!list.some(t=>Math.abs(t.x-x)<6.5&&Math.abs(t.z-z)<5);if(!free&&i<3000)continue;const Y=-2.9+rnd()*.5;for(let k=0;k<12&&n<600;k++,n++){const u=free?1:0,e=k<7?0:1,sx=Math.round((e?1:1.6)+rnd()*2)*u,sz=Math.round(1+rnd()*(e?1:2))*u;nuB.push([x+Math.round((rnd()-.5)*(e?4:8)),Y+e*.7,z+Math.round((rnd()-.5)*(e?2:4)),sx,sz,e])}}
 const cl=nuees(nuB,new T.Color(Z.sea).lerp(new T.Color(0xffffff),.62).multiplyScalar(LUM[zi]?.n||1));g.add(cl);
 // fleurs qui poussent autour des lampadaires rallumés (visuel : hors de `rnd`)
 const NB=440,stem=new T.InstancedMesh(new T.BoxGeometry(.1,1,.1),mat(0x5fae4c),NB),bud=new T.InstancedMesh(new T.BoxGeometry(.3,.22,.3),mat(0xffffff),NB),bpal=[Z.prop2,0xfff0c8,0xffc94a,0xff9ab8].map(v=>new T.Color(v)),grow=[];let nb=0,gw=false;for(const m of[stem,bud]){m.count=0;m.frustumCulled=false;g.add(m)}
 const bloom=(x,z)=>{for(let i=0;i<34&&nb<NB;i++){const a=Math.random()*6.283,d=1+Math.sqrt(Math.random())*4.6,X=x+Math.sin(a)*d,Z0=z+Math.cos(a)*d;if(!W.ok(X,Z0,.2)||W.pave?.(X,Z0)||obs.some(o=>Math.hypot(o.x-X,o.z-Z0)<o.r+.1))continue;bud.setColorAt(nb,bpal[nb%4]);grow.push({i:nb++,x:X,z:Z0,h:.25+Math.random()*.4,t:-d*.16-Math.random()*.4});gw=true}if(bud.instanceColor)bud.instanceColor.needsUpdate=true;stem.count=bud.count=nb};
 const waves=[],houle=new Set,posee=matchMedia('(prefers-reduced-motion:reduce)').matches;let bridge=-1;
 let dec;const W=W0={nuB,phare,seed,segs,foyers,couleur:(t,q)=>fm.getColorAt(t.i,q),ecrans,haut2:haut,hash:list.length*1000+obs.length*10+lamps.length,phare,g,list,bombs,pads,fires,islets,npcs,hub:!!H,rooms,boss,obs,lamps,caches,
  at(x,z){const[q,r]=cell(x,z);return tiles.get(key(q,r))},
  ok(x,z,r=.35){for(const[a,b]of[[0,0],[r,0],[-r,0],[0,r],[0,-r]]){const t=this.at(x+a,z+b);if(!t||t.up<.9)return false}return true},
  // Belvédères : sommet du sol en un point, et murs. Un héros (il a un "cp") passe par-dessus ce qui est plus bas que lui ; les créatures en font le tour.
  belv:[],haut(x,z){let h=0;for(const b of this.belv){const d=hypot(x-b.x,z-b.z);h=Math.max(h,!b.p&&d<1.15?2.3*b.k:d<(b.p?1.65:2.25)?1.15*b.k:0)}return h},
  mur(o,r){for(const b of this.belv){const y=(o.y||0)+.25,dx=o.x-b.x,dz=o.z-b.z,d=hypot(dx,dz),m=o.cp?(1.15*b.k>y?(b.p?1.65:2.25)+r*.4:!b.p&&2.3*b.k>y?1.15+r*.4:0):b.k<.25?0:(b.p?1.5:2.1)+r;if(d<m&&d>.001){o.x=b.x+dx/d*m;o.z=b.z+dz/d*m}}},
  push(o,r){this.mur(o,r);for(const b of obs){if(b.bv)continue;const dx=o.x-b.x,dz=o.z-b.z,d=Math.hypot(dx,dz),m=r+b.r;if(d<m&&d>.001){const nx=b.x+dx/d*m,nz=b.z+dz/d*m;if(this.ok(nx,nz)){o.x=nx;o.z=nz}}}},
  move(o,dx,dz,r=.35,fly){if(fly){o.x+=dx;o.z+=dz;if(o.cp)this.mur(o,r);return}/* posé trop près du vide : aucun pas ne serait permis, on glisse vers le centre de la dalle */if(!this.ok(o.x,o.z,r)){const t=this.at(o.x,o.z);if(t&&t.up>=.9&&this.ok(t.x,t.z,r)){const X=t.x-o.x,Z=t.z-o.z,d=Math.hypot(X,Z)||1,k=Math.min(1,(Math.hypot(dx,dz)+.02)/d);o.x+=X*k;o.z+=Z*k;this.push(o,r);return}}for(const a of[0,.5,-.5,1,-1,1.4,-1.4]){const c=Math.cos(a),n=Math.sin(a),x=o.x+(dx*c+dz*n)*c,z=o.z+(dz*c-dx*n)*c;if(this.ok(x,z,r)){o.x=x;o.z=z;break}}this.push(o,r)},
  leaveNpc(n){n.m.removeFromParent();npcs.splice(npcs.indexOf(n),1);const i=obs.indexOf(n.ob);if(i>=0)obs.splice(i,1)},
  light(L){L.on=true;L.f.material=glow(0xffe08a);const h=halo(0xffc45a,6.5,.55);h.position.set(L.x,3.4,L.z);g.add(h);waves.push({x:L.x,z:L.z,r:0});bloom(L.x,L.z)},
  openBridge(){bridge=0;this.open=true},
  mer:sea.material.uniforms,clM:cl.material,
  // Teinte de l'Envers (0 à 1) sur la mer et les nuages.
  heure(c,k){const u=sea.material.uniforms;teinte??=[u.a.value.clone(),u.b.value.clone(),cl.material.color.clone()];const v=new T.Color(c);[u.a.value,u.b.value,cl.material.color].forEach((c,i)=>c.copy(teinte[i]).lerp(v,k*(i>1?.7:1)))},
  nuit(k){const u=sea.material.uniforms;teinte??=[u.a.value.clone(),u.b.value.clone(),cl.material.color.clone()];[u.a.value,u.b.value,cl.material.color].forEach((c,i)=>c.copy(teinte[i]).lerp(NUIC,k*(i?.72:.85)))},
  envers(k){const u=sea.material.uniforms;teinte??=[u.a.value.clone(),u.b.value.clone(),cl.material.color.clone()];[u.a.value,u.b.value,cl.material.color].forEach((c,i)=>c.copy(teinte[i]).lerp(ENVC[i],k*.92))},
  tick(dt,time){blEt();sea.material.uniforms.v.value=lite.on?0:1;dec.tick(time);sea.material.uniforms.t.value=time;if(phare)phare.beam.rotation.y=time*.5;for(const w of wings)w.rotation.z=time*1.4;for(const n of npcs)if(n.m){n.m.scale.y=1+Math.sin(time*3+n.x)*.025}cl.position.set(Math.sin(time*.12)*1.5,Math.sin(time*.5)*.2,0);
   // Houle : au front de la vague de lumière, chaque dalle se soulève puis retombe (visuel seul ; ni ponts ni Refuge).
   for(const w of waves){const r0=w.r,r1=w.r+dt*13;if(!H&&!posee)for(const t of list)if(t.up===1&&t.room>=0&&!t.hidden){const d=Math.hypot(t.x-w.x,t.z-w.z);if(d>=r0&&d<r1&&d<16&&d>1.2){t.hk=0;t.ha=Math.min(.5,.2+d*.05)*(d>11?(16-d)/5:1);houle.add(t)}}}
   for(const t of houle){t.hk+=dt*2.7;if(t.hk>=1){t.o=0;houle.delete(t)}else t.o=Math.sin(t.hk*Math.PI)*t.ha*(1-t.hk*.35);setM(t);setC(t)}
   for(const w of waves){w.r+=dt*13;for(const t of list)if(t.lit<1){const d=Math.hypot(t.x-w.x,t.z-w.z);if(d<w.r&&d<(H?60:15)){t.lit=Math.min(1,t.lit+dt*2);setC(t)}}}
   for(let i=waves.length;i--;)if(waves[i].r>(H?70:24))waves.splice(i,1);
   if(gw){gw=false;for(const q of grow){if(q.t>=1)continue;q.t=Math.min(1,q.t+dt*1.7);gw=true;const k=Math.max(0,q.t),b=k<1?1-Math.pow(1-k,3)*Math.cos(k*7):1,h=q.h*b;M.makeScale(1,Math.max(.001,h),1);M.setPosition(q.x,h/2,q.z);stem.setMatrixAt(q.i,M);M.makeScale(b,b,b);M.setPosition(q.x,h+.05,q.z);bud.setMatrixAt(q.i,M)}stem.instanceMatrix.needsUpdate=bud.instanceMatrix.needsUpdate=true}
   if(bridge>=0){bridge+=dt*9;const f=segs[segs.length-1];let done=true;for(const t of list)if(t.hidden&&t.up<1){const d=Math.hypot(t.x-f[0],t.z-f[1])-6;if(d<bridge){t.up=Math.min(1,t.up+dt*2.5);t.lit=.7;setM(t);setC(t)}if(t.up<1)done=false}if(done)bridge=-1}},
  dispose(){g.traverse(o=>{if(o.isMesh||o.isLine||o.isPoints)o.geometry.dispose();if(o.isInstancedMesh)o.dispose();if(o.material&&o.isMesh)o.material.dispose?.()});g.removeFromParent()}};
 // chaque lampadaire doit rester joignable sans se faufiler ; sinon, graine suivante (même résultat chez l'invité). `add` : obstacle envisagé par game.js.
 let pris=null,vuO=-1;W.joint=add=>{if(vuO!==obs.length){vuO=obs.length;pris=new Set(list.filter(t=>obs.some(o=>{const r=o.r+.37,x=o.x-t.x,z=o.z-t.z;return x*x+z*z<r*r})))}const ar=add?(add.r+.37)**2:0,s0=list.find(t=>hypot(t.x,t.z-2.5)<1.2),tour=pont=>{const free=t=>t&&(pont||!t.hidden)&&!pris.has(t)&&!(add&&(add.x-t.x)**2+(add.z-t.z)**2<ar),seen=new Set([s0]),q=[s0];while(q.length){const t=q.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=tiles.get(key(t.q+a,t.r+b));if(!seen.has(n)&&free(n)){seen.add(n);q.push(n)}}}return[...seen]},va=(all,l)=>all.some(t=>hypot(t.x-l.x,t.z-l.z)<2.2);
  const all=tour(0);return lamps.every(l=>va(all,l))&&(!boss||va(tour(1),boss))};
 if(boss&&!W.joint()){W.dispose?.();return build(zi,Z,H,(seed+1)%2**31,lost)}
 dec=decor(g,W,tiles,key,Z,!!H);W.dec=dec;W.falls=dec.falls;peint=dec.peint;for(const t of list)setC(t);return W}
