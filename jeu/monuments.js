// Monuments : un géant de cubes par île, posé en mer derrière les salles (côté opposé à la caméra). Visuel seulement, d'après L seul.
import * as T from 'three';
import {add,mat,glow,bloc,souder,grain,halo} from './models.js';
let GQ=1;const S=Math.sin,C=Math.cos,M=new T.Matrix4(),V3=new T.Vector3();
const FAIT=[
 // La grande serre : coupole de verre à nervures, arbre en fleur dedans
 (g,Z)=>{const st=mat(0xb9c2ae),st2=mat(0x8d9a86),fe=mat(0x3f7d78),or=mat(0xc9a24a),ve=mat(0xa8efe2,{transparent:true,opacity:.1,depthWrite:false}),tr=mat(0x7a5136),fl=mat(0xf0a2bd),fl2=mat(0xf8cfda),fe2=mat(0x4f9a52);
  grain(.32*GQ);add(g,'cyl',st2,0,.5,0,3.9,1,3.9);add(g,'cyl',st,0,1.2,0,3.6,.5,3.6);
  for(let k=0;k<8;k++){const a=k*.7854;for(let i=0;i<9;i++){const u=i*.17+.05,R=3.35*C(u),y=1.6+S(u)*4.4;bloc(g,S(a)*R,y,C(a)*R,.3,.72,.3,fe).rotation.set(0,a,0)}}
  for(const[u,w]of[[.08,.34],[.62,.26],[1.05,.26]]){const R=3.35*C(u),y=1.6+S(u)*4.4,n=Math.round(R*7);for(let i=0;i<n;i++){const a=i*6.283/n;bloc(g,S(a)*R,y,C(a)*R,6.283*R/n*1.05,w,.26,u<.1?or:fe).rotation.y=a}}
  bloc(g,0,6.2,0,1.1,.4,1.1,or);bloc(g,0,6.7,0,.5,.8,.5,or);bloc(g,0,7.3,0,.24,.6,.24,or);
  add(g,'cyl',fe2,0,1.5,0,3.1,.3,3.1);for(let i=0;i<5;i++)bloc(g,S(i)*.16,1.8+i*.5,C(i*2)*.14,.8-i*.07,.6,.8-i*.07,tr);for(const[x,y,z,r]of[[0,4.6,0,1.25],[1.05,3.9,.5,.85],[-1,4,.35,.9],[.1,3.8,-1.05,.85],[-.2,3.75,1.15,.75]]){const n=Math.ceil(r/.36);for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++)for(let c=-n;c<=n;c++){const d=Math.hypot(a,b*1.2,c)*.36;if(d>r||d<r-.46)continue;const k=(a*7+b*13+c*5+90)%7;bloc(g,x+a*.36,y+b*.36,z+c*.36,.38,.38,.38,k<3?fl:k<5?fl2:k<6?mat(0xffe9f0):fe2,k<4)}}
  for(const[a,l]of[[.9,.9],[2.6,.8],[4.6,.85]])for(let k=0;k<3;k++)bloc(g,S(a)*(.25+k*.28)*l,2.9+k*.26,C(a)*(.25+k*.28)*l,.28,.34,.28,tr);
  // plates-bandes au pied des nervures, bancs et carreaux qui accrochent la lumière
  for(let i=0;i<28;i++){const a=i*.2244+.1,h=.22+(i*5%4)*.1;bloc(g,S(a)*3.78,1.1+h/2,C(a)*3.78,.3,h+.2,.3,fe2,false);bloc(g,S(a)*3.78,1.28+h,C(a)*3.78,.24,.2,.24,[fl,or,fl2,mat(0x8fb8f0)][i*3%4],false)}
  {const N0=40,vi=new T.InstancedMesh(new T.BoxGeometry(1,1,1),glow(0xd8fff4,{transparent:true,opacity:.34,depthWrite:false}),N0),o=new T.Object3D();vi.frustumCulled=false;for(let i=0;i<N0;i++){const k=i%8,a=k*.7854+.2+(i*7%5)*.1,u=.16+(i*11%10)*.115,R=3.32*C(u);o.position.set(S(a)*R,1.6+S(u)*4.4,C(a)*R);o.rotation.set(-u*.9,a,0,'YXZ');o.scale.set(.3+(i%3)*.12,.36+(i%2)*.24,.05);o.updateMatrix();vi.setMatrixAt(i,o.matrix)}g.add(vi)}for(let i=0;i<16;i++){const a=i*.393;bloc(g,S(a)*2.6,1.95,C(a)*2.6,.4,.5+(i%3)*.3,.4,[fl2,fe2,or,fl][i%4])}
  const v=new T.Mesh(new T.IcosahedronGeometry(1,2),ve);v.position.y=1.6;v.scale.set(3.3,4.4,3.3);v.castShadow=false;return{verre:v}},
 // La cuve renversée : cuivre, pieds, montagne de sel rose
 (g,Z)=>{const cu=mat(0xb8673c),cu2=mat(0x8f4a2c),vg=mat(0x5fa08c),se=mat(0xf6e2e2),se2=mat(0xe9b9c2),bo=mat(0x6f4a34),q=new T.Group();
  const or=mat(0xd9a84a),no=mat(0x3a2c26),aile=new T.Group();
  // charpente : quatre pieds croisillonnés et une échelle
  grain(.32*GQ);for(let i=0;i<4;i++){const a=i*1.571+.785;bloc(g,S(a)*2.3,1.7,C(a)*2.3,.5,3.6,.5,bo);bloc(g,S(a)*2.3,3.4,C(a)*2.3,.9,.35,.9,cu2);bloc(g,S(a)*2.3,.25,C(a)*2.3,.85,.4,.85,cu2)}
  for(const s of[-1,1]){bloc(g,-1.63,1.5,s*0,.18,.18,3.4,bo,false);bloc(g,0,1.5,-1.63,3.4,.18,.18,bo,false);bloc(g,-2.95,2.4,1.1+s*.35,.14,5,.14,bo)}for(let k=0;k<9;k++)bloc(g,-2.95,.5+k*.52,1.1,.12,.12,.74,bo,false);
  // chaudron de cuivre cerclé
  grain(.22*GQ);add(q,'cyl',cu,0,0,0,2.9,2.8,2.9);add(q,'cyl',cu2,0,1.5,0,3.15,.4,3.15);add(q,'cyl',or,0,1.2,0,3.02,.14,3.02);add(q,'cyl',cu2,0,-.3,0,3.05,.35,3.05);add(q,'cyl',cu,0,-1.65,0,2.45,.6,2.45);add(q,'cyl',cu2,0,-2.1,0,1.8,.45,1.8);add(q,'cyl',or,0,-2.4,0,.6,.5,.6);
  add(q,'cyl',se,0,1.75,0,2.7,.5,2.7);add(q,'cyl',se,.2,2.15,0,2.1,.5,2.1);add(q,'cyl',se2,.3,2.55,.1,1.45,.4,1.45);add(q,'cyl',se,.35,2.85,.1,.8,.35,.8);
  for(let i=0;i<24;i++){const a=i*.2618;bloc(q,S(a)*3.06,-.3,C(a)*3.06,.16,.16,.16,or,false);bloc(q,S(a)*3.16,1.5,C(a)*3.16,.16,.16,.16,or,false);if(i%2)continue;bloc(q,S(a)*2.93,.55,C(a)*2.93,.12,1.5,.14,cu2,false).rotation.y=a;if(i%6===2){for(let k=0;k<4;k++)bloc(q,S(a+k*.07)*2.96,.95-k*.28,C(a+k*.07)*2.96,.34-k*.06,.3,.12,vg,false).rotation.y=a}}
  // cadran, tuyau et robinet d'où coule le sel
  add(q,'sph',or,.9,.5,2.72,.62,.62,.2);bloc(q,.9,.5,2.95,.78,.78,.1,se,false);bloc(q,.98,.62,3.02,.1,.46,.06,no,false).rotation.z=-.6;for(const[x,y]of[[.9,.8],[.6,.5],[1.2,.5]])bloc(q,x,y,3.01,.1,.1,.05,no,false);
  for(let k=0;k<7;k++){const a=k*.262;bloc(q,2.7+S(a)*1.15,-1.1-(1-C(a))*1.1,.2,.5,.5,.5,k%2?cu2:cu).rotation.z=-a}bloc(q,3.85,-2.45,.2,.62,.5,.62,or);
  q.position.y=5;q.rotation.z=-.24;g.add(q);
  // filet et montagnes de sel, cristaux roses, pelle oubliée
  for(let k=0;k<6;k++)bloc(g,3.18+S(k*2)*.07,1.75-k*.22+.3,.2,.2,.26,.2,k%2?se2:se,false);
  for(const[x,z,r,h]of[[3.15,.5,1.45,.7],[3.1,.4,.95,1.3],[3.15,.3,.5,1.75],[2.6,1.9,1,1],[2.6,1.9,.55,1.45],[3.4,-1.3,.95,.8],[3.4,-1.3,.5,1.3]])add(g,'cyl',se,x,h/2,z,r,h,r);
  for(let i=0;i<9;i++){const a=i*2.4,h=.7+(i%3)*.55;bloc(g,-2.5+S(a)*.9,h/2+.1,C(a)*2.5,.4,h,.4,i%2?se2:se).rotation.set(.22*S(i),a,.22*C(i));bloc(g,-2.5+S(a)*.9+.3,h/4+.1,C(a)*2.5+.2,.28,h*.5,.28,se2).rotation.set(.3*C(i),a,.3*S(i))}
  bloc(g,1.7,1.1,2.9,.14,2.1,.14,bo).rotation.set(.3,0,.25);bloc(g,1.95,.3,2.6,.6,.7,.14,cu2).rotation.set(.3,0,.25);
  // voie ferrée, wagonnet plein de sel et sacs cousus
  for(let k=0;k<9;k++)bloc(g,-.9+k*.42,.14,3.35+S(k*.25)*.2,.16,.1,.9,bo);for(const z of[-.28,.28])for(let k=0;k<9;k++)bloc(g,-.9+k*.42,.23,3.35+S(k*.25)*.2+z,.44,.09,.09,cu2,false);
  bloc(g,-.2,.62,3.42,1.15,.5,.8,cu);bloc(g,-.2,.88,3.42,1.3,.12,.95,or);for(const[x,z]of[[-.6,.36],[.2,.36],[-.6,-.36],[.2,-.36]])bloc(g,x,.34,3.42+z,.26,.26,.12,no);for(let i=0;i<9;i++)bloc(g,-.55+(i%3)*.34,1+(i%4)*.08,3.2+Math.floor(i/3)*.24,.32,.3,.28,i%3?se:se2,false);
  for(const[x,z,h]of[[-3.3,-.7,0],[-3.5,.1,0],[-3.38,-.3,.5]]){bloc(g,x,.35+h,z,.6,.55,.6,mat(0xd9bf92));bloc(g,x,.68+h,z,.3,.16,.3,mat(0xb89a68),false);bloc(g,x,.36+h,z+.31,.24,.2,.03,vg,false)}
  // grande roue de vanne
  for(let k=0;k<14;k++){const a=k*.4488;bloc(aile,S(a)*.95,C(a)*.95,0,.45,.2,.2,k%2?or:cu2).rotation.z=-a}for(let k=0;k<4;k++)bloc(aile,0,0,0,.14,1.8,.12,or,false).rotation.z=k*.7854;bloc(aile,0,0,.05,.36,.36,.3,cu2);aile.position.set(-1.35,4.6,3.2);
  return{aile,bouge:(a,t)=>{a.rotation.z=t*.5+Math.sin(t*1.1)*.4}}},
 // La grande lunette : elle tourne lentement
 (g,Z)=>{const st=mat(0x5a5396),st2=mat(0x413b78),or=mat(0xd0a94e),or2=mat(0xa57f35),ve=glow(0xbfd0ff),aile=new T.Group();
  grain(.32*GQ);add(g,'cyl',st2,0,.6,0,3.6,1.2,3.6);add(g,'cyl',st,0,2,0,2.9,1.8,2.9);add(g,'cyl',or2,0,3,0,3.15,.4,3.15);for(let i=0;i<8;i++){const a=i*.7854+.39;bloc(g,S(a)*3.02,2,C(a)*3.02,.8,1.05,.34,i%2?glow(0xffdf9a):st2,false).rotation.y=a}
  // étoiles incrustées dans la tour
  for(let i=0;i<8;i++){const a=i*.7854,e=i%2?.16:.24;for(const[x,y,w,h]of[[0,0,e,e*3],[0,0,e*3,e]])bloc(g,S(a)*3.72+C(a)*x,.68+y,C(a)*3.72-S(a)*x,w,h,.3,or,false).rotation.y=a}
  add(aile,'cyl',st,0,.4,0,2.2,.9,2.2);bloc(aile,-1.2,1.8,0,.45,2.7,1,or2);bloc(aile,1.2,1.8,0,.45,2.7,1,or2);for(const x of[-1.45,1.45]){bloc(aile,x,2.7,0,.3,.9,.9,or);bloc(aile,x,2.7,0,.4,.4,.4,st2)}
  const t=new T.Group();t.position.y=2.7;t.rotation.x=.62;aile.add(t);grain(.2*GQ);
  add(t,'cyl',or,0,0,0,.95,3,.95);for(const y of[-1.1,-.2,.7])add(t,'cyl',or2,0,y,0,1.06,.22,1.06);add(t,'cyl',st2,0,2.3,0,1.15,1.7,1.15);add(t,'cyl',or2,0,1.5,0,1.35,.35,1.35);add(t,'cyl',or,0,2.55,0,1.26,.24,1.26);add(t,'cyl',st2,0,-2,0,.65,1.2,.65);add(t,'cyl',or,0,-2.7,0,.85,.3,.85);
  // petit chercheur sur le côté
  add(t,'cyl',st,1.25,1.1,0,.26,1.9,.26);add(t,'cyl',or,1.25,2.1,0,.36,.22,.36);add(t,'cyl',ve,1.25,2.22,0,.24,.06,.24,false);
  // pavillon et lentille : disque de petits cubes, nuit profonde piquée d'une constellation
  const nu=glow(0x2b2f86),nu2=glow(0x3f49b4),re=glow(0x8f9cf0),et=glow(0xfff0b4),q=.27,E=[[-2,2],[0,3],[2,1],[1,-1],[-1,-2],[3,-2],[-3,0]];
  for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++){const d=Math.hypot(a,b);if(d>6.3)continue;if(d>4.75)bloc(t,a*q,3.42,b*q,q,.8,q,d>5.6?or:or2);else bloc(t,a*q,3.5,b*q,q,.3,q,E.some(e=>e[0]===a&&e[1]===b)?et:a+b<-4&&d>3?re:(a*3+b*5)%4?nu:nu2,false)}
  // anneaux d'astrolabe et leurs planètes
  const an=(R,rx,rz,m,k,pl)=>{const g2=new T.Group();g2.position.y=2.7;g2.rotation.set(rx,0,rz);const N=Math.round(R*6.283/.42);for(let i=0;i<N;i++){const a=i*6.283/N;bloc(g2,S(a)*R,0,C(a)*R,.46,.17,.17,m).rotation.y=a}for(const[a,r,c]of pl)add(g2,'sph',c,S(a)*R,0,C(a)*R,r,r,r);aile.add(g2)};
  an(3.5,.35,.5,or,0,[[.6,.42,mat(0xe08a5a)],[3.6,.3,mat(0x7fc8c0)]]);an(4.2,-.3,-.42,or2,1,[[2.1,.5,mat(0xb9a0e8)]]);
  aile.position.y=3.2;return{aile,bouge:(a,t)=>{a.rotation.y=Math.sin(t*.11)*.9+.3}}},
 // Le maître moulin
 (g,Z)=>{const mu=mat(0xf0e2c4),mu2=mat(0xd6bf94),bo=mat(0x7a4a2c),ro=mat(0xc9553f),ro2=mat(0x9c3c2e),to=mat(0xf6ead2),fe=glow(0xffd27a),aile=new T.Group();
  grain(.32*GQ);for(let i=0;i<5;i++)add(g,'cyl',i%2?mu2:mu,0,.8+i*1.35,0,2.7-i*.28,1.4,2.7-i*.28);add(g,'cyl',bo,0,3.4,0,3,.3,3);for(let i=0;i<12;i++){const a=i*.524;bloc(g,S(a)*2.9,3.8,C(a)*2.9,.16,.7,.16,bo)}
  for(let i=0;i<4;i++)add(g,'cyl',i%2?ro2:ro,0,7.5+i*.55,0,1.95-i*.48,.6,1.95-i*.48);bloc(g,0,1.1,2.6,1.2,2.2,.4,bo);for(const[x,y,z]of[[0,4.9,1.95],[-1.7,4.9,.8],[1.7,4.9,.8]])bloc(g,x,y,z,.7,.9,.5,fe,false);bloc(g,0,6.6,1.8,.6,.6,1.6,bo);
  const pi=mat(0xa9a39a),pi2=mat(0x87817c),bl=mat(0xe9bf4c),bl2=mat(0xc99a34),vo=mat(0x3f7fb0),sa=mat(0xe2cda0),ve=mat(0x6fa84a);
  for(let j=0;j<3;j++)for(let i=0;i<26;i++){const a=(i+j*.5)*.2417;if(Math.abs(S(a)*2.8)<.75&&C(a)>0)continue;bloc(g,S(a)*2.78,.28+j*.42,C(a)*2.78,.62,.4,.3,(i*5+j*3)%3?pi:pi2,j<1).rotation.y=a}
  for(let k=0;k<5;k++)for(let w=-1;w<=1;w++)bloc(g,w*.5+(k%2?.08:-.08),.1,2.95+k*.3,.46,.08,.27,(k+w)%2?pi:pi2,false);
  bloc(g,0,2.32,2.72,1.7,.22,.6,ro);bloc(g,-.36,1.1,2.84,.08,2,.04,mu2,false);bloc(g,.3,1.1,2.86,.12,.12,.08,to,false);for(const x of[-.72,.72])bloc(g,x,1.1,2.7,.2,2.3,.34,mu2);
  for(const[x,z,a]of[[0,1.95,0],[-1.7,.8,-1.13],[1.7,.8,1.13]])for(const k of[-1,1])bloc(g,x+k*.52*C(a),4.9,z-k*.52*S(a)+.08,.3,.95,.42,vo,false).rotation.y=a;
  for(let i=0;i<46;i++){const a=.75+(i*.618%1)*4.8,R=3.15+(i*.381%1)*.85,h=.5+(i%4)*.16;bloc(g,S(a)*R,h/2+.05,C(a)*R,.1,h,.1,bl2,false);bloc(g,S(a)*R,h+.12,C(a)*R,.17,.3,.17,i%3?bl:bl2,false)}
  for(const[x,z,y]of[[1.35,3.2,0],[1.85,2.9,0],[1.6,3.02,.52]]){bloc(g,x,.33+y,z,.5,.55,.5,sa);bloc(g,x,.66+y,z,.24,.14,.24,mu2,false)}for(let i=0;i<12;i++){const x=i<6?-1.1-(i%3)*.3:1+(i%3)*.3,z=3.75-(i>>1)%3*.25;bloc(g,x,.2,z,.1,.3,.1,ve,false);bloc(g,x,.4,z,.2,.16,.2,[ro,to,vo][i%3],false)}
  bloc(g,0,9.7,0,.12,1,.12,bo);bloc(g,.1,9.95,0,1.1,.12,.1,bl);bloc(g,-.45,10.1,0,.34,.42,.1,bl);
  bloc(aile,0,0,0,.9,.9,.5,bo);for(let k=0;k<4;k++){const q=new T.Group();q.rotation.z=k*1.571+.4;bloc(q,0,2.7,0,.24,5,.2,bo);for(let i=0;i<6;i++){bloc(q,.55,1+i*.68,-.02,.95,.6,.1,(i+k)%2?to:ro);bloc(q,.55,1.33+i*.68,.03,1,.1,.12,bo)}aile.add(q)}
  aile.position.set(0,6.6,2.8);return{aile,bouge:(a,t)=>{a.rotation.z=-t*.32}}},
 // La doyenne des bougies
 (g,Z)=>{const c=mat(0xf0dfb4),c2=mat(0xdcc48c),c3=mat(0xc9a765),me=mat(0x3a2c26),f=[glow(0xff9a30),glow(0xffc85a),glow(0xfff2c4)],aile=new T.Group();
  // bougeoir de laiton : coupelle, rebord et anse
  const or=mat(0xd2a24a),or2=mat(0xa3752e);grain(.32*GQ);add(g,'cyl',or2,0,.3,0,4,.6,4);add(g,'cyl',or,0,.65,0,3.75,.3,3.75);grain(.24*GQ);add(g,'cyl',c2,.1,.95,0,3.1,.45,3);add(g,'cyl',or,0,1.4,0,2.55,.6,2.55);add(g,'cyl',or2,0,1.75,0,2.7,.22,2.7);
  for(let k=0;k<12;k++){const a=k*.524;if(k>6)continue;bloc(g,-3.9-S(a)*1.05,1.5-C(a)*1.05,1.6,.36,.62,.5,k%2?or:or2).rotation.z=a}
  // cire : fût cannelé, bourrelet fondu, coulures en gouttes
  add(g,'cyl',c,0,4.6,0,2.05,5.6,2.05);{const b1=mat(0x58b8ac),b2=mat(0xffc04a),b3=mat(0x9470cc);for(let i=0;i<4;i++)add(g,'cyl',c2,0,2.6+i*1.15,0,2.12,.2,2.12);/* frise de losanges et ruban noué autour du fût */for(let i=0;i<36;i++){const a=i*.17453;for(let j=-2;j<=2;j++){const f=(i%6)-3+(j===0?0:0),d=Math.abs((i%6)-2.5)+Math.abs(j)*1.1;if(d>2.6)continue;bloc(g,S(a)*2.42,4.95+j*.26,C(a)*2.42,.43,.27,.16,d<1?b2:d<1.9?b3:b1,false).rotation.y=a}bloc(g,S(a)*2.16,2.35,C(a)*2.16,.4,.3,.14,b1,false).rotation.y=a;if(i%3===0)bloc(g,S(a)*2.24,2.35,C(a)*2.24,.18,.18,.1,b2,false).rotation.y=a}for(let i=0;i<30;i++){const a=i*.2094;bloc(g,S(a)*3.45,.98,C(a)*3.45,.22,.3+(i%3)*.14,.22,mat(0x7a9a4a),false);if(i%2)bloc(g,S(a)*3.45,1.22+(i%3)*.12,C(a)*3.45,.24,.2,.24,i%4===1?b2:b3,false)}}add(g,'cyl',c,0,7.3,0,2.25,.5,2.25);add(g,'cyl',c2,0,7.55,0,1.95,.25,1.95);add(g,'cyl',c,0,7.75,0,1.5,.25,1.5);
  for(let i=0;i<18;i++){const a=i*.349,h=i<2||i>16?1+i%2*.5:.8+((i*5)%7)*.6,w=i%3?.42:.56;bloc(g,S(a)*2.16,7.3-h/2,C(a)*2.16,w,h,.4,i%4?c:c2).rotation.y=a;bloc(g,S(a)*2.22,7.3-h,C(a)*2.22,w+.16,.42,.52,c).rotation.y=a;bloc(g,S(a)*2.2,7.3-h-.28,C(a)*2.2,w-.08,.2,.4,c2,false).rotation.y=a}
  // sceau du Grand Cirier : une flamme de laiton en relief
  for(const[x,y,w]of[[0,0,1.2],[0,.28,1.3],[0,.56,1.1],[.08,.84,.8],[.12,1.12,.5],[.16,1.4,.26]])bloc(g,x,3.1+y,2.2,w,.28,.3,or,false);for(const[x,y,w]of[[0,.14,.6],[0,.42,.5],[.04,.7,.26]])bloc(g,x,3.1+y,2.33,w,.28,.2,f[2],false);
  for(const[x,z,r,h]of[[-2.75,1.5,.75,2.4],[2.75,1.8,.62,1.5],[2.6,-1.9,.8,3]]){add(g,'cyl',c,x,h/2+.7,z,r,h,r);add(g,'cyl',c2,x,h+.62,z,r+.1,.24,r+.1);for(let k=0;k<5;k++){const a=k*1.257+x,l=.4+(k*3%4)*.25;bloc(g,x+S(a)*r,h+.5-l/2,z+C(a)*r,.24,l,.24,c)}bloc(g,x,h+.9,z,.14,.4,.14,me);bloc(g,x,h+1.32,z,.4,.6,.4,f[1],false);bloc(g,x,h+1.35,z,.22,.36,.46,f[2],false);bloc(g,x,h+1.75,z,.2,.3,.2,f[0],false)}
  // allumette géante posée sur la coupelle
  {const al=new T.Group();bloc(al,0,0,0,.26,.26,3,mat(0xc89a62));bloc(al,0,0,1.6,.4,.4,.55,mat(0x5a3428));al.position.set(.9,.98,3.2);al.rotation.y=1.25;g.add(al)}
  bloc(g,0,8.1,0,.3,.9,.3,me);add(aile,'cyl',f[0],0,.2,0,.85,.9,.85,false);add(aile,'cyl',f[0],0,.9,0,.65,.7,.65,false);add(aile,'cyl',f[1],0,1.5,0,.42,.7,.42,false);bloc(aile,0,.35,0,.9,.8,1.8,f[2],false);bloc(aile,0,2.1,0,.3,.6,.3,f[1],false);const h=halo(0xffb050,7,.5);h.position.y=.8;aile.add(h);
  aile.position.y=8.6;return{aile,bouge:(a,t)=>{a.scale.set(1+Math.sin(t*5)*.05,1+Math.sin(t*7.3)*.09,1+Math.sin(t*5)*.05);a.rotation.y=Math.sin(t*1.3)*.2}}},
 // La pelote de Mamie Avalanche
 (g,Z)=>{const l=mat(0xd85a58),l2=mat(0xb8474c),l3=mat(0xe9d9c4),ne=mat(0xf4f8ff),ne2=mat(0xd3e2f5),bo=mat(0xb98a52),or=mat(0xd9b45a);
  grain(.32*GQ);add(g,'cyl',ne2,0,.3,0,4,.7,4);
  // la laine : chaque cube de surface prend la couleur du brin qui passe là ; quatre écheveaux enroulés dans des sens différents, un sillon sombre entre les brins
  const W=new T.Group(),q=.3*GQ,R0=3.3,n=Math.ceil(R0/q),AX=[[-.5,.62,.6],[.72,.58,.38],[.1,.2,-.97]].map(a=>new T.Vector3(...a).normalize()),v=new T.Vector3(),l4=mat(0xf0807a),l5=mat(0x8e2f3a),l6=mat(0xfaf0de);
  add(W,'sph',l2,0,3.6,0,2.75,2.75,2.75);for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++)for(let c=-n;c<=n;c++){const d=Math.hypot(a,b,c)*q;if(d>R0||d<=R0-q*1.15||b*q<-3.05)continue;v.set(a,b,c).normalize();let k=0,m=9;for(let e=0;e<3;e++){const w=Math.abs(v.dot(AX[e])-(e?.0:.1))-(e?0:.12);if(w<m){m=w;k=e}}const u=Math.floor(v.dot(AX[k])*R0/q*.98+80),f=u%4,sil=f===3,h=sil?.93:1.02;bloc(W,a*q*h,3.6+b*q*h,c*q*h,q*1.06,q*1.06,q*1.06,sil?l5:k===1&&(u>>2)%3===0?(f===1?l6:l3):f===1?l4:l)}
  // l'ouvrage en cours : une longue écharpe rayée qui descend de la pelote et ondule dans la neige
  for(let k=0;k<17;k++){const u=k/16,z=k<6?2.9+k*.13:3.68+(k-6)*.1,y=k<6?3.3-k*.46:.86,x=-1.1-(k>6?(k-6)*.3:0),m=k%5<2?l3:k%5===4?or:l;for(let w=0;w<5;w++)bloc(W,x+(w-2)*.33*(k<6?1:.7),y+(w%2?.04:0)+(k>6?Math.sin(k*1.3)*.09:0),k<6?z:3.1+(w-2)*.3,.34,k<6?.5:.24,.32,w%2?m:m===l?l4:m)}for(let w=0;w<5;w++)bloc(W,-4.45,.78,3.1+(w-2)*.3,.4,.12,.14,l3);
  for(const[k,rz]of[[1,.62],[-1,-.62]]){const q=new T.Group();q.position.set(k*.4,3.9,-.4);q.rotation.z=rz;bloc(q,0,1.2,0,.34,8.6,.34,bo);bloc(q,0,5.6,0,.9,.9,.9,or);bloc(q,0,5.05,0,.5,.2,.5,l3);W.add(q)}
  add(g,'cyl',ne,-.2,6.5,0,1.5,.5,1.5);add(g,'cyl',ne,-.1,6.85,0,.85,.35,.85);for(let i=0;i<10;i++)bloc(g,2.6+i*.22,.75,1.9+S(i*.9)*.7,.5,.34,.5,l);for(const[x,z,r]of[[-3,1.5,1.1],[3.1,-1.4,1.2],[-2.4,-2,1.3]])add(g,'cyl',ne,x,.8,z,r,.8,r);W.userData.nu=true;return{laine:W}}];
