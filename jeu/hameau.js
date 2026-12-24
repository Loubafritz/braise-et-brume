// Hameau : une île rallumée se repeuple. Une maison au style de l'île, un feu et deux habitants, posés dans la salle de départ. Placement et choix dans game.js (`ham`).
import * as T from 'three';
import {bloc,mat,glow,halo,souder} from './models.js';
// murs, murs 2, toit, toit 2, boiseries
const ST=[[0xe6dcc0,0xcfc09c,0x2f8f63,0x246e4e,0x7a5238],[0xf0d2cc,0xdcb2ae,0xb8653c,0x8f4a2e,0x6a4438],[0xc9c4e0,0xa9a3c8,0x4a4696,0x38346f,0x8a6a34],[0xf4e8cc,0xe0cfa6,0xc25848,0x9a4036,0x8a5f3c],[0xf2dca6,0xdfc07e,0xc98a34,0xa36c28,0x6b4526],[0xb98f68,0x9c7552,0xeef4fb,0xd3e0ee,0x5f4434]];
export function maison(zi){const g=new T.Group(),f=new T.Group(),[a,b,c,d,e]=ST[zi].map(k=>mat(k)),w=glow(0xffd98a),pi=mat(0x8d8880),pi2=mat(0x726d68),B=(...q)=>bloc(f,...q),ailes=[];
 B(0,.12,0,2.9,.24,2.4,pi);for(let i=-3;i<=3;i++)B(i*.42,.3,1.12,.4,.16,.16,i&1?pi:pi2);
 for(let y=0;y<4;y++)for(let i=0;i<6;i++)for(const s of[-1,1]){const x=-1.05+i*.42;if(!(s>0&&y<3&&i>1&&i<4))B(x,.45+y*.42,s*.92,.42,.42,.16,(i+y)&1?a:b);if(i<4)B(s*1.18,.45+y*.42,-.63+i*.42,.16,.42,.42,(i+y)&1?b:a)}
 for(const x of[-1.2,1.2])for(const z of[-.95,.95])B(x,1.05,z,.2,1.7,.2,e);
 B(0,.86,.9,.74,1.24,.1,e);B(-.18,.86,.97,.3,1.1,.04,d);B(.18,.86,.97,.3,1.1,.04,d);B(.26,.85,1.01,.07,.07,.05,w,false);B(0,1.55,1.04,1,.14,.34,e);
 for(const s of[-1,1]){B(s*.84,1.12,1.01,.4,.46,.05,w,false);B(s*.84,1.12,1.03,.05,.46,.05,e);B(s*.84,1.12,1.03,.4,.05,.05,e);B(s*.84,.84,1.08,.5,.1,.16,e);for(let k=0;k<3;k++)B(s*.84+(k-1)*.15,.95,1.08,.1,.13,.1,mat([0xe88aa0,0xffd65c,0xf4f0e4][k]));B(s*1.29,1.12,0,.05,.46,.46,w,false)}
 // toit à gradins, un peu de couleur mêlée
 for(let k=0;k<5;k++){const W=3.1-k*.12,D=2.7-k*.52;for(let i=0;i<7;i++)B(-W/2+W/14+i*W/7,2.1+k*.22,0,W/7,.24,D,(i+k)%3?c:d)}B(0,3.2,0,2.6,.14,.36,e);
 B(.85,3.1,-.5,.4,1,.4,pi);B(.85,3.62,-.5,.5,.14,.5,pi2);
 const o=new T.Group();o.position.set(-.75,3.3,0);
 if(zi===0){const v=mat(0x4fae5a),v2=mat(0x377f45);for(let k=0;k<9;k++)B(-1.36+(k%2)*.1,.5+k*.24,1.02-(k%3)*.08,.2,.26,.16,k%2?v:v2);for(let k=0;k<6;k++)B(-1+k*.42,2.14-(k%2)*.14,1.4,.16,.34,.1,k%2?v:v2);B(-.75,3.4,0,.5,.3,.5,e);B(-.75,3.66,0,.6,.3,.6,v);B(-.6,3.86,.1,.2,.2,.2,mat(0xff8fa8))}
 else if(zi===1){const s=mat(0xfff0f2),s2=mat(0xf3c3cf);for(const[x,z,h]of[[1.55,.7,.9],[1.72,.35,.55],[1.5,.2,.4],[-1.55,.8,.6]])B(x,h/2,z,.28,h,.28,h>.6?s:s2);B(-.75,3.45,0,.44,.44,.44,mat(0xc8703a));B(-.75,3.8,0,.2,.3,.2,mat(0x5fa58a))}
 else if(zi===2){const l=mat(0xd9a441);B(-.75,3.38,0,.7,.24,.7,l);const q=new T.Group();q.position.set(-.75,3.75,0);q.rotation.x=-.5;f.add(q);bloc(q,0,0,.1,.3,.3,1,mat(0x5a56a8));bloc(q,0,0,.62,.38,.38,.14,l);bloc(q,0,0,.71,.26,.26,.05,glow(0xbfe0ff),false)}
 else if(zi===3){o.name='aile';o.position.set(0,2.75,1.52);for(let k=0;k<4;k++){const q=new T.Group();q.rotation.z=k*1.571;bloc(q,0,.55,0,.1,.95,.08,e);bloc(q,.16,.62,0,.26,.72,.05,k&1?a:c);o.add(q)}bloc(o,0,0,.04,.24,.24,.2,mat(0xd9a441));ailes.push(o);f.add(o)}
 else if(zi===4){const m=mat(0xfff0c8);for(const[x,z,h]of[[-.75,0,.6],[-1.6,.8,.8],[1.6,.85,.5]]){const y=x===-.75?3.25:0;B(x,y+h/2,z,.32,h,.32,m);B(x+.12,y+h*.7,z+.12,.12,h*.4,.12,b);B(x,y+h+.14,z,.14,.24,.14,glow(0xffc65a),false)}}
 else{const n=mat(0xffffff);for(const[x,z,s]of[[1.6,.7,.6],[-1.6,.5,.5],[1.45,-.4,.7]])B(x,s*.3,z,s,s*.6,s,n);for(let k=0;k<7;k++)B(-1.35+k*.45,1.94-(k%3)*.07,1.36,.09,.3+(k%3)*.12,.09,glow(0xcfeaff),false);B(-.75,3.42,0,.6,.3,.6,mat(0xd9574a));B(-.75,3.64,0,.26,.2,.26,n)}
 souder(f,1);g.add(f);const h=halo(0xffc870,3.4,.34);h.position.set(0,1.2,1.5);g.add(h);return{g,ailes,feu:[.85,3.75,-.5]}}
