// Icônes des pouvoirs, dessinées pixel par pixel (12 × 12). '.' = vide.
const P={o:'#f07a2c',O:'#c4501e',y:'#ffd24a',w:'#fff6dc',r:'#d8453c',R:'#8f2a2a',b:'#4a9be0',B:'#2a62ab',g:'#8fd04a',G:'#4c8a2c',t:'#3fbfa8',T:'#1f7f78',p:'#a98bff',P:'#6a4fd0',n:'#8a5a38',N:'#5a3822',l:'#bfeaf5',s:'#c9d3dc',S:'#7d8a99'};
const I={
 ember:'......y..... .....yy..... .....oy..y.. ..y..ooy.y.. ..o.oooyoy.. ..ooooooooy. .Oooooyyooo. .OooyyyyooO. .OooywwyyoO. .OOoywwyyOO. ..OOoyyyOO.. ...OOOOOO...',
 nova:'.....yy..... .y...oo...y. ..y..oo..y.. ...o....o... .....ww..... yoo.wyyw.ooy yoo.wyyw.ooy .....ww..... ...o....o... ..y..oo..y.. .y...oo...y. .....yy.....',
 flies:'............ ..ll....ll.. .llll..llll. .lllSSSSlll. ..llSNNSll.. ....NNNN.... ....gyyg.... ...ggyygg... ...gywwyg... ...ggyygg... ....gggg.... .....GG.....',
 dome:'....llll.... ..llw...ll.. .lw.......l. .l........l. lw.........l l....yy....l l....oy....l l...oyyo...l l...oyyo...l l....oo....l lsssssssssss SSSSSSSSSSSS',
 phare:'.....SS..... ....SSSS.... y...wyyw...y .yy.wyyw.yy. y...SSSS...y ....rrrr.... ....wwww.... ....wwww.... ...rrrrrr... ...rrrrrr... ...wwwwww... ..SSSSSSSS..',
 pluie:'..ll...ll... .llll.llll.. llllllllllll SSSSSSSSSSSS ............ .y....y....y .o..y.o..y.o .O..o.O..o.O ....O....O.. ..y....y.... ..o....o.... ..O....O....',
 gong:'nnnnnnnnnnnn n....NN....n n....yy....n n..yyyyyy..n n.yyoooooy.n n.yooyyooy.n n.yoywwyoy.n n.yoywwyoy.n n.yooyyooy.n n..yoooyy..n N...yyyy...N N..........N',
 comet:'..........yy ........yyo. ......yyoo.. .....yoo..y. ...oyoo.yy.. ..oyyoyyo... .oyywyyo.... .oywwwyo.... .oywwwyo.... .ooywyoo.... ..ooooo..... ............',
 flask:'....nnnn.... ....NnnN.... .....ss..... .....ss..... ....swls.... ...s....s... ..slttttTs.. ..swtttlTs.. ..swttttTs.. ..slltttTs.. ...sTTTTs... ....ssss....',
 dash:'............ .......p.... ll.....pp... .......ppp.. .lllpppppp.. ....pppppppp llllpppppppP ....PPPPPPP. .lllPPPPPP.. .......PPP.. ll.....PP... .......P....',
 jump:'.....bb..... ....bbbb.... ...bbbbbb... ..bbbbbbbb.. .BBBbbbbBBB. ....bbbb.... ....bbbb.... ....BBBB.... ............ ..ll.ll.ll.. ............ ...ll..ll...',
 coeur:'............ ..rrr..rrr.. .rwwrrrrrrr. rrwrrrrrrrrr rrrrrrrrrrrr rrrrrrrrrrrR .rrrrrrrrrR. ..rrrrrrrR.. ...rrrrrR... ....rrrR.... .....rR..... ............',
 etoile:'.....tt..... .....tt..... ....tlwt.... ....twlt.... tttttwlttttt .tllllllllt. ..tllllllt.. ...tllllt... ..tllllllt.. ..tllttllt.. .tttt..tttt. .tt......tt.',
 lampe:'.....nn..... ...nnnnnn... ..nnnnnnnn.. ...N.yy.N... ...NyoyyN... ...NyoywN... ...NyywyN... ...NyyyyN... ..nnnnnnnn.. .....NN..... .....NN..... ...NNNNNN...',
 eau:'.....ll..... .....ll..... ....lbbl.... ....lbbl.... ...lbbbbl... ..lbbbbbbl.. ..bbwbbbbb.. .bbwbbbbbbB. .bbwbbbbbbB. .bbbbbbbbBB. ..bbbbbbBB.. ...BBBBBB...',
 herbe:'............ .g......g... .gg....gg..g ..gg..gg..gg ..gg.ggg.gg. ...ggggGggg. .G.gggGGgg.. .GG.gGGgG..g ..GGGGGGG.gg ...GGGGGGGG. ....GGGGGG.. nnnnnnnnnnnn',
 pots:'...g..g..... ...gg.g..g.. ....ggg.gg.. .....ggg.... .wwwwwwwwww. .wwwwwwwwww. ..tttttttt.. ..twttwttw.. ..tttttttT.. ...tttttTT.. ...ttttTTT.. ....TTTTT...',
 fut:'....ssss.... ...oyyyyo... ..oooooooo.. .SSSSSSSSSS. .oooyyyoooO. .ooyywyyooO. .ooyywyyooO. .oooyyyoooO. .SSSSSSSSSS. ..ooooooOO.. ...OOOOOO... ............',
 coup:'.........ss. ........sswS .......sswS. ......sswS.. .....sswS... .nn.sswS.... ..nnswS..... ...nnS...... ..nNnnn..... .nN..nn..... nN.......... N...........',
 tir:'............ ......pp.... ....pppppp.. ...ppwwpppp. l..pwwwwppp. .ll.pwwwppP. ..l.pppppPP. l..ppppppPP. .ll..ppPPP.. ..l...PP.... ............ ............',
 fleur:'....rrr..... ...rrrrr.... .rr.ryr.rr.. rrrryyyrrrr. .rr.ryr.rr.. ...rrrrr.... ....rgr..... .....g...gg. .gg..g.ggg.. ..gggggg.... ....ggg..... .....g......',
 vide:'gggggg...... gGgGgg...... nnnnnn..y... NnNnNn.yyy.. .NNNN...y... ..NN....y... ........y... ............ .l..ll..l... lbllbbllbll. bbbbbbbbbbbb BBBBBBBBBBBB',
 cire:'............ .....yy..... .....oo..... .....nn..... ...wwwwww... ...wwwwww... ...wwwwww... ..wwwwwwtw.. .wwwwwwwwtt. wwtwwwwwwwtt .wwwwwtwwtt. ...tttttt...',
 foudre:'.llll.llll.. llllllllllll SSSSSSSSSSSS .....yyy.... ....yyy..... ...yyyyyy... ......yyw... .....yyw.... ....yyw..... ....yy...... ...yy....... ...y........',
 givre:'.....ll..... .l...ll...l. ..l.lwwl.l.. ...llwwll... ..l.lwwl.l.. lllwwwwwwlll lllwwwwwwlll ..l.lwwl.l.. ...llwwll... ..l.lwwl.l.. .l...ll...l. .....ll.....',
 rallie:'............ .....gg..... ....gGGg.... .....yy..... ....ywwy.... .....yy..... ..bbbbbbbb.. .bbbbbbbbbb. .bwNbbbbwNb. .bwNbbbbwNb. .bbbyyyybbb. ..BBBBBBBB..',
 muret:'............ ............ ..yyyyyyyy.. ..oooOoooO.. ..oooOoooO.. ............ yyyyyyyyyyyy ooOooooOoooo ooOooooOoooo ............ yyyyyyyyyyyy ooooOooooOoo',
 fusee:'..y...b...t. ...y..b..t.. ....y...t... .bb..ww..yy. ....wwww.... .tt..ww..pp. ....p...b... ...p..y..b.. ..p...y...b. ......y..... .....oo..... .....OO.....',
 neige:'............ ....wwww.... ..wwwwwwww.. ..wwwwwwwt.. .wwwwwwwwtt. .wwwwwtwwtt. .wwwwwwwwtt. .wwwtwwwttt. ..wwwwwttt.. ..ttwwtttt.. ....tttt.... ............',
 hit:'.........sw. ........sws. .......sws.. ......sws... .....sws.... .y..sws..... .yysws...... ..yys....... ..nyyy...... .nn..yy..... nn.......... n...........'};
const C={};
export function icone(k){if(!I[k])return'';if(C[k])return C[k];const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d');I[k].split(' ').forEach((l,j)=>[...l].forEach((p,i)=>{if(!P[p])return;x.fillStyle='#0c0d10';x.fillRect(i*4-1,j*4-1,6,6)}));I[k].split(' ').forEach((l,j)=>[...l].forEach((p,i)=>{if(!P[p])return;x.fillStyle=P[p];x.fillRect(i*4,j*4,4,4)}));return C[k]=c.toDataURL()}
export const verif=()=>Object.entries(I).filter(([,v])=>{const l=v.split(' ');return l.length!==12||l.some(q=>q.length!==12)}).map(([k])=>k);
