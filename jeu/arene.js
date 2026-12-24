// Arène du gardien (visuel, sauf les piliers qui sont des obstacles) : piliers à feu au bord, emblème et anneaux incrustés dans le sol.
// Tout dépend de `L.boss` et `L.seed` seulement : l'invité obtient la même arène.
import * as T from 'three';
import {lite} from './decor.js';
// Par île : pierre, pierre claire, accent, flamme [cœur, milieu, pointe], incrustation.
const STY=[
 [0x4f7a66,0x7fae92,0xc9a24a,[0xffc23a,0xff9420,0xf0560f],0xe0c065],
 [0xb98f8a,0xf3e6e0,0xb8673c,[0xffc850,0xff9a2c,0xf0601a],0xe8cdbf],
 [0x4a4382,0x8478c0,0xd9b45a,[0xc8a0ff,0x9558ff,0x5f30e0],0xe6cc7a],
 [0x7d6a55,0xa9927a,0xd0a040,[0xffc23a,0xff9420,0xf0560f],0xe0b352],
 [0xcdb384,0xf0dfb4,0x8a5a2c,[0xffd050,0xff9a24,0xf0560f],0xf0cf80],
 [0x7fa6d8,0xe4f2ff,0x4f7fc0,[0x8fe8ff,0x3fb8ff,0x1f7cf0],0xeaf6ff],
 [0x3d4778,0x93a2d8,0xb9c4ea,[0xffffff,0xb8d0ff,0x6f8cf0],0xcfd9ff]];
// Emblèmes 13×13 : carillon, cristaux, lune et étoile, engrenage, flamme, flocon.
const EMB=[
 '......#......|.....###.....|....##.##....|...##...##...|...##...##...|...##...##...|..##.....##..|..##.....##..|.##.......##.|#############|.............|.....###.....|......#......',
 '......#......|.....###.....|....##.##....|....#...#..#.|.#..#.#.#.###|###.#.#.#.#.#|#.#.#.#.#.#.#|#.#.#.#.#.#.#|#.#.#...#.#.#|###.##.##.###|.#...###...#.|......#......|.............',
 '....#####....|..####.......|.###......#..|.##......###.|###.....#####|###......###.|##........#..|###..........|###..........|.##.........#|.###.......#.|..####..###..|....#####....',
 '.....###.....|.##..###..##.|.###########.|..####.####..|..##.....##..|####.....####|###.......###|####.....####|..##.....##..|..####.####..|.###########.|.##..###..##.|.....###.....',
 '......#......|.....##......|.....###.....|....####..#..|..#.#####.##.|.##.#######..|.#########.#.|####.###.###.|###..##...###|###.......###|.###.....###.|..####.####..|....#####....',
 '......#......|....#.#.#....|.#...###...#.|..##..#..##..|..##..#..##..|.#..#.#.#..#.|######.######|.#..#.#.#..#.|..##..#..##..|..##..#..##..|.#...###...#.|....#.#.#....|......#......',
 '...#######...|..#.......#..|.#..#####..#.|#..#.....#..#|#.#..###..#.#|#.#.#...#.#.#|#.#.#.#.#.#.#|#.#..##..#..#|#..#....#..#.|.#..####...#.|..#.......#..|...#######...|.............'];