export function habitant(zi,k){const g=new T.Group(),b=new T.Group(),[a,,c,d,e]=ST[zi].map(q=>mat(q)),sk=mat(k?0xe2b48e:0xf2d6b4),wh=glow(0xffffff),no=mat(0x2a2028),t=k?.82:1;g.add(b);
 bloc(b,0,.42*t,0,.5,.6*t,.38,k?d:c);bloc(b,0,.16,0,.54,.14,.42,e);bloc(b,0,.46*t,.2,.14,.5*t,.04,a);for(const s of[-1,1])bloc(b,s*.14,.05,.03,.18,.12,.28,no);
 bloc(b,0,.95*t,0,.52,.44,.46,sk);bloc(b,0,.86*t,.25,.1,.1,.08,mat(0xd99a7e));for(const s of[-1,1]){bloc(b,s*.13,.98*t,.235,.11,.13,.02,wh,false);bloc(b,s*.12,.97*t,.25,.06,.09,.02,no,false)}
 bloc(b,0,.95*t+.25,0,.66,.1,.6,k?c:d);bloc(b,0,.95*t+.38,0,.44,.18,.4,k?c:d);bloc(b,0,.95*t+.31,0,.47,.06,.43,a);
 bloc(b,-.33,.46*t,.04,.15,.42*t,.18,k?d:c);bloc(b,-.33,.24*t,.06,.13,.12,.16,sk);souder(b);
 const m=new T.Group();m.position.set(.33,.66*t,.04);bloc(m,0,-.18,0,.15,.42*t,.18,k?d:c);bloc(m,0,-.4*t,.02,.13,.12,.16,sk);b.add(m);
 return{g,b,m,k,anime(time,pres,calme){const s=time+k*1.7;b.position.y=calme?0:Math.abs(Math.sin(s*(pres?3.2:1.3)))*(pres?.07:.02);m.rotation.z=pres&&!calme?2.4+Math.sin(time*9+k)*.35:pres?2.2:.12;m.rotation.x=pres?0:Math.sin(s)*.12}}}
export function foyerH(){const g=new T.Group(),f=new T.Group(),b=mat(0x6b4530),p=mat(0x87827a);for(let i=0;i<7;i++){const a=i*.898;bloc(g,Math.sin(a)*.46,.1,Math.cos(a)*.46,.24,.2,.24,p)}for(const r of[.5,-.5,1.6]){bloc(g,0,.18,0,.14,.14,.7,b).rotation.y=r}souder(g);
 bloc(f,0,.42,0,.34,.4,.34,glow(0xffa94a),false);bloc(f,.05,.7,0,.2,.3,.2,glow(0xffd66a),false);bloc(f,-.03,.9,.02,.1,.18,.1,glow(0xfff3c0),false);g.add(f);const h=halo(0xffb45a,3.6,.5);h.position.y=.6;g.add(h);return{g,f}}
