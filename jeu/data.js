// Contenu du jeu : zones, équipement, talents. Tout se règle ici.
export const ZONES=[
 {name:'Les Serres noyées',sub:'Jardins de verre',boss:'Mère Carillon',bossKind:'bell',pat2:['couronne'],pat:['ring','charge','summon'],
  dead:0x3f8f98,lit:0x7fdc5a,side:0x1f7f8c,fog:0x11606f,sea:0x35c0c0,sol:0x2f7d5a,eau:0x8ff0e4,prop:0x2fbf71,prop2:0xff7fa8,rooms:6,scale:[0,3,5,7,10],root:196,air:[[0xffb3c8,0xbfe89a],7,-.5],wx:'rain',mobs:['raine','drop','drop','semis','pot','moth','stilt','guard','nimbe']},
 {name:'Les Salines de cuivre',sub:'Sel rose et cuves rouillées',boss:'Vieil Échassier',wx:'snow',bossKind:'stilt',pat2:['damier'],pat:['fan','leap','spiral','summon'],
  dead:0xa06a8e,lit:0xffae7a,side:0xc2497a,fog:0x7d2f63,sea:0xff7d8c,sol:0xf2d6cf,eau:0xffc2cf,prop:0xffd3e2,prop2:0xf07a2c,rooms:7,scale:[0,2,3,7,8],root:174.6,air:[[0xffe9e0,0xffc9a8],12,-.15],mobs:['gigo','puff','sel','sel','pot','drop','stilt','bell','moth','drill']},
 {name:"L'Observatoire sans ciel",sub:'Là où dort l’Éteignoir',boss:"L'Éteignoir",wx:'stars',bossKind:'snuff',pat2:['damier','couronne'],pat:['rain','spiral','leap','ring','summon','fan'],
  dead:0x5a5fc0,lit:0xb58cff,side:0x3a37a0,fog:0x261f73,sea:0x5b58e0,sol:0x3f8fb0,eau:0x9db8ff,prop:0xffcf4a,prop2:0x7f6bff,rooms:8,scale:[0,2,5,7,9],root:155.6,air:[[0xfff0a0,0xbfb0ff],12,.45],mobs:['guet','macon','pot','moth','lien','orbe','orbe','bell','stilt','drop','guard','drill']},
 {name:'Les Ateliers du vent',sub:'Moulins et mécaniques folles',boss:'Grande Toupie',wx:'wind',bossKind:'top',pat2:['couronne'],pat:['charge','spiral','ring','charge','rain','fan'],
  dead:0x5d8fc4,lit:0xffd65c,side:0x3566b8,fog:0x2a5fa8,sea:0x9fdcff,sol:0xa07a52,eau:0xb4ecff,prop:0xfff1cf,prop2:0xff5a4e,rooms:8,scale:[0,2,4,7,9],root:220,air:[[0xfff3d0,0xff9a7a],14,-.3],mobs:['gigo','guet','macon','pot','puff','top','top','cantor','stilt','guard','drill','bell','nimbe','nimbe']},
 {name:'La Forêt de cire',sub:'Où naissent les bougies',boss:'Le Grand Cirier',wx:'ember',bossKind:'candle',pat2:['damier'],pat:['cross','rain','leap','cross','summon','ring'],geyser:2.6,
  dead:0x6f7d52,lit:0xf0b94a,side:0x6b4430,fog:0x0d3038,sea:0x3d9a94,sol:0x4f7a3a,eau:0xffb347,prop:0xf6e6c0,prop2:0xc8503a,rooms:9,scale:[0,3,5,7,8],root:146.8,air:[[0xffc46a,0xff8a4a],14,.5],mobs:['guet','macon','pot','puff','lien','candle','candle','guard','moth','cantor','drill','bell']},
 {name:'Les Cimes de givre',sub:'Où la neige tricote',boss:'Mamie Avalanche',wx:'flake',bossKind:'roll',pat2:['couronne','damier'],pat:['avalanche','charge','summon','avalanche','leap','fan'],ice:1,
  dead:0x9db2d8,lit:0xf4f5f8,side:0x5a76a6,fog:0x142a55,sea:0x35609c,sol:0x9ccbea,eau:0xaee6ff,prop:0x3c8f6c,prop2:0xe0524a,rooms:9,scale:[0,4,5,7,11],root:164.8,air:[[0xffffff,0xd8f0ff],10,-.4],mobs:['gigo','guet','macon','pot','lien','roll','roll','guard','stilt','moth','drill','puff','cantor','nimbe']}];
