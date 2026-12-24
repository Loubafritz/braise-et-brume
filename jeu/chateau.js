// Le château de Mélusine : en mer, face au Refuge. Une partie de plus à chaque fois qu'elle est libérée (cinq au total). Visuel seulement.
import * as T from 'three';
import {add,mat,glow,bloc,souder,grain,halo} from './models.js';
const S=Math.sin,C=Math.cos;
export const PARTIES=['la porte d’eau','le donjon','les tours jumelles','la grande flèche','la couronne de lumière'];
export const PAL=()=>({p:mat(0xe9e4dc),p2:mat(0xc9c6cc),p3:mat(0xf7f3ea),t:mat(0x2f8f96),t2:mat(0x53b9ae),v:mat(0x7a63c0),or:mat(0xdcae48),bo:mat(0x7a5038),eau:mat(0x6cc4e4),eau2:mat(0xb9ecf8),fe:glow(0xffd98a)});
// Tour ronde : fût à bandeaux, créneaux, toit d'écailles et épi doré
export function tour(f,c,x,z,r,y,h,toit=5,fen=[.45]){add(f,'cyl',c.p,x,y+h/2,z,r,h,r);add(f,'cyl',c.p2,x,y+.25,z,r*1.12,.5,r*1.12);add(f,'cyl',c.p3,x,y+h*.62,z,r*1.06,.3,r*1.06);add(f,'cyl',c.p2,x,y+h,z,r*1.2,.45,r*1.2);
 const n=Math.round(r*6);for(let i=0;i<n;i++){const a=i*6.2832/n;bloc(f,x+S(a)*r*1.12,y+h+.5,z+C(a)*r*1.12,.4,.55,.4,i%2?c.p:c.p3).rotation.y=a}
 for(let i=0;i<toit;i++)add(f,'cyl',i%2?c.t2:c.t,x,y+h+.75+i*.55,z,Math.max(.28,r*(1.02-i/toit*.95)),.58,Math.max(.28,r*(1.02-i/toit*.95)));const Y=y+h+.75+toit*.55;bloc(f,x,Y+.15,z,.26,.8,.26,c.or);bloc(f,x,Y+.65,z,.44,.3,.44,c.or);
 for(const k of fen)for(const a of[-.75,.75]){const X=x+S(a)*r*.98,Z=z+C(a)*r*.98,q=bloc(f,X,y+h*k,Z,.5,.95,.24,c.fe,false);q.rotation.y=a;const s=bloc(f,X,y+h*k+.6,Z,.78,.2,.36,c.or);s.rotation.y=a}}
const PART=[
 // La porte d'eau : quai, arche, deux tourelles et l'eau qui en sort
 (f,c)=>{for(const k of[-1,1]){add(f,'cyl',c.p,k*2.1,1.6,4.1,.85,2.8,.85);add(f,'cyl',c.p2,k*2.1,3.05,4.1,1,.35,1);for(let i=0;i<3;i++)add(f,'cyl',i%2?c.t2:c.t,k*2.1,3.45+i*.45,4.1,.9-i*.27,.48,.9-i*.27);bloc(f,k*2.1,4.95,4.1,.2,.5,.2,c.or);bloc(f,k*2.1,1.9,4.96,.4,.75,.16,c.fe,false);for(let i=0;i<3;i++)bloc(f,k*(3.5+i*.75),1,3.5-i*.85,1,1.5+(i%2)*.25,.9,i%2?c.p:c.p2)}
  for(let i=0;i<7;i++){const a=(i-3)*.5;bloc(f,S(a)*1.45,1.75+C(a)*1.15,4.1,.62,.55,.95,i%2?c.p3:c.p2).rotation.z=-a}bloc(f,0,3.35,4.1,.6,.6,1,c.v);bloc(f,0,.5,4.6,2.2,.22,2.6,c.eau);bloc(f,0,.63,4.5,1.2,.06,2.2,c.eau2);bloc(f,0,-1.1,6,2.2,3,.3,c.eau);for(const x of[-.65,.1,.7])bloc(f,x,-1.1,6.17,.3,2.9,.12,c.eau2)},
 // Le donjon
 (f,c)=>{bloc(f,0,2.7,0,4.2,4.6,3.8,c.p);bloc(f,0,.75,0,4.7,.7,4.3,c.p2);bloc(f,0,3.3,0,4.35,.26,3.95,c.p3);bloc(f,0,5.1,0,4.7,.4,4.3,c.p2);for(let i=0;i<5;i++)for(const k of[-1,1]){bloc(f,(i-2)*1.02,5.55,k*1.95,.5,.6,.4,i%2?c.p:c.p3);bloc(f,k*2.15,5.55,(i-2)*.92,.4,.6,.5,i%2?c.p:c.p3)}bloc(f,0,1.5,1.95,1.3,2,.2,c.bo);bloc(f,0,2.6,1.98,1.6,.3,.3,c.or);for(const x of[-1.35,1.35]){bloc(f,x,2.3,1.93,.55,1.05,.14,c.fe,false);bloc(f,x,4.2,1.93,.55,.8,.14,c.fe,false);bloc(f,x,2.95,1.97,.8,.18,.24,c.or)}bloc(f,0,4.25,1.95,.9,.9,.16,c.v);bloc(f,0,4.25,2.05,.4,.4,.12,c.or)},
 // Les tours jumelles
 (f,c)=>{for(const k of[-1,1]){tour(f,c,k*3.4,.2,1.25,.3,k>0?5.6:6.6,5,[.36,.8]);for(let i=0;i<3;i++)bloc(f,k*3.6,1.3,1.5+i*.75,.7,2-.2*(i%2),.74,i%2?c.p2:c.p);bloc(f,k*3.4,3,1.42,.5,1.6,.1,c.v);bloc(f,k*3.4,2.2,1.46,.24,.24,.1,c.or)}},
 // La grande flèche et ses passerelles
 (f,c)=>{tour(f,c,0,-1.2,1.55,4.8,5,7,[.35,.78]);for(const k of[-1,1]){bloc(f,k*1.9,6.05,-.4,2.3,.32,.9,c.p2);for(let i=0;i<4;i++)bloc(f,k*(1.1+i*.55),6.4,.02,.24,.42,.2,c.p3);add(f,'cyl',c.p,k*1.7,6.4,-2.2,.6,3.2,.6);for(let i=0;i<4;i++)add(f,'cyl',i%2?c.t2:c.t,k*1.7,8.2+i*.42,-2.2,.78-i*.19,.45,.78-i*.19)}},
 // La couronne de lumière : lanternes partout, bannières, jardin
 (f,c)=>{const l=[[2.1,5.4,4.1],[-2.1,5.4,4.1],[0,14.7,-1.2],[-3.4,10.9,.2],[3.4,9.9,.2]];for(const[x,y,z]of l){bloc(f,x,y,z,.62,.62,.62,c.fe,false);bloc(f,x,y+.4,z,.8,.16,.8,c.or);bloc(f,x,y-.38,z,.7,.14,.7,c.or)}
  for(let i=0;i<14;i++){const a=i*.4488+.2,R=5.1;if(Math.abs(S(a))<.45&&C(a)>0)continue;bloc(f,S(a)*R,.75,C(a)*R,.95,.7,.95,i%2?mat(0x5fa566):mat(0x7fbf70));bloc(f,S(a)*R,1.2,C(a)*R,.45,.35,.45,i%3?mat(0xf2c0d8):mat(0xcbb4ff))}}];
