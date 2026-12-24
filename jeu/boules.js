// Boules de neige du blizzard, en cubes (image seulement). `pris` = ennemis avalés : des pattes dépassent.
import * as T from 'three';
import {mat} from './models.js';
const B=new T.BoxGeometry(1,1,1),o=new T.Object3D(),N=[];
{const C=.25;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)for(let k=-4;k<=4;k++){const d=Math.hypot(i,j,k)*C;if(d<=1.02&&d>.74)N.push([i*C,j*C,k*C])}}
let M1=null;const TE=[0xffffff,0xeef6ff,0xdcebfb,0xcfe2f6].map(c=>new T.Color(c));
export function boule(){M1??=new T.MeshStandardMaterial({color:0xffffff,roughness:.85,emissive:0x5a7ca8,emissiveIntensity:.14});const g=new T.Group(),c=new T.Group(),m=new T.InstancedMesh(B,M1,N.length);N.forEach(([x,y,z],i)=>{o.position.set(x,y,z);o.scale.setScalar(.262);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,TE[(i*7+(i>>3))%4])});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;c.add(m);g.add(c);
 const l=[];for(let i=0;i<4;i++){const q=new T.Group(),a=i*1.7,h=[.4,-.3,.65,-.6][i],w=Math.sqrt(1-h*h);q.position.set(Math.sin(a)*w,h,Math.cos(a)*w);q.lookAt(q.position.clone().multiplyScalar(2));for(const s of[-1,1]){const p=new T.Mesh(B,mat([0x3f6fb8,0x8a5cf0,0xc8683a,0x2f9fb8][i]));p.position.set(s*.13,0,.12);p.scale.set(.12,.12,.36);q.add(p);const f=new T.Mesh(B,mat(0xffb84a));f.position.set(s*.13,.05,.31);f.scale.set(.17,.2,.1);q.add(f)}q.visible=false;c.add(q);l.push(q)}
 return{g,c,maj(n){l.forEach((q,i)=>q.visible=i<n)},fin(){g.removeFromParent();m.dispose()}}}
// Bonhomme de neige : n = nombre de boules posées (1 à 3), i = style (chapeau et écharpe).
const ET=[[1,.74,.72],[.72,1.92,.72],[.52,2.82,.6]],EC=[0xd9483e,0x3f8fb0,0xe8b04a,0x8a6fc4,0x4fae5a,0xe07ba8];
export function bonhomme(i,n=3){M1??=new T.MeshStandardMaterial({color:0xffffff,roughness:.85,emissive:0x5a7ca8,emissiveIntensity:.14});const g=new T.Group(),m=new T.InstancedMesh(B,M1,N.length*n);let k=0;for(let e=0;e<n;e++){const[r,y]=ET[e];for(const[x,Y,z]of N){o.position.set(x*r,y+Y*r,z*r);o.rotation.set(0,0,0);o.scale.setScalar(.262*r);o.updateMatrix();m.setMatrixAt(k,o.matrix);m.setColorAt(k,TE[(k*7+(k>>3))%4]);k++}}m.castShadow=m.receiveShadow=true;m.frustumCulled=false;g.add(m);if(n<3)return g;
 const b=(x,y,z,w,h,d,c,rz=0)=>{const q=new T.Mesh(B,mat(c));q.position.set(x,y,z);q.scale.set(w,h,d);q.rotation.z=rz;q.castShadow=true;g.add(q);return q},no=0x2a2530,c=EC[i%6],bo=0x7a5434;
 for(const s of[-1,1]){b(s*.19,2.95,.5,.12,.15,.1,no);b(s*.92,2.1,.05,.7,.09,.09,bo,s*.45);b(s*1.2,2.36,.05,.24,.07,.07,bo,s*1.2);b(s*1.24,2.2,.05,.2,.07,.07,bo,-s*.2)}
 b(0,2.8,.66,.13,.13,.34,0xff8a3c);b(0,2.79,.88,.08,.08,.16,0xffa55c);for(const[x,y]of[[-.2,2.62],[-.07,2.57],[.07,2.57],[.2,2.62]])b(x,y,.5,.08,.08,.08,no);for(const y of[1.7,1.98,2.24])b(0,y,.72,.12,.12,.08,no);
 b(0,2.42,0,1.06,.18,1.06,c);b(.28,2.14,.6,.24,.5,.12,c);b(.28,1.9,.61,.24,.1,.13,0xfff3dc);
 const t=i%5;if(t===0){b(0,3.36,0,1,.1,1,0x6a4630);b(0,3.62,0,.62,.44,.62,0x7f5638);b(0,3.5,0,.66,.12,.66,c)}else if(t===1){b(0,3.38,0,.86,.26,.86,c);b(0,3.6,0,.62,.22,.62,c);b(0,3.78,0,.36,.18,.36,c);b(0,3.96,0,.24,.22,.24,0xffffff);b(0,3.27,0,.96,.12,.96,0xfff3dc)}else if(t===2){b(-.05,3.56,0,.62,.5,.62,0x9fb0bc,.14);b(-.09,3.8,0,.74,.1,.74,0xc3d0d8,.14)}else if(t===3){b(0,3.4,0,1.1,.12,.9,0x4fae4a);b(0,3.4,0,.9,.13,1.1,0x4fae4a);b(0,3.47,0,.7,.08,.7,0x7fd06a);b(.2,3.6,.1,.22,.18,.22,0xff9fc4)}else{b(0,3.4,0,1.08,.26,1.08,0xd9604a);b(0,3.6,0,.74,.2,.74,0xd9604a);for(const[x,z]of[[.4,.3],[-.35,.4],[-.3,-.35],[.3,-.4]])b(x,3.52,z,.2,.12,.2,0xfff3dc)}
 return g}