// Combat final, ouvert quand les six éclats sont revenus. Une arène seule (voir `finale()`), décor de l'Observatoire.
export const FINAL={name:'Le Cœur de la Brume',sub:'Là où le vent se tait',boss:'La Grande Brume',bossKind:'brume',wx:'wind',pat:['fan','couronne','aspire','leap','rain','spiral','cross'],pat2:['damier','aspire','avalanche'],
 dead:0x8d93ad,lit:0xf1d9a4,side:0x474c6b,fog:0x23273f,sea:0x59617f,sol:0x7d86a6,eau:0xcfd8f2,prop:0xd9c48a,prop2:0x8f86b8,rooms:5,scale:[0,2,3,7,8],root:146.8,air:[[0xe4e8f6,0xb9c0da],16,.12],mus:2,mobs:['moth','drop']};
export const HUB={name:'Le Refuge',dead:0x6fbf6a,lit:0x9be86b,side:0xc98a4b,fog:0x3b6fc0,sea:0x9adcff,sol:0xc2a066,eau:0x7fd0f5,prop:0x3fbf6a,prop2:0xff8a5c,scale:[0,2,4,7,9],root:196,air:[[0xfff0a0,0xffc0d4],8,.1],mobs:[]};
export const DIFF=['Veilleuse','Flambée','Brasier'];
export const RAR=['Terne','Vive','Ardente','Légendaire'], RCOL=[0xd8d2c0,0x4be0bd,0xff9a3c,0xffe14a];
export const WEAPONS={
 trident:{n:'Trident des marées',d:'Pique loin. Le troisième coup fait jaillir l’eau sous les ennemis',dmg:14.5,dur:.44,reach:3.6,arc:1.05,kb:4,flot:1},
 faux:{n:'Faux de givre',d:'Large et froide. Gèle en quatre touches. Sur les gardiens, le givre s’accumule puis éclate',dmg:13,dur:.52,reach:3,arc:2.7,kb:3,fro:1},
 pole:{n:'Perche d’allumeur',d:'Longue, balaie large. Le bout frappe plus fort : garde tes distances',dmg:14,dur:.42,reach:3,arc:2.3,kb:5,bout:1},
 snips:{n:'Mouchettes jumelles',d:'Courtes, très rapides',dmg:9.8,dur:.22,reach:2.2,arc:1.7,kb:2},
 mallet:{n:'Maillet de cirier',d:'Lent, frappe tout autour',dmg:29,dur:.72,reach:2.8,arc:6.3,kb:11},
 needle:{n:'Aiguille d’horloge',d:'Pique très loin, tout droit',dmg:17,dur:.46,reach:4.3,arc:.7,kb:6},
 fan:{n:'Éventail de papier',d:'Lance une lame de vent',dmg:10,dur:.4,reach:2.3,arc:2,kb:4,wind:1},
 flail:{n:'Lanterne à chaîne',d:'Attire les ennemis. S’enroule sur les plus gros : chaque coup fait plus mal',dmg:13.5,dur:.5,reach:4.4,arc:6.3,kb:-9,enr:1},
 spring:{n:'Lance-étincelles à ressort',d:'Tire de loin, le troisième coup perce',dmg:12,dur:.38,reach:1.7,arc:1.2,kb:3,bolt:1},
 hoop:{n:'Cerceau de laiton',d:'Se lance et revient : touche à l’aller et au retour',dmg:12.5,dur:.44,reach:2.1,arc:1.8,kb:3,ret:1},
 fists:{n:'Poings de forge',d:'Vifs. Le troisième coup explose et brise les plaques',dmg:10,dur:.27,reach:2.2,arc:1.7,kb:3,forge:1},
 brolly:{n:'Parapluie de veilleur',d:'Freine la chute. Le troisième coup s’ouvre et arrête les tirs',dmg:14,dur:.38,reach:2.7,arc:1.5,kb:4,pare:1},
 pinceau:{n:'Pinceau de lumière',d:'Peint le sol : les ennemis s’y engluent, tu y cours plus vite. Le troisième coup fait éclater toute la peinture',dmg:11.5,dur:.4,reach:2.9,arc:2,kb:3,peint:1}};
export const PETS={
 bug:{n:'Luciole dodue',d:'Tire sur les ennemis proches'},snail:{n:'Escargot-bougie',d:'Soigne lentement'},mole:{n:'Taupe à grelot',d:'Trouve plus de cire et étourdit'},
 herisson:{n:'Hérisson-pelote',d:'Se roule en boule et fonce sur l’ennemi le plus proche'},mouton:{n:'Mouton de neige',d:'Son souffle froid ralentit les ennemis autour de lui'},chouette:{n:'Chouette-lanterne',d:'Attrape au vol les tirs qui t’approchent'},gobe:{n:'Bébé Gobe-lueur',d:'Tire un ennemi à lui avec sa langue et l’étourdit. Éclaire plus loin sous terre'},pot:{n:'Bébé Bernard-pot',d:'Court chercher la cire, l’huile et le butin restés au loin. Une belle récolte nourrit ton Ardeur'},gigo:{n:'Bébé Gigogne',d:'Son couvercle saute : deux minuscules bondissent sur les ennemis proches, les étourdissent et les déséquilibrent'}};
