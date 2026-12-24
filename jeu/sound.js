// Sons et musique synthétisés en direct (aucun fichier audio).
let ac,out,noise,next=0,step=0,muted=false,mg,bus,vs=.8,vm=.7;
export function wake(){if(!ac){try{ac=new AudioContext()}catch{return}out=ac.createGain();out.gain.value=muted?0:vs*.65;out.connect(ac.destination);mg=ac.createGain();mg.gain.value=muted?0:vm*.75;mg.connect(ac.destination);noise=ac.createBuffer(1,ac.sampleRate/2,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}ac.resume?.().catch(()=>{})}
export function toggle(){muted=!muted;levels();return muted}
function levels(){if(out){out.gain.value=muted?0:vs*.65;mg.gain.value=muted?0:vm*.75}}
export function volume(s,m){vs=s;vm=m;levels()}
export function bell(f,v=.2){if(!ac||muted||ac.state!=='running')return;tone(f,f*.998,1.3,'sine',v);tone(f*2.01,f*2,.7,'sine',v*.35);tone(f*2.99,f*2.98,.35,'triangle',v*.18)}
export const airs=()=>[air,step];
export const isMuted=()=>muted;
function tone(f,f2,d,type='sine',v=.2,t=ac.currentTime){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(bus||out);o.start(t);o.stop(t+d+.02)}
function hiss(d,f,v){const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;s.buffer=noise;q.type='bandpass';q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q).connect(g).connect(out);s.start(t,0,d)}
const S={swing:(c=0)=>{hiss(.13,[1500,1900,1150][c],c===2?.3:.2);if(c===2)tone(240,90,.16,'triangle',.1)},
 // l'impact d'une arme : 0 léger, 1 mort d'un ennemi, 2 lourd, 3 troisième coup. Un claquement, un corps grave, un peu de gravier.
 matiere:so=>{const v=.93+Math.random()*.14;({bois:()=>{tone(330*v,170,.07,'square',.09);tone(520*v,240,.05,'triangle',.16)},lame:()=>{hiss(.05,6200*v,.3);tone(2300*v,1500,.05,'triangle',.07)},masse:()=>{tone(92*v,30,.32,'sine',.55);hiss(.16,260*v,.5)},pointe:()=>{hiss(.04,4200*v,.3);tone(880*v,420,.06,'triangle',.15)},glace:()=>{tone(1650*v,1150,.12,'triangle',.09);tone(2480*v,1900,.09,'sine',.07);hiss(.05,5200*v,.16)},papier:()=>{hiss(.09,2100*v,.34);hiss(.05,3600*v,.18)},metal:()=>{tone(740*v,690,.18,'square',.045);tone(1190*v,1120,.14,'triangle',.1);hiss(.03,3000,.2)}})[so]?.()},
 frappe:(n=0)=>{const v=.92+Math.random()*.16,g=[.42,.5,.62,.7][n];hiss(.035,3400*v,.4+n*.06);hiss([.09,.12,.2,.22][n],[900,760,420,480][n]*v,.34+n*.06);tone([210,190,130,150][n]*v,[62,52,34,36][n],[.13,.17,.28,.3][n],'triangle',g);if(n>1)tone(68*v,27,.34,'sine',.5)},
 // les victoires enchaînées montent une gamme
 note:(n=1)=>{const k=Math.min(n-1,14),f=392*2**([0,2,4,7,9][k%5]/12+Math.floor(k/5));tone(f,f,.22,'triangle',.11);tone(f*2,f*2,.16,'sine',.05)},roar:()=>{tone(130,45,.9,'sawtooth',.2);tone(97,38,1,'square',.12);hiss(.5,300,.3)},jump:()=>tone(260,520,.16,'triangle',.16),step:()=>hiss(.06,500,.12),clang:()=>{tone(1500,1350,.18,'square',.05);tone(2230,2100,.12,'sine',.08)},coin:()=>tone(1180,1560,.12,'sine',.1),hit:()=>{const v=.9+Math.random()*.2;tone(190*v,70,.1,'triangle',.2);hiss(.06,1000*v,.18)},kill:()=>{const v=.9+Math.random()*.2;tone(320*v,60,.24,'triangle',.24);hiss(.2,620*v,.26);hiss(.05,2600,.2)},hurt:()=>tone(150,50,.3,'sawtooth',.16),dash:()=>hiss(.2,2600,.16),
 tac:()=>{tone(1250,900,.05,'square',.07);tone(640,520,.06,'triangle',.12)},regard:()=>{tone(420,1180,.22,'triangle',.16);tone(840,1700,.16,'sine',.08)},pris:()=>{tone(1500,180,.3,'sawtooth',.13);hiss(.25,2600,.2)},croa:()=>{const t=ac.currentTime;for(let i=0;i<5;i++)tone(150+i%2*26,112,.05,'sawtooth',.09,t+i*.052)},plouf:()=>{hiss(.3,700,.26);tone(420,140,.2,'sine',.14)},tonnerre:()=>{hiss(1.7,170,.3);hiss(.9,90,.34)},foudre:()=>{hiss(.09,5200,.3);tone(1500,90,.22,'sawtooth',.09);hiss(.5,420,.24)},givre:()=>{hiss(.4,3200,.2);tone(1900,900,.35,'sine',.07);tone(2600,1500,.28,'triangle',.05,ac.currentTime+.05)},charge:()=>{tone(90,620,1,'sawtooth',.07);tone(140,900,1,'sine',.1);hiss(1,900,.12)},pop:()=>{tone(300,980,.09,'sine',.22);tone(1300,700,.07,'triangle',.1);hiss(.06,3200,.12)},brise:()=>{hiss(.16,4200,.2);[2100,2700,3300].forEach((f,i)=>tone(f,f*.8,.14,'triangle',.05,ac.currentTime+i*.035))},ember:()=>tone(700,240,.18,'triangle',.16),nova:()=>{tone(110,440,.5,'sine',.3);hiss(.45,700,.3)},loot:()=>{tone(660,660,.14);tone(990,990,.25,'sine',.18,ac.currentTime+.09)},
 chant:()=>[0,7,5,10,9,14].forEach((n,i)=>{tone(440*2**(n/12),443*2**(n/12),.6,'sine',.13,ac.currentTime+i*.24);tone(220*2**(n/12),220*2**(n/12),.7,'triangle',.05,ac.currentTime+i*.24)}),talk:()=>tone(330+Math.random()*160,300,.05,'triangle',.05),lamp:()=>[0,4,7,12].forEach((n,i)=>tone(262*2**(n/12),262*2**(n/12),1.1,'sine',.17,ac.currentTime+i*.13)),level:()=>[0,5,9,14].forEach((n,i)=>tone(392*2**(n/12),392*2**(n/12),.4,'triangle',.14,ac.currentTime+i*.08)),slam:()=>{tone(90,28,.5,'sine',.5);hiss(.3,250,.4)},heal:()=>tone(330,660,.35,'sine',.2)};
