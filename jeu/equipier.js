// L'équipier : un habitant sauvé qui accompagne le héros sur les îles. Ici, son corps et sa marche ; ses combats sont dans game.js.
import * as T from 'three';
import {folk,souder,halo,bloc,glow} from './models.js';
const S=Math.sin,H=Math.hypot;
export function equipier(i){
 const g=new T.Group(),b=souder(folk(i),1);g.add(b);
 // le signal du talent prêt : un petit cube de lumière au-dessus de la tête
 const p=new T.Group();bloc(p,0,0,0,.15,.15,.15,glow(0xffe08a),false);p.add(halo(0xffc866,.7,.5));p.position.y=2.35;g.add(p);
 return{i,g,b,p,x:0,z:0,y:0,a:0,k:0,c:0,sp:0,saut:0,pret:0,vis:1,
  frappe(){this.c=1},bond(){this.saut=1},
  anime(dt,t,calme){const v=Math.min(1,this.sp/4);this.k+=dt*(2+this.sp*2.1);this.c=Math.max(0,this.c-dt*3.6);this.saut=Math.max(0,this.saut-dt*1.7);
   const h=Math.abs(S(this.k))*.16*v,q=S(Math.min(1,(1-this.c)*1.2)*3.1416)*(this.c>0?1:0),j=this.saut>0?S((1-this.saut)*3.1416):0;
   g.position.set(this.x,this.y,this.z);let d=(this.a-g.rotation.y)%6.2832;if(d>3.1416)d-=6.2832;if(d<-3.1416)d+=6.2832;g.rotation.y+=d*(1-Math.exp(-dt*12));
   b.position.set(0,h+j*.9,q*.55);b.rotation.set(q*.5+v*.09,j>0&&!calme?(1-this.saut)*6.283:0,S(this.k)*.07*v);b.scale.setScalar(1);if(!v&&!calme)b.scale.set(1-S(t*2.4)*.008,1+S(t*2.4)*.014,1);
   p.visible=!!this.pret;p.rotation.y=calme?0:t*1.6;p.position.y=2.3+h+(calme?0:S(t*3)*.06)}}}