export const SLOTS={weapon:'Arme',hat:'Abat-jour',cape:'Cape',glove:'Gants',base:'Socle',charm:'Breloque',charm2:'Breloque',pet:'Compagnon'};
// Réactions du Carnet : clé, nom, indice, explication, les deux icônes.
// Point faible des gardiens : élément, annonce, détail.
export const FAIB={bell:['froid','Le verre se fend','Le froid fait craquer sa cloche'],stilt:['foudre','Court-circuit','Le cuivre conduit la foudre'],snuff:['feu','Ébloui','Trop de lumière d’un coup'],top:['froid','Engrenages grippés','La glace bloque ses rouages'],candle:['feu','Il fond','La cire n’aime pas la chaleur'],roll:['feu','Elle fond','La neige non plus'],brume:['feu','La Brume se déchire','La chaleur la dissipe'],brume1:['froid','La Brume se fige','Le froid la change en givre'],brume2:['foudre','L’orage la traverse','La Brume est gorgée d’eau']};
export const REAC=[
 ['faible','Point faible','Chaque gardien craint quelque chose. Regarde sous sa barre de vie.','Frappe un gardien avec l’élément affiché sous sa vie. Jauge pleine : il s’arrête, fragile, et tu peux grimper.','etoile','coup'],
 ['eclats','En éclats','Que se passe-t-il quand on frappe fort sur la glace ?','Brise un ennemi gelé d’un gros coup : ses éclats blessent les voisins et cassent leur glace aussi.','givre','coup'],
 ['thermo','Choc thermique','Du très froid, puis du très chaud…','Le feu fait exploser un ennemi gelé. C’est plus large et plus fort que les éclats.','givre','ember'],
 ['foudre','Court-circuit','L’eau et la foudre ne font pas bon ménage.','L’éclair traverse les ennemis mouillés sans s’user et les paralyse. La pluie, les vagues et le dégel mouillent.','eau','foudre'],
 ['flaque','Flaque électrisée','Après la pluie, le sol garde un peu d’eau.','La foudre qui touche une flaque l’électrise : tout ennemi qui y marche prend des décharges. Toi, tu ne crains rien.','foudre','eau'],
 ['patin','Patinoire','Que devient une flaque dans le grand froid ?','Le Givre gèle les flaques : les ennemis y glissent et tombent, et toi tu y files plus vite. Le feu fait fondre la glace.','givre','eau'],
 ['neige','Boule de neige','Dans un blizzard, on peut faire de sacrées boules.','Pousse une boule de neige : elle grossit. Glisse dedans ou frappe-la : elle avale les ennemis, puis éclate et les gèle.','dash','givre'],
 ['prairie','Feu de prairie','Les hautes herbes sont bien sèches.','Une braise allume les herbes. Attire les ennemis dedans : toi, tu ne crains rien.','ember','herbe'],
 ['cire','Bain de cire','Dans la Forêt, la cire tombe du ciel. Et la cire, ça brûle.','La cire tombée englue les créatures. Lance une braise sur la flaque : tout s’enflamme, sauf toi.','ember','cire'],
 ['adeux','Combo à deux','L’un prépare, l’autre termine. Un habitant peut t’aider.','Quand l’un gèle ou mouille et que l’autre brise, brûle ou foudroie, les dégâts montent et l’équipe gagne de la flamme.','coeur','coup'],
 ['pot','Partie de quilles','Certains crabes se cachent un peu trop bien.','Glisse dans un Bernard-pot caché : il roule sur ses amis, et relance les autres pots.','dash','pots'],
 ['roule','Bonbonne lancée','Les bonbonnes sont rondes, après tout.','Glisse dans une bonbonne : elle roule et éclate sur le premier ennemi.','dash','fut'],
 ['muret','Avalanche de briques','Un mur, ça tombe toujours de l’autre côté.','Renverse un muret : ses briques volent sur ceux qui se cachent derrière.','coup','muret'],
 ['fleurit','Floraison','Une pousse ennemie peut changer de camp.','Coupe la pousse d’une Semeuse avant qu’elle éclate : elle fleurit contre les ennemis.','coup','fleur'],
 ['renvoi','Renvoi','Le bon coup au bon moment.','Frappe un tir juste quand il arrive : il repart d’où il vient.','coup','tir'],
 ['chute','Par-dessus bord','Les îles ont des bords.','Un gros coup vers le vide fait tomber l’ennemi. Gelé, il glisse encore plus loin.','coup','vide']];
