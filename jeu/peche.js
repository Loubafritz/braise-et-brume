// Pêche au Refuge (chacun pour soi, visuel et collection seulement) : ponton, canne, bouchon et poissons de cubes.
import * as T from 'three';
import {add,mat,glow,bloc,souder,grain,halo} from './models.js';
const S=Math.sin,C=Math.cos;
// Poissons : n nom, p phrase, c [corps, ventre, nageoires], f forme, w poids au tirage, z éclat de gardien demandé (-1 = dès le début), s 1 soir / 2 jour, v cire
export const POI=[
 {n:'Mèchelette',p:'Petite, vive, et toujours un peu pressée.',c:[0xe9a24a,0xf8e3b0,0xc9703a],f:0,w:10,z:-1,v:2},
 {n:'Carpe de brume',p:'Elle fait la timide derrière son propre nuage.',c:[0x9fb4c8,0xe8f0f6,0x7f8fb0],f:1,w:9,z:-1,v:2},
 {n:'Godasse perdue',p:'Pointure 38. Elle a l’air contente de sortir.',c:[0x8a5c3c,0xb98a58,0x5e3d2a],f:5,w:4,z:-1,v:1},
 {n:'Nénufin',p:'Il porte sa feuille comme un chapeau.',c:[0x5fae6a,0xcfeab0,0xf4c8d6],f:1,w:8,z:0,v:4},
 {n:'Sardine de cuivre',p:'Elle tinte quand on la secoue. Ne la secoue pas.',c:[0xc27a4a,0xf0c49a,0x6fb0a0],f:0,w:8,z:1,v:5},
 {n:'Poisson-lune des toits',p:'Il ne sort que le soir, pour voir son reflet.',c:[0xbfb4f0,0xf6f2ff,0x8d7fdc],f:2,w:7,z:2,s:1,v:9},
 {n:'Raie cerf-volant',p:'Le vent la porte presque aussi bien que l’eau.',c:[0x58b8a4,0xe6f6ea,0xe9a24a],f:3,w:6,z:3,v:7},
 {n:'Ciragone',p:'Sa tête est une bougie. Il lit au lit.',c:[0xf0dfb4,0xfff6dc,0xd99a3c],f:4,w:6,z:4,s:1,v:10},
 {n:'Givrette',p:'Garde-la au frais, elle préfère.',c:[0xa8d8f0,0xffffff,0x6aa6d8],f:0,w:6,z:5,s:2,v:8},
 {n:'Le Vieux Veilleur',p:'On dit qu’il a vu s’allumer le tout premier phare.',c:[0x3f5f8a,0xd0a94e,0xffd27a],f:6,w:1.4,z:2,s:1,v:40}];
