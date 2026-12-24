// Murets de brume (image) : trois rangs de briques qui sortent du sol, tremblent quand on les frappe et se fendillent.
import * as T from 'three';
import {pixeler} from './pixels.js';
const G=new T.BoxGeometry(1,1,1);let mats=null;
const TON=[[0xc9b79a,0xb5a083,0xdccbb0],[0xf0d8cc,0xe0bfb0,0xfbeee4],[0x7f86c8,0x6a70b4,0x989fe0],[0xd8a468,0xc48e52,0xe8bd86],[0xc98f4e,0xb27a3e,0xe0aa6a],[0xc4d8ea,0xaac4dc,0xe4eff8],[0xe8a23c,0xcf8428,0xf6c465]];
export function muret(zi,a){const c=TON[zi]||TON[0],g=new T.Group,R=Math.random;mats??=new Map;const m=k=>{const v=c[k];if(!mats.has(v))mats.set(v,pixeler(new T.MeshStandardMaterial({color:v,roughness:.95}),2));return mats.get(v)};
 for(let y=0;y<3;y++)for(let i=0;i<(y%2?3:2);i++){const w=y%2?(i===1?.62:.36):.66,x=y%2?(i-1)*.5:(i-.5)*.68;const b=new T.Mesh(G,m(Math.floor(R()*3)));b.position.set(x+(R()-.5)*.04,.24+y*.46,(R()-.5)*.08);b.scale.set(w-.03,.44,.58+R()*.08);b.rotation.y=(R()-.5)*.06;b.castShadow=b.receiveShadow=true;g.add(b)}
 // ceux du héros (6) : une ligne de braise les traverse
 if(zi===6)for(const y of[.47,.93]){const b=new T.Mesh(G,mats.get('l')||(mats.set('l',new T.MeshBasicMaterial({color:0xfff0b0})),mats.get('l')));b.position.y=y;b.scale.set(1.28,.05,.62);g.add(b)}
 g.rotation.y=a;return g}
