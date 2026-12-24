// Le Pinceau de lumière : taches de peinture lumineuse au sol. Images seulement (une seule série de cubes) ; game.js tient la liste `pei`.
import * as T from 'three';
export const PEI=[0x18b8ac,0xf2b51e,0x7a52f0,0x5cc02e],PMAX=16;const PAR=26;
export function peinture(){const M=new T.MeshBasicMaterial({color:0xffffff}),I=new T.InstancedMesh(new T.BoxGeometry(1,1,1),M,PMAX*PAR),o=new T.Object3D(),c=new T.Color(),b=new T.Color(1,1,1),C=PEI.map(v=>new T.Color(v)),h=(a,n)=>{const v=Math.sin(a*91.7+n*47.3)*4375.5;return v-Math.floor(v)};I.count=0;I.frustumCulled=false;I.castShadow=false;I.receiveShadow=false;
 // une tache : plaques serrées au centre, éclaboussures autour, dentelées sur la grille du sol
 return{g:I,step(l,t,calm){let n=0;for(const s of l){const a0=Math.min(1,s.v*7),fin=Math.min(1,s.t*1.6),q=(a0<1?.4+.75*Math.sin(a0*1.9):1.1)*(.35+.65*fin);for(let i=0;i<PAR&&n<PMAX*PAR;i++){const u=h(s.a,i),w=h(s.a,i+50),d=i<17?Math.sqrt((i+.5)/17)*.86:1+u*.42,a=i*2.4+s.a+(i<17?0:w*2),k=s.r*d*q,g=(i<17?.38+.12*u:.14+.12*w)*s.r*Math.min(1,.3+fin);
   o.position.set(s.x+Math.sin(a)*k,.045+(i%3)*.012+(s.b>0?.05*Math.sin(t*50+i):0),s.z+Math.cos(a)*k);o.rotation.set(0,s.a+(i%2?.12:0),0);o.scale.set(g,.05,g);o.updateMatrix();I.setMatrixAt(n,o.matrix);
   c.copy(C[s.c]||C[0]).multiplyScalar((.78+.24*u)*(calm?1:.94+.1*Math.sin(t*3+i+s.a*5)));if(s.b>0)c.lerp(b,.6);else if(i%6===1)c.lerp(b,.28);I.setColorAt(n++,c)}}
  I.count=n;I.visible=n>0;if(n){I.instanceMatrix.needsUpdate=true;if(I.instanceColor)I.instanceColor.needsUpdate=true}}}}
