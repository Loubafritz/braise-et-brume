// Le Moussard : grosse bête de mousse aux bois fleuris de lanternes, qu'on peut monter. Pièces animées : pattes, tête, queue (le reste est soudé).
import * as T from 'three';
import {bloc,mat,glow,halo,souder} from './models.js';
export function moussard(){
 const g=new T.Group(),c=new T.Group(),H=.22,mo=mat(0x6f9a48),mo2=mat(0x557a38),mo3=mat(0x8fb85e),po=mat(0x8a6446),po2=mat(0x6b4b34),ve=mat(0xd9c29a),co=mat(0xb99468),w=glow(0xffc860),fl=mat(0xe8a8c4),fl2=mat(0xf6ecd8),no=mat(0x241c18);g.add(c);
 const b=(p,...q)=>bloc(p,...q);
 // corps : ventre brun, dos de mousse en touffes
 b(c,0,.72,0,1,.62,1.5,po);b(c,0,.46,.02,.84,.2,1.3,ve);b(c,0,1.04,-.04,1.06,.18,1.42,mo);
 for(let i=0;i<14;i++){const h=Math.abs(Math.sin(i*41.3))%1,x=(i%2?1:-1)*(.36+h*.17),z=-.66+Math.floor(i/2)*.2;b(c,x,.98-(i%3)*.09,z,.26,.3+h*.16,.24,[mo,mo2,mo3][i%3])}
 for(const[x,z,k]of[[-.3,-.5,0xf6ecd8],[.34,.3,0xffd24a],[.28,-.42,0xe8b0c8],[-.36,.24,0xffd24a]])b(c,x,1.2,z,.11,.12,.11,mat(k));
 b(c,0,1.16,-.05,.62,.1,.6,co);b(c,0,1.2,-.05,.5,.06,.46,mat(0xa8503c));
 souder(c,1);
 const membre=(x,y,z,f)=>{const m=new T.Group();m.position.set(x,y,z);f(m);souder(m,1);g.add(m);return m};
 const pattes=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([s,q])=>membre(s*.35,.72,q*.52,m=>{b(m,0,-.26,0,.28,.56,.3,po2);b(m,0,-.44,0,.31,.16,.33,ve);b(m,0,-.63,.03,.33,.17,.38,no)}));
 const tete=membre(0,.98+H,.74,m=>{b(m,0,.02,.2,.66,.58,.54,po);b(m,0,-.1,.54,.5,.32,.26,ve);b(m,0,0,.69,.3,.13,.06,no);b(m,0,.36,.12,.7,.16,.52,mo);b(m,0,.42,.32,.34,.12,.2,mo3);
  for(const s of[-1,1]){b(m,s*.25,.1,.48,.13,.17,.04,glow(0xfff8ea),false);b(m,s*.24,.09,.505,.07,.1,.03,no,false);b(m,s*.44,.16,.06,.22,.13,.16,po2);
   b(m,s*.26,.62,.02,.13,.44,.13,co);b(m,s*.52,.84,.02,.62,.13,.13,co);b(m,s*.77,1.06,.02,.13,.4,.13,co);b(m,s*.48,1.06,.02,.11,.36,.11,co);b(m,s*.77,.62,.02,.04,.34,.04,no,false)}});
 for(const s of[-1,1]){b(tete,s*.77,.4,.02,.2,.24,.2,w,false);b(tete,s*.77,.55,.02,.25,.07,.25,no,false);b(tete,s*.77,1.32,.02,.17,.17,.17,fl,false);b(tete,s*.48,1.3,.02,.14,.14,.14,fl2,false)}
 const h=halo(0xffc070,2.4,.4);h.position.set(0,.9,0);h.scale.multiplyScalar(1.15);tete.add(h);
 const queue=membre(0,.95+H,-.78,m=>{b(m,0,0,-.08,.2,.2,.2,po2);b(m,0,.08,-.22,.28,.28,.18,mo3)});
 return{g,c,pattes,tete,queue,k:0,
  // v : vitesse affichée ; dort : couché ; las : bientôt fatigué
  anime(time,dt,v,dort,las,calme){this.k+=dt*(3+v*1.35);const q=Math.min(1,v/5),d=this.d=(this.d||0)+((dort?1:0)-(this.d||0))*(1-Math.exp(-dt*4)),s=Math.sin(this.k);
   pattes.forEach((p,i)=>{p.rotation.x=Math.sin(this.k+(i===0||i===3?0:3.14))*.75*q*(1-d);p.scale.y=1-.7*d});const y=H-.5*d+Math.abs(s)*.13*q+(calme?0:Math.sin(time*(dort?1.4:2.2))*.015);c.position.y=y;c.rotation.x=s*.05*q;tete.position.y=.98+y-.2*d;tete.rotation.x=.38*d+Math.sin(this.k+.6)*.08*q+(las?Math.sin(time*18)*.06:0);tete.rotation.y=!q&&!dort&&!calme?Math.sin(time*.7)*.3:0;queue.position.y=.95+y;queue.rotation.y=calme?0:Math.sin(time*(3+q*8))*.5}}}