// Un même son ne se rejoue pas dans les 35 ms : dix ennemis touchés d'un coup font un impact, pas un vacarme.
const der={};export const sfx=(n,a)=>{if(!ac||muted||ac.state!=='running')return;const t=ac.currentTime;if(/^(hit|kill|clang)$/.test(n)){if(t-(der[n]??-1)<.035)return;der[n]=t}S[n]?.(a)};
// ---- Musique : un thème original par lieu, écrit en degrés de la gamme de l'île (0 = fondamentale, 5 = octave, a = 10).
// a et b : 4 mesures de 8 croches ; '.' = silence, '-' = tenue. c : basse de chaque mesure (A puis B). t : durée d'une croche.
// i : instrument ; p : accompagnement ; d : percussions douces (g grave, s sec, h léger). Forme jouée : A A' B A.
export const THEMES=[
 {t:.25,i:'flute',a:'4-5-7---5-4-2---4-5-7-9-7---5---',b:'9---7-5-7---5-4-5-4-2-0-2-------',c:[0,-2,1,0,2,0,-1,0],p:'0.2.4.2.',d:'h...h...'},
 {t:.28,i:'corde',a:'7..75.4.5..42---4..45.7.5-------',b:'9..97.5.7..75---4.5.4.2.0-------',c:[0,0,-1,-2,1,0,-2,0],p:'0..24...',d:'g..s....'},
 {t:.34,i:'cloche',a:'5---9---7-------4---7---5-------',b:'a---9---7---5---4---5---2-------',c:[0,-2,-1,0,1,-1,-2,0],p:'0.4.2.4.',d:'........'},
 {t:.19,i:'corde',a:'5.75.45.7.97.57.9.79.75.7-5-4---',b:'a.9.7.9.a.9.7---9.7.5.7.5-4-5---',c:[0,1,0,-1,2,1,-1,0],p:'0.2.0.4.',d:'g.h.s.h.'},
 {t:.3,i:'anche',a:'0-2-4---5-4-2---0-2-4-5-4-------',b:'7---5-4-5---4-2-4-2-0---0-------',c:[0,0,-2,-1,-2,1,-1,0],p:'0...2.4.',d:'g.......'},
 {t:.27,i:'boite',a:'9.7.5.7.9---....a.9.7.5.7---....',b:'5.7.9.a.c---a---9.7.9.7.5-------',c:[0,-1,-2,0,1,-1,0,0],p:'0.2.4.2.',d:'....h...'},
 {t:.29,i:'corde',a:'4-5-7-5-4---2---4-5-7-9-a---9---',b:'9-7-5-4-5---7---5-4-2-4-5-------',c:[0,-2,-1,0,1,0,-1,0],p:'0.2.4.2.',d:'........'}];
