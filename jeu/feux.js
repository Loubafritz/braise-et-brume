// Feux d'artifice en cubes : une fusée monte, éclate en figure (boule, anneau, étoile, cœur, spirale), les cubes retombent en s'éteignant. Image seulement.
import * as T from 'three';
const COL=[[0xffb41e,0xfff0a0],[0x1fd6a8,0xc8fff0],[0x9a5cff,0xe6d0ff],[0xff6f3c,0xffd9a0],[0x3a9cff,0xd6f0ff]];
export const FIG=['boule','anneau','etoile','coeur','spirale'];
// Directions unitaires d'une figure ; `X` (matrice de la caméra) les tourne face à l'écran.
function figure(k,n){const P=[],R=Math.random;for(let i=0;i<n;i++){const t=i/n*6.2832;
 if(k==='anneau')P.push([Math.sin(t),Math.cos(t),0]);
 else if(k==='etoile'){const s=t/6.2832*10,a=Math.floor(s),f=s-a,r=j=>j%2?.42:1,A=a*.62832,B=(a+1)*.62832,x=Math.sin(A)*r(a)*(1-f)+Math.sin(B)*r(a+1)*f,y=Math.cos(A)*r(a)*(1-f)+Math.cos(B)*r(a+1)*f;P.push([x,y,0])}
 else if(k==='coeur'){const s=Math.sin(t);P.push([s*s*s,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16,0])}
 else if(k==='spirale'){const u=i/n,a=u*15.7;P.push([Math.sin(a)*u,Math.cos(a)*u,0])}
 else{const y=1-2*(i+.5)/n,q=Math.sqrt(1-y*y),a=i*2.4;P.push([Math.sin(a)*q,y,Math.cos(a)*q])}}return P}
export function feux(L,yaw,max=520){const m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0xffffff,fog:false}),max),M=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,A=new T.Vector3,D=new T.Vector3,C=new T.Color;m.frustumCulled=false;m.count=0;m.setColorAt(0,C);L.g.add(m);
 const F=[],B=[];
 return{F,B,lance(x,z,k,c,h=4){if(F.length<6)F.push({x,z,y:.6,h,k,c,t:0})},
  // renvoie les éclats du pas, pour le son et la lueur
  step(dt,calme,X){const ec=[];for(const f of F){f.t+=dt;const u=Math.min(1,f.t/.95);f.y=.6+(f.h-.6)*(1-(1-u)*(1-u));if(B.length<max-4&&!calme)B.push({x:f.x+(Math.random()-.5)*.12,y:f.y-.3,z:f.z,vx:0,vy:-1,vz:0,t:0,d:.45,s:.15,c:0xffc27a});if(u>=1){f.off=1;ec.push(f);const n=f.k==='boule'?70:54,P=figure(f.k,n),co=COL[f.c%5];for(let i=0;i<n&&B.length<max;i++){const[a,b,q]=P[i],v=7.6*(f.k==='boule'?.85+(i%3)*.12:1);B.push({x:f.x,y:f.y,z:f.z,vx:(a*X[0]+b*X[4]+q*X[8])*v,vy:(a*X[1]+b*X[5]+q*X[9])*v,vz:(a*X[2]+b*X[6]+q*X[10])*v,t:0,d:1.5+(i%5)*.09,s:.32,c:co[i%4?0:1]})}}}
   for(let i=F.length;i--;)if(F[i].off)F.splice(i,1);
   let n=0;for(let i=B.length;i--;){const p=B[i];p.t+=dt;if(p.t>=p.d||p.y<.05){B.splice(i,1);continue}const k=Math.exp(-dt*2.3);p.vx*=k;p.vz*=k;p.vy=p.vy*k-1.5*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt}
   for(const p of B){const u=p.t/p.d,s=p.s*(u>.55?(1-u)/.45:1);m.setMatrixAt(n,M.compose(A.set(p.x,p.y,p.z),Q.setFromEuler(E.set(0,yaw,0)),D.setScalar(Math.max(.01,s))));m.setColorAt(n++,C.set(p.c).multiplyScalar(1.15-.35*u))}
   m.count=n;m.visible=n>0;if(n){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}return ec}}}
