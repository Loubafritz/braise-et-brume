// Combo à deux : deux rubans de cubes (or et turquoise) partent des équipiers et se rejoignent sur la cible. `effet(objet,durée,fn(o,k))` vient du jeu.
import * as T from 'three';
const B=new T.BoxGeometry(1,1,1),C=[0xffd25a,0x58e0cf,0xfffbe6].map(c=>new T.Color(c)),o=new T.Object3D();
export function rubans(scene,effet,a,b,x,z){const N=16,E=14,m=new T.InstancedMesh(B,new T.MeshBasicMaterial({fog:false}),N*2+E);m.frustumCulled=false;
 for(let i=0;i<N*2+E;i++)m.setColorAt(i,i<N*2?C[i%5===4?2:i<N?0:1]:C[i%3]);scene.add(m);
 effet(m,1,(m,k)=>{const L=[a,b];for(let j=0;j<2;j++)for(let i=0;i<N;i++){const u=Math.min(1,Math.max(0,k*2.6-i*.045)),v=u>0&&u<1?.3*(1-i/N*.65):.001,p=L[j],h=Math.sin(u*3.14),d=Math.hypot(x-p.x,z-p.z)||1,s=(j?1:-1)*h*.9;o.position.set(p.x+(x-p.x)*u+(z-p.z)/d*s,1.1+h*1.9,p.z+(z-p.z)*u-(x-p.x)/d*s);o.rotation.set(u*7,u*9,i);o.scale.setScalar(v);o.updateMatrix();m.setMatrixAt(j*N+i,o.matrix)}
  // la couronne qui s'ouvre à l'arrivée
  const t=Math.max(0,(k-.36)/.64);for(let i=0;i<E;i++){const w=i/E*6.283+t*1.6,r=.5+2.3*(1-(1-t)**3);o.position.set(x+Math.sin(w)*r,1+Math.sin(t*3.14)*1.3,z+Math.cos(w)*r);o.rotation.set(t*5,w,t*4);o.scale.setScalar(t>0?.42*(1-t)+.001:.001);o.updateMatrix();m.setMatrixAt(N*2+i,o.matrix)}
  m.instanceMatrix.needsUpdate=true;if(k>=1)m.dispose()})}