export const AIRS={
 env:{t:.32,i:'cloche',a:'9---....8---....7---6---9-------',b:'b---....9---....8---5---7-------',c:[0,1,0,-1,1,2,1,0],p:'0.3.1.4.',d:'........'},
 vol:{t:.2,i:'flute',a:'5-7-9---a-9-7---9---c---a-------',b:'c-a-9-7-9-----7-5-7-9-a-9-------',c:[0,1,-1,1,2,1,-1,0],p:'0.2.4.5.',d:'g..hs..h'},
 // Final : la mélodie du Refuge, ralentie et assombrie, puis montante.
 fin:{t:.21,i:'anche',a:'4-5-7-5-4---2---4-5-7-9-7-------',b:'9-a-c---b-a-9---7-9-a---9-------',c:[0,-2,-1,1,2,1,-1,0],p:'0.4.2.4.',d:'g.h.s.gh'},
 boss:{t:.185,i:'anche',a:'5.5.7.5.4---2---5.5.7.9.7-------',b:'9.9.a.9.7---5---7.5.4.2.0---....',c:[0,0,-1,-2,1,0,-1,0],p:'00.200.4',d:'g.sgg.s.'}};
// Basse d'une mesure : celle écrite, ou l'accord voisin si elle frotte (demi-ton, triton) contre les notes tenues de la mélodie.
export const demi=(sc,i)=>sc[((i%5)+5)%5]+12*Math.floor(i/5);
export function basse(sc,T,B,m){const L=(B?T.b:T.a).slice(m*8,m*8+8),r=T.c[m+(B?4:0)],no=[];for(let i=0;i<8;i++)if(L[i]!=='.'&&L[i]!=='-'&&(i%4===0||L[i+1]==='-'))no.push(parseInt(L[i],36));
 const f=r=>no.reduce((a,g)=>a+[0,9,0,0,0,0,9,0,0,0,0,3][((demi(sc,g)-demi(sc,r))%12+12)%12],0);let o=r,best=f(r);for(const k of[-1,1,-2,2])if(f(r+k)<best){best=f(r+k);o=r+k}return o}