export function arene(L,zi,vx,vz){const S=STY[zi]||STY[0],o=L.boss,last=L.rooms.length-1,col=v=>new T.Color(v),B=[],P=[],pav=[];let gr=L.seed%9973;const al=()=>(gr=(gr*7919+13)%9973)/9973;
 const libre=(x,z)=>L.ok(x,z,.85)&&L.at(x,z)?.room===last&&!L.obs.some(b=>Math.hypot(b.x-x,b.z-z)<b.r+1.5)&&![...L.pads,...L.caches,...L.lamps,...L.fires,...L.bombs].some(b=>Math.hypot(b.x-x,b.z-z)<2.4)&&!L.list.some(t=>t.room!==last&&Math.hypot(t.x-x,t.z-z)<3.2);
 const N=12,cube=(x,y,z,w,h,d,c,r=0)=>B.push([x,y,z,w,h,d,c,r]);
 for(let i=0;i<N;i++){const a=i*6.283/N+.26;for(let d=o.r*1.12;d>8.4;d-=.35){const x=o.x+Math.sin(a)*d,z=o.z+Math.cos(a)*d;if(!libre(x,z))continue;if(P.some(p=>Math.hypot(p.x-x,p.z-z)<3.2))break;P.push({x,z,a,k:0,h:(Math.sin(a)*vx+Math.cos(a)*vz)>.15?.7:2.1+al()*.5});break}}
 for(const p of P){const{x,z,h,a}=p,c0=col(S[0]),c1=col(S[1]),c2=col(S[2]),v=()=>.9+al()*.2,q=(ox,oz)=>[x+Math.cos(a)*ox+Math.sin(a)*oz,z-Math.sin(a)*ox+Math.cos(a)*oz],bl=(ox,y,oz,w,H,d,c)=>{const[X,Z]=q(ox,oz);cube(X,y,Z,w,H,d,c.clone().multiplyScalar(v()),a)};
  bl(0,.14,0,1.3,.28,1.3,c0);bl(0,.38,0,1.02,.22,1.02,c1);
  const n=Math.max(1,Math.round(h/.45));for(let k=0;k<n;k++){const y=.49+(k+.5)*h/n,w=zi===4?.74-.03*(k%3):zi===5?.78-.1*(k/n):k%2?.66:.72;bl(0,y,0,w,h/n,w,k%2?c0:c1.clone().lerp(c0,.55));if(zi===3&&k%2)for(const s of[-1,1])bl(s*.37,y,0,.08,h/n*.5,.4,c2)}
  if(h>1)for(let k=0;k<4;k++){const s=[[.4,.4],[-.4,.4],[.4,-.4],[-.4,-.4]][k],H=zi===4?.4+al()*.9:.3+al()*.35;if(zi===0)bl(s[0]*.95,.49+h-H/2,s[1]*.95,.16,H,.16,col(0x4f9a52));else if(zi===4)bl(s[0]*.92,.49+h-H/2,s[1]*.92,.18,H,.18,c1);else if(zi===1||zi===5)bl(s[0]*1.15,.28+H,s[1]*1.15,.24,H*2,.24,c1)}
  const T0=.49+h;bl(0,T0+.09,0,.98,.18,.98,c2);bl(0,T0+.25,0,1.16,.14,1.16,c1);for(const[ox,oz,w,d]of[[.5,0,.16,1.16],[-.5,0,.16,1.16],[0,.5,.84,.16],[0,-.5,.84,.16]])bl(ox,T0+.42,oz,w,.22,d,c2);p.y=T0+.36;
  const ob={x,z,r:.62,pil:1};L.obs.push(ob)}
 const M=new T.Matrix4,Q=new T.Quaternion,UP=new T.Vector3(0,1,0),A=new T.Vector3,D=new T.Vector3,G=new T.BoxGeometry(1,1,1),pm=new T.InstancedMesh(G,new T.MeshStandardMaterial({roughness:.85}),Math.max(1,B.length));
 B.forEach(([x,y,z,w,h,d,c,r],i)=>{pm.setMatrixAt(i,M.compose(A.set(x,y,z),Q.setFromAxisAngle(UP,r),D.set(w,h,d)));pm.setColorAt(i,c)});pm.count=B.length;pm.castShadow=pm.receiveShadow=true;pm.frustumCulled=false;L.g.add(pm);
 // sol : emblème, deux anneaux et des traits vers les piliers
 const e=EMB[zi]||EMB[0],w=.4,emb=1,ry=Math.atan2(vx,vz),cs=Math.cos(ry),sn=Math.sin(ry),add=(x,z,sx,sz,r,m)=>{if(L.at(x,z)?.up>=1)pav.push([x,z,sx,sz,r,m])};
 e.split('|').forEach((l,j)=>[...l].forEach((c,i)=>{if(c!=='#')return;const u=(i-6)*w,v=(j-6)*w;add(o.x+u*cs+v*sn,o.z-u*sn+v*cs,w*.93,w*.93,ry,emb)}));
 for(const[R,s,n]of[[4.1,.3,64],[4.75,.18,72],[8,.3,104]])for(let i=0;i<n;i++){if(R===8&&i%13>9)continue;const a=i*6.283/n;add(o.x+Math.sin(a)*R,o.z+Math.cos(a)*R,s,s,a)}
 for(let k=0;k<8;k++)for(let i=0;i<5;i++){const a=k*.7854+.3927,R=5.35+i*.5;add(o.x+Math.sin(a)*R,o.z+Math.cos(a)*R,.3-.04*i,.3-.04*i,a)}
 const em=new T.MeshStandardMaterial({color:col(S[4]).multiplyScalar(.3),roughness:.6,metalness:.2,emissive:S[4],emissiveIntensity:.05}),sm=new T.InstancedMesh(G,em,Math.max(1,pav.length));pav.forEach(([x,z,sx,sz,r],i)=>sm.setMatrixAt(i,M.compose(A.set(x,-.005,z),Q.setFromAxisAngle(UP,r),D.set(sx,.07,sz))));sm.count=pav.length;sm.receiveShadow=true;sm.frustumCulled=false;L.g.add(sm);
 // cadran de lumière : les gravures s'allument une à une quand le gardien faiblit (grand anneau, rayons, petits anneaux, puis emblème)
 const cle=q=>{const x=q[0]-o.x,z=q[1]-o.z,d=Math.hypot(x,z);if(q[5])return 40+d*.1;const a=((Math.atan2(x,z)-ry)%6.283+6.283)%6.283;return(d>7.7?0:d>5?10:d>4.5?20:30)+a},ord=pav.map((q,i)=>[cle(q),q]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]),lc=col(S[4]).lerp(col(S[3][0]),zi===5||zi===1?.45:.15),bm=new T.MeshBasicMaterial({color:lc.clone().multiplyScalar(1.1)}),lm=new T.InstancedMesh(G,bm,Math.max(1,ord.length)),lu=new T.Color(0xffffff);ord.forEach(([x,z,sx,sz,r],i)=>lm.setMatrixAt(i,M.compose(A.set(x,.03,z),Q.setFromAxisAngle(UP,r),D.set(sx*1.04,.12,sz*1.04))));lm.count=0;lm.frustumCulled=false;L.g.add(lm);let pk=0,ecl=0,jt=-1;
 // jaillissement à la victoire : colonne de lumière et cubes en hélice au-dessus de l'emblème
 const NJ=42,jm=new T.InstancedMesh(G,new T.MeshBasicMaterial({color:0xffffff,fog:false}),NJ),jc=S[3].map(v=>col(v)),co=new T.Mesh(new T.CylinderGeometry(1,1.25,1,8,1,true),new T.MeshBasicMaterial({color:col(S[3][1]).lerp(lc,.35),transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,fog:false}));for(let i=0;i<NJ;i++)jm.setColorAt(i,jc[i%3].clone().lerp(lu,.12));jm.frustumCulled=false;jm.visible=co.visible=false;co.position.set(o.x,9,o.z);L.g.add(jm,co);
 const jaillit=dt=>{jt+=dt;const u=jt/5.5;if(u>=1){jm.visible=co.visible=false;jt=99;return}const f=Math.min(1,jt*3)*Math.min(1,(1-u)*3);jm.visible=co.visible=true;co.material.opacity=.075*f;co.scale.set(1+.35*f,18,1+.35*f);co.rotation.y=jt*.6;for(let i=0;i<NJ;i++){const h=(i/NJ+jt*.42)%1,a=i*2.4+jt*2.6+h*5,q=(1.1+1.7*h)*f,z=(.58*(1-h)+.1)*f+.0001;jm.setMatrixAt(i,M.compose(A.set(o.x+Math.sin(a)*q,.2+h*13,o.z+Math.cos(a)*q),Q.setFromAxisAngle(UP,a),D.set(z,z*1.3,z)))}jm.instanceMatrix.needsUpdate=true};
 // feux
 const NC=7,fm=new T.InstancedMesh(G,new T.MeshBasicMaterial({color:0xffffff,fog:false}),Math.max(1,P.length*NC)),fc=S[3].map(v=>col(v).multiplyScalar(1.05));fm.frustumCulled=false;fm.count=0;fm.setColorAt(0,fc[0]);L.g.add(fm);let t0=0,on=0;
 return{piliers:P,etat:()=>[lm.count,ord.length,+jt.toFixed(1)],step(dt,time,eveil,fort,part=0){{const n0=lm.count;pk+=(part-pk)*(1-Math.exp(-dt*(part<pk?4:2.2)));const n=part>=1&&pk>.985?ord.length:Math.floor(pk*ord.length);if(n!==n0){lm.count=n;if(n>n0)ecl=Math.min(1,ecl+(n-n0)*.03)}lm.visible=n>0;if(part>=1&&jt<0&&n===ord.length)jt=0;if(part<1&&jt>=0){jt=-1;jm.visible=co.visible=false}if(jt>=0&&jt<90)jaillit(dt);ecl*=Math.exp(-dt*2.4);if(n)bm.color.copy(lc).multiplyScalar(1.25+.15*Math.sin(time*2.2)+(part>=1?.35:0)).lerp(lu,ecl*.55)}if(eveil&&!on){on=1;t0=0}if(!eveil&&on===1){on=0}t0+=dt;let k=0,nv=[];P.forEach((p,i)=>{const but=p.tour?.62+.3*p.tour:on&&t0>.25+i*.13?1:0;if(but&&!p.on){p.on=1;if(!p.tour)nv.push(p)}if(!but)p.on=0;p.k+=(but-p.k)*(1-Math.exp(-dt*6));if(p.k<.03)return;const n=lite.on?4:NC;for(let j=0;j<n;j++){const u=(time*(1.1+j*.09)+i*.37+j/n)%1,a=j*2.4+i,r=.24*(1-u*.8),s=(.5-.4*u)*p.k*(fort?1.25:1);fm.setMatrixAt(k,M.compose(A.set(p.x+Math.sin(a+u*2)*r,p.y+.1+u*1.05*p.k*(fort?1.3:1),p.z+Math.cos(a+u*2)*r),Q.setFromAxisAngle(UP,a),D.set(s,s*1.3,s)));fm.setColorAt(k++,fc[u<.3?0:u<.68?1:2])}});
  if(k||fm.count){fm.count=k;fm.instanceMatrix.needsUpdate=fm.instanceColor.needsUpdate=true}em.emissiveIntensity+=((on?.05+.02*Math.sin(time*2.2):.03)-em.emissiveIntensity)*(1-Math.exp(-dt*2.5));return nv}}}
