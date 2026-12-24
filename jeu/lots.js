// Un grand InstancedMesh découpé en carrés : ceux qui sont hors de l'écran ne sont pas dessinés. S'utilise comme un InstancedMesh (setMatrixAt, setColorAt…).
// `attr` : nom d'un attribut par instance (écrit par `pose`), `jumeau` : [géométrie, matière] dessinés aux mêmes places. `marge` : débord vertical et animations.
import * as T from 'three';
export function lots(geo,mat,pts,{taille=15,marge=4,attr,jumeau,ombre=true}={}){
 const cases=new Map,ou=[],g=new T.Group(),L=[];
 pts.forEach((p,i)=>{const k=Math.floor(p.x/taille)+','+Math.floor(p.z/taille);let a=cases.get(k);if(!a)cases.set(k,a=[]);a.push(i)});
 for(const ids of cases.values()){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const i of ids){const p=pts[i];x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);z0=Math.min(z0,p.z);z1=Math.max(z1,p.z)}
  const sph=new T.Sphere(new T.Vector3((x0+x1)/2,-.6,(z0+z1)/2),Math.hypot(x1-x0,z1-z0)/2+marge),fait=(ge,ma)=>{const m=new T.InstancedMesh(ge,ma,ids.length);m.boundingSphere=sph;m.receiveShadow=ombre;g.add(m);return m};
  let ge=geo,ab=null;if(attr){ge=geo.clone();ab=new T.InstancedBufferAttribute(new Float32Array(ids.length).fill(1),1);ge.setAttribute(attr,ab)}
  const m=fait(ge,mat),l={m,n:ids.length,ab};if(jumeau){const g2=jumeau[0].clone();if(ab)g2.setAttribute(attr,ab);l.j=fait(g2,jumeau[1]);l.j.instanceMatrix=m.instanceMatrix;l.j.receiveShadow=false}
  L.push(l);ids.forEach((i,j)=>ou[i]=[l,j])}
 return{g,L,
  setMatrixAt(i,M){const[l,j]=ou[i];l.m.setMatrixAt(j,M);l.m.instanceMatrix.needsUpdate=true},getMatrixAt(i,M){const[l,j]=ou[i];l.m.getMatrixAt(j,M)},
  setColorAt(i,c){const[l,j]=ou[i];l.m.setColorAt(j,c);l.m.instanceColor.needsUpdate=true},getColorAt(i,c){const[l,j]=ou[i];l.m.getColorAt(j,c)},
  // couleur propre au jumeau
  setColorJ(i,c){const[l,j]=ou[i];if(!l.j)return;l.j.setColorAt(j,c);l.j.instanceColor.needsUpdate=true},
  pose(i,v){const[l,j]=ou[i];l.ab.array[j]=v;l.ab.needsUpdate=true},
  densite(q){for(const l of L){l.m.count=Math.ceil(l.n*q);if(l.j)l.j.count=l.m.count}}}}