let mb,air=null;
function route(){mb=ac.createGain();mb.gain.value=1.9;mb.connect(mg);const s=ac.createGain(),d=ac.createDelay(1),f=ac.createGain();s.gain.value=.24;d.delayTime.value=.37;f.gain.value=.34;mb.connect(s).connect(d);d.connect(f).connect(d);d.connect(mg)}
function note(k,f,d,v,t){const w=(type,f,d,v,at)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(d,at+.05));o.connect(g).connect(mb);o.start(t);o.stop(t+Math.max(d,at+.05)+.03)};
 if(k==='flute'){w('sine',f,d*1.25,v,.05);w('triangle',f*2,d*.8,v*.16,.06)}else if(k==='cloche'){w('sine',f,1.7,v,.006);w('sine',f*2.76,.5,v*.2,.004)}else if(k==='boite'){w('sine',f*2,.8,v*.7,.004);w('sine',f*4,.25,v*.14,.003)}else if(k==='anche'){w('triangle',f,d*1.1,v,.03);w('sawtooth',f,d*.8,v*.12,.04)}else{w('triangle',f,Math.max(.45,d),v,.006);w('sine',f*2,.2,v*.3,.004)}}
function coup(c,t,v){const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();if(c==='g'){bus=mb;tone(82,38,.16,'sine',v*2.6,t);bus=null;return}s.buffer=noise;q.type=c==='s'?'bandpass':'highpass';q.frequency.value=c==='s'?1500:6000;const d=c==='s'?.09:.04;g.gain.setValueAtTime(v*(c==='s'?.8:.4),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q).connect(g).connect(mg);s.start(t,0,d)}
// k : 'env', 'vol' ou 'boss' ; sinon le thème du lieu (Z.mus). Changer d'air repart de sa première mesure.
export function music(Z,tense,k){if(!ac||muted||ac.state!=='running')return;const T=AIRS[k]||THEMES[Z.mus]||THEMES[6],t=ac.currentTime,cle=k||Z.mus;if(!mb)route();if(cle!==air){air=cle;step=0;next=t+.25}if(next<t-.5)next=t+.05;
 const n=i=>Z.root*2**(demi(Z.scale,i)/12),lt=T.t*(tense&&!k?.84:1);
 while(next<t+.18){const s=step%128,part=s>>5,i=s%32,m=i>>3,q=i%8,B=part===2,L=B?T.b:T.a,r=basse(Z.scale,T,B,m),ch=L[i];
  if(q===0){note('corde',n(r)/2,lt*7,.085,next);note('flute',n(r+2),lt*7,.026,next)}else if(q===4&&(tense||k==='boss'||k==='fin'))note('corde',n(r)/2,lt*3,.07,next);
  const a=T.p[q];if(a!=='.'&&part)note('corde',n(r+ +a),lt*1.6,.022+(k==='vol'?.008:0),next);
  if(ch!=='.'&&ch!=='-'){let d=1;while(L[i+d]==='-')d++;const g=parseInt(ch,36);note(T.i,n(g)*(Z.root<170&&T.i!=='boite'?2:1),d*lt,.07,next);if(part===1&&d>2)note(T.i,n(g+2)*(Z.root<170&&T.i!=='boite'?2:1),(d-1)*lt,.026,next+lt)}
  const dr=T.d[q];if(dr!=='.'&&(part||k))coup(dr,next,k==='boss'||k==='fin'?.075:.04);if(tense&&(!k||k==="env")){if(q%4===0)coup('g',next,.085);if(q%4===2)coup('s',next,.06);if(q%2)coup('h',next,.05)}
  next+=lt;step++}}

// Mesure du volume, pour les tests.
export const probe=()=>{if(!ac)return null;const a=ac.createAnalyser();a.fftSize=2048;out.connect(a);mg.connect(a);return{a,state:()=>ac.state,rms(){const b=new Float32Array(2048);a.getFloatTimeDomainData(b);let m=0,q=0;for(const v of b){m=Math.max(m,Math.abs(v));q+=v*v}return[Math.sqrt(q/2048),m]}}};
