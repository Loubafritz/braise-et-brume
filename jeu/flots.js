// La vie à la surface de la mer (image seulement) : nénuphars, radeaux de sel, étoiles tombées, bateaux de papier, bougies flottantes, glaçons. Tout ondule, et un poisson saute de temps en temps.
import * as T from 'three';
import {pixeler} from './pixels.js';
const Y0=-3.16,H=Math.hypot,S=Math.sin,C=Math.cos;
// Chaque modèle rend des cubes [x,y,z,l,h,p,couleur,lumineux]. `v` : vitesse de dérive.
const GEN=[
 {v:.05,n:30,f:R=>{const g=[0x4f9a58,0x3f8650,0x68ad5e][Math.floor(R()*3)],r=.8+R()*.8,P=[[0,.06,-r*.2,r*2,.12,r*1.2,g],[-r*.45,.06,r*.55,r*.9,.12,r*.7,g],[0,.06,-r*.85,r*1.3,.12,r*.3,g],[0,.13,-r*.2,r*1.3,.03,.1,0x86c274],[-r*.3,.13,0,.1,.03,r*1.1,0x86c274]];
  if(R()<.55){const c=R()<.6?0xf6c6d6:0xfff1dc;P.push([.1,.22,-.2,.5,.22,.5,0x5f9c56]);for(const[a,b]of[[.3,0],[-.3,0],[0,.3],[0,-.3]])P.push([.1+a,.4,-.2+b,.3,.34,.3,c]);P.push([.1,.46,-.2,.28,.3,.28,0xffd873])}return P}},
 {v:.04,n:26,f:R=>{const r=.8+R()*1.1,P=[[0,.08,0,r*2,.26,r*1.3,0xf3dcd8],[r*.2,.08,0,r*1.2,.26,r*1.9,0xeccac8],[0,.26,0,r*1.2,.14,r*.9,0xfbf0ea]];for(let i=0;i<3;i++)P.push([(R()-.5)*r,.5+R()*.12,(R()-.5)*r*.8,.24+R()*.2,.4+R()*.6,.24+R()*.2,i?0xffffff:0xe9b9ae]);return P}},
 {v:.03,n:26,f:R=>{const r=.3+R()*.2,g=0xffdf86,q=(x,z,w,d,c=g,h=.34)=>[x*r,.2,z*r,w*r,h,d*r,c,1];return[q(0,0,2.2,2,0xfff3c4,.4),q(0,-1.5,1.3,1.1),q(0,-2.3,.6,.7),q(1.6,-.35,1.2,1),q(2.4,-.55,.7,.6),q(-1.6,-.35,1.2,1),q(-2.4,-.55,.7,.6),q(.95,1.35,1,1),q(1.4,2.1,.7,.7),q(-.95,1.35,1,1),q(-1.4,2.1,.7,.7),[0,.02,0,r*7,.03,r*7,0x5f62c8],[0,.035,0,r*5,.03,r*5,0x8f8ae6]]}},
 {v:.5,n:22,f:R=>{const c=[0xe8893c,0x4f9fc0,0xf0c04a,0x7fae62][Math.floor(R()*4)],b=0xfbf3e0,o=0xe2d5b8;return[[0,.1,0,.7,.22,1.7,c],[0,.3,0,1,.24,2,b],[0,.5,1.08,.62,.34,.4,b],[0,.5,-1.08,.62,.34,.4,b],[0,.72,1.24,.4,.2,.3,o],[0,.72,-1.24,.4,.2,.3,o],[0,.56,0,.62,.34,1.2,o],[0,.86,0,.46,.3,.84,b],[0,1.12,0,.32,.26,.52,b],[0,1.34,0,.2,.24,.26,c],[.36,.43,0,.3,.06,1.9,c],[-.36,.43,0,.3,.06,1.9,c]]}},
 {v:.09,n:26,f:R=>{const h=.3+R()*.4,r=.34+R()*.16;return[[0,.06,0,r*2.9,.14,r*2.1,0x8a5a34],[0,.06,0,r*2.1,.14,r*2.9,0x7b4e2c],[0,.13+h/2,0,r*1.4,h,r*1.4,0xf4e2bc],[r*.5,.2+h*.3,r*.55,r*.4,h*.7,r*.4,0xe8cf9c],[0,.2+h,0,.06,.16,.06,0x4a3426],[0,.4+h,0,.24,.34,.24,0xffb648,1],[0,.02,0,r*5.2,.03,r*3.6,0x8f6a34,1],[0,.021,0,r*3.6,.03,r*5.2,0x8f6a34,1],[0,.35+h,0,.12,.18,.24,0xfff0b8,1]]}},
 {v:.05,n:30,f:R=>{const r=.9+R()*1.3,P=[[0,.02,0,r*2,.5,r*1.4,0xa9c8e2],[r*.15,.02,0,r*1.3,.5,r*2,0x9cbcda],[0,.32,0,r*1.7,.14,r*1.25,0xeef5fc],[r*.15,.32,0,r*1.1,.14,r*1.7,0xf8fbff]];if(R()<.5)P.push([-r*.3,.6,.1,.6,.5,.6,0xffffff],[-r*.3,.95,.1,.36,.3,.36,0xffffff]);if(R()<.4)P.push([r*.4,.62,-r*.2,.26,.6,.26,0x9fdcf4],[r*.55,.5,-r*.05,.2,.36,.2,0xc4ecfa]);return P}}];
