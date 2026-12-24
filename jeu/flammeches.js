// Les flammèches : petites flammes perdues qui suivent le héros à la file, et leur nid, un vieux fanal de pierre. Les règles sont dans game.js (`flm`).
import * as T from 'three';
import {bloc,mat,glow,halo,souder} from './models.js';
const S=Math.sin;
export function flammeche(){const g=new T.Group(),c=new T.Group(),a=glow(0xffdf7a),b=glow(0xfff6cf);g.add(c);
 // un petit charbon sombre à mèche de feu : il se lit sur l'herbe comme sur le sable
 const o=mat(0x2f2836),o2=mat(0x4a3f52);bloc(c,0,.27,0,.5,.42,.46,o);bloc(c,0,.5,0,.36,.1,.34,o2);for(const k of[-1,1]){bloc(c,k*.13,.05,.02,.14,.1,.18,o2);bloc(c,k*.12,.32,.24,.12,.16,.04,b,false);bloc(c,k*.17,.19,.235,.08,.05,.03,a,false)}
 bloc(c,0,.64,0,.3,.22,.28,a,false);bloc(c,.05,.8,0,.18,.16,.18,b,false);bloc(c,-.04,.92,0,.09,.1,.09,b,false);
 souder(c,1);const h=halo(0xffd27a,1.2,.42);h.position.y=.75;c.add(h);
 return{g,c,h,k:Math.random()*6,
  // v : vitesse ; peur : elle tremble
  anime(t,dt,v,peur,calme){this.k+=dt*(4+v*2.2);const m=Math.min(1,v/3),s=Math.abs(S(this.k));c.position.y=calme?.05:s*(.1+.3*m);const e=calme?0:(s-.5)*.16;c.scale.set(1.12*(1-e),1.12*(1+e),1.12*(1-e));c.rotation.z=peur&&!calme?S(t*38)*.09:0;h.material.opacity=.34+.08*S(t*5+this.k)}}}
export function nid(side){const g=new T.Group(),f=new T.Group(),p=mat(new T.Color(side).lerp(new T.Color(0x9a948c),.7).getHex()),p2=mat(new T.Color(side).lerp(new T.Color(0x6d675f),.7).getHex()),l=mat(0xb98a3c),n=mat(0x2a2220);
 bloc(f,0,.12,0,1.7,.24,1.7,p2);bloc(f,0,.38,0,1.3,.3,1.3,p);bloc(f,0,.58,0,.95,.12,.95,n);for(const x of[-1,1])for(const z of[-1,1]){bloc(f,x*.55,1.05,z*.55,.2,1.1,.2,p);bloc(f,x*.72,.32,z*.72,.3,.3,.3,p2)}
 bloc(f,0,1.68,0,1.6,.18,1.6,p2);bloc(f,0,1.86,0,1.15,.2,1.15,p);bloc(f,0,2.05,0,.6,.2,.6,p2);bloc(f,0,.42,.67,.5,.16,.05,l);souder(f,1);g.add(f);
 // cinq encoches qui s'allument sur le toit et le socle
 const v=[0,1,2,3,4].map(i=>{const a=(i-2)*.24,m=bloc(g,a,.24,.87,.14,.14,.05,glow(0x5a5048),false);return m}),coeur=new T.Group();
 bloc(coeur,0,0,0,.44,.5,.44,glow(0xffcf6a),false);bloc(coeur,0,.32,0,.26,.24,.26,glow(0xfff2c0),false);const h=halo(0xffc866,4.2,.55);coeur.add(h);coeur.position.y=2.42;coeur.visible=false;g.add(coeur);
 return{g,n:0,met(k){this.n=k;v.forEach((m,i)=>{if(i<k&&!m.al){m.al=1;m.material=glow(0xffe08a)}});coeur.visible=k>0},anime(t,calme){if(!this.n)return;const s=.42+this.n*.13;coeur.scale.setScalar(s*(calme?1:1+S(t*9)*.05));coeur.rotation.y=calme?0:t*.8}}}