export const QUESTS=[['faible','Exploiter le point faible des gardiens',2,45],['adeux','Réussir des combos à deux',5,45],['foudre','Foudroyer des ennemis mouillés',10,35],['givre','Briser des ennemis gelés',12,35],['pot','Faire rouler des Bernard-pots',4,35],['prisme','Remplir des cristaux de lune',2,45],['kill','Vaincre des créatures',30,30],['elite','Vaincre des ennemis cerclés d’or',4,35],['lamp','Rallumer des lampadaires',7,30],['plunge','Toucher avec l’attaque plongeante',12,30],['cache','Ouvrir des cocons',3,35],['islet','Trouver des îlots secrets',2,45],['boss','Vaincre un gardien',1,50],['grande','Lancer des grandes braises',10,30],['monu','Réveiller des monuments',2,45],['peche','Pêcher au ponton du Refuge',3,35],['trav','Bâtir un ouvrage au Refuge',1,60],['jumelle','Réussir des Braises jumelles à deux',2,50],['baleine','Rallumer le réverbère de la baleine',1,45],['colosse','Vaincre un Vieux Fourneau',1,50],['fire','Résoudre des énigmes de braseros',2,45],['reve','Attraper des rêves dans l’Envers',12,40],['reflet','Vaincre ton Reflet',1,45],['vue','Grimper en haut des belvédères',2,35],['renvoi','Renvoyer des tirs ennemis',6,40],['chute','Faire tomber des ennemis dans le vide',5,40],['roule','Faire rouler une bonbonne sur un ennemi',2,40],['fuyard','Rattraper un cocon fugueur',1,45],['cave','Explorer un souterrain',1,55],['maree','Repousser une marée de brume',1,50],['nimbe','Faire tomber des Nimbes en plongeant',4,40],['pare','Arrêter des tirs avec le parapluie',4,40],['mont','Renverser des ennemis à dos de Moussard',6,40],['flam','Ramener des flammèches au nid',6,45],['lampi','Faire tomber des lampions sauvages',6,40],['esc','Grimper sur un gardien affaibli',1,50],['melu','Libérer Mélusine de la brume',1,50],['filon','Casser des filons dans la roche',4,40],['tyro','Filer en tyrolienne',3,30],['ami','Vaincre un gardien avec un habitant',1,45],['mur','Renforcer des effets avec une marque',2,40],['lance','Lancer des ennemis',4,35],['muret','Renverser des murets',5,35],['guet','Rester immobile devant un Guetteur',3,40],['valse','Envoyer valser des ennemis cerclés d’or',3,40],['rallie','Rallier des créatures à ta lumière',4,30],['flamme','Porter la Flamme fragile jusqu’au bout',1,45],['tortue','Raccompagner Fougère, la tortue-lanterne',1,45],['echo','Refaire l’air d’un carillon',1,45]];
export const NAMES={hat:['Chapeau de laiton','Capuchon rayé','Couronne de mèches'],glove:['Moufles de laine','Gantelets de laiton','Mitaines à soufflet'],base:['Socle à ressorts','Pieds de bronze','Patins de verre'],cape:['Cape de suie','Manteau de feutre','Pèlerine cirée'],charm:['Clochette fêlée','Bouton de nacre','Dé de verre']};
export const AFF={
 burn:'Brûle les ennemis',chain:'Étincelle vers deux voisins',leech:'Soigne 4 % des dégâts',crit:'+12 % de critique',haste:'+15 % de vitesse d’attaque',
 wide:'+20 % de portée',ammo:'+1 braise',slip:'Glissade 25 % plus rapide',glow:'+35 % de flamme gagnée',thorn:'Renvoie les coups reçus'};
// Accords : porter assez d'effets d'une même famille débloque un bonus (3 effets, puis 5).
export const ACCORDS={
 brasier:{n:'Brasier',c:'#ff8a4a',a:['burn','chain','ammo'],t:['Un ennemi vaincu en feu explose','L’explosion est bien plus forte et met le feu']},
 vent:{n:'Grand Vent',c:'#8fd8ff',a:['haste','slip','wide','crit'],t:['Glisser lance une lame de vent','Glisser lance trois lames de vent']},
 veille:{n:'Longue Veille',c:'#a8e08a',a:['leech','thorn','glow'],t:['Bloque un coup toutes les 14 secondes','Toutes les 8 secondes, et le blocage te soigne']}};