export function poisson(k){const d=POI[k],g=new T.Group(),[a,b,c]=d.c.map(v=>mat(v)),o=mat(0x1c2030),bl=mat(0xf6f3ea),f=d.f;grain(.11);
 const oeil=(x,y,z)=>{for(const s of[-1,1]){bloc(g,s*x,y,z,.08,.2,.2,bl);bloc(g,s*(x+.03),y,z+.02,.06,.11,.11,o)}};
 if(f===5){bloc(g,0,-.12,.1,.42,.34,.95,a);bloc(g,0,.25,-.22,.4,.55,.42,a);bloc(g,0,-.33,.08,.48,.12,1.05,c);bloc(g,0,.55,-.22,.46,.12,.48,b);for(let i=0;i<3;i++)bloc(g,0,.08,.08+i*.14,.3,.05,.06,b)}
 else if(f===3){for(let i=0;i<5;i++)for(const s of[-1,1])bloc(g,s*i*.17,.02-i*.01,-.02-i*.08,.19,.14-i*.015,.95-i*.17,i%2?b:a);bloc(g,0,.06,.1,.26,.2,.9,a);for(let i=0;i<5;i++)bloc(g,0,0,-.55-i*.16,.07,.07,.16,i%2?c:b);oeil(.13,.14,.42)}
 else{const L=[.62,.6,.5,.62,.8,.5,.82][f],H=[.3,.42,.56,.3,.28,.3,.5][f],W=[.2,.27,.22,.2,.2,.2,.32][f];add(g,'sph',a,0,0,0,W,H,L);add(g,'sph',b,0,-H*.3,.05,W*.86,H*.68,L*.86);bloc(g,0,H*.95,-.05,.08,.24,L*.8,c);for(const s of[-1,1])bloc(g,s*(W+.05),-.05,.08,.14,.08,.26,c).rotation.z=s*.5;bloc(g,0,.14,-L-.12,.08,.3,.24,c);bloc(g,0,-.12,-L-.12,.08,.26,.24,c);bloc(g,0,0,-L,.1,.18,.2,a);oeil(W*.86,H*.25,L*.62);bloc(g,0,-H*.12,L*.98,.12,.07,.06,c);
  if(k===3){bloc(g,0,H+.2,.05,.62,.07,.5,mat(0x4f9a52));bloc(g,.1,H+.3,.05,.18,.14,.18,c)}if(f===4){bloc(g,0,H+.18,L*.55,.13,.34,.13,bl);bloc(g,0,H+.44,L*.55,.11,.18,.11,glow(0xffc85a),false)}if(f===6){for(let i=0;i<4;i++)bloc(g,(i%2?1:-1)*W*.9,-.05+i*.08,-.3+i*.18,.08,.1,.1,glow(0xffd98a),false);bloc(g,0,H+.3,L*.5,.07,.5,.07,b);bloc(g,0,H+.5,L*.75,.07,.07,.4,b);bloc(g,0,H+.36,L*.95,.18,.24,.18,glow(0xffd27a),false);for(const s of[-1,1])bloc(g,s*W*.7,-H*.55,L*.8,.07,.4,.07,bl)}
  if(k===4)for(let i=0;i<3;i++)bloc(g,0,.02,-.3+i*.26,W*2.15,.34,.07,c)}
 grain(.16);souder(g,1);return g}