// Maquette d'un monument (jardin du Refuge) : mêmes formes, cubes plus gros, à l'échelle d'un socle. `plein` à 0 : socle vide.
export function maquette(zi,plein){const g=new T.Group(),so=new T.Group(),st=mat(0x9a948c),st2=mat(0x77716a),la=mat(0xc9a24a);grain(.16);add(so,'cyl',st2,0,.18,0,1.12,.36,1.12);add(so,'cyl',st,0,.5,0,.98,.34,.98);add(so,'cyl',la,0,.7,0,1.03,.09,1.03);let r={};
 if(plein){const f=new T.Group();GQ=1.8;r=FAIT[zi](f,{})||{};GQ=1;f.scale.setScalar(.235);f.position.y=.74;if(r.verre){r.verre.renderOrder=1}souder(f);if(r.verre)f.add(r.verre);if(r.laine){souder(r.laine);f.add(r.laine)}if(r.aile){souder(r.aile,1);f.add(r.aile)}g.add(f);const lb=glow(0xffd98a);for(let k=0;k<8;k++){const a=k*.785+.39;bloc(so,S(a)*1.02,.86,C(a)*1.02,.13,.17,.13,lb,false)}}else for(let k=0;k<4;k++)bloc(so,S(k*1.6)*.3,.76,C(k*1.6)*.3,.3,.06,.3,st2);
 grain(.16);souder(so,1);g.add(so);return{g,aile:r.aile,bouge:r.bouge}}
