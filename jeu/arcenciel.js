// Arc-en-ciel de cubes au-dessus du passage final : il se construit quand tous les lampadaires de l'île sont rallumés (image seulement).
import * as T from 'three';
const C=[0xff8f86,0xffb877,0xffe58a,0x9fe08a,0x86d6ee,0xb9a2f4],PAS=.62;
export function arcenciel(L,yaw,ou){const s=ou?[ou[0],ou[1],ou[0],ou[1]]:L.segs[L.segs.length-1];if(!s)return null;
 const x=(s[0]+s[2])/2,z=(s[1]+s[3])/2,ux=Math.cos(yaw),uz=-Math.sin(yaw),l=[],M=new T.Matrix4,Q=new T.Quaternion().setFromEuler(new T.Euler(0,yaw,0)),A=new T.Vector3,D=new T.Vector3,co=new T.Color,R0=5.4,R1=R0+C.length*PAS,N=Math.ceil(R1/PAS);
 for(let i=-N;i<=N;i++)for(let j=-3;j<=N;j++){const X=i*PAS,Y=j*PAS*.96,r=Math.hypot(X,j<0?0:Y),k=Math.floor((r-R0)/PAS);if(k<0||k>=C.length)continue;l.push({X,Y,c:C[C.length-1-k],a:(Math.atan2(Math.max(0,Y),X)/3.1416),b:Y<0?.3+.2*(3+j):1})}
 l.sort((a,b)=>b.a-a.a);
 const mt=new T.MeshBasicMaterial({transparent:true,opacity:.8,depthWrite:false,fog:false}),m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mt,l.length);m.frustumCulled=false;m.visible=false;m.renderOrder=3;L.g.add(m);
 l.forEach((o,i)=>m.setColorAt(i,co.set(o.c).multiplyScalar(.82+.18*o.b)));
 const pose=k=>{l.forEach((o,i)=>{const u=Math.max(0,Math.min(1,k*1.35-(1-o.a)*2)),e=u?1-Math.pow(1-u,3)*Math.cos(u*7):0;D.set(PAS*.95*e,PAS*.95*e*o.b,PAS*.8*e);m.setMatrixAt(i,M.compose(A.set(x+ux*o.X,o.Y-.2,z+uz*o.X),Q,D))});m.instanceMatrix.needsUpdate=true};
 let k=-1;
 return{m,x,z,n:l.length,
  // `d` : distance du héros le plus proche ; l'arc s'efface quand on passe dessous.
  step(dt,ouvert,d,calme){if(!ouvert){m.visible=false;return}m.visible=true;if(k<2.35){k=calme?2.4:k<0?0:k+dt*.9;pose(k)}const o=d<0?0:d<8?.22:d<13?.22+(d-8)/5*.5:.72;mt.opacity+=(o-mt.opacity)*(1-Math.exp(-dt*4));if(mt.opacity<.01)m.visible=false}}}
