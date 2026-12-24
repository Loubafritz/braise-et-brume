// Hautes herbes en cubes (visuel seulement, sans `rnd`) : elles ondulent, s'écartent au passage et se coupent à l'arme, puis repoussent.
import * as T from 'three';
import {lots} from './lots.js';
import {lite} from './decor.js';
// Une allure par île (et Refuge, 6) : brins [nombre, hauteur, largeur], teinte des brins, têtes [couleur, taille, hauteur] ou rien.
const STY=[
 {n:6,h:.66,w:.13,c:0x3fae5a,k:.55,e:[0xfff3c8,.16,.12]},
 {n:5,h:.8,w:.08,c:0xe58a9a,k:.6,e:[0xfff0f2,.17,.26]},
 {n:5,h:.6,w:.1,c:0x7a5fd0,k:.55,e:[0xffe59a,.13,.13]},
 {n:7,h:.72,w:.07,c:0xe2b04a,k:.72,e:[0xffd873,.13,.27]},
 {n:6,h:.55,w:.13,c:0xc9702c,k:.6,e:null},
 {n:6,h:.52,w:.1,c:0xbfe0ff,k:.6,e:[0xffffff,.15,.1]},
 {n:6,h:.52,w:.12,c:0x58b84e,k:.5,e:[0xfff0b0,.15,.11]}];
const NP=8,PUSH={value:Array.from({length:NP},()=>new T.Vector4(0,0,0,0))},TM={value:0},VT={value:1};
// Brins (tige en deux cubes, le haut penché) et têtes d'une touffe, chacun en une géométrie.
function touffe(s,tete){const P=[],N=[],C=[],I=[],box=new T.BoxGeometry(1,1,1),p=box.attributes.position,n=box.attributes.normal;
 const cube=(x,y,z,w,h,d,c)=>{const b=P.length/3;for(let i=0;i<p.count;i++){P.push(x+p.getX(i)*w,y+p.getY(i)*h,z+p.getZ(i)*d);N.push(n.getX(i)*.35,n.getY(i)*.35+.65,n.getZ(i)*.35);const v=c*(p.getY(i)>0?1.12:.82);C.push(v,v,v)}for(let i=0;i<box.index.count;i++)if(i<18||i>23)I.push(b+box.index.getX(i))/* sans le dessous */};
 for(let i=0;i<s.n;i++){const a=i*2.4,r=.1+.32*Math.sqrt(i/s.n),x=Math.sin(a)*r,z=Math.cos(a)*r,h=s.h*(.65+.35*((i*7%5)/4)),ox=Math.sin(a)*s.w*.7,oz=Math.cos(a)*s.w*.7;
  if(!tete){cube(x,h*.3,z,s.w,h*.6,s.w,.8);cube(x+ox,h*.8,z+oz,s.w*.85,h*.42,s.w*.85,1.08)}else if(i%3===0)cube(x+ox*1.3,h+s.e[2]*.4,z+oz*1.3,s.e[1]*.85,s.e[2]*.9,s.e[1]*.85,1)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);box.dispose();return g}
const matH=()=>{const m=new T.MeshLambertMaterial({vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.uP=PUSH;s.uniforms.uT=TM;s.uniforms.uV=VT;
 s.vertexShader='uniform vec4 uP['+NP+'];uniform float uT,uV;attribute float aC;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;transformed.y*=aC;').replace('#include <project_vertex>',`
 vec4 hW=instanceMatrix*vec4(transformed,1.);vec3 hO=instanceMatrix[3].xyz;float hY=transformed.y*transformed.y*1.9;
 vec2 hB=uV*vec2(sin(uT*1.7+hO.x*.55+hO.z*.35),cos(uT*1.3+hO.z*.5))*.13+uV*vec2(.12,.07)*max(0.,sin(uT*.6-hO.x*.18-hO.z*.12));
 for(int i=0;i<${NP};i++){vec2 d=hO.xz-uP[i].xy;float l=length(d);hB+=d/max(l,.08)*uP[i].w*smoothstep(uP[i].z,0.,l);}
 hB=clamp(hB,-1.1,1.1);hW.xz+=hB*hY;hW.y-=dot(hB,hB)*hY*.45;
 vec4 mvPosition=modelViewMatrix*hW;gl_Position=projectionMatrix*mvPosition;`)};m.customProgramCacheKey=()=>'herbe';return m};