export const PERKS=[
 ['hp','Réservoir profond','+20 points de vie'],['dmg','Flamme vive','+12 % de dégâts'],['spd','Pieds légers','+7 % de vitesse'],
 ['crit','Œil de verre','+8 % de critique'],['trail','Sillage ardent','La glissade blesse sur son passage'],['nova','Grande éclosion','Éclosion plus large et plus forte'],
 ['fly','Essaim','+2 lucioles'],['kill','Récolte','Chaque ennemi vaincu rend 2 points de vie'],['ammo','Poche à braises','+1 braise'],['arm','Émail épais','−8 % de dégâts reçus']];

// Objets légendaires : chacun a un pouvoir que rien d'autre ne donne.
export const LEGENDS=[
 {slot:'weapon',type:'pole',n:'Dernière Lueur',uni:'sun',d:'Le troisième coup fait éclater un petit soleil'},
 {slot:'weapon',type:'snips',n:'Les Commères',uni:'echo',d:'Un coup sur trois frappe deux fois'},
 {slot:'weapon',type:'mallet',n:'Gros Dodo',uni:'sleep',d:'Le troisième coup endort les ennemis'},
 {slot:'weapon',type:'needle',n:'Midi Pile',uni:'pierce',d:'Projette un éclair qui traverse tout'},
 {slot:'weapon',type:'fan',n:'Courant d’air',uni:'gust',d:'Lance trois lames de vent'},
 {slot:'weapon',type:'flail',n:'Tourne-Marée',uni:'vortex',d:'Le troisième coup aspire puis fait éclater'},
 {slot:'weapon',type:'spring',n:'Bouquet final',uni:'triple',d:'Tire trois étincelles en éventail'},
 {slot:'weapon',type:'trident',n:'Trident de Mélusine',uni:'source',d:'Chaque jet d’eau qui touche te rend un peu de vie'},
 {slot:'weapon',type:'pinceau',n:'Pinceau de l’aurore',uni:'fresque',d:'La peinture qui éclate sur un ennemi te soigne un peu'},
 {slot:'weapon',type:'faux',n:'Faux du dernier hiver',uni:'moisson',d:'Briser un ennemi gelé te soigne et projette des éclats de glace'},
 {slot:'weapon',type:'hoop',n:'La Grande Boucle',uni:'boucle',d:'Un second cerceau part de l’autre côté'},
 {slot:'weapon',type:'fists',n:'Mains du Vieux Fourneau',uni:'fusion',d:'Le troisième coup projette une vague de braises'},
 {slot:'weapon',type:'brolly',n:'Ombrelle des cirrus',uni:'cirrus',d:'En planant, des étincelles pleuvent sur les ennemis dessous'},
 {slot:'hat',type:null,n:'Auréole de four',uni:'orbit',d:'Trois flammes tournent autour de toi'},
 {slot:'cape',type:null,n:'Queue de comète',uni:'comet',d:'La glissade finit en explosion'},
 {slot:'glove',type:null,n:'Mains du sonneur',uni:'gong',d:'Tous les six coups portés, une onde résonne autour de toi'},
 {slot:'base',type:null,n:'Ressorts du facteur',uni:'dbl',d:'Double saut'},
 {slot:'charm',type:null,n:'Cœur de réverbère',uni:'revive',d:'Survit à un coup fatal, une fois par zone'}];
// Mode sans fin : une règle spéciale par palier.
export const MODS={fast:['Brume pressée','Les ennemis vont plus vite'],gold:['Nuit d’or','Beaucoup plus d’ennemis cerclés d’or'],glass:['Verre fin','Tu frappes plus fort, eux aussi'],rain:['Averse d’étoiles','Des étoiles tombent près de toi'],calm:['Accalmie','Aucune règle spéciale']};

// Heure de chaque île : s = soleil [couleur, force], d = d'où il vient, h = ciel [haut, sol, force], n = clarté des nuages, w = cercles de danger [contour, cœur].
export const LUM={
 jour:{s:[0xffe6bf,2.7],d:[-13,17,3],h:[0xcfe0f5,0x5a4c48,1.25]},
 0:{s:[0xfff2c4,2.75],d:[-14,15,5],h:[0xbfeedd,0x3f5a48,1.2]},
 1:{s:[0xffc9a4,3.1],d:[-17,10.5,7],h:[0xffe0e4,0x8a5a6c,1.6],w:[0xfff4e2,0xc01030]},
 2:{s:[0xccd2ff,2.4],d:[9,17,9],h:[0xc4c0f5,0x4a4070,1.45],n:0.55},
 3:{s:[0xfff7e6,3.1],d:[-7,20,6],h:[0xcfe8ff,0x6a5a48,1.3]},
 4:{s:[0xffb566,3.4],d:[16,10,7],h:[0xf0dcb8,0x6a4a34,1.2],n:0.85},
 5:{s:[0xb4ccff,2.3],d:[-16,12,5],h:[0x9fbaf0,0x3a3f66,1.1],n:0.55,w:[0xff2f50,0xe0203f]}};