export function chateau(L,Z,n,vx,vz){
 // Une place libre en mer : la plus proche, plutôt derrière le village (en haut de l'écran), sans rien cacher
 let b=null;const tr=L.trav?.liste||[];for(let x=-60;x<=60;x+=2)for(let z=-60;z<=60;z+=2){const d=Math.hypot(x,z);if(d<16||d>60||tr.some(m=>Math.hypot(m.x-x,m.z-z)<13.5))continue;let ok=1;for(const t of L.list){const dx=t.x-x,dz=t.z-z;if(dx*dx+dz*dz<72){ok=0;break}const av=-(dx*vx+dz*vz),la=Math.abs(dx*vz-dz*vx);if(av>0&&av<17&&la<7.5){ok=0;break}}if(!ok)continue;if(tr.some(m=>{const dx=m.x-x,dz=m.z-z,av=-(dx*vx+dz*vz);return av>0&&av<17&&Math.abs(dx*vz-dz*vx)<9}))continue;const s=d+(x*vx+z*vz)*.25;if(!b||s<b.s)b={x,z,s}}
 if(!b)return null;const g=new T.Group(),c=PAL(),so=new T.Group(),ro=[mat(Z.side),mat(Z.dead),mat(0x8fae86)];grain(.55);add(so,'cyl',ro[0],0,-2.4,0,5.7,3,5.7);add(so,'cyl',ro[1],0,-.6,0,6.2,.9,6.2);add(so,'cyl',ro[2],0,.1,0,6,.55,6);for(let k=0;k<13;k++){const a=k*.4833;bloc(so,S(a)*6,-2.3+(k%3)*.45,C(a)*6,1.8,1.6,1.8,ro[k%2]).rotation.y=a}souder(so);g.add(so);
 const P=[];for(let i=0;i<Math.min(5,n);i++){const f=new T.Group();grain(.34);PART[i](f,c);souder(f,1);g.add(f);P.push(f)}
 let h=null,gt=null;if(n>4){h=halo(0xffd79a,20,.12);h.position.set(0,8,-4.5);P[4].add(h);// gouttes qui montent en couronne autour de la flèche
  gt=new T.InstancedMesh(new T.BoxGeometry(.3,.3,.3),glow(0xc8f4ff),36);gt.frustumCulled=false;P[4].add(gt)}
 grain(.16);g.position.set(b.x,0,b.z);g.rotation.y=Math.atan2(vx,vz);L.g.add(g);const M=new T.Matrix4();let neuf=null,u=0;
 return{x:b.x,z:b.z,n:P.length,g,
  // la dernière partie sort de l'eau
  pousse(){neuf=P.at(-1);u=0;if(neuf)neuf.scale.set(1,.01,1)},
  step(t,dt,calme,burst){if(neuf){u=Math.min(1,u+dt/2.8);const e=1-Math.pow(1-u,3);neuf.scale.set(.7+.3*e,Math.max(.01,e*(1+S(u*9.4)*.08*(1-u))),.7+.3*e);if(burst&&u<1&&Math.random()<dt*34){const q=Math.random()*6.28;burst(b.x+S(q)*4,.5+e*7*Math.random(),b.z+C(q)*4,4,[0x8fe0ff,0xe8fbff,0xcbb4ff][Math.floor(Math.random()*3)],5,.24)}if(u>=1){neuf.scale.set(1,1,1);neuf=null}}
   if(gt){if(calme)t=0;for(let i=0;i<36;i++){const k=(i/36+t*.05)%1,a=i*.5236+t*.35,R=2.5+S(k*3.14)*.7;M.makeRotationY(a).setPosition(S(a)*R,8+k*5.5,-1.2+C(a)*R);gt.setMatrixAt(i,M)}gt.instanceMatrix.needsUpdate=true;h.material.opacity=.15+(calme?0:.04*S(t*1.7))}}}}
