// Ruines noyées (image seulement) : de grands vestiges à demi engloutis dans la mer, du côté de la caméra. Toujours plus bas que le sol (y < -0,3) : ils ne cachent jamais le jeu.
// Leurs lumières s'allument avec le lampadaire de la salle la plus proche. Rien ne vient de `rnd`.
import * as T from 'three';
import {pixeler} from './pixels.js';
const Y0=-3.22,H=Math.hypot,S=Math.sin,C=Math.cos,PI=Math.PI,G=new T.BoxGeometry(1,1,1);
// s(x,y,z,l,h,p,couleur,rz,rx) solide ; f(...) lumière ; v(...) verre. Hauteur 0 = surface de l'eau, 2,8 au plus.
const GEN=[
 // une serre : pignons, faîtage, vitres dont certaines manquent, lianes, plantes et lampes à l'intérieur
 {n:[4,7],r:2.9,f(R,s,f,v){const fe=0x5fa79c,fe2=0x8fd0c2,ve=[0x4f9a52,0x6cc05a,0x3f8648],fl=[0xf6c8dc,0xffffff,0xd9b4f0],l=2.5,w=1.7,h=.95,t=2.45,a=Math.atan2(t-h,w),q=H(t-h,w),N=5;
  for(let i=0;i<=N;i++){const z=-l+i*2*l/N;for(const k of[-1,1]){s(k*w,h/2-.5,z,.18,h+1,.18,fe);s(k*w/2,(h+t)/2,z,q,.13,.13,i%N?fe:fe2,-k*a)}}
  for(const k of[-1,1]){s(k*w,h,0,.2,.16,l*2+.2,fe2);s(k*w,.12,0,.3,.34,l*2+.3,0x7f8f86);s(k*w/2,(h+t)/2,0,.12,.12,l*2,fe,-k*a);for(let i=0;i<N;i++){const z=-l+(i+.5)*2*l/N;for(const u of[.25,.75])if(R()<.72)v(k*w*u,t-(t-h)*u,z,q*.46,.05,2*l/N-.16,0xc8fff2,-k*a);if(R()<.7)v(k*w,h/2+.12,z,.05,h-.3,2*l/N-.2,0xc8fff2)}}
  s(0,t+.04,0,.26,.2,l*2+.3,fe2);for(const z of[-l,l]){s(0,t+.24,z,.16,.3,.16,0xd9b45a);s(0,h,z,w*2,.12,.12,fe);s(0,1.6,z,.12,1.5,.12,fe)}
  for(let i=0;i<7;i++){const z=(R()-.5)*l*1.7,x=(R()-.5)*w*1.2,b=.4+R()*.7;s(x,b/2,z,.16,b,.16,0x6b4a30);s(x,b+.1,z,.62,.3,.62,ve[i%3]);if(i%2)s(x,b+.32,z,.26,.18,.26,fl[i%3])}
  for(let i=0;i<20;i++){const k=R()<.5?-1:1,u=R(),z=(R()-.5)*l*2;s(k*w*u,t-(t-h)*u+.1,z,.3+R()*.25,.16,.3+R()*.3,ve[Math.floor(R()*3)],-k*a);if(R()<.3)s(k*w*u,t-(t-h)*u+.24,z,.2,.14,.2,fl[Math.floor(R()*3)])}
  for(const z of[-1.3,1.3]){s(0,1.95,z,.05,.7,.05,fe);f(0,1.5,z,.3,.34,.3);s(0,1.72,z,.42,.08,.42,0xd9b45a)}for(const z of[-1.3,1.3])f(0,.05,z,.9,.04,.9)}},
 // un engrenage géant échoué parmi des cristaux de sel
 {n:[4,7],r:2.7,f(R,s,f){const cu=0xc8784a,cu2=0x9a5230,vg=0x5fa892,se=[0xffffff,0xf6e2e2,0xf0ccd2];const r=1.75,y=.45;for(let i=0;i<20;i++){const a=i/20*2*PI;s(S(a)*r,y+C(a)*r,0,.6,.42,.5,i%5===2?vg:cu,-a);if(i%2)s(S(a)*(r+.36),y+C(a)*(r+.36),0,.34,.4,.42,i%5===2?vg:cu2,-a)}for(let k=0;k<3;k++)s(0,y,0,r*2,.24,.26,cu2,k*PI/3);s(0,y,0,.8,.8,.7,cu);f(0,y,.4,.36,.36,.1);f(0,y,-.4,.36,.36,.1);
  for(let i=0;i<16;i++){const a=R()*6.283,d=1+R()*1.5,h=.3+R()*1.1;s(S(a)*d,h/2-.1,C(a)*d*.8,.24+R()*.24,h,.24+R()*.24,se[i%3],(R()-.5)*.5,(R()-.5)*.5)}
  s(0,.04,0,4.6,.2,2.6,se[1]);s(.3,.04,0,3.4,.2,3.6,se[2]);s(0,.16,0,3.2,.14,1.9,se[0]);s(1.7,.35,1,.9,.6,.7,cu2,.3);f(1.62,.45,1.36,.4,.22,.06)}},
 // un temple d'astronomes : colonnes brisées, sphère armillaire penchée
 {n:[4,7],r:2.8,f(R,s,f){const p=0x7a70c8,p2=0x9a90e0,p3=0xb8b0f0,or=0xe0b84e;s(0,0,0,4.6,.34,3.4,p);s(0,0,0,3.4,.34,4.6,p);s(0,.24,0,3.6,.18,2.7,p2);s(0,.24,0,2.7,.18,3.6,p2);
  for(let i=0;i<6;i++){const a=i*PI/3+.4,h=.5+R()*1.6,x=S(a)*1.8,z=C(a)*1.8;s(x,.3+h/2,z,.42,h,.42,p3);s(x,.38,z,.6,.16,.6,p2);if(h>1.5)s(x,.4+h,z,.66,.16,.66,or);else s(x+.1,.34+h,z,.28,.16,.3,p2)}s(1.1,.5,-2.1,1.5,.4,.4,p3,.08);
  for(let i=0;i<18;i++){const a=i/18*2*PI;s(S(a)*.95,1.55+C(a)*.95,0,.36,.1,.12,or,-a);s(S(a)*.86,1.55+S(a)*.3,C(a)*.86,.2,.1,.2,or)}s(0,.5,0,.5,.5,.5,p3);f(0,1.55,0,.52,.52,.52);f(0,1.55,0,.8,.24,.24);f(0,1.55,0,.24,.8,.24);f(0,1.55,0,.24,.24,.8);for(const[x,z]of[[1.2,.4],[-.8,1.3],[-.6,-1.4]])f(x,.35,z,.2,.04,.2)}},
 // une épave : coque couchée, membrures, mât et voile rapiécée
 {n:[4,7],r:3,f(R,s,f){const b=[0xa97b4e,0x8f643c,0xb98a58],b2=0x6b4a2c,vo=[0xfbf0d8,0xf0c04a,0x6fb0d0];for(let i=0;i<11;i++){const u=i/10*2-1,z=u*2.7,w=1.35*Math.sqrt(1-u*u*.86),y=.1+u*u*.85;for(const k of[-1,1]){s(k*w,y,z,.2,.7,.52,b[i%3],k*-.25);if(i%2)s(k*(w-.12),y+.5,z,.16,.5+R()*.4,.16,b2,k*-.15)}if(i>1&&i<8&&R()<.7)s(0,.12,z,w*1.9,.12,.46,b[(i+1)%3])}
  s(0,1.2,2.75,.26,1.5,.3,b2,0,.3);s(0,.95,-2.7,.9,.9,.2,b[0]);s(-.15,1.35,-.2,.22,2.5,.22,b2,.12);s(-.2,2.2,-.2,.16,.16,2.4,b2);
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)if(R()<.82)s(.02-.02*j,2-j*.42,-1.15+i*.56+.1,.08,.42,.55,vo[(i*2+j*3)%7<4?0:(i+j)%3],.1);
  s(.8,.5,1.2,.6,.6,.6,b[2]);s(.8,.5,1.2,.66,.1,.66,0xc9964a);s(0,1.95,2.95,.05,.3,.05,b2);f(0,1.68,2.97,.3,.32,.3);s(0,1.88,2.97,.4,.08,.4,0xc9964a);for(const z of[-1.2,0,1.2])f(1.36,.42,z,.1,.2,.24)}},
 // une souche géante creuse, avec champignons, bougies et petite porte
 {n:[4,7],r:2.7,f(R,s,f){const e=[0x7a5230,0x8c6038,0x674424],mo=[0x8a9a3c,0xa8862e],ci=0xf6e6bd;for(let i=0;i<18;i++){const a=i/18*2*PI,h=.9+S(a*2+1)*.35+R()*.6,r=1.55;s(S(a)*r,h/2-.2,C(a)*r,.6,h+.4,.6,e[i%3]);if(i%3===0)s(S(a)*2.15,.1,C(a)*2.15,.55,.5+R()*.3,.55,e[2]);if(R()<.55)s(S(a)*r,h+.06,C(a)*r,.64,.12,.64,mo[i%2])}
  s(0,.5,0,2.7,.2,2.7,0xc9a068);s(0,.62,0,1.7,.06,1.7,0xb58a52);s(0,.66,0,.8,.06,.8,0xc9a068);
  for(const[x,z,h]of[[-.5,.3,.8],[.45,-.35,1.15],[.35,.6,.5]]){s(x,.6+h/2,z,.34,h,.34,ci);s(x+.14,.6+h*.3,z+.1,.12,h*.6,.12,0xe0c48a);f(x,.74+h,z,.16,.28,.16)}
  for(const[a,y,q]of[[.2,.7,.7],[.55,.35,.5],[2.3,.8,.6],[-1,.5,.62]]){const x=S(a)*1.95,z=C(a)*1.95;s(x,y,z,q*1.1,.16,q*1.1,0xd8903a);s(x,y+.12,z,q*.7,.12,q*.7,0xe8b04a);s(x,y-.14,z,q*.4,.14,q*.4,ci)}
  for(const[a,h]of[[1.2,.5],[-.35,.45]]){f(S(a)*1.87,h,C(a)*1.87,.36,.44,.36)}}},
 // un toit de chalet pris dans la banquise, cheminée et fenêtres
 {n:[4,7],r:2.9,f(R,s,f){const n=0xffffff,n2=0xe2eefb,gl=0xa8d4f0,bo=0x9c6e50,bo2=0x7a5440,l=1.7,w=1.5,h=.7,t=1.95,a=Math.atan2(t-h,w),q=H(t-h,w)+.3;s(0,0,0,5.2,.3,3.6,gl);s(.2,0,0,3.8,.3,5,gl);s(0,.18,0,4.4,.14,3,n2);s(.2,.18,0,3.2,.14,4.2,n);
  s(0,.4,0,w*2-.3,.7,l*2-.3,bo);for(const z of[-l+.12,l-.12])for(let i=0;i<4;i++)s(0,.85+i*.26,z,(w*2-.4)*(1-i*.24),.26,.18,i%2?bo:bo2);
  for(const k of[-1,1]){s(k*w*.54,(h+t)/2,0,q,.14,l*2+.4,bo2,-k*a);s(k*w*.54,(h+t)/2+.17,0,q+.05,.22,l*2+.5,n,-k*a);for(let i=0;i<7;i++){const u=.2+R()*.5;s(k*(w+.18),h-.12-u/2,-l+i*.56,.1,u,.1,i%2?gl:n2)}}s(0,t+.16,0,.5,.2,l*2+.5,n);
  s(.75,1.95,-.7,.44,1,.44,0xb8664a);s(.75,2.5,-.7,.56,.14,.56,n);for(const x of[-.5,.5]){f(x,.62,l-.02,.42,.4,.1);s(x,.62,l+.05,.05,.42,.06,bo2);s(x,.88,l+.04,.56,.1,.16,n)}f(0,1.2,l-.02,.3,.3,.1);for(const z of[-.6,.6])f(w-.13,.5,z,.1,.3,.36);
  for(let i=0;i<5;i++){const b=R()*6.283,d=2.1+R()*.4,e=.3+R()*.6;s(S(b)*d,.2+e/2,C(b)*d*.75,.3,e,.3,i%2?gl:0xc4e6fa,(R()-.5)*.5)}s(-1.9,.45,1.2,.6,.5,.6,n);s(-1.9,.85,1.2,.4,.36,.4,n);s(-1.9,1.08,1.2,.5,.08,.5,0x4a8a68)}}];
