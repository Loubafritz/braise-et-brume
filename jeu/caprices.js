// Images des caprices de la Forêt (cire qui tombe, flaque) et des Cimes (pics de glace). `effet(objet,durée,fn(o,k))` vient du jeu.
import * as T from 'three';
const B=new T.BoxGeometry(1,1,1),std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.45,...o}),cire=std(0xfff3d2,{emissive:0x6b5a38,emissiveIntensity:.35}),cir2=std(0xd9a860,{emissive:0x6b4a18,emissiveIntensity:.3}),gl=std(0x8fd4f2,{roughness:.15,emissive:0x2f86c4,emissiveIntensity:.35}),gl2=std(0xe8f8ff,{roughness:.3,emissive:0x5fa8d8,emissiveIntensity:.2});
const fl=[0xff8a2c,0xffb84a,0xfff0b0].map(c=>new T.Color(c)),flM=new T.MeshBasicMaterial();
const cu=(g,m,x,y,z,w,h,d,r=0)=>{const o=new T.Mesh(B,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.y=r;g.add(o);return o};
function goutte(){const g=new T.Group();cu(g,cire,0,.5,0,.9,.8,.9,.2);cu(g,cir2,0,.08,0,.6,.3,.6,.5);cu(g,cire,.05,1.1,0,.56,.5,.56,.6);cu(g,cir2,0,1.55,.04,.3,.5,.3,.2);cu(g,cire,0,2,0,.14,.5,.14);return g}
function pic(){const g=new T.Group();[[0,0,.66,2.6,.2],[.46,.2,.4,1.7,.6],[-.42,.26,.44,1.9,-.3],[.12,-.46,.36,1.4,.9]].forEach(([x,z,w,h,r],i)=>{cu(g,i%2?gl2:gl,x,h*.5+.5,z,w,h,w,r);cu(g,gl,x,.32,z,w*.55,.5,w*.55,r+.3)});cu(g,gl2,0,2.9,0,1.2,.3,1.1,.1);return g}
// Tombe du ciel et touche le sol au bout de D secondes.
export function tombe(scene,effet,x,z,D,froid){const g=froid?pic():goutte();g.visible=false;scene.add(g);effet(g,D,(g,k)=>{const r=(1-k)*D/.75;g.visible=r<1;g.position.set(x,.1+r*r*4+r*11,z);g.rotation.y=r*1.5})}
// Flaque : dalles de cire qui s'étalent, puis se figent et rentrent dans le sol.
const oo=new T.Object3D(),blanc=new T.Color(0xffffff),caram=new T.Color(0xd9a860);
export function flaque(scene,effet,x,z,R,D,feu){const g=new T.Group(),n=13,P=[],A=new T.InstancedMesh(B,cire,n),F=new T.InstancedMesh(B,flM,27);for(let i=0;i<n;i++){const a=i*2.4,d=Math.sqrt(i/n)*R*.86;P.push([Math.sin(a)*d,Math.cos(a)*d,d/R,.56+((i*7)%5)*.1,.16+(i%3)*.05,a]);A.setColorAt(i,i%3?blanc:caram)}
 for(let i=0;i<27;i++)F.setColorAt(i,fl[i%3]);A.frustumCulled=F.frustumCulled=false;A.receiveShadow=true;F.visible=false;g.add(A,F);g.position.set(x,0,z);scene.add(g);
 effet(g,D,(g,k)=>{const t=k*D,f=Math.min(1,(D-t)/.8),B0=feu();P.forEach(([X,Z,d,w,h,a],i)=>{const u=Math.max(.01,Math.min(1,(t-d*.18)/.16));oo.position.set(X,.04,Z);oo.rotation.set(0,a,0);oo.scale.set(w*u,h,w*.9*u);oo.updateMatrix();A.setMatrixAt(i,oo.matrix)});A.instanceMatrix.needsUpdate=true;
  F.visible=B0>0;if(B0>0){for(let q=0;q<27;q++){const i=q/3|0,j=q%3,a=i*2.4+.8,d=Math.sqrt((i+.3)/9)*R*.8,h=(.55+.3*Math.sin(t*(9+i%4)+i*2))*Math.min(1,B0),w=(.42-j*.12)*Math.min(1,B0*1.5);oo.position.set(Math.sin(a)*d,.12+h*(.4+j*.3),Math.cos(a)*d);oo.rotation.set(0,a+j,0);oo.scale.set(w,h*(1-j*.22),w);oo.updateMatrix();F.setMatrixAt(q,oo.matrix)}F.instanceMatrix.needsUpdate=true}
  g.position.y=-(1-f)*.25-(B0?.03:0);if(k>=1){A.dispose();F.dispose()}});return g}
