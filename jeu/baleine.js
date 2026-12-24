// La baleine-jardin : une géante de cubes qui longe les îles, souffle et replonge. Visuel seulement (Math.random), jamais près des dalles.
import * as T from 'three';
import {add,mat,glow,bloc,souder,grain,halo} from './models.js';
const PEAU=[[0x79c9b6,0xe2f7ea],[0xe3a3a6,0xfff0ea],[0x9187e0,0xe6e2ff],[0x7fa9dc,0xeef6ff],[0xc99a62,0xfaeccb],[0x9cc2e4,0xffffff],[0x86b9e6,0xf3fbff]];
function corps(zi){const[c0,c1]=PEAU[zi]||PEAU[6],c=mat(c0),c2=mat(new T.Color(c0).multiplyScalar(.78)),cl=mat(c1),he=mat(0x6fae52),he2=mat(0x54903f),te=mat(0x7a5a3c),g=new T.Group(),f=new T.Group();
 grain(.46);add(f,'sph',c,0,0,0,2.7,1.9,5.2);add(f,'sph',c,0,.15,2.4,2.35,1.65,3);add(f,'sph',c2,0,.35,-3.6,1.5,1.1,2.6);grain(.3);
 for(const k of[-1,1]){for(let i=0;i<4;i++)bloc(f,k*(2.1-i*.12),-.25-(i%2)*.1,4.1-i*.75,.5,.3,.62,cl);bloc(f,k*2.05,.62,3.5,.5,.62,.7,mat(0xf4f1e6));bloc(f,k*2.24,.6,3.62,.22,.4,.36,mat(0x1c2030));bloc(f,k*2.36,.7,3.72,.06,.14,.14,glow(0xfff6dc),false);bloc(f,k*2.05,1.02,3.5,.62,.2,.86,c2)}
 for(let i=0;i<11;i++){const a=i*2.4,x=Math.sin(a)*1.7,z=1+Math.cos(a*1.3)*3.6;bloc(f,x,1.35-Math.abs(x)*.28,z,.34,.26,.34,cl)}
 bloc(f,0,1.72,3.2,.7,.22,.5,c2);bloc(f,0,1.84,3.2,.36,.1,.24,mat(0x222a38));
 // Le jardin sur son dos
 add(f,'cyl',te,0,1.72,-.5,1.75,.4,2);add(f,'cyl',he,0,2,-.5,1.85,.3,2.1);for(let i=0;i<9;i++){const a=i*.7;bloc(f,Math.sin(a)*1.75,1.86,-.5+Math.cos(a)*2,.5,.34+(i%3)*.16,.5,i%2?he:he2)}
 const J=[()=>{for(let i=0;i<4;i++)bloc(f,-.6,2.3+i*.4,-1,.34,.44,.34,te);for(let i=0;i<18;i++){const a=i*2.4,r=.3+(i%5)*.2;bloc(f,-.6+Math.sin(a)*r,3.9+(i%4)*.28-r*.2,-1+Math.cos(a)*r,.6,.5,.6,mat(i%3?0xf0a2bd:0xf8cfda))}},
  ()=>{for(let i=0;i<7;i++)bloc(f,-.7+Math.sin(i*2.4)*.7,2.6+(i%3)*.2,-1+Math.cos(i*2.4)*.7,.4,1+(i%3)*.6,.4,mat(i%2?0xf6e2e2:0xe9b9c2)).rotation.set(.2*Math.sin(i),i,.2*Math.cos(i))},
  ()=>{const o=mat(0xd0a94e);bloc(f,-.6,2.6,-1,.3,.9,.3,mat(0x5a5396));for(let i=0;i<12;i++){const a=i*.5236;bloc(f,-.6+Math.sin(a)*.95,3.7+Math.cos(a)*.95,-1,.3,.3,.22,o)}bloc(f,-.6,3.7,-1,.5,.5,.5,glow(0xbfd0ff),false)},
  ()=>{const m=mat(0xf0e2c4);for(let i=0;i<4;i++)bloc(f,-.6,2.4+i*.42,-1,1.05-i*.12,.44,1.05-i*.12,m);bloc(f,-.6,4.15,-1,.95,.36,.95,mat(0xc9553f));bloc(f,-.6,4.45,-1,.55,.3,.55,mat(0x9c3c2e))},
  ()=>{for(const[x,z,h]of[[-.9,-1.2,1.5],[-.2,-1.5,.9],[-.6,-.5,1.1]]){bloc(f,x,2.1+h/2,z,.5,h,.5,mat(0xf0dfb4));bloc(f,x,2.35+h,z,.24,.36,.24,glow(0xffb13a),false)}},
  ()=>{bloc(f,-.6,2.4,-1,.34,.6,.34,te);for(let i=0;i<4;i++){bloc(f,-.6,2.9+i*.46,-1,1.6-i*.38,.34,1.6-i*.38,mat(0x4f8a6a));bloc(f,-.6,3.1+i*.46,-1,1.3-i*.36,.12,1.3-i*.36,mat(0xf4f8ff))}}];(J[zi]||J[0])();
 // Un petit réverbère toujours allumé
 const po=mat(0x3a4258);bloc(f,.7,2.8,.5,.16,1.4,.16,po);bloc(f,.7,3.55,.5,.56,.14,.56,mat(0xc9a24a));bloc(f,.7,4.16,.5,.6,.16,.6,mat(0xc9a24a));
 grain(.16);souder(f,1);g.add(f);const lm=glow(0x6a5c40),lp=bloc(g,.7,3.85,.5,.38,.46,.38,lm,false),h=halo(0xffc866,1,.5);h.position.set(.7,3.85,.5);h.visible=false;g.add(h);
 const q=new T.Group();q.position.set(0,.45,-5.2);bloc(q,0,0,-.6,1.1,.8,1.6,c2);bloc(q,0,.05,-1.6,.8,.5,1,c2);for(const k of[-1,1]){bloc(q,k*.9,.1,-2.3,1.3,.34,1.1,c);bloc(q,k*1.8,.16,-2.75,1,.28,1,c);bloc(q,k*2.4,.2,-3.15,.6,.22,.7,cl)}souder(q);g.add(q);
 const n=[-1,1].map(k=>{const w=new T.Group();w.position.set(k*2.2,-.35,1.5);bloc(w,k*.8,0,-.2,1.7,.3,1.2,c2);bloc(w,k*1.8,-.05,-.6,.9,.24,.9,cl);souder(w);g.add(w);return w});
 g.traverse(o=>{if(o.isMesh)o.receiveShadow=true});return{g,q,n,lm,h}}