export function ponton(){const g=new T.Group(),b=mat(0x8a5c3c),b2=mat(0x6b4530),b3=mat(0xa87a4e);for(let i=0;i<9;i++)bloc(g,(i%2)*.04,-.06,.2+i*.34,1.5,.14,.31,[b,b3,b][i%3]);for(const s of[-1,1])for(const z of[.5,2.9]){bloc(g,s*.72,-1.3,z,.2,3.3,.2,b2);bloc(g,s*.72,.42,z,.3,.12,.3,b3)}bloc(g,.72,.8,2.9,.12,.7,.12,b2);bloc(g,.72,1.2,2.9,.26,.3,.26,glow(0xffd27a),false);bloc(g,.72,1.4,2.9,.36,.09,.36,mat(0xc9a24a));bloc(g,-.5,.2,1,.42,.36,.42,mat(0x6f9ab8));bloc(g,-.5,.4,1,.48,.08,.48,mat(0xc9d6de));grain(.16);souder(g,1);return g}
// Une partie de pêche. `h` = {burst,son,dit,prix(k,x,z),soir(),sh()} fournis par game.js.
export function peche(sc,h,calm){const box=new T.BoxGeometry(1,1,1),ca=new T.Group(),bo=new T.Group(),fil=new T.InstancedMesh(box,mat(0xf4efe0),14),M=new T.Matrix4,V=new T.Vector3;
 grain(.16);for(let i=0;i<7;i++)bloc(ca,0,.1+i*.24,.1+i*.24,.12-i*.009,.36,.12-i*.009,mat(i<2?0x5e3d2a:0xb98a58)).rotation.x=.785;souder(ca);bloc(bo,0,0,0,.24,.2,.24,mat(0xf6f1e4));bloc(bo,0,.16,0,.24,.14,.24,mat(0x4f86b0));bloc(bo,0,.3,0,.07,.2,.07,mat(0x3a2c24));souder(bo);fil.frustumCulled=false;fil.castShadow=false;
 let st=0,t=0,fin=0,f=null,o=null,k=0;/* 0 rien, 1 lancer, 2 attente, 3 ça mord, 4 prise */
 const z={on:false,get etat(){return st}};
 const range=()=>{ca.removeFromParent();bo.removeFromParent();fil.removeFromParent();f?.removeFromParent();f=null;st=0;z.on=false};
 const tire=()=>{const sh=h.sh(),soir=h.soir(),l=POI.map((d,i)=>[i,(d.z<0||sh>>d.z&1)&&(!d.s||(d.s===1)===!!soir)?d.w:0]);let r=Math.random()*l.reduce((s,q)=>s+q[1],0);for(const[i,w]of l){r-=w;if(w&&r<=0)return i}return 0};
 return Object.assign(z,{range,verbe(){return['Lancer','…','Attends','Ferre !','…'][st]},tire,
  // Appui : lancer, ferrer, ou ramener trop tôt.
  appui(p,s){if(st===0){o=s;o.ok=0;st=1;t=0;z.on=true;sc.add(ca,bo,fil);h.son('swing')}else if(st===2){h.dit('Trop tôt ! Attends que le bouchon plonge.');range()}else if(st===3){k=tire();st=4;t=0;f=poisson(k);sc.add(f);h.son('dash');h.burst(o.bx,-2.4,o.bz,26,0xeaf8ff,6,.2)}},
  step(dt,time,p){if(!st)return;t+=dt;if(Math.hypot(p.x-o.x,p.z-o.z)>1.3||p.y>.6&&st<3){range();return}
   const sx=S(o.a),sz=C(o.a),hx=p.x+sx*.45,hz=p.z+sz*.45;ca.position.set(hx,.75,hz);ca.rotation.set(st===3?.28:st===4?-.5:0,o.a,0,'YXZ');
   const tx=hx+sx*1.62,ty=st===4?2.7:st===3?2.05:2.4,tz=hz+sz*1.62;let x=o.bx,y=-2.72,zz=o.bz;
   if(st===1){const u=Math.min(1,t/.7);x=tx+(o.bx-tx)*u;zz=tz+(o.bz-tz)*u;y=ty+(-2.72-ty)*u*u+S(u*3.14)*1.4;if(u>=1){st=2;t=0;fin=2.2+Math.random()*3.4;h.burst(o.bx,-2.6,o.bz,8,0xeaf8ff,3,.16);h.son('step')}}
   else if(st===2){y+=S(time*2.4)*.07-(fin-t<1.1&&S(time*9)>.5?.16:0);if(t>fin){st=3;t=0;h.son('coin');h.burst(o.bx,-2.6,o.bz,16,0xeaf8ff,4,.18)}}
   else if(st===3){y+=-.3+S(time*26)*.1;x+=S(time*19)*.12;if(Math.random()<dt*14)h.burst(o.bx,-2.6,o.bz,2,0xeaf8ff,3,.15);if(t>(calm?1.9:1.15)){h.dit('Il s’est échappé !');range();return}}
   else{const u=Math.min(1,t/.75),e=u*u*(3-2*u);x=o.bx+(p.x-o.bx)*e;zz=o.bz+(p.z-o.bz)*e;y=-2.7+(3.15+2.7)*e+S(u*3.14)*1.6;f.position.set(x,y+(u>=1&&!calm?S(time*4)*.08:0),zz);f.scale.setScalar(u>=1?1.25:.8+u*.45);f.rotation.set(u<1?-1.2*(1-u):0,u<1?o.a+3.14:.6+1.2+S(time*1.6)*(calm?0:.7),0);if(u>=1&&!o.ok){o.ok=1;h.prix(k,x,zz)}if(t>2.7){range();return}bo.visible=fil.visible=false;return}
   bo.visible=fil.visible=true;bo.position.set(x,y,zz);for(let i=0;i<14;i++){const u=(i+.5)/14;V.set(tx+(x-tx)*u,ty+(y+.3-ty)*u-S(u*3.14)*(st===3?.05:.5),tz+(zz-tz)*u);const l=Math.hypot(x-tx,y-ty,zz-tz)/14;M.makeRotationFromEuler(new T.Euler(Math.atan2(ty-y,Math.hypot(x-tx,zz-tz)),Math.atan2(x-tx,zz-tz),0,'YXZ')).scale(new T.Vector3(.035,.035,l*1.12)).setPosition(V);fil.setMatrixAt(i,M)}fil.instanceMatrix.needsUpdate=true}})}
