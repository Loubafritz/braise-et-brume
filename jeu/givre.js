// Givre : bloc de glace autour d'une créature gelée, et souffle de givre (image seulement).
import * as T from 'three';
const B=new T.BoxGeometry(1,1,1),gl=new T.MeshStandardMaterial({color:0x58b6ea,transparent:true,opacity:.46,roughness:.12,metalness:.05,emissive:0x1f6fae,emissiveIntensity:.3,depthWrite:false}),gl2=new T.MeshStandardMaterial({color:0x9ad8f8,transparent:true,opacity:.74,roughness:.2,emissive:0x2f86c4,emissiveIntensity:.25}),ne=new T.MeshStandardMaterial({color:0xf6fbff,roughness:.9});
const cu=(g,m,x,y,z,w,h,d,ry=0)=>{const o=new T.Mesh(B,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.y=ry;g.add(o);return o};
// k : largeur, h : hauteur (dans le repère de la créature)
export function bloc(k=1,h=1){const g=new T.Group();g.name='glace';cu(g,gl,0,.8*h,0,1.5*k,1.6*h,1.4*k,.08);
 for(const[x,z,w,H,r]of[[.72,.4,.5,.9,.4],[-.7,.46,.56,.62,-.3],[.5,-.66,.6,1.15,.2],[-.62,-.5,.44,1.3,.6],[0,.78,.42,.46,.1]])cu(g,gl2,x*k,H*h/2,z*k,w*k,H*h,w*k,r);
 for(const[x,z,w]of[[-.3,.1,.62],[.34,-.2,.5],[.1,.44,.34],[-.4,-.42,.3]])cu(g,ne,x*k,1.62*h,z*k,w*k,.12,w*k*.8,x);return g}
// Vague d'aiguilles de glace en éventail ; `effet(objet,durée,fn(o,k))` vient du jeu.
export function souffle(scene,effet,x,z,a,R,A){const g=new T.Group(),n=26,m=new T.InstancedMesh(B,gl2.clone(),n),M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),p=new T.Vector3(),s=new T.Vector3(),L=[];m.frustumCulled=false;
 for(let i=0;i<n;i++){const d=1.1+(i/n)*(R-1.4),t=((i*7)%11/10-.5)*2*A*.9,w=.2+(i*5%7)/7*.26;L.push([x+Math.sin(a+t)*d,z+Math.cos(a+t)*d,w,.5+(i*3%5)/5*.9,d/R,t])}
 g.add(m);scene.add(g);effet(g,1.05,(g,k)=>{const u=k*1.05;L.forEach(([X,Z,w,h,r,t],i)=>{const v=u-r*.22,H=v<0?0:v<.1?v/.1:Math.max(0,1-Math.max(0,v-.45)/.38);q.setFromEuler(e.set(Math.cos(a+t)*.35,t,-Math.sin(a+t)*.35));M.compose(p.set(X,h*H*.45-.02,Z),q,s.set(w,Math.max(.001,h*H),w));m.setMatrixAt(i,M)});m.instanceMatrix.needsUpdate=true;if(k>=1){m.dispose();m.material.dispose()}})}