const LUM=[0xffe6a0,0xffcf7a,0xffe9a0,0xffe08a,0xffc85a,0xffdc90],ECL=[0xd8fff4,0xffffff,0xc8c4ff,0xeaf6ff,0xf0dcb0,0xffffff];
export function noyes(L,zi,vx,vz,petit){const K=GEN[zi];if(!K||L.hub)return null;const R=Math.random,F=[],N=petit?K.n[0]:K.n[1];
 const libre=(x,z,r)=>{for(let k=0;k<16;k++)for(const d of[r*.55,r]){const X=x+S(k*.3927)*d,Z=z+C(k*.3927)*d;if(L.at(X,Z)||L.rel?.haut(X,Z))return false}for(const e of[r+1,r+2.4])for(const b of[-r*.8,0,r*.8])if(L.rel?.haut(x+vx*e+vz*b,z+vz*e-vx*b))return false;/* rien de haut entre la ruine et la caméra */return!L.at(x,z)&&!L.rel?.haut(x,z)&&!L.monu?.liste?.some(m=>H(m.x-x,m.z-z)<9)&&!L.islets?.some(m=>H(m.x-x,m.z-z)<4.6)};
 const va=Math.atan2(vx,vz),nues=(L.nuB||[]).filter(n=>n[3]);/* les bancs de nuages bas les recouvriraient */for(let k=0;k<2600&&F.length<N;k++){const o=L.rooms[k%L.rooms.length],a=va+(R()-.5)*3,d=o.r+K.r+.6+R()*3.5,x=o.x+S(a)*d,z=o.z+C(a)*d;if(!libre(x,z,K.r+.25)||F.some(f=>H(f.x-x,f.z-z)<13)||nues.some(n=>H(n[0]-x-vx,n[2]-z-vz)<K.r+1+Math.max(n[3],n[4])*(k<1800?.5:0)))continue;
  const P=[];K.f(R,(...q)=>P.push([0,...q]),(x,y,z,w,h,d)=>P.push([1,x,y,z,w,h,d,LUM[zi]]),(...q)=>P.push([2,...q]));F.push({x,z,a:va+(zi===3?1.25:0)+(R()-.5)*(zi===3?.7:1.5),P,k:0,vu:0,l:[],room:-1,r:K.r})}
 if(!F.length)return null;
 for(const f of F){let b=1e9;L.rooms.forEach((r,i)=>{const d=H(r.x-f.x,r.z-f.z);if(d<b&&L.lamps.some(l=>l.room===i)){b=d;f.room=i}})}
 const g=new T.Group,n=[0,0,0];for(const f of F)for(const p of f.P)n[p[0]]++;n[2]+=F.length*18;
 const mt=[pixeler(new T.MeshLambertMaterial(),4),new T.MeshBasicMaterial(),new T.MeshBasicMaterial({transparent:true,opacity:.3,depthWrite:false})],m=mt.map((q,i)=>{const w=new T.InstancedMesh(G,q,Math.max(1,n[i]));w.count=n[i];w.visible=n[i]>0;w.frustumCulled=false;g.add(w);return w}),j=[0,0,0];
 const c=new T.Color,M=new T.Matrix4,B=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,V=new T.Vector3,D=new T.Vector3,U=new T.Vector3(1,1,1),eau=new T.Color(ECL[zi]),ec=[];
 for(const f of F){B.compose(V.set(f.x,Y0,f.z),Q.setFromEuler(E.set((R()-.5)*.1,f.a,(R()-.5)*.14)),U);
  for(const[t,x,y,z,w,h,d,k,rz=0,rx=0]of f.P){const i=j[t]++;M.compose(V.set(x,y,z),Q.setFromEuler(E.set(rx,0,rz)),D.set(w,h,d)).premultiply(B);m[t].setMatrixAt(i,M);m[t].setColorAt(i,c.set(k).multiplyScalar(t?1:.9+R()*.18));if(t===1)f.l.push(i)}
  // écume : un tour de cubes plats qui respirent
  for(let k=0;k<18;k++){const a=k*.349+R()*.2,i=j[2]++;ec.push({i,x:f.x+S(a)*f.r*(.86+R()*.2),z:f.z+C(a)*f.r*(.86+R()*.2),w:.28+R()*.5,a,p:R()*6.283});m[2].setColorAt(i,eau)}}
 const c0=new T.Color(0x3c3f4a),c1=new T.Color(LUM[zi]);let prem=1;const mousse=t=>{for(const e of ec){const k=1+S(t*1.3+e.p)*.22;M.compose(V.set(e.x,Y0+.05,e.z),Q.setFromEuler(E.set(0,e.a,0)),D.set(e.w*k,.05,.26*k));m[2].setMatrixAt(e.i,M)}m[2].instanceMatrix.needsUpdate=true};mousse(0);L.g.add(g);
 return{F,g,libre:(x,z,r)=>!F.some(f=>H(f.x-x,f.z-z)<f.r+r),step(dt,t,hx,hz,lit,calme){let ch=0,pres=0;for(const f of F){const v=lit(f.room)?1:0;if(prem)f.k=v;if(H(f.x-hx,f.z-hz)<26)pres=1;const o=f.k;f.k+=(v-f.k)*(1-Math.exp(-dt*1.6));if(!prem&&Math.abs(o-f.k)<1e-3&&f.vu)continue;f.vu=1;ch=1;c.copy(c0).lerp(c1,f.k).multiplyScalar(1+f.k*.12);for(const i of f.l)m[1].setColorAt(i,c)}prem=0;if(ch)m[1].instanceColor.needsUpdate=true;if(pres&&!calme)mousse(t)},fin(){m.forEach(q=>q.dispose());mt.forEach(q=>q.dispose())}}}