// Monture de la promenade (réverbère allumé) et poteau à cloche qui l'appelle.
export function monture(zi){const b=corps(zi);b.lm.color.set(0xffd98a);b.h.visible=true;b.h.scale.setScalar(5);return b}
export function cloche(){const g=new T.Group(),b=mat(0x7a5136),b2=mat(0x5e3d2a),o=mat(0xd0a94e);bloc(g,0,.12,0,.6,.24,.6,b2);bloc(g,0,1.1,0,.2,2,.2,b);bloc(g,.3,2.05,0,.9,.16,.18,b2);bloc(g,.12,1.8,0,.12,.4,.12,b);const c=new T.Group();c.position.set(.58,1.95,0);bloc(c,0,-.12,0,.1,.2,.1,b2);bloc(c,0,-.28,0,.28,.18,.28,o);bloc(c,0,-.46,0,.38,.22,.38,o);bloc(c,0,-.6,0,.5,.1,.5,o);bloc(c,0,-.7,0,.12,.14,.12,b2);const p=mat(0x86b9e6);bloc(g,-.02,1.35,.13,.52,.26,.06,p);bloc(g,-.34,1.42,.13,.14,.2,.06,p);bloc(g,.16,1.38,.17,.05,.06,.03,b2);souder(g,1);souder(c);g.add(c);g.cl=c;return g}
export function baleine(L,zi,vx,vz){const b=corps(zi);b.g.visible=false;L.g.add(b.g);let t=8+Math.random()*8,s=null;
 // Cherche un couloir de mer libre qui passe dans l'image, près du héros.
 const libre=(x,z,a)=>{const sx=Math.sin(a),sz=Math.cos(a);for(const t of L.list){const dx=t.x-x,dz=t.z-z,u=dx*sx+dz*sz;if(u>-12.5&&u<12.5&&Math.abs(dx*sz-dz*sx)<4.2)return false}for(const m of L.monu?.liste||L.trav?.liste||[]){const dx=m.x-x,dz=m.z-z,u=dx*sx+dz*sz;if(u>-(L.trav?14.5:16)&&u<(L.trav?14.5:16)&&Math.abs(dx*sz-dz*sx)<(L.trav?6.9:8))return false}return true};
 const part=(hx,hz)=>{for(let k=0;k<(L.trav?400:140);k++){const e=L.trav?1.15:1,r=(Math.random()*2-1)*12*e,u=(Math.random()*14-4)*e,x=hx+vz*r-vx*u,z=hz-vx*r-vz*u,a=Math.random()*6.283;if(libre(x,z,a))return{x,z,a,t:0,f:0,e:0}}return null};
 const debut=()=>{b.lm.color.set(0x6a5c40);b.h.visible=false;b.h.scale.setScalar(5)};
 return{g:b.g,get s(){return s},invite:false,
  // Même passage chez l'invité : l'hôte annonce `x,z,a`.
  lance(x,z,a){s={x,z,a,t:0,f:0,e:0};debut()},
  // Position si elle est assez sortie de l'eau et que son réverbère est encore éteint.
  cible(){if(!s||s.on||b.g.position.y<-5.4)return null;return[b.g.position.x,b.g.position.z]},
  allume(){if(!s||s.on)return;s.on=1;b.lm.color.set(0xffd98a);b.h.visible=true},force(hx,hz){s=part(hx,hz);debut();return s},step(dt,time,hx,hz,burst,son,dit){
  if(!s){if(this.invite)return;t-=dt;if(t<=0){t=3;s=part(hx,hz);if(s){debut();dit?.(s)}}if(!s)return}
  s.t+=dt;const D=12,k=s.t/D;if(k>=1){s=null;t=30+Math.random()*30;b.g.visible=false;return}
  const sx=Math.sin(s.a),sz=Math.cos(s.a),d=(k-.5)*23,up=Math.min(1,Math.sin(k*3.1416)*1.7),e=up*up*(3-2*up),y=-9+e*5.15+Math.sin(time*1.4)*.14*e;
  b.g.visible=true;b.g.position.set(s.x+sx*d,y,s.z+sz*d);b.g.rotation.set(-.32*Math.cos(k*3.1416)*(1-e*.55),s.a,Math.sin(time*.9)*.04,'YXZ');b.q.rotation.x=Math.sin(time*2.3)*.34;b.n.forEach((w,i)=>w.rotation.z=(i?-1:1)*(.25+Math.sin(time*1.7)*.3));
  if(e>.35){const n=dt*26;for(let i=0;i<n||Math.random()<n-i;i++){if(i>3)break;const q=Math.random()*2-1,l=(Math.random()*2-1)*4.4;burst(s.x+sx*(d+l)+sz*q*2.9,-2.9,s.z+sz*(d+l)-sx*q*2.9,1,0xeaf8ff,2,.2)}}
  if(!s.e&&e>.4){s.e=1;burst(s.x+sx*(d+4),-2.6,s.z+sz*(d+4),26,0xeaf8ff,6,.22);son('dash')}
  if(s.f<3&&k>.42+s.f*.07){s.f++;const X=s.x+sx*(d+3.2),Z=s.z+sz*(d+3.2);for(let i=0;i<4;i++)burst(X,y+2.4+i*.8,Z,9,i%2?0xeaf8ff:0xbfe8ff,3.2,.2);if(s.f===1)son('nova')}}}}