export function herbes(L,zi,big){const s=STY[L.hub?(L.hiver?5:6):zi]||STY[0],R=Math.random,px=L.seed%89,last=L.rooms.length-1,spots=[];
 const libre=(x,z)=>L.ok(x,z,.3)&&!L.pave?.(x,z)&&!L.obs.some(o=>Math.hypot(o.x-x,o.z-z)<o.r+.5)&&!(L.belv||[]).some(o=>Math.hypot(o.x-x,o.z-z)<3)&&![...L.lamps,...L.pads,...L.fires,...L.npcs,...L.caches].some(o=>Math.hypot(o.x-x,o.z-z)<1.5);
 for(const t of L.list){if(t.hidden||t.room===-1||(!L.hub&&t.room===last)||t.up<1)continue;const o=L.rooms[t.room],bord=o?Math.hypot(t.x-o.x,t.z-o.z)/o.r:1;
  const n=Math.sin(t.x*.47+px)*Math.cos(t.z*.43-px)+.5*Math.sin(t.x*.9+t.z*.8+px);if(n+bord*.75<.72)continue;for(let k=0;k<3;k++){const x=t.x+(R()-.5)*1.4,z=t.z+(R()-.5)*1.4;if(libre(x,z))spots.push([x,z,t])}}
 for(let i=spots.length;i--;){const j=Math.floor(R()*(i+1));[spots[i],spots[j]]=[spots[j],spots[i]]}
 const n=Math.min(spots.length,big?620:260);spots.length=n;if(!n)return{n:0,feux:[],cut:()=>[],step(){},enflamme:()=>false,flambe(){},montre(){}};
 const M=new T.Matrix4,c=new T.Color,v=new T.Color(s.c),geo=touffe(s),jm=s.e?matH():null,m=lots(geo,matH(),spots.map(q=>({x:q[0],z:q[1]})),{marge:3,attr:'aC',jumeau:s.e?[touffe(s,1),jm]:null}),par=new Map(),st=spots.map(()=>({k:1,g:1,t:0}));const suie=new T.Color(0x1c1512);const c2=new T.Color,tet=s.e&&new T.Color(s.e[0]).lerp(v,.3);
 const teint=i=>{const t=spots[i][2];L.couleur(t,c);c.lerp(v,s.k*(.55+.45*t.lit)).multiplyScalar(1+.12*Math.sin(i*2.7));if(st[i].b)c.lerp(suie,.85);m.setColorAt(i,c);/* les têtes suivent la lumière du sol, sinon elles font des confettis */if(tet){c2.copy(tet).lerp(c,.45*(1-t.lit)).multiplyScalar(.24+.76*t.lit);if(st[i].b)c2.lerp(suie,.85);m.setColorJ(i,c2)}};
 spots.forEach(([x,z,t],i)=>{const k=.8+R()*.45;M.makeRotationY(R()*6.283).scale(new T.Vector3(k,k,k)).setPosition(x,t.h-.02,z);m.setMatrixAt(i,M);teint(i);const a=par.get(t);a?a.push(i):par.set(t,[i])});
 L.g.add(m.g);
 L.teint=t=>{const a=par.get(t);if(a){a.forEach(teint)}};
 // Feu de prairie : `feux` = touffes en flammes. `gen` compte les bonds pour que le feu s'éteigne de lui-même.
 const NF=30,NC=6,fm=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0xffffff,fog:false}),NF*NC),fc=[0xe8380f,0xff6a14,0xffb52e].map(v=>new T.Color(v).multiplyScalar(1.2));fm.frustumCulled=false;fm.count=0;fm.setColorAt(0,fc[0]);L.g.add(fm);
 const max=zi===5?3:6;let actif=false;
 const allume=(i,gen)=>{const q=st[i];if(q.g<1||W.feux.length>=NF)return false;q.g=.16;q.t=26+R()*14;q.b=1;actif=true;teint(i);W.feux.push({i,x:spots[i][0],z:spots[i][1],y:spots[i][2].h,t:0,d:1.5+R()*.7,gen,s:0});return true};
 const W={n,m,feux:[],
  // Allume la touffe la plus proche de (x,z) à moins de r (toutes si `tout`).
  enflamme(x,z,r,tout){let b=-1,bd=r,k=0;for(let i=0;i<n;i++){if(st[i].g<1)continue;const d=Math.hypot(spots[i][0]-x,spots[i][1]-z);if(d<bd){if(tout){if(R()<.6&&allume(i,2))k++}else{bd=d;b=i}}}return tout?k>0:b>=0&&allume(b,0)},
  flambe(dt){for(const f of[...W.feux]){f.t+=dt;if(!f.s&&f.t>.32){f.s=1;if(f.gen<max)for(let i=0;i<n;i++)if(st[i].g>=1&&Math.hypot(spots[i][0]-f.x,spots[i][1]-f.z)<1.45&&R()<.72)allume(i,f.gen+1)}}W.feux=W.feux.filter(f=>f.t<f.d)},
  // Invité : flammes reçues de l'hôte, herbe locale brûlée dessous.
  montre(l){const v=W.feux;W.feux=l.map(([x,z])=>v.find(f=>Math.hypot(f.x-x,f.z-z)<.3)||{x,z,y:0,t:.3,d:9,s:1,nv:1});for(const f of W.feux)if(f.nv){f.nv=0;for(let i=0;i<n;i++)if(st[i].g>=1&&Math.hypot(spots[i][0]-f.x,spots[i][1]-f.z)<.9){st[i].g=.16;st[i].t=30;st[i].b=1;actif=true;teint(i)}}},
  // Coupe devant (x,z) : renvoie quelques endroits coupés pour les brins qui volent.
  cut(x,z,re,a,arc=6.283){const f=[];for(let i=0;i<n;i++){const q=st[i];if(q.g<1)continue;const dx=spots[i][0]-x,dz=spots[i][1]-z,d=Math.hypot(dx,dz);if(d>re||(d>.6&&Math.abs(((Math.atan2(dx,dz)-a+Math.PI)%6.283+6.283)%6.283-Math.PI)>arc/2+.15))continue;q.g=.22;q.t=22+R()*14;actif=true;m.getColorAt(i,c);if(f.length<9)f.push([spots[i][0],spots[i][1],c.getHex()])}return f},
  step(dt,time,who,calme){const q=lite.on?.4:lite.n>=2?.6:1;if(q!==W.q){W.q=q;m.densite(q)}TM.value=time;VT.value=calme?0:1;
   for(let i=0;i<NP;i++){const p=who[i],u=PUSH.value[i];if(p&&!((p.y||0)>1))u.set(p.x,p.z,(p.r||.4)+.85,1.25);else u.set(0,0,0,0)}
   let k=0;for(const f of W.feux.slice(0,NF)){const v=Math.min(1,f.t*5,Math.max(0,(f.d-f.t)*3));for(let j=0;j<NC;j++){const u=(time*(1.5+j*.13)+f.x*3.1+j*.37)%1,a=j*2.4+f.z,r=.3*(1-u*.7),w=(.34-.27*u)*v;M.makeScale(w,w*1.25,w).setPosition(f.x+Math.sin(a+u*2)*r,f.y+.12+u*1.15*v,f.z+Math.cos(a+u*2)*r);fm.setMatrixAt(k,M);fm.setColorAt(k++,fc[u<.35?2:u<.7?1:0])}}
   if(k||fm.count){fm.count=k;fm.instanceMatrix.needsUpdate=fm.instanceColor.needsUpdate=true}
   if(!actif)return;actif=false;for(let i=0;i<n;i++){const q=st[i];if(q.t>0&&(q.t-=dt)<=0){q.g=1;if(q.b){q.b=0;teint(i)}}if(q.t>0||Math.abs(q.k-q.g)>.004){actif=true;q.k+=(q.g-q.k)*(1-Math.exp(-dt*(q.g<1?26:.9)));if(Math.abs(q.k-q.g)<=.004)q.k=q.g;m.pose(i,q.k)}}}};return W}