export function monuments(L,zi,Z,vx,vz){const F=FAIT[zi];if(!F)return null;const out=[],n=L.rooms.length;let gr=L.seed%9973;const al=()=>(gr=(gr*7919+13)%9973)/9973;
 const place=o=>{for(let k=0;k<70;k++){const j=k%24,a=Math.atan2(-vx,-vz)+(j%2?1:-1)*[1.45,1.3,1.6,1.15,1.75,1,1.9,.85,.7,.5,.3,.1][j>>1],d=o.r+4.6+Math.floor(k/24)*2.2,x=o.x+S(a)*d,z=o.z+C(a)*d;if(out.some(m=>Math.hypot(m.x-x,m.z-z)<38))return null;let ok=1;for(const t of L.list){const dx=t.x-x,dz=t.z-z,r=Math.hypot(dx,dz);if(r<5){ok=0;break}const av=-(dx*vx+dz*vz),la=Math.abs(dx*vz-dz*vx);if(av>0&&av<9&&la<4.4){ok=0;break}}if(ok)return[x,z]}return null};
 const ordre=[...Array(n).keys()].filter(i=>i&&L.rooms[i].kind!=='cache'&&L.rooms[i].kind!=='gate').sort((a,b)=>Math.abs(a-n*.4)-Math.abs(b-n*.4));
 for(const i of ordre){if(out.length>1)break;const o=L.rooms[i],p=place(o);if(!p)continue;const g=new T.Group(),fixe=new T.Group();
  grain(.5);const s=mat(Z.side),s2=mat(Z.dead),li=mat(Z.lit);add(fixe,'cyl',s,0,-2.2,0,4.3,2.6,4.3);add(fixe,'cyl',s2,0,-.6,0,4.7,.7,4.7);add(fixe,'cyl',li,0,-.15,0,4.6,.4,4.6);for(let k=0;k<9;k++){const a=k*.698+al();bloc(fixe,S(a)*4.6,-2.6+al()*.8,C(a)*4.6,1.4+al(),1.4+al(),1.4+al(),k%2?s:s2).rotation.y=a}
  for(let k=0;k<12;k++){const a=k*.5236;bloc(fixe,S(a)*4.25,.5,C(a)*4.25,.2,.7,.2,s2)}const r=F(fixe,Z)||{};grain(.16);souder(fixe);g.add(fixe);if(r.verre)g.add(r.verre);if(r.laine){souder(r.laine);g.add(r.laine)}if(r.aile){souder(r.aile,1);g.add(r.aile)}const ec=.84+al()*.08;g.scale.setScalar(ec);g.position.set(p[0],0,p[1]);g.rotation.y=Math.atan2(vx,vz)+(al()-.5)*.5;L.g.add(g);
  // Lanternes du socle (éteintes au départ), ronde de cubes et lueur du réveil
  const lan=new T.Group(),lb=glow(0xffffff);for(let k=0;k<12;k++){const a=k*.5236;bloc(lan,S(a)*4.25,1.02,C(a)*4.25,.46,.46,.46,lb,false)}souder(lan,1);g.add(lan);const lm=lan.children[0].material,ronde=new T.InstancedMesh(new T.BoxGeometry(1,1,1),glow(0xffd98a),18);ronde.frustumCulled=false;ronde.visible=false;g.add(ronde);if(r.aile&&zi===4)r.aile.visible=false;
  out.push({k:out.length,on:0,v:0,lm,ronde,zi,x:p[0],z:p[1],g,aile:r.aile,bouge:r.bouge,t:al()*20})}
 const c0=new T.Color(0x4a4238),c1=new T.Color(0xffd98a);
 return{liste:out,reveille(m){m.on=1;m.v=0;if(m.aile)m.aile.visible=true;const h=halo(0xffc866,17,.34);h.position.y=4;m.g.add(h);m.h=h},
  step(t,calm,dt){for(const m of out){if(!m.on){m.lm.color.copy(c0).lerp(c1,calm?.12:.08+.16*Math.max(0,Math.sin(t*1.7+m.t)));continue}
   m.v=Math.min(1,m.v+dt*.5);m.lm.color.copy(c0).lerp(c1,Math.min(1,m.v*3));m.h.material.opacity=.34*m.v;if(calm)continue;m.tt=(m.tt||0)+dt*m.v;m.bouge?.(m.aile,m.tt+m.t);m.ronde.visible=true;for(let i=0;i<18;i++){const u=(t*.09+i/18)%1,a=i*2.4+t*.35,R=5.1-u*2.2,l=Math.max(.001,Math.sin(u*3.14)*m.v*.3);M.makeRotationY(a*2).scale(V3.set(l,l,l)).setPosition(S(a)*R,.6+u*10,C(a)*R);m.ronde.setMatrixAt(i,M)}m.ronde.instanceMatrix.needsUpdate=true}}}}