LUM.fin={s:[0xc9d0ee,2.1],d:[-12,15,6],h:[0xaeb8dd,0x3f4260,1.25],n:.5};

// Heures : n texte, s soleil [couleur, mélange, force], d direction, h ciel [couleur, mélange, force], f brume, m mer, l lampadaires, t part effacée quand tout est rallumé.
export const HEURES=[0,
 {n:'au couchant',s:[0xff7d2e,.8,1.25],d:[17,7,6],h:[0x8d74c8,.7,.72],f:[0x6e4462,.6],m:[0x9a6486,.6],l:1.2},
 {n:'sous la lune',s:[0x7f9aff,.92,.34],d:[-9,17,8],h:[0x4a62c8,.8,.62],f:[0x0c1232,.78],m:[0x0c1538,.7],l:2.3,t:.5},
 {n:'à l’aube',s:[0xffb0b8,.75,.8],d:[-18,7.5,3],h:[0xb8b0f4,.7,.95],f:[0xbfa4b4,.12],m:[0xe0b4bc,.1],l:1.3,t:.35}];
export const HEUZ=[[0,1,2,3],[0,2,3],[0,3],[0,1,2,3],[0,2,3],[0,1,3]];
// Teintes naturelles pour toutes les zones.
const natural=v=>{const c=[v>>16,v>>8&255,v&255],g=c[0]*.3+c[1]*.59+c[2]*.11;return c.reduce((a,x)=>a*256+Math.max(0,Math.min(255,Math.round((x+(g-x)*.3)*.9))),0)};
ZONES.forEach((z,i)=>z.mus=i);HUB.mus=6;
for(const z of[...ZONES.filter(z=>!z.ice),HUB])for(const k of['dead','lit','side','fog','sea','prop','prop2'])z[k]=natural(z[k]);

// Habitants perdus : un par zone. [nom, appel, merci, phrase une fois au Refuge]
// Gardiens apaisés, venus vivre au Refuge (même ordre que ZONES).
export const ANCIENS=['Je sonne toujours l’heure du retour. Mais maintenant, les gens reviennent.','Mon bateau est arrivé. J’en guette un autre, pour le plaisir.','Je n’éteins plus que les bougies d’anniversaire. Et seulement après le vœu.','Je tourne encore un peu. Le dimanche. Tout doucement.','Suif voulait ma recette. Je lui ai dit : de la patience. Il a noté « de la cire ».','Tu es bien couvert ? Non ? Attends, j’ai une écharpe de rechange.','Je ne savais pas qu’on pouvait regarder la lumière sans la manger. C’est mieux. Ça dure plus longtemps.'];
// Hameaux des îles rallumées : [nom, accueil].
export const HAMO=[['Le hameau des serres','La pluie tombe encore dedans. Mais maintenant, on la voit briller.'],['Le hameau du sel','On a rouvert les cuves. Goûte, c’est presque trop salé.'],['Le hameau des guetteurs','Chaque nuit on compte tes lampadaires. Il n’en manque plus un seul.'],['Le hameau du moulin','Le vent tourne, les ailes aussi. On refait du papier !'],['Le hameau de la cire','Les ruches sont pleines. Ne marche pas sur les geysers, d’accord ?'],['Le hameau des neiges','On a mis une bûche de plus pour toi. Approche.']];
export const FOLK=[
 ['Mousse, la jardinière','J’ai perdu mon arrosoir, puis mon chemin.','Tu m’as trouvée avant les limaces. Merci !','J’ai planté des tulipes. Elles poussent de travers, mais elles poussent.'],
 ['Grenat, le saunier','Tout brille ici, impossible de retrouver ma maison.','Prends ce sac de cire, il pèse trop lourd.','Une pincée de sel dans la soupe, une autre par-dessus l’épaule. Surtout la soupe.'],
 ['Astrie, l’astronome','Chut, je compte les étoiles. Pour l’instant, zéro.','Une lumière ! Ça fait une étoile. Je te suis.','Depuis que le phare brille, je compte mieux. J’en suis à douze.'],
 ['Boulon, l’apprenti','Le moulin m’a soulevé, puis il m’a oublié.','Enfin les pieds au sol. Presque.','Je répare la girouette. Elle indique toujours le goûter.'],
 ['Mielline, la cirière','Les bougies me suivent. Je crois qu’elles m’aiment bien.','On rentre ? Elles sauront se garder seules.','J’ai fait une bougie à ton image. Elle fond dès qu’on la complimente.'],
 ['Brindille, la bergère','J’avais douze moutons de neige. J’ai fait un feu. Tu devines la suite.','Une lampe ! Reste à distance des moutons, d’accord ?','J’ai recommencé un troupeau. En laine, cette fois.']];

