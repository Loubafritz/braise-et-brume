// Fougère, la tortue-lanterne : elle, son nid et les fleurs qui poussent sur ses pas. Images seulement ; game.js décide (`toF`).
import * as T from 'three';
import {mat,glow,bloc,souder,grain,halo} from './models.js';
const PAL=[[0x2f7a4a,0x86cf5c,0xf0b04a],[0x16706e,0x4fc7a4,0xf2b64e],[0x3c3a96,0x8a7cf0,0xf0c04a],[0x24559c,0x58a6f0,0xf0b85a],[0x4f6a22,0xa8cc48,0xf0a848],[0x24688c,0x6cc4e4,0xf2cc80]];
const FL=[0xffffff,0xffe27a,0xc9a8ff,0x8fd0ff,0xfff3c0].map(c=>new T.Color(c)),G=new T.BoxGeometry(1,1,1);
export function tortue(zi,x,z,N){const g=new T.Group(),t=new T.Group(),co=new T.Group(),[A,B,O]=(PAL[zi]||PAL[0]).map(v=>mat(v)),peau=mat(0xa4d44e),peau2=mat(0x7cb23a),bois=mat(0x7a5236),noir=mat(0x1c2430),blanc=mat(0xffffff),or=mat(0xe0b352),lum=glow(0xffe9a0);g.userData.nu=true;grain(.2);
 // la carapace : un dôme de cubes, une grande écaille sur deux plus claire, un rebord doré
 const p=.3;for(let j=0;j<5;j++){const R=[1.2,1.17,1.04,.82,.5][j];for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){const X=a*p,Z=b*p,d=Math.hypot(X,Z*.88);if(d>R)continue;const haut=j===4||Math.hypot(X,Z*.88)>[1.17,1.04,.82,.5][j]-.3;if(!haut)continue;const e=((Math.floor((a+4)/3)+Math.floor((b+4)/3))&1);bloc(co,X,.62+j*.24,Z,p*.98,.26,p*.98,j===0?O:e?A:B)}}
 // le jardin : herbe, petit arbre, fleurs, et la lanterne au bout de sa perche
 const he=mat(0x7fc25a),fe=mat(0x5aa84c),fe2=mat(0x8fd06a);for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]])bloc(co,a*p,1.75,b*p,p,.12,p,he);
 bloc(co,-.25,2.02,-.2,.15,.5,.15,bois);bloc(co,-.25,2.42,-.2,.72,.34,.72,fe);bloc(co,-.25,2.7,-.2,.48,.28,.48,fe2);bloc(co,-.5,2.3,.05,.26,.24,.26,fe2);
 for(const[a,b,c]of[[.32,-.3,0xffe27a],[-.05,.35,0xffffff],[.3,.05,0xc9a8ff],[-.42,.3,0x8fd0ff]]){bloc(co,a,1.88,b,.05,.18,.05,fe);bloc(co,a,2,b,.15,.1,.15,mat(c))}
 bloc(co,.12,2.2,.42,.1,1,.1,bois);bloc(co,.12,2.68,.62,.09,.09,.5,bois);
 souder(co);t.add(co);
 const la=new T.Group();la.position.set(.12,2.62,.84);bloc(la,0,-.12,0,.3,.07,.3,or,false);bloc(la,0,-.3,0,.22,.3,.22,lum,false);bloc(la,0,-.48,0,.3,.07,.3,or,false);const ha=halo(0xffdc8a,1.7,.4);ha.position.y=-.3;la.add(ha);t.add(la);
 // la tête : grands yeux, sourire, paupières pour dormir
 const te=new T.Group(),ti=new T.Group(),ou=new T.Group(),fm=new T.Group();te.position.set(0,.72,1);bloc(ti,0,0,.12,.36,.34,.42,peau2);bloc(ti,0,.16,.52,.64,.56,.6,peau);bloc(ti,0,.47,.5,.44,.08,.42,peau2);bloc(ti,0,-.02,.84,.34,.05,.03,noir,false);for(const s of[-1,1])bloc(ti,s*.27,.06,.8,.1,.08,.06,mat(0xf2b48a),false);souder(ti);
 for(const s of[-1,1]){bloc(ou,s*.2,.24,.83,.14,.2,.05,noir,false);bloc(ou,s*.2+.03,.29,.86,.05,.06,.02,blanc,false);bloc(fm,s*.2,.2,.83,.16,.04,.05,noir,false)}te.add(ti,ou,fm);t.add(te);
 const pa=[[.86,.78],[-.86,.78],[.86,-.78],[-.86,-.78]].map(([a,b])=>{const q=new T.Group();q.position.set(a,.5,b);bloc(q,0,-.2,0,.4,.5,.42,peau);bloc(q,0,-.42,.1,.44,.12,.5,peau2);for(const s of[-1,0,1])bloc(q,s*.14,-.44,.36,.08,.08,.06,blanc,false);souder(q);t.add(q);return q});
 const qu=new T.Group();qu.position.set(0,.6,-1.15);bloc(qu,0,0,-.1,.2,.18,.36,peau);t.add(qu);t.position.set(x,0,z);t.scale.setScalar(1.22);te.scale.setScalar(1.15);g.add(t);
 // le nid : pierres en rond, petite mare, touffes
 const ni=new T.Group(),pi=mat(0xb9c0c8),pi2=mat(0x98a2ae),ea=mat(0x5fb7e6);for(let i=0;i<18;i++){const a=i*Math.PI/9,h=.2+(i*7%4)*.05;if(i>3&&i<6)continue;bloc(ni,N[0]+Math.sin(a)*1.95,h/2,N[1]+Math.cos(a)*1.95,.46,h,.42,i&1?pi:pi2).rotation.y=a}for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const d=Math.hypot(i,j)*.4;if(d>1.72)continue;const m=i>1&&j<0&&d<1.6;bloc(ni,N[0]+i*.4,m?.03:.05+((i*5+j*3)&1)*.02,N[1]+j*.4,.4,.08,.4,m?ea:(i+j)&1?he:fe2,false)}souder(ni);g.add(ni);
 // fleurs : la ronde du nid, puis la traînée derrière elle
 const NB=26,NT=80,n=NB+NT,ti1=new T.InstancedMesh(G,mat(0x5aa84c),n),fl=new T.InstancedMesh(G,mat(0xffffff),n),o=new T.Object3D(),L=[];for(const m of[ti1,fl])m.frustumCulled=false;for(let i=0;i<NB;i++){const a=i*2.4,r=1.3+(i%5)*.24;L.push({x:N[0]+Math.sin(a)*r,z:N[1]+Math.cos(a)*r,k:0,h:.3+(i%4)*.1})}for(let i=0;i<n;i++)fl.setColorAt(i,FL[i%5]);
 const pose=i=>{const f=L[i],k=f?f.k:0,s=k<=0?.001:k<1?1-Math.pow(1-k,3)*Math.cos(k*7):1;o.position.set(f?.x||0,(f?.h||0)*s/2,f?.z||0);o.rotation.y=i;o.scale.set(.06,(f?.h||.1)*s,.06);o.updateMatrix();ti1.setMatrixAt(i,o.matrix);o.position.y=(f?.h||0)*s+.04;o.scale.setScalar(Math.max(.001,.2*s));o.scale.y*=.6;o.updateMatrix();fl.setMatrixAt(i,o.matrix)};for(let i=0;i<n;i++)pose(i);g.add(ti1,fl);
 // les feux follets qui montrent le nid
 const pm=new T.MeshBasicMaterial({color:0xfff0a8}),pt=new T.InstancedMesh(G,pm,10);pt.frustumCulled=false;g.add(pt);
 let ph=0,re=1,sl=1,nt=0,lx=x,lz=z,se=0,hu=0;
 return{g,t,touche(){hu=.35},
  // s : 0 dort, 1 marche, 3 au nid. `pas` : elle avance. `peur` 0 à 1.
  step(dt,tm,s,X,Z,a,pas,peur){const D=Math.hypot(X-lx,Z-lz);if(D>4){lx=X;lz=Z}else if(s===1&&D>.42){lx=X;lz=Z;se++;const c=(se&1?1:-1)*(.45+(se*7%5)*.16);L[NB+nt]={x:X+Math.cos(a)*c-Math.sin(a)*.9,z:Z-Math.sin(a)*c-Math.cos(a)*.9,k:.001,h:.2+(se%3)*.1};nt=(nt+1)%NT}
   let ch=false;for(let i=0;i<n;i++){const f=L[i];if(!f)continue;if(i<NB&&s===3&&!f.k)f.k=.001;if(f.k>0&&f.k<1){f.k=Math.min(1,f.k+dt*(i<NB?.9:1.7));pose(i);ch=true}}if(ch)ti1.instanceMatrix.needsUpdate=fl.instanceMatrix.needsUpdate=true;
   ph+=dt*(pas?5.2:0);sl+=((s===1?0:1)-sl)*Math.min(1,dt*4);re+=((1-peur*.85)*(1-sl*.12)-re)*Math.min(1,dt*7);hu=Math.max(0,hu-dt);
   t.position.set(X+Math.sin(hu*70)*hu*.25,-.16*sl-.22*(1-re)+(pas?Math.abs(Math.sin(ph))*.05:0),Z);t.rotation.y=a;co.rotation.z=pas?Math.sin(ph)*.035:0;co.scale.y=1+Math.sin(tm*(1.5+peur*9))*.012;
   te.position.z=.35+.65*re;te.position.y=.72-.26*sl+(pas?Math.sin(ph*2)*.04:0);te.rotation.y=s===1&&!pas&&peur<.3?Math.sin(tm*1.2)*.45:0;te.rotation.x=sl*.12;te.scale.setScalar(Math.max(.3,re*1.15));ou.visible=sl<.5&&tm%3.6>.12;fm.visible=!ou.visible;
   pa.forEach((q,i)=>{q.rotation.x=pas?Math.sin(ph+(i===0||i===3?0:Math.PI))*.5:0;const r=.35+.65*re*(1-sl*.35);q.scale.set(r,r,r);q.position.y=.5-.1*sl});qu.rotation.y=Math.sin(tm*(s===3?7:2))*.35;
   la.rotation.z=Math.sin(tm*2+ph)*.12;ha.material.opacity=(s?.42:.2)+Math.sin(tm*5)*.05;
   pt.visible=s===1;if(pt.visible){for(let i=0;i<10;i++){const u=(tm*.32+i/10)%1,b=i*2.4+tm*.8;o.position.set(N[0]+Math.sin(b)*1.4,.3+u*3.4,N[1]+Math.cos(b)*1.4);o.rotation.y=b;o.scale.setScalar(.14*Math.sin(u*Math.PI)+.001);o.updateMatrix();pt.setMatrixAt(i,o.matrix)}pt.instanceMatrix.needsUpdate=true}},
  raz(X,Z){lx=X;lz=Z},fin(){pm.dispose();lum.dispose()}}}
