// Ciel : dôme dégradé avec nuages en cubes et étoiles, montré seulement quand la caméra voit l'horizon (titre, scènes, photos).
import * as T from 'three';
const W1=new T.Color(0xffffff),AX=new T.Vector3(),S1=new T.Color(0x3d4a9c),S2=new T.Color(0xffa066),S3=new T.Color(0xe8a0b8),S4=new T.Color(0xffc27a);
export function ciel(sc){
 const u={h:{value:new T.Color},b:{value:new T.Color},n:{value:new T.Color},e:{value:0},t:{value:0},cr:{value:new T.Color}};
 const m=new T.Mesh(new T.SphereGeometry(140,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,fog:false,uniforms:u,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform vec3 h,b,n,cr;uniform float e,t;varying vec3 d;float r(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5);}float q(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+1.),f.x),f.y);}
// Nuages : une nappe de cubes vue d'en dessous (H = hauteur, E = épaisseur, en cases). Le rayon traverse la grille ; 14 cases au plus.
bool nu(vec2 c){return q(c*vec2(.13,.17))*.66+q(c*vec2(.37,.41)+9.)*.34>.565;}
void main(){vec3 v=normalize(d);float y=v.y,a=atan(v.x,v.z)*57.3;vec3 c=mix(b,h,smoothstep(-.02,.5,y));float o=0.;
// Bancs de nuages à l'horizon : deux rangées de colonnes de cubes, la plus proche plus basse et plus claire.
if(y>-.06&&y<.26)for(int i=0;i<2;i++){float l=float(i),pas=1.5-.45*l,x=a+t*(.12+.1*l)+l*70.,k=floor(x/pas),e2=floor(asin(y)*57.3/pas),n1=q(vec2(k*pas*.045,3.+l*7.)),hh=floor((n1*n1*n1*17.*(1.-.38*l)+q(vec2(k*.45,l))*2.4-1.3)/pas);if(e2<=hh){float z=clamp((hh-e2)/5.,0.,1.);vec3 w=mix(mix(n,cr,.45*l),b,.05+.75*z-.05*l);w=mix(w,vec3(1.),e2>hh-1.?.3:0.);c=mix(c,w,.92*smoothstep(-.06,-.01,y));o=.005;}}

if(y>.028){const float H=9.,E=1.15;vec2 p=v.xz/y*H+vec2(t*.22,t*.05),s=v.xz/y,g=floor(p),sg=sign(s),iv=1./max(abs(s),vec2(1e-4));vec2 m=vec2(s.x>=0.?g.x+1.-p.x:p.x-g.x,s.y>=0.?g.y+1.-p.y:p.y-g.y)*iv;float k=0.,f=0.;
for(int i=0;i<14;i++){if(nu(g)){o=1.;break;}k=min(m.x,m.y);if(k>E)break;if(m.x<m.y){g.x+=sg.x;m.x+=iv.x;f=1.;}else{g.y+=sg.y;m.y+=iv.y;f=2.;}}
if(o>0.){vec3 w=f<.5?mix(n,h,.4):f<1.5?n:mix(n,cr,.35);if(f>.5)w=mix(w,vec3(1.),.22*k/E+.1);else w*=.97+.05*r(g);o*=smoothstep(.028,.085,y);c=mix(c,w,o*.94);}}
if(o<.01&&e>0.){vec2 z=vec2(a,asin(clamp(y,-1.,1.))*57.3)*2.2,i=floor(z);vec2 f=abs(fract(z)-.5);if(r(i)>.985&&y>.06)c+=e*step(max(f.x,f.y),.16+.12*r(i+3.))*(.45+.55*r(i+7.));}
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));m.frustumCulled=false;m.renderOrder=-100;m.visible=false;sc.add(m);
 return{m,
  // `br` : uniforme de brume de la mer ; `te` : teinte de la mer. Renvoie vrai si l'horizon est visible.
  step(cam,time,fond,br,te,nuit=0,force,soir=0){cam.getWorldDirection(AX);const vu=force??AX.y+Math.sin(cam.fov*.00873)>-.3;m.visible=vu;if(br){br.w=vu?1:0}if(!vu||!fond)return vu;m.position.copy(cam.position);u.t.value=time;u.e.value=nuit;u.h.value.copy(fond).offsetHSL(0,.16,-.05);u.b.value.copy(fond).offsetHSL(0,.12,0).lerp(W1,.17-.12*nuit);u.n.value.copy(fond).lerp(W1,.78-.55*nuit);u.cr.value.copy(u.b.value);if(soir>0){u.h.value.lerp(S1,.75*soir);u.b.value.lerp(S2,.8*soir);u.n.value.lerp(S3,.7*soir);u.cr.value.lerp(S4,.9*soir);u.e.value=Math.max(nuit,soir*.7)}if(br){br.x=u.b.value.r;br.y=u.b.value.g;br.z=u.b.value.b}return vu}}}
