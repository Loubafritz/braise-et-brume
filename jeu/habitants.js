// Vie des habitants du Refuge (image et paroles seulement, locale à chaque joueur) : ils se promènent, se rendent visite, bavardent, et se retrouvent sous le lampadaire le soir.
import {CAUSE} from './data.js';
const R=Math.random,H=Math.hypot,PAS=.75;
export function promeneurs(L){
 const gens=L.npcs.filter(n=>n.kind==='folk'),fixes=L.npcs.filter(n=>n.m?.isObject3D&&['forge','glass','quest','ancien'].includes(n.kind));
 for(const n of gens){n.hx=n.x;n.hz=n.z;n.hr=n.m.rotation.y;n.v={e:'pause',t:2+R()*9,ch:null};if(n.ob)n.ob.r=.05}
 const murs=()=>L.obs.filter(o=>o.r>.06),libre=(x,z,O)=>L.ok(x,z,.3)&&!O.some(o=>H(o.x-x,o.z-z)<o.r+.38);
 // Chemin sur une grille fine, en évitant maisons, arbres et bancs.
 function chemin(x0,z0,x1,z1){const O=murs(),K=(i,j)=>i*1000+j,i0=Math.round(x0/PAS),j0=Math.round(z0/PAS),i1=Math.round(x1/PAS),j1=Math.round(z1/PAS),av=new Map([[K(i0,j0),null]]),q=[[i0,j0]];
  for(let k=0;k<q.length&&k<2600;k++){const c=q[k];if(c[0]===i1&&c[1]===j1){const l=[];for(let p=c;p;p=av.get(K(p[0],p[1])))l.unshift([p[0]*PAS,p[1]*PAS]);l.shift();return l}
   for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const i=c[0]+a,j=c[1]+b,u=K(i,j);if(av.has(u)||Math.abs(i)>30||Math.abs(j)>30||!libre(i*PAS,j*PAS,O)||a&&b&&!(libre((i-a)*PAS,j*PAS,O)&&libre(i*PAS,(j-b)*PAS,O)))continue;av.set(u,c);q.push([i,j])}}return null}
 const va=(n,x,z,e)=>{const O=murs();for(let k=0;k<14;k++){const a=R()*6.283,d=k*.12,X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d;if(!libre(Math.round(X/PAS)*PAS,Math.round(Z/PAS)*PAS,O))continue;const c=chemin(n.x,n.z,X,Z);if(c?.length){n.v={e:'marche',ch:c,puis:e,t:0};return true}if(c)break}n.v={e:'pause',t:4+R()*5};return false};
 const dit=(n,s,t=3.6)=>{n.dit={s,t}},tire=l=>l[Math.floor(R()*l.length)];
 function choisit(n,soir){const loin=H(n.x-n.hx,n.z-n.hz)>1;
  if(soir){if(n.v.rond){n.v={e:'pause',rond:1,t:6+R()*8};if(R()<.5)dit(n,tire(CAUSE.soir));return}const a=gens.indexOf(n)*1.047+.3;va(n,Math.sin(a)*3.1,Math.cos(a)*3.1,{rond:1,a:Math.atan2(-Math.sin(a),-Math.cos(a))});return}
  const r=R(),amis=[...gens.filter(o=>o!==n&&o.v.e==='pause'&&!o.v.avec),...fixes];
  if(r<.5&&amis.length){const o=tire(amis),a=o.m.rotation.y+(R()-.5)*1.2;if(va(n,o.x+Math.sin(a)*1.55,o.z+Math.cos(a)*1.55,{o})&&o.v)o.v={e:'pause',t:22,avec:n};return}
  if(loin&&r<.8){va(n,n.hx,n.hz,{a:n.hr});return}
  const a=R()*6.283,d=2.6+R()*6;va(n,Math.sin(a)*d,Math.cos(a)*d,{})}
 return{gens,chemin,
  // `fige` : cinématique ou titre, chacun est chez soi. `pres(n)` : le héros est tout près, on s'arrête pour lui.
  step(dt,fige,soir,pres){for(const n of gens){const v=n.v;if(n.dit&&(n.dit.t-=dt)<=0)n.dit=null;n.marche=0;
   if(fige){if(n.x!==n.hx||n.z!==n.hz){n.x=n.hx;n.z=n.hz;n.r0=n.hr}n.v={e:'pause',t:3+R()*6};n.dit=null}
   else if(pres(n)){if(v.e==='cause')v.t+=dt*.5}
   else if(v.e==='pause'){if((v.t-=dt)<=0){if(v.avec)v.avec=null;choisit(n,soir)}}
   else if(v.e==='marche'){const p=v.ch[0];if(!p){const q=v.puis,o=q.o;if(q.a!==undefined)n.r0=q.a;if(o&&(!o.v||o.v.avec===n)){n.r0=Math.atan2(o.x-n.x,o.z-n.z);if(o.v)o.r0=n.r0+Math.PI;n.v={e:'cause',t:9.5,o,i:0}}else n.v={e:'pause',rond:q.rond,t:4+R()*8}}
    else{const dx=p[0]-n.x,dz=p[1]-n.z,d=H(dx,dz),s=Math.min(d,1.35*dt);if(d<.06)v.ch.shift();else{n.x+=dx/d*s;n.z+=dz/d*s;n.r0=Math.atan2(dx,dz);n.marche=1}if((v.t+=dt)>40)n.v={e:'pause',t:3}}}
   else if(v.e==='cause'){v.t-=dt;const o=v.o,k=v.t<8.8&&v.i<1?1:v.t<4.8&&v.i<2?2:0;if(k===1){v.i=1;dit(n,tire(CAUSE.dit[n.i]))}if(k===2){v.i=2;dit(o,tire(o.kind==='folk'?CAUSE.rep:o.kind==='ancien'?CAUSE.anc:CAUSE.mar))}if(!o.v&&o.dit&&(o.dit.t-=dt)<=0)o.dit=null;if(v.t<=0){if(!o.v)o.dit=null;else o.v={e:'pause',t:3+R()*6};n.v={e:'pause',t:1+R()*3}}}
   if(n.ob){n.ob.x=n.x;n.ob.z=n.z}}}}}
