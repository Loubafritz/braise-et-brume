// Ombres de nuages en blocs : elles glissent sur l'île et la mer. On complète l'éclairage de Three.js (lumière du soleil seulement), avant toute compilation.
// OMB (partagé par toutes les matières) : x = chemin parcouru, y = force (0 : aucune), z = part de ciel couvert.
import * as T from 'three';
import {lots} from './lots.js';
export const OMB={x:0,y:0,z:.5};
export const OMBG=`float nuH(vec2 v){return fract(sin(dot(v,vec2(41.3,289.1)))*17358.5);}
float nuN(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(nuH(i),nuH(i+vec2(1,0)),f.x),mix(nuH(i+vec2(0,1)),nuH(i+1.),f.x),f.y);}
float ombreN(vec2 p,vec3 o){if(o.y<=0.)return 1.;p+=vec2(1.,.55)*o.x;p=floor(p/.75)*.75;float k=nuN(p*.085)*.7+nuN(p*.21+7.)*.3;return 1.-o.y*smoothstep(o.z,o.z+.05,k);}
`;
// Nuages posés sur la mer : `blocs` = [x,y,z,largeur,profondeur,étage] (12 par nuage) donne la silhouette ; on la remplit de petites colonnes de cubes bombées, claires en haut, bleutées au bord.
export function nuees(blocs,teinte){const lum=.3*teinte.r+.6*teinte.g+.1*teinte.b,PAS=.62,ha=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)},col=[],M=new T.Matrix4,c=new T.Color,ba=new T.Color(0x8ea2dc),ha2=new T.Color(0xffffff);
 for(let i=0;i<blocs.length;i+=12){const B=blocs.slice(i,i+12).filter(b=>b[3]*b[4]>0);if(!B.length)continue;const x0=Math.min(...B.map(b=>b[0]-b[3]/2))-.3,x1=Math.max(...B.map(b=>b[0]+b[3]/2))+.3,z0=Math.min(...B.map(b=>b[2]-b[4]/2))-.3,z1=Math.max(...B.map(b=>b[2]+b[4]/2))+.3,Y=B[0][1];
  for(let a=Math.floor(x0/PAS);a<=x1/PAS;a++)for(let b=Math.floor(z0/PAS);b<=z1/PAS;b++){const x=a*PAS,z=b*PAS;let h=0;for(const q of B){const u=(x-q[0])/(q[3]/2+.35),v=(z-q[2])/(q[4]/2+.45),d=1-u*u-v*v;if(d>0)h=Math.max(h,Math.sqrt(d)*(q[5]?2.35:1.35))}h=Math.round((h+(ha(a,b)-.5)*.22)*5)/5;if(h<.3)continue;col.push([x,Y,z,h])}}
 /* lumière peinte par face : un nuage n'a pas d'ombre dure */const G=new T.BoxGeometry(1,1,1),F=[[.58,.66,.88],[.5,.57,.82],[1,1,1],[.4,.46,.7],[.7,.77,.95],[.5,.57,.82]],fc=[];for(const f of F)for(let k=0;k<4;k++)fc.push(...f);G.setAttribute('color',new T.Float32BufferAttribute(fc,3));/* dessous jamais vu */G.setIndex([...G.index.array].filter((v,i)=>i<18||i>23));const ma=new T.MeshBasicMaterial({color:teinte,vertexColors:true}),m=lots(G,ma,col.map(([x,,z])=>({x,z})),{taille:18,ombre:false});col.forEach(([x,y,z,h],i)=>{const b=.25+h*.3;M.makeScale(PAS,h+b,PAS).setPosition(x,y+(h-b)/2,z);m.setMatrixAt(i,M);m.setColorAt(i,c.copy(ba).lerp(ha2,Math.min(1,.05+h*.42)).multiplyScalar((.68+ha(x,z)*.07)*(lum<.3?.62:1)))});const g=m.g;g.material=ma;return g}
const C=T.ShaderChunk,A='getDirectionalLightInfo( directionalLight, directLight );';
if(C.lights_fragment_begin.includes(A)&&!C.lights_pars_begin.includes('ombreN')){
 C.lights_pars_begin+='\nuniform vec3 ombN;\n'+OMBG;
 C.lights_fragment_begin='vec3 omW=(vec4(-vViewPosition-viewMatrix[3].xyz,0.)*viewMatrix).xyz;float omK=ombreN(omW.xz+omW.y*.5,ombN);\n'+C.lights_fragment_begin.replace(A,A+'\ndirectLight.color*=omK;');
 // Un objet simple comme valeur est partagé (non copié) par toutes les matières.
 for(const k of['standard','physical','lambert','phong'])T.ShaderLib[k].uniforms.ombN={value:OMB};
}
