// Grain de pixels du terrain : motifs dessinés par calcul (aucune image), calés sur le monde, huit pixels par dalle. Un style par île.
import * as T from 'three';
export const PIX={value:1.55};
// 0 herbe, 1 sel, 2 pierre étoilée, 3 paille, 4 sous-bois, 5 neige, 6 planches. Chaque fonction rend un facteur de couleur.
const G=`uniform float uPx;
float pH(vec2 v){return fract(sin(dot(v,vec2(91.7,213.3)))*24634.63);}
float pN(vec2 v){vec2 i=floor(v),f=fract(v);return mix(mix(pH(i),pH(i+vec2(1,0)),f.x),mix(pH(i+vec2(0,1)),pH(i+1.),f.x),f.y);}
vec3 pMot(vec2 p){float a=pH(p),t=pN(p*.23),k=1.;
#if PS==0
 float b=pH(vec2(p.x,floor(p.y/3.+pH(vec2(p.x,7.))*3.)));k=.93+.1*step(.55,t)+.07*step(.72,b)-.09*step(b,.2)+.12*step(.975,a);
#elif PS==1
 k=.96+.06*step(.6,t)-.07*step(a,.14)+.13*step(.95,a);
#elif PS==2
 float c=step(pN(p*.31+9.),.33);k=.97-.1*c+.05*step(.7,a);if(a>.988)return vec3(1.35,1.3,1.05);
#elif PS==3
 float b=pH(vec2(floor(p.x/3.+pH(vec2(p.y,3.))*3.),p.y));k=.95+.08*step(.6,b)-.08*step(b,.22)+.05*step(.6,t);
#elif PS==4
 k=.95+.07*step(.5,t)-.1*step(a,.16)+.06*step(.86,a);if(a>.972)return vec3(1.22,1.02,.78);
#elif PS==6
 float b=pH(vec2(floor(p.x/4.+pH(vec2(p.y,3.))*3.),p.y));k=.96+.09*step(.65,b)-.09*step(b,.25)-.13*step(a,.03);
#else
 k=.975+.035*step(.55,t)-.04*step(a,.1)+.06*step(.96,a);
#endif
 return vec3(k);}
vec3 pCote(vec2 p){float a=pH(p+31.),r=pH(vec2(floor((p.x+3.*mod(floor(p.y/3.),2.))/6.),floor(p.y/3.)));return vec3(.9+.18*r+.06*step(.75,a)-.09*step(a,.16));}
`;
export function pixeler(m,style){m.defines={...m.defines,PS:style};m.onBeforeCompile=s=>{s.uniforms.uPx=PIX;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vPw;varying vec3 vPn;').replace('#include <project_vertex>',`#include <project_vertex>
 {vec4 w=vec4(transformed,1.);vec3 n=objectNormal;
 #ifdef USE_INSTANCING
 w=instanceMatrix*w;n=mat3(instanceMatrix)*n;
 #endif
 vPw=(modelMatrix*w).xyz;vPn=normalize(n);}`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vPw;varying vec3 vPn;\n'+G).replace('#include <color_fragment>',`#include <color_fragment>
 if(uPx>0.){vec3 q=abs(vPn);const float S=5.3333;float loin=1.-smoothstep(38.,60.,distance(vPw,cameraPosition));
 vec3 f=q.y>.6?pMot(floor(vPw.xz*S+.001)):pCote(floor(vec2(q.x>q.z?vPw.z:vPw.x,vPw.y)*S+.01));diffuseColor.rgb*=mix(vec3(1.),f,uPx*loin);}`)};m.customProgramCacheKey=()=>'px'+style;return m}

// Même idée pour les objets assemblés (`souder`) : le grain suit l'objet, donc rien ne glisse quand il bouge. Deux pixels par cube.
export function grainer(m){m.onBeforeCompile=s=>{s.uniforms.uPx=PIX;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vPo;varying vec3 vPn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPo=position;vPn=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uPx;varying vec3 vPo;varying vec3 vPn;\nfloat oH(vec3 v){return fract(sin(dot(v,vec3(91.7,213.3,57.1)))*24634.63);}').replace('#include <color_fragment>',`#include <color_fragment>
 if(uPx>0.){vec3 q=abs(vPn),c=floor((vPo-vPn*.02)*12.5+.003);float a=oH(c+floor(q+.5)*17.);float loin=1.-smoothstep(30.,48.,distance(vViewPosition,vec3(0.)));
 diffuseColor.rgb*=1.+uPx*loin*(.045*step(.7,a)-.055*step(a,.24)+.06*step(.965,a));}`)};m.customProgramCacheKey=()=>'pxo';return m}