// Équipiers, dans l'ordre de FOLK : [talent, description, attente en secondes, [départ, lampadaire, héros blessé, gardien vaincu]].
export const AMIS=[
 ['Grand arrosage','Quand quelqu’un est blessé, elle soigne tout le monde et mouille les ennemis.',13,['J’ai rempli mon arrosoir.','Ça va fleurir par ici !','Tiens bon, j’arrose !','Il avait juste soif d’amitié.']],
 ['Poignée de sel','Ralentit les ennemis proches et les rend plus fragiles.',12,['J’ai du sel plein les poches.','Ça brille autant que chez moi.','Recule, je les assaisonne !','Bien salé, celui-là.']],
 ['Étoile filante','Fait tomber une étoile sur l’ennemi le plus solide. Elle brise la glace.',11,['Le ciel est avec nous.','Une étoile de plus au compteur.','Ne t’éteins pas maintenant !','Je lui donnerai une constellation.']],
 ['Ressort géant','Envoie valser les ennemis proches, parfois jusque dans le vide.',11,['J’ai huilé mon ressort. Enfin, je crois.','Contact ! Ça marche !','Attends, je resserre un boulon !','On a gagné ? On a gagné !']],
 ['Cire brûlante','Met le feu aux ennemis tout autour, et fait exploser ceux qui sont gelés.',12,['J’ai pris des mèches de rechange.','Quelle jolie flamme.','Protège ta mèche !','Il a fondu, le pauvre.']],
 ['Troupeau pressé','Trois moutons de neige foncent droit devant et gèlent un instant.',11,['Les moutons sont prêts. Ils boudent.','Un peu de chaleur, enfin.','Mets-toi derrière les moutons !','Même mon troupeau applaudit.']]];

// Souterrains : [nom, ce qui le distingue].
export const CAVN=[0,['Grottes de sel','Les stalactites tombent, lève les yeux'],['Caverne aux étoiles','Ici, tu pèses moins lourd'],['Galerie des vents','Les courants d’air poussent tout le monde'],['Fonderie de cire','La cire jaillit du sol'],['Grotte gelée','Le sol glisse par plaques']];

// Épreuve d'île : [compteur, objectif, texte]. Tourne selon la zone et l'intensité ; l'objectif monte avec l'intensité (0 = interdit de le faire).
export const EPR=[['plunge',8,'Coups en plongeant'],['perf',3,'Esquives parfaites'],['tech',8,'Techniques d’arme'],['elite',2,'Ennemis cerclés d’or vaincus'],['fury',2,'Entrées en Ardeur'],['huile',0,'Sans boire d’huile']];
export const epreuve=(z,d)=>{const[k,n,t]=EPR[(z+d)%EPR.length];return{k,n:Math.round(n*(1+.25*d)),t}};
export const etoiles=S=>Object.values(S.et||{}).reduce((n,v)=>n+(v&1)+(v>>1&1)+(v>>2&1),0);

