// Matière des armes : arrêt sur image, secousse, son et marque d'impact en pixels propres à chaque arme (image et sensation seulement, aucun dégât).
// so : matière du son (voir `mat` dans sound.js) ; st : arrêt (×) ; sh : secousse (×) ; m : dessin ; t : taille ; c : couleur ; n : éclats.
export const MAIN={
 pole:{so:'bois',st:1,sh:1,m:'arc',t:2.1,c:0xffd27a,n:3},
 snips:{so:'lame',st:.55,sh:.5,m:'croix',t:1.7,c:0x8fdcff,n:2},
 mallet:{so:'masse',st:2,sh:2.1,m:'etoile',t:2.9,c:0xff9a3c,n:9},
 needle:{so:'pointe',st:.9,sh:.7,m:'trait',t:2.8,c:0xffd23c,n:3},
 trident:{so:'pointe',st:1,sh:.9,m:'trois',t:2.5,c:0x4fc4f0,n:4},
 faux:{so:'glace',st:1.1,sh:.9,m:'arc',t:2.5,c:0x86dcff,n:5},
 fan:{so:'papier',st:.6,sh:.5,m:'arc',t:1.8,c:0x7fd0ff,n:3},
 flail:{so:'metal',st:1.25,sh:1.3,m:'etoile',t:2.2,c:0xa07cff,n:5},
 spring:{so:'metal',st:.7,sh:.7,m:'etoile',t:1.6,c:0xffd06a,n:3},
 hoop:{so:'metal',st:.8,sh:.7,m:'rond',t:2,c:0xffe08a,n:3},
 fists:{so:'masse',st:.8,sh:1.1,m:'etoile',t:1.8,c:0xffb34a,n:4},
 brolly:{so:'bois',st:.9,sh:.8,m:'rond',t:1.9,c:0xa8f0e4,n:3},
 pinceau:{so:'papier',st:.7,sh:.6,m:'tache',t:2,c:0xb58cff,n:4}};
const N=16,DES={
 croix:(x,y)=>Math.abs(x-y)<1.2||Math.abs(x+y)<1.2,
 trait:(x,y)=>Math.abs(y)<(7.5-Math.abs(x))*.22+.3,
 trois:(x,y)=>[-5.5,0,5.5].some(o=>Math.abs(y-o)<(7-Math.abs(x)-(o?2:0))*.12+.35&&Math.abs(x)<(o?5.5:8)),
 arc:(x,y)=>{const d=Math.hypot(x,y+4);return d>8.2&&d<11.2-Math.abs(x)*.28},
 rond:(x,y)=>{const d=Math.hypot(x,y);return d>5&&d<7.4},
 etoile:(x,y)=>{/* huit rayons détachés, longs et courts */const a=Math.atan2(y,x)/.7854,i=Math.round(a),d=Math.hypot(x,y),l=i%2?6.6:8.6;return d>2.6&&d<l&&Math.abs(a-i)*.7854*d<1.15*(1-d/(l+2))+.35},
 tache:(x,y)=>{const a=Math.atan2(y,x),d=Math.hypot(x,y);return d>3&&d<4.6+1.7*Math.sin(a*3+1)+1.2*Math.sin(a*5)||[[6,3],[-6,-4],[2,-7],[-4,6]].some(p=>Math.hypot(x-p[0],y-p[1])<1.3)}};
const tx={},pool=[];let pi=0;
function image(T,k,col){const id=k+col;if(tx[id])return tx[id];const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),h='#'+col.toString(16).padStart(6,'0'),D=DES[k];for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=i-7.5,y=j-7.5;if(!D(x,y))continue;const bord=!D(x-1,y)||!D(x+1,y)||!D(x,y-1)||!D(x,y+1);g.fillStyle=k==='etoile'||k==='croix'?Math.hypot(x,y)<5.2?'#fff':h:bord?h:'#fff';g.fillRect(i,j,1,1)}const t=new T.CanvasTexture(c);t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;t.colorSpace=T.SRGBColorSpace;return tx[id]=t}
// Une marque face caméra : elle claque à pleine taille puis s'efface en 0,16 s. Douze marques tournent en boucle (jamais détruites).
export function impact(T,scene,effect,f,x,y,z,ang,fin){let o=pool[pi];if(!o){o=pool[pi]=new T.Group();const s=new T.Sprite(new T.SpriteMaterial({transparent:true,depthWrite:false,depthTest:false,fog:false}));s.renderOrder=8;o.add(s);o.n=0}pi=(pi+1)%12;const s=o.children[0],m=s.material,n=++o.n,t=f.t*(fin?1.45:1);m.map=image(T,f.m,f.c);m.color.setScalar(1.5);m.rotation=ang;m.needsUpdate=true;o.position.set(x,y,z);o.visible=true;scene.add(o);
 effect(o,fin?.24:.16,(o,k)=>{if(o.n!==n){if(k>=1)scene.add(o);return}s.scale.setScalar(t*(k<.25?.6+1.6*k:1+.12*(k-.25)));m.opacity=k<.45?1:1-(k-.45)/.55;if(k>=1)o.visible=false})}