const POIS=[[0xf0a05a,0xfff0d8],[0xe9b9ae,0xffffff],[0x8f8ae6,0xffe28a],[0x6fb0d0,0xf4e3c2],[0xd98a3c,0xf6e2b8],[0x9fc4e6,0xffffff]];
export function flots(L,zi,petit){const G=GEN[zi];if(!G||L.hub)return null;const R=Math.random,F=[],N=petit?Math.round(G.n*.6):G.n;
 // place libre : aucune dalle, ni relief, ni monument tout près
 const libre=(x,z,r)=>{for(let k=0;k<12;k++){const a=k*.5236;for(const d of[r*.5,r]){const X=x+S(a)*d,Z=z+C(a)*d;if(L.at(X,Z)||L.rel?.haut(X,Z))return false}}return!L.at(x,z)&&(L.noy?.libre(x,z,r)??true)&&!L.monu?.liste?.some(m=>H(m.x-x,m.z-z)<7)};
 for(let k=0;k<900&&F.length<N;k++){const o=L.rooms[k%L.rooms.length],a=R()*6.283,d=o.r+3+R()*8,x=o.x+S(a)*d,z=o.z+C(a)*d;if(!libre(x,z,2.6)||F.some(f=>H(f.x-x,f.z-z)<4.2))continue;F.push({x,z,x0:x,z0:z,k:zi===3?1.5:zi===4?1.55:1,a:R()*6.283,ph:R()*6.283,P:G.f(R),i:[]})}
 if(!F.length)return null;
 let nm=0,nl=0;for(const f of F)for(const p of f.P)f.i.push(p[7]?nl++:nm++);const g=new T.Group,geo=new T.BoxGeometry(1,1,1),mt=pixeler(new T.MeshLambertMaterial({color:0xffffff}),2),lu=new T.MeshBasicMaterial({color:0xffffff}),a=new T.InstancedMesh(geo,mt,Math.max(1,nm)),b=new T.InstancedMesh(geo,lu,Math.max(1,nl)),c=new T.Color,M=new T.Matrix4,B=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,V=new T.Vector3,D=new T.Vector3,U=new T.Vector3(),Q0=new T.Quaternion;a.count=nm;b.count=nl;b.visible=nl>0;for(const m of[a,b]){m.frustumCulled=false;g.add(m)}
 for(const f of F)f.P.forEach((p,j)=>(p[7]?b:a).setColorAt(f.i[j],c.set(p[6]).multiplyScalar(p[7]?1:.94+R()*.12)));
 const met=(f,t,k)=>{B.compose(V.set(f.x,Y0+S(t*1.1+f.ph)*.07-(f.im||0),f.z),Q.setFromEuler(E.set(S(t*.9+f.ph)*.045,f.a+S(t*.3+f.ph)*.12,C(t*.8+f.ph)*.055)),U.setScalar(f.k));f.P.forEach((p,j)=>{M.compose(V.set(p[0],p[1],p[2]),Q0,D.set(p[3],p[4],p[5])).premultiply(B);(p[7]?b:a).setMatrixAt(f.i[j],M)})};
 for(const f of F)met(f,0);
 // le poisson sauteur
 const pg=new T.Group,pc=POIS[zi].map(v=>new T.MeshLambertMaterial({color:v}));for(const[x,y,z,w,h,d,k]of[[0,0,0,.3,.42,.8,0],[0,-.1,.05,.32,.2,.62,1],[0,.02,-.56,.12,.56,.3,0],[0,.3,0,.08,.2,.34,1]]){const m=new T.Mesh(geo,pc[k]);m.position.set(x,y,z);m.scale.set(w,h,d);pg.add(m)}pg.scale.setScalar(1.8);pg.visible=false;g.add(pg);let sp=3+R()*4,s=null;
 L.g.add(g);
 return{n:F.length,F,g,saute(){sp=0},get s(){return s},step(t,dt,hx,hz,burst,calme){if(!calme){dt=Math.min(dt,.05);let u=0;for(const f of F){if(H(f.x-hx,f.z-hz)>24)continue;u=1;
    if(G.v>.2){/* les bateaux voguent en rond autour de leur place */const w=t*G.v*.35+f.ph;f.x=f.x0+S(w)*.9;f.z=f.z0+C(w)*.9;f.a=w+1.5708}
    const w=L.bal?.s?L.bal.g.position:null,cb=w&&H(w.x-f.x,w.z-f.z)<6.5?1.6:0;f.im=(f.im||0)+(cb-(f.im||0))*(1-Math.exp(-dt*2.5));met(f,t)}if(u){a.instanceMatrix.needsUpdate=true;b.instanceMatrix.needsUpdate=true}
   if(!s){sp-=dt;if(sp<=0){sp=4+R()*7;const l=F.filter(f=>H(f.x-hx,f.z-hz)<15);const f=l[Math.floor(R()*l.length)];if(f){const an=R()*6.283,x=f.x0+S(an)*2.4,z=f.z0+C(an)*2.4;if(libre(x,z,1.2)&&libre(x+C(an)*2.2,z-S(an)*2.2,1.2)){s={x,z,dx:C(an)*2.2,dz:-S(an)*2.2,t:0};burst(x,-3,z,9,0xeaf8ff,4,.15)}}}}
   else{s.t+=dt/1.05;const k=Math.min(1,s.t);pg.visible=true;pg.position.set(s.x+s.dx*k,Y0-.2+S(k*3.1416)*2.5,s.z+s.dz*k);pg.rotation.set(-C(k*3.1416)*1.05,Math.atan2(s.dx,s.dz),0,'YXZ');if(k>=1){burst(s.x+s.dx,-3,s.z+s.dz,14,0xeaf8ff,5,.16);pg.visible=false;s=null}}}}}}