// Tenues de la garde-robe : [nom, comment l'obtenir, couleur du socle, condition(sauvegarde), couleur de cape]. Seulement décoratif.
export const MONU=[['La Grande Serre','Les graines se souviennent du soleil.'],['La Cuve Mère','Le cuivre chante encore.'],['L’Œil du ciel','Il cherche de nouveau les étoiles.'],['Le Maître Moulin','Le vent retrouve son ami.'],['La Doyenne','Sa flamme a mille ans.'],['La Première Pelote','Tout le village a été tricoté avec.']];
export const TENUES={
 laiton:['Lampe de laiton','Ta tenue de départ',null,()=>1],
 jardin:['Petite serre','Vaincs Mère Carillon',0x5f9a4a,S=>S.sh&1,0xe77f9d],
 sel:['Fleur de sel','Vaincs le Vieil Échassier',0xd98a9c,S=>S.sh&2,0xf6ede6],
 nuit:['Belle étoile','Vaincs L’Éteignoir',0x3d3f8c,S=>S.sh&4,0xe8b84a],
 ressort:['Jouet à clef','Arrête la Grande Toupie',0x4f86b8,S=>S.sh&8,0xc9553f],
 cire:['Vieille bougie','Vaincs le Grand Cirier',0xeadcb6,S=>S.sh&16,0xc98a34],
 echarpe:['Tricot de Mamie','Vaincs Mamie Avalanche',0xdfe8f2,S=>S.sh&32,0xc9483f],
 spirale:['Voyageur sans fin','Franchis le palier 10 de la Spirale',0x33293f,S=>S.best>=10,0xb04fd0],
 ami:['Lampe des retrouvailles','Ramène les six habitants au Refuge',0xf0b03c,S=>(S.res&63)===63,0x3f7fb0],
 etoile:['Grand allumeur','Gagne 30 étoiles aux portails',0x2c4a7a,S=>etoiles(S)>=30,0xffd23d],
 bal:['Habit de verre','Vaincs le Valseur de verre au château',0x34447a,S=>S.kc?.valseur,0x6b4fc0],
 fete:['Lanterne d’hiver','Ouvre 7 cadeaux sous l’arbre de la fête',0x2f7a55,S=>S.fe?.n>=7,0xd9e8f6]};

// Grands travaux du Refuge : [nom, prix en cire, bonus, phrase]
export const TRAV=[['Le Bassin aux nénuphars',120,'+8 points de vie','L’eau tourne en rond, mais elle a l’air contente.'],['Le Kiosque à musique',180,'Chaque île commence avec 30 d’Ardeur','Le tambour joue toujours un peu trop fort.'],['Le Verger doré',250,'Tu encaisses 3 % de dégâts en moins','Mielline dit que les fruits brillent la nuit.'],['La Tour aux cerfs-volants',340,'+3 % de vitesse','Le vent des Ateliers passe la voir tous les soirs.'],['Le Pas de tir des étoiles',450,'+3 % de coups critiques','Astrie a compté les étincelles. Il y en a trop.'],['L’Arbre aux mille lanternes',600,'+5 % de dégâts','Une lanterne pour chaque habitant, et une pour toi.']];

// Bavardages du Refuge : `dit` par habitant (même ordre que FOLK), réponses d'un habitant, d'un ancien gardien, d'un marchand, et paroles du soir.
export const CAUSE={dit:[
 ['Tes tulipes ont soif, ça se voit.','J’ai semé du thym près du puits.','On m’a encore pris mon arrosoir ?','Ça sent la pluie. Tant mieux.'],
 ['Il manque une pincée de sel.','J’ai rêvé d’une mer toute rose.','Regarde ce cristal ! Il chante.','Trop de sel ? Ça n’existe pas.'],
 ['J’ai compté douze étoiles de plus.','La comète passera demain. Ou hier.','Tu as vu briller le phare ?','Les nuages vont vers l’est, ce soir.'],
 ['J’ai réparé la poulie du puits.','Il me reste une vis. C’est inquiétant.','Ça tourne ! Enfin, presque rond.','Tu n’aurais pas vu ma clef ?'],
 ['Les bougies seront prêtes ce soir.','Goûte, c’est du miel de lampadaire.','La cire est belle, cette saison.','J’ai fait trop de bougies. Encore.'],
 ['La soupe sera prête bientôt.','Couvre-toi, l’air est vif.','J’ai tricoté une écharpe au phare.','Une louche de plus ?']],
 rep:['Tu as bien raison.','Raconte-moi ça !','Ha ! Je m’en doutais.','Je passe te voir demain.','Tu crois ?','C’est la meilleure nouvelle du jour.','On en reparle devant la soupe.'],
 anc:['Je t’écoute. J’ai tout mon temps.','Avant, je faisais peur. Tu te souviens ?','Il fait bon, ici.'],
 mar:['Reviens après le travail !','Bien sûr, je te garde ça.','Toujours un plaisir.'],
 soir:['On est bien, sous la lampe.','Quelqu’un connaît une chanson ?','Avant, à cette heure, tout était noir.','Encore une histoire !','Regardez, une étoile filante !','Je reste encore un peu.']};

// Mélusine, une fois libérée, vient se baigner près du ponton du Refuge.
export const MELU=['La brume m’avait volé ma chanson. Tu me l’as rendue, petite lampe.','On dit que je bâtis des châteaux en une nuit. C’est vrai, mais une tour à la fois.','Ne viens pas le samedi, c’est mon jour de bain.','Ma queue ? Très pratique pour remuer la soupe.','La brume m’appelle encore, sur les îles. Si tu m’y croises, coupe mon chant sans hésiter.','L’eau se souvient de toutes les lumières qu’on y a vues passer.'];
