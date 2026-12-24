// Marée de brume (image seulement) : une nappe de cubes de brume qui rampe partout sauf dans la lumière. `feux` = [{x,z}] sources, LR = rayon protégé.
// Une seule surface : le programme de dessin traverse une grille de hauteurs (texture), donc rien ne se superpose et les zones de danger restent lisibles par-dessus.
import * as T from 'three';
export const LR=5.2;
const C=.62,NX=76,NZ=76,HM=1.15,ha=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)},
 no=(x,z)=>{const i=Math.floor(x),j=Math.floor(z);let f=x-i,g=z-j;f*=f*(3-2*f);g*=g*(3-2*g);return(ha(i,j)*(1-f)+ha(i+1,j)*f)*(1-g)+(ha(i,j+1)*(1-f)+ha(i+1,j+1)*f)*g};
export function brumes(sc){
 const D=new Uint8Array(NX*NZ),sol=new Uint8Array(NX*NZ),bo=new Uint8Array(NX*NZ),tx=new T.DataTexture(D,NX,NZ,T.RedFormat,T.UnsignedByteType);tx.magFilter=tx.minFilter=T.NearestFilter;tx.unpackAlignment=1;tx.needsUpdate=true;
 const U={h:{value:tx},o:{value:new T.Vector2()},k:{value:0},ta:{value:new T.Color(0xb4b2f2)},tb:{value:new T.Color(0x5a5cb4)}};
 const m=new T.Mesh(new T.PlaneGeometry(NX*C,NZ*C).rotateX(-Math.PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:U,
  vertexShader:'varying vec3 q;void main(){vec4 w=modelMatrix*vec4(position,1.);q=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:`uniform sampler2D h;uniform vec2 o;uniform float k;uniform vec3 ta,tb;varying vec3 q;
float H(vec2 c){vec2 u=(c+.5)/vec2(${NX}.,${NZ}.);if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return 0.;return texture2D(h,u).r*${HM};}
void main(){vec3 r=normalize(q-cameraPosition);if(r.y>-.05)discard;vec2 p=(q.xz-o)/${C},d=r.xz/${C}/-r.y;vec2 c=floor(p),s=sign(d),iv=1./max(abs(d),vec2(1e-5));vec2 t=(s*(c-p)+max(s,0.))*iv;t=vec2(d.x>=0.?(c.x+1.-p.x):(p.x-c.x),d.y>=0.?(c.y+1.-p.y):(p.y-c.y))*iv;
float y0=${HM},y=y0,cote=0.,hh=0.,f=0.;for(int i=0;i<9;i++){hh=H(c);float n=min(t.x,t.y);if(hh>.02&&y<=hh){f=2.;break;}float ys=y0-n;if(hh>.02&&ys<=hh){f=1.;y=hh;break;}y=ys;if(y<=0.)break;if(t.x<t.y){c.x+=s.x;t.x+=iv.x;cote=1.;}else{c.y+=s.y;t.y+=iv.y;cote=0.;}}
if(f<.5)discard;float e=hh/${HM};vec3 col=mix(tb,ta,.08+.92*e);float a=.3+.4*e;
if(f>1.5){col=mix(tb*.72,tb,cote*.55+.3*step(hh-y,.09));a+=.12;}else{vec2 g=fract(p+d*(y0-y));vec2 z=min(g,1.-g);float n=1.-step(.1,min(z.x,z.y));col+=.035*n;}
gl_FragColor=vec4(col,a*k);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));
 m.frustumCulled=false;m.renderOrder=-1;m.visible=false;sc.add(m);let X=1e9,Z=1e9,fr=0,ts=-9;
 // k : 0 (rien) à 1 ; (x,z) : centre de la vue ; ok(x,z) : y a-t-il du sol ?
 return{m,D,step(k,x,z,time,feux,ok,calme){m.visible=k>.01;if(!m.visible){X=1e9;return}const t=calme?0:time,x1=Math.round(x/C/4)*4-NX/2,z1=Math.round(z/C/4)*4-NZ/2,neuf=x1!==X||z1!==Z;U.k.value=Math.min(1,k*1.4);if(!neuf&&(fr=(fr+1)%3))return;
  if(neuf||Math.abs(time-ts)>.6){ts=time;for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)sol[i+NX*j]=ok((x1+i+.5)*C,(z1+j+.5)*C)?1:0;
   for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const q=i+NX*j;bo[q]=!sol[q]?0:i&&j&&i<NX-1&&j<NZ-1&&sol[q-1]&&sol[q+1]&&sol[q-NX]&&sol[q+NX]?2:1}}
  X=x1;Z=z1;for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const q=i+NX*j;if(!bo[q]){D[q]=0;continue}const a=x1+i,b=z1+j,px=(a+.5)*C,pz=(b+.5)*C;let d=9;for(const f of feux){const u=Math.hypot(f.x-px,f.z-pz)-LR;if(u<d)d=u}
   if(d<=0){D[q]=0;continue}const v=no(a*.17+t*.16,b*.17-t*.11)*.72+no(a*.41-t*.2,b*.41+t*.13)*.38,e=(v-.36)*2.1*Math.min(1,d/2.2)*k*(bo[q]>1?1:.6);D[q]=e<.07?0:Math.min(8,Math.ceil(e*8))*31}
  U.o.value.set(x1*C,z1*C);m.position.set((x1+NX/2)*C,HM,(z1+NZ/2)*C);tx.needsUpdate=true}}}
