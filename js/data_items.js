'use strict';
/* data_items.js — équipements, consommables, matériaux, runes, affixes */
const RAR=[['Commun','#b8b4ac'],['Peu commun','#6fc46a'],['Rare','#5a9cff'],['Épique','#b070ff'],['Légendaire','#ff9a3c'],['Mythique','#ff4a4a'],['Divin','#ffe07a']];
const GR={S:1.5,A:1.2,B:.95,C:.7,D:.45,E:.22};
const SLOTS={arme:'Arme principale',arme2:'Arme secondaire',bouclier:'Bouclier',tete:'Tête',torse:'Torse',epaules:'Épaules',mains:'Mains',ceinture:'Ceinture',jambes:'Jambes',pieds:'Pieds',cape:'Cape',amulette:'Amulette',anneau1:'Anneau I',anneau2:'Anneau II',acc1:'Accessoire I',acc2:'Accessoire II'};
const ARMSL=['tete','torse','epaules','mains','ceinture','jambes','pieds','cape'];
/* familles : d dégâts, t durée d'un coup, r portée, a demi-arc, s endurance, p posture, n combo, c critique, mv avance */
const WST={epee:{d:1,t:.36,r:30,a:1.15,s:11,p:12,n:3,c:5,mv:70},espadon:{d:1.55,t:.66,r:40,a:1.35,s:20,p:32,n:3,c:4,mv:90},dague:{d:.76,t:.22,r:22,a:.9,s:7,p:5,n:4,c:14,mv:80},hache:{d:1.2,t:.48,r:29,a:1.2,s:14,p:20,n:3,c:6,mv:75},marteau:{d:1.5,t:.68,r:31,a:1,s:21,p:44,n:2,c:3,mv:60},lance:{d:1.02,t:.42,r:46,a:.3,s:12,p:12,n:3,c:7,mv:60,th:1},hallebarde:{d:1.34,t:.6,r:46,a:1.4,s:18,p:26,n:3,c:5,mv:60},
 arc:{d:.95,t:.5,r:210,a:0,s:10,p:7,n:1,c:9,mv:0,rg:'arrow'},arbalete:{d:1.45,t:.82,r:240,a:0,s:12,p:18,n:1,c:8,mv:0,rg:'bolt'},baton:{d:.7,t:.44,r:150,a:0,s:5,p:7,n:3,c:4,mv:0,rg:'magic',mag:1},sceptre:{d:.95,t:.4,r:28,a:1.1,s:10,p:14,n:3,c:4,mv:60,mag:.5},grimoire:{d:.58,t:.38,r:130,a:0,s:4,p:5,n:3,c:5,mv:0,rg:'page',mag:1},double:{d:.72,t:.25,r:27,a:1.25,s:9,p:8,n:4,c:9,mv:85}};
const HEAVYN={epee:'Taillade tournoyante',espadon:'Fendoir sismique',dague:'Ruée perforante',hache:'Saut fendeur',marteau:'Impact du titan',lance:'Charge d\'estoc',hallebarde:'Grand balayage',arc:'Volée de cinq flèches',arbalete:'Carreau explosif',baton:'Orbe chargé',sceptre:'Couronne de lumière',grimoire:'Tempête de pages',double:'Danse croisée'};
const WEAPONS=`
rouille|Épée rouillée|epee|0|0|#8a7a6a|#4a3626|0||FOR:D,DEX:D||Trouvée sur un mort qui la serrait encore.
soldat|Épée de garde|epee|1|0|#a9b3c2|#6a4a2c|0||FOR:C,DEX:D||L'arme réglementaire de Valebrume.
fendbrume|Fend-Brume|epee|1|2|#c4d4dc|#3a5a6a|4|eau|FOR:D,DEX:B|k_wide:1,crit:4|Elle coupe le brouillard avant la chair.
garrick|Serment de Garrick|epee|1|4|#8f96a8|#7a1f2a|0|ombre|FOR:B,DEX:C|k_bossp:1,atkP:8|Le serment tient encore. Le chevalier, non.
liane|Lame-liane|epee|2|1|#6f9a5a|#3a5a2c|3|poison|DEX:B,FOR:D|statP:15|Coupée, elle repousse dans la nuit.
murmure|Murmure|epee|2|3|#a8e0c8|#2a4a44|4|ombre|DEX:A,INT:C|k_shadowstrike:1,backP:25|On l'entend seulement après.
vase|Coutelas des vases|epee|3|1|#7a7f4a|#4a4a2c|1|poison|DEX:B,FOR:C|bld:8|Rouille verte, coupures noires.
givrelame|Givrelame|epee|4|3|#a8dcf4|#4a6a8f|4|glace|FOR:C,DEX:B,INT:C|k_shatter:1,statP:20|Forgée dans un lac qui n'a jamais dégelé.
cimeterre|Cimeterre du sultan|epee|5|2|#e0c070|#7a3a2a|1||DEX:A,FOR:D|asp:8,crit:6|La lune y voit son reflet.
katana|Katana de l'orage|epee|5|4|#dfe8f4|#2a2a4a|1|foudre|DEX:A,INT:B|k_thunder:1,crit:8,asp:5|Un éclair plié mille fois.
braise|Lame de braise|epee|6|3|#d9603a|#3a1a14|3|feu|FOR:B,DEX:C,INT:D|k_triple:1|Elle respire quand on la dégaine.
royale|Épée de la garde royale|epee|7|3|#d9d4e8|#5d2a86|4|lumiere|FOR:B,FOI:B|k_smite:1,undP:20|Bénie par une couronne qui mentait.
aube|Aubépine, l'épée évolutive|epee|2|4|#e8e4d8|#8a5a4a|4||FOR:B,DEX:B,INT:C,FOI:C|k_bossp:1,allP:3|Elle grandit à chaque légende abattue.
astre|Tranche-Astre|epee|8|6|#cfc0ff|#2a1a4a|4|neant|FOR:A,DEX:A,INT:A|k_hole:1,k_wide:1,critD:40|Vael'Thar l'a perdue. Il s'en souvient.
claymore|Claymore usée|espadon|1|0|#9aa0ac|#5a4028|0||FOR:B,DEX:E||Trop lourde pour fuir avec.
fosse|Espadon du fossoyeur|espadon|2|1|#7f8478|#4a3a2a|2||FOR:B,DEX:E|undP:15|Creuse aussi bien qu'il enterre.
racine|Racine-Mère|espadon|2|4|#7a6a4a|#3a5a34|3|terre|FOR:A,SAG:C|k_quake:1,hpR:2|Arrachée au cœur de Sylvara.
colosse|Espadon colossal|espadon|4|2|#a4aebc|#4a4038|0||FOR:A,DEX:E|poiseD:25,poise:15|Un homme l'a porté. Un seul.
titan|Os de titan|espadon|4|4|#cfe6f4|#5a7a9a|2|glace|FOR:A,DEF:C|k_fracture:1,poiseD:30|Le tibia de Tharok, taillé à la hâte.
flamberge|Flamberge d'enfer|espadon|6|3|#c9583a|#2a1418|3|feu|FOR:A,INT:D|k_igboom:1,bld:10|Chaque vague est une flamme figée.
ignar|Colère d'Ignaroth|espadon|6|5|#7a1f22|#2a1a1c|2|feu|FOR:S,INT:C|k_triple:1,k_quake:1,atkP:10|Elle hurle quand on la range.
abysse|Espadon abyssal|espadon|7|4|#4a3a78|#15101f|2|neant|FOR:B,INT:A|k_hole:1,ls:3|La lame n'a pas d'autre côté.
dernierroi|Deuil du Dernier Roi|espadon|7|5|#d9b45a|#4a2168|4|ombre|FOR:A,FOI:B,INT:C|k_lowfury:1,k_bossp:1,critD:30|Aldren l'a portée devant sept cercueils.
canif|Canif d'écuyer|dague|0|0|#a9a9b0|#6a4a2c|0||DEX:C||Pour le pain, d'abord.
stylet|Stylet de Valebrume|dague|1|1|#bcc6d2|#3a2a3a|4||DEX:B|crit:5|Il connaît les plus vieilles rues.
epine|Épine de rosier noir|dague|2|2|#5a7a4a|#2a3a24|3|poison|DEX:A|k_venomstep:1|Une piqûre, puis le sommeil.
croc|Croc d'araignée|dague|2|2|#4a3a52|#8a8a5a|1|poison|DEX:A,alchimie:B|dotP:20|Le venin n'a jamais séché.
dard|Dard du dévoreur|dague|3|4|#a8b04a|#4a3a24|1|poison|DEX:A,alchimie:A|k_gas:1,k_toxicb:1,dotP:25|Morghul en avait trois cents.
stalac|Stalactite|dague|4|2|#c4ecff|#5a7a9a|4|glace|DEX:A,INT:D|k_frost:1|Fond dans la main, jamais dans la plaie.
jambiya|Jambiya de l'assassin|dague|5|3|#d9b86a|#2a1a1c|1||DEX:S|bld:16,k_bleedheal:1|On ne la voit que rouge.
serpentine|Serpentine|dague|5|2|#6ac4a4|#8a6a2a|3|poison|DEX:A,INT:D|statP:25,asp:5|Deux crocs pour un manche.
murmurev|Souffle du vide|dague|7|4|#8a5cff|#120c1c|4|neant|DEX:A,INT:B|k_ghost:1,k_execute:1|Le silence d'après.
hachette|Hachette de bûcheron|hache|1|0|#9aa0a8|#7a5a34|0||FOR:C,DEX:D||Elle préférait les chênes.
brigand|Hache de brigand|hache|1|1|#7f7a78|#4a3a2a|1||FOR:C,DEX:C|bld:8,goldP:10|Rançonne d'elle-même.
ecorcheur|Écorcheur|hache|3|2|#8a8f5a|#4a3626|1||FOR:B,DEX:D|bld:18|Le marais garde les peaux.
nordique|Hache des Silences|hache|4|3|#b8d4e8|#5a4a3a|1|glace|FOR:A,DEX:D|k_fracture:1,poiseD:15|Dans la montagne, on ne crie pas.
bourreau|Hache du bourreau|hache|5|3|#b09a6a|#3a1f1a|1||FOR:A,FOI:D|k_execute:1,execP:20|Le dernier mot des rois morts.
magma|Fend-Magma|hache|6|4|#d9502a|#2a181a|1|feu|FOR:A,INT:C|k_quake:1,k_firepool:1|La roche fond pour lui faire place.
masse|Masse de fer|marteau|1|0|#8f949f|#5a4028|0||FOR:C||Un argument.
forgeron|Marteau de Bram|marteau|1|3|#b08a5a|#5a3a24|1|feu|FOR:B,END:C|k_sparks:1,forgeC:-15|Il a dit : « Rends-le-moi vivant. »
cloche|Cloche d'église|marteau|3|2|#c9a24a|#4a3a2a|0|lumiere|FOR:B,FOI:C|k_shadowstrike:1,poiseD:20|Engloutie, elle sonnait encore.
broyeur|Broyeur de glace|marteau|4|2|#a4c8e4|#4a5a6a|1|glace|FOR:A|statP:20,poiseD:20|Pour ouvrir les lacs, et les crânes.
sacrem|Marteau sacré|marteau|5|3|#f0e6c4|#b08a3a|0|lumiere|FOR:B,FOI:A|k_smite:1,healP:15|Il ne frappe pas. Il juge.
enclume|Enclume maudite|marteau|6|4|#4a3a44|#8a2a24|1|feu|FOR:S|k_colossus:1,poise:30|Trois forgerons sont morts dessus.
seismo|Voix de la montagne|marteau|7|4|#8a7aac|#3a3048|0|terre|FOR:A,DEF:B|k_quake:1,k_stoneheart:1|Elle ne parle qu'une fois.
pique|Pique de milice|lance|1|0|#a9b3c2|#7a5a34|0||DEX:C,FOR:D||Longue comme une nuit de garde.
roseau|Lance-roseau|lance|3|1|#8a9a5a|#6a7a3a|0|poison|DEX:B,FOR:D|statP:12|Plie. Ne rompt pas.
givree|Pique gelée|lance|4|2|#bfe6fa|#4a6a8a|0|glace|DEX:B,FOR:C|k_pierce:1|On l'a trouvée plantée dans la tempête.
sphinx|Lance du sphinx|lance|5|3|#e6c05a|#2f8f9c|0|lumiere|DEX:A,FOI:C|k_riposte:1,crit:6|La réponse, c'était elle.
azhar|Lance sans sépulture|lance|5|5|#ffd86b|#4a2a5a|0|ombre|DEX:A,FOI:A|k_raise:1,k_judge:1|Azhar n'a jamais eu de tombe. Elle lui en tenait lieu.
fourche|Fourche infernale|lance|6|2|#b0402a|#3a1a14|0|feu|DEX:B,FOR:B|k_igboom:1|Volée à un diable distrait.
orageuse|Aiguille d'orage|lance|7|4|#ffe45c|#3a3a6a|0|foudre|DEX:A,INT:B|k_tfoudre:1,k_chain:1|Le ciel cherche où tomber.
halleb|Hallebarde de garde|hallebarde|1|1|#a0a8b4|#6a4a2c|0||FOR:C,DEX:C||Pour les portes et les prétentieux.
faucheuse|Faucheuse des marais|hallebarde|3|3|#8a9a6a|#3a3a2a|1|poison|FOR:B,DEX:B|k_gas:1,aoeP:15|Les roseaux se couchent sur son passage.
gardeg|Hallebarde du guet gelé|hallebarde|4|2|#a8c4dc|#5a5a6a|1|glace|FOR:B,DEX:C|block:15,poise:15|Le garde est toujours debout.
pharaon|Ankh de guerre|hallebarde|5|3|#e0b84a|#6a3a2a|1|lumiere|FOR:B,FOI:B|ls:3,undP:20|La vie, avec un tranchant.
demonh|Croissant démoniaque|hallebarde|6|3|#8f2a2a|#1c1014|1|feu|FOR:A,DEX:C|k_rage:1,ls:2|Deux lunes, aucune pitié.
voute|Voûte brisée|hallebarde|7|4|#6a5aa0|#241a34|1|neant|FOR:A,INT:B|k_voidk:1,aoeP:20|Un morceau de ciel au bout d'un manche.
arcourt|Arc court|arc|1|0|#8a7a6a|#8a5a34|0||DEX:C||Pour les lapins et les adieux.
arcchasse|Arc de chasse|arc|1|1|#8a7a6a|#6a7a3a|0||DEX:B|crit:4|Corde en boyau de sanglier.
arcsylve|Arc sylvestre|arc|2|3|#7fc48a|#3a6a44|0|poison|DEX:A,SAG:D|k_multi:1|Vivant. Il choisit ses flèches.
arccorne|Arc de corne|arc|4|2|#d9d0bc|#8f9ab0|0|glace|DEX:A|k_pierce:1,rangedP:10|Une corne de yéti, deux morts.
arcscorp|Arc du scorpion|arc|5|3|#c98a3a|#5a3a24|0|poison|DEX:A|k_venomstep:1,rangedP:12,dotP:15|Il pique de loin.
arcphenix|Arc du phénix|arc|6|4|#ff9a4a|#7a2a1a|0|feu|DEX:A,INT:C|k_phoenix:1,k_igboom:1|La cendre est une façon d'attendre.
arccrep|Arc du crépuscule|arc|7|4|#b48aff|#3a2a5a|0|ombre|DEX:S|k_moon:1,k_execute:1|Bandé au soir, il ne manque plus.
arba|Arbalète de siège|arbalete|2|1|#9aa0ac|#6a4a2c|0||FOR:C,DEX:C|poiseD:15|Lente. Convaincante.
arbagiv|Crache-givre|arbalete|4|3|#a8d4f0|#4a5a6a|0|glace|DEX:B,FOR:C|k_shatter:1|Elle siffle en rechargeant.
arbainf|Gueule de l'enfer|arbalete|6|3|#a03a2a|#2a1a1a|0|feu|DEX:B,FOR:B|k_igboom:1,aoeP:20|Mord, puis brûle.
arbaroy|Arbalète du régicide|arbalete|7|4|#d9b45a|#2a1f3a|0|ombre|DEX:A,FOR:C|bossP:25,critD:30|Un seul carreau a changé l'histoire.
branche|Branche tordue|baton|0|0|#7a5a3a|#6a4a2c|1||INT:C||Elle vibre un peu. C'est peut-être le froid.
apprenti|Bâton d'apprenti|baton|1|1|#5a8cff|#6a4a2c|0||INT:B|mpRP:12|Gravé : « Ne pas viser les amis. »
lichen|Bâton de lichen|baton|2|2|#7affd4|#4a5a4a|1|poison|INT:B,SAG:C|k_gas:1,durP:15|Les spores aiment le silence.
sorciere|Bâton de la sorcière|baton|3|3|#b9e04a|#3a3a24|1|ombre|INT:A,SAG:C|k_echo:1|Elle le cherche encore.
aurore|Bâton d'aurore|baton|4|3|#bff4ff|#5a7a9a|2|glace|INT:A,SAG:C|k_frost:1,k_channel:1|Le Nord y danse.
soleil|Bâton du soleil mort|baton|5|3|#ffd86b|#8a5a2a|0|lumiere|INT:B,FOI:A|k_sun:1,healP:20|Il se couche à chaque sort.
volcan|Bâton volcanique|baton|6|4|#ff7a2a|#3a1f1a|2|feu|INT:S|k_meteor:1,k_firepool:1|Une montagne tenue en laisse.
neantb|Bâton de l'Œil clos|baton|7|5|#c04cff|#1a1024|1|neant|INT:S,SAG:C|k_over:1,k_hole:1,spP:12|Il ne dort pas.
sceptrebois|Sceptre de pèlerin|sceptre|1|1|#c9b48a|#8a6a3a|0|lumiere|FOI:B,FOR:D|healP:10|Poli par mille prières.
sceptreos|Sceptre d'os|sceptre|2|2|#d9d0b0|#6a5a4a|0|ombre|INT:C,SAG:B|sumP:20,k_raise:1|Il compte ses morts.
sceptreeau|Sceptre des marées|sceptre|3|3|#5ab0d9|#3a6a7a|0|eau|SAG:B,INT:B|k_soak:1,statP:20|La mer, en plus petit.
sceptreroi|Sceptre des Rois Morts|sceptre|5|4|#ffd86b|#2f8f9c|0|ombre|SAG:A,FOI:C|sumN:1,k_pack:1,sumP:20|Ils se lèvent encore pour lui.
sceptrefoi|Sceptre de l'Aube|sceptre|7|4|#fff0c0|#d9b45a|0|lumiere|FOI:S|k_aura:1,k_overheal:1|La dernière lumière de la Citadelle.
carnet|Carnet de notes|grimoire|1|0|#7a5a3a|#5a4028|0||INT:C,SAG:D||À moitié vide. L'autre moitié est fausse.
herbier|Herbier vénéneux|grimoire|2|2|#4a7a3a|#3a4a2a|0|poison|INT:B,alchimie:B|yield:30,dotP:20|Page 7 : ne pas lécher la page 7.
codexeau|Codex englouti|grimoire|3|2|#2f6a8f|#2a4a5a|0|eau|INT:B,SAG:B|k_soak:1|L'encre ondule.
runes|Tome des runes|grimoire|4|3|#5a7aa0|#8fb0d0|0|foudre|INT:A,SAG:C|k_reson:1,k_echo:1|Écrit dans une langue de tonnerre.
livremorts|Livre des morts|grimoire|5|4|#c9a24a|#2a1a24|0|ombre|INT:A,SAG:B|k_raise:1,k_link:1,sumP:25|Ton nom y figure. Rayé.
grimneant|Pages arrachées du Néant|grimoire|7|4|#4a2a7a|#120c1c|0|neant|INT:S|k_multi:1,k_voidk:1|Il manque la fin.
jumelles|Lames jumelles|double|1|1|#b4bcc8|#5a3a2a|0||DEX:B,FOR:E|asp:4|Personne ne sait laquelle est l'aînée.
crocsd|Crocs du loup blanc|double|4|3|#dff0fa|#8fa0b4|1|glace|DEX:A|k_dancer:1,k_frost:1|La meute chasse encore.
sablesd|Sœurs de sable|double|5|3|#e0b060|#a04a3a|1||DEX:A,CHA:C|k_goldhit:1,crit:8|Elles ne se disputent qu'une chose : l'or.
griffes|Griffes d'Ifrit|double|6|3|#ff6a2a|#2a1414|3|feu|DEX:A,INT:C|k_tfeu:1,k_storm:1|Portées, elles brûlent un peu les mains.
eclipse|Éclipse et Lueur|double|7|5|#e8dcff|#3a2a5a|4|lumiere|DEX:S,FOI:B|k_cycle:1,k_storm:1,k_moon:1|L'une éclaire ce que l'autre tue.
`.trim().split('\n').map(l=>{const[id,n,fam,t,r,m,h,v,el,sc,fx,lore]=l.split('|');return{id,n,slot:'arme',fam,t:+t,r:+r,m,h,v:+v,el:el||null,sc:Object.fromEntries(sc.split(',').map(s=>s.split(':'))),fx:pfx(fx),lore}});
function pfx(s){return s?Object.fromEntries(s.split(',').map(a=>{const[k,v]=a.split(':');return[k,+v]})):{}}
const SHIELDS=`
planche|Bouclier de planches|0|0|#8a6a44|#5a4a3a|1||
rondache|Rondache de milice|1|0|#8f949f|#c9a24a|1||blockC:-5
valeb|Écu de Valebrume|1|1|#a3adbd|#d9b45a|0||def:6
garrickb|Écu du Déchu|1|3|#4a4e5e|#8f2731|4|ombre|k_counter:1,parryW:15
ecorce|Écorce vivante|2|2|#7a5a3a|#7fae5a|5|terre|hpR:2,k_bastion:1
lune|Lune de mousse|2|1|#4f7a5a|#c7d66a|1||res_poison:20
carap|Carapace de crapaud|3|2|#6e7a3a|#b9e04a|5|poison|k_toxicb:1
porte|Porte de temple|3|2|#6a6a52|#c9a24a|2||poise:25,block:15
glacier|Pavois du glacier|4|3|#a8d0ec|#eef8ff|2|glace|k_frost:1,block:12
silence|Mur du Silence|4|2|#66738a|#c4d4e4|2||poise:30,k_fortress:1
scarabee|Scarabée d'or|5|3|#d6a63c|#2f8f9c|3||goldP:25,k_absorb:1
soleilb|Disque solaire|5|4|#ffd86b|#fff0b8|1|lumiere|k_hparry:1,k_reflect:1
demonb|Gueule démoniaque|6|3|#7a2028|#ff8a3c|4|feu|thorns:30,k_rage:1
ecaille|Écaille d'Ignaroth|6|4|#b5522d|#f0b04a|3|feu|res_feu:40,k_pwave:1,k_tfeu:1
citadelle|Rempart de la Citadelle|7|3|#8a86a8|#d9b45a|0||k_aegis:1,def:20
miroir|Miroir du vide|7|4|#4a3a78|#c08aff|3|neant|k_reflect:1,k_absorb:1,mpR:2
couronneb|Dernier Rempart d'Aldren|7|5|#d9b45a|#4a2168|4|lumiere|k_last:1,k_pwave:1,defP:10
oubli|Visage du Dieu Oublié|8|6|#e8dcc4|#c9a24a|3|neant|k_reflect:1,k_mshield:1,resA:15,k_aegis:1
`.trim().split('\n').map(l=>{const[id,n,t,r,m,tt,v,el,fx]=l.split('|');return{id:'b_'+id,n,slot:'bouclier',t:+t,r:+r,m,tr:tt,v:+v,el:el||null,fx:pfx(fx)}});
/* ensembles : t région, r rareté, w poids, mods par pièce, bonus 2/4/6 pièces */
const SETS={
  vagabond:{t:0,r:0,w:.5,p:{st:3},b:{2:{spd:3},4:{stRP:15},6:{dodgeC:-15,k_magnet:1}}},ecuyer:{t:0,r:0,w:.8,p:{hp:5},b:{2:{def:6},4:{parryW:15},6:{atkP:10}}},arcaniste:{t:0,r:0,w:.5,p:{mp:5},b:{2:{mpRP:10},4:{spP:10},6:{cdr:10}}},civil:{t:1,r:1,w:.4,p:{goldP:3},b:{2:{goldP:10},4:{lootP:12},6:{CHA:8}}},
  chevalier:{t:1,r:1,w:1.25,p:{hp:8,poise:3},b:{2:{def:12},4:{block:12},6:{k_pwave:1,atkP:8}}},bandit:{t:1,r:1,w:.75,p:{crit:1},b:{2:{asp:4},4:{bld:8},6:{k_goldhit:1,critD:20}}},chasseur:{t:2,r:1,w:.75,p:{rangedP:2},b:{2:{rangedP:10},4:{crit:6},6:{k_pierce:1,spd:5}}},
  sylvestre:{t:2,r:2,w:.7,p:{hpR:.3},b:{2:{res_poison:25},4:{hpR:2},6:{k_bastion:1,el_terre:20}}},sorcier:{t:2,r:2,w:.45,p:{spP:2},b:{2:{mpP:10},4:{el_ombre:15},6:{k_echo:1}}},marais:{t:3,r:2,w:1,p:{res_poison:4},b:{2:{el_poison:12},4:{k_toxicb:1},6:{k_gas:1,dotP:30}}},alchimiste:{t:3,r:2,w:.6,p:{potP:3},b:{2:{bombP:20},4:{oilP:50},6:{k_bombx:1,k_potrage:1}}},
  glace:{t:4,r:3,w:1.25,p:{res_glace:4,def:3},b:{2:{el_glace:15},4:{k_frost:1},6:{k_shatter:1,k_fracture:1}}},noir:{t:4,r:3,w:1.45,p:{poise:5,heavyP:2},b:{2:{poise:20},4:{heavyP:18},6:{k_bull:1,k_lowfury:1}}},desert:{t:5,r:3,w:.8,p:{lootP:2,mp:5},b:{2:{CHA:6},4:{sumP:20},6:{k_sun:1,k_raise:1}}},assassin:{t:5,r:3,w:.65,p:{crit:1.5,asp:.6},b:{2:{backP:20},4:{k_perf:1},6:{k_ghost:1,k_riposte:1}}},
  necro:{t:5,r:3,w:.5,p:{sumP:3,mp:6},b:{2:{sumP:20},4:{sumN:1},6:{k_raise:1,k_mboom:1}}},demon:{t:6,r:4,w:1.3,p:{atkP:2,res_feu:4},b:{2:{el_feu:18},4:{ls:4},6:{k_curse:1,k_igboom:1}}},dragon:{t:6,r:4,w:1.2,p:{hpP:1.2,res_feu:4},b:{2:{hpP:8},4:{allP:8},6:{k_tfeu:1,k_firepool:1,k_titan:1}}},
  sacre:{t:7,r:4,w:1.15,p:{healP:3,hp:14},b:{2:{el_lumiere:20},4:{k_overheal:1},6:{k_smite:1,k_aura:1}}},royal:{t:7,r:4,w:1.15,p:{allP:1,def:4},b:{2:{allP:6},4:{resA:15},6:{k_bossp:1,VIT:8,FOR:8,INT:8}}},abyssal:{t:8,r:5,w:1.2,p:{allP:1.5,mpP:1},b:{2:{el_neant:20},4:{k_hole:1},6:{k_voidk:1,ls:5,allP:10}}}};
const NOUN={plate:{tete:'Heaume',torse:'Cuirasse',epaules:'Spallières',mains:'Gantelets',ceinture:'Ceinturon',jambes:'Cuissardes',pieds:'Solerets',cape:'Cape'},cloth:{tete:'Coiffe',torse:'Robe',epaules:'Mantelet',mains:'Mitaines',ceinture:'Cordelière',jambes:'Braies',pieds:'Souliers',cape:'Manteau'},leather:{tete:'Capuche',torse:'Pourpoint',epaules:'Épaulières',mains:'Gants',ceinture:'Baudrier',jambes:'Jambières',pieds:'Bottes',cape:'Pèlerine'}};
const SLD={tete:.17,torse:.32,epaules:.11,mains:.09,ceinture:.06,jambes:.17,pieds:.1,cape:.05};
const ARMORS=[];for(const s in SETS){const S=SETS[s],y=STY[s],nn=NOUN[y.b==='plate'?'plate':y.b==='robe'||y.b==='tunic'?'cloth':'leather'];for(const sl of ARMSL)ARMORS.push({id:'a_'+s+'_'+sl,n:nn[sl]+' '+y.n,slot:sl,t:S.t,r:S.r,st:s,w:S.w,fx:{...S.p},set:s})}
/* pièces uniques, hors ensembles */
`traqueur|Bottes du traqueur de braises|pieds|dragon|6|4|k_tfeu:1,spd:6
givrepas|Pas-de-Givre|pieds|glace|4|3|k_tglace:1,spd:4
orage|Bottes de l'orage|pieds|royal|5|4|k_tfoudre:1,asp:5,el_foudre:12
capeorage|Cape du Chevalier de l'Orage|cape|royal|7|5|k_tfoudre:1,k_chain:1,k_wetaoe:1,el_foudre:20
capebrume|Cape de brume|cape|assassin|2|3|dodgeI:35,k_ghost:1
capecendre|Linceul de Cendre|cape|noir|3|4|k_phoenix:1,resA:8
couronne|Couronne d'épines|tete|royal|6|4|k_curse:1,thorns:25,crit:6
masque|Masque du Sans Visage|tete|necro|0|3|k_shadowstrike:1,res_ombre:20
heaumeis|Heaume d'Isolde|tete|chevalier|7|5|k_last:1,k_counter:1,hpP:8
gantsgeant|Poings du géant|mains|glace|4|3|poiseD:30,heavyP:15,k_twohand:1
gantsvoleur|Doigts de Corvin|mains|bandit|2|3|lootP:20,goldP:25,k_goldhit:1
ceinttitan|Ceinture du titan|ceinture|noir|4|3|k_titan:1,poise:25,hpP:6
ceintalch|Ceinture aux douze fioles|ceinture|alchimiste|3|3|fl:2,bombP:20,k_quick:1
robeval|Robe des étoiles mortes|torse|sorcier|7|5|k_arch:1,spP:18,mpP:15
plastronv|Plastron vivant|torse|sylvestre|2|3|k_living:1,hpR:3,thorns:15
harnais|Harnais du berserker|torse|demon|6|4|k_rage:1,k_lowfury:1,k_rally:1
diademe|Diadème de l'Œil|tete|arcaniste|5|4|k_spellcrit:1,k_echo:1,crit:6`.split('\n').forEach(l=>{const[id,n,slot,st,t,r,fx]=l.split('|');ARMORS.push({id:'u_'+id,n,slot,st,t:+t,r:+r,w:.8,fx:pfx(fx),uniq:1})});
const JEWELS=`
an|cuivre|Anneau de cuivre|0|0|hp:8
an|vigueur|Anneau de vigueur|1|1|hpP:5
an|loupa|Anneau du loup|1|1|asp:4,spd:3
an|erudit|Anneau de l'érudit|1|1|mpP:8
an|ours|Anneau de l'ours|1|2|FOR:4,poise:8
an|chat|Anneau du chat noir|2|2|CHA:6,crit:4
an|racines|Anneau de racines|2|2|hpR:2,res_terre:15
an|vampire|Anneau vampirique|3|3|ls:4,k_second:1
an|sangsue|Anneau-sangsue|3|2|moh:2,mok:4
an|debord|Anneau de la coupe pleine|3|3|k_overheal:1,healP:15
an|gel|Anneau du premier gel|4|2|el_glace:14,res_glace:15
an|echoa|Anneau d'écho|4|3|k_echo:1,cdr:5
an|pharao|Sceau du pharaon|5|3|sumP:20,undP:15
an|scorpion|Anneau du scorpion|5|2|el_poison:14,statP:15
an|duel|Anneau du duelliste|5|3|k_riposte:1,critD:20
an|braisea|Anneau de braise|6|3|el_feu:16,k_igboom:1
an|berserk|Anneau du berserker|6|3|k_lowfury:1,atkP:8
an|tonnerre|Anneau du tonnerre|6|4|el_foudre:18,k_thunder:1
an|roi|Chevalière d'Aldren|7|4|allP:8,k_bossp:1
an|nuit|Anneau de minuit|7|4|k_moon:1,el_ombre:16
an|void|Anneau du puits sans fond|7|4|k_well:1,el_neant:15
an|promesse|La Promesse|7|5|k_last:1,hpP:10,allP:5
an|marteauan|Anneau du forgeron|2|2|atkP:5,forgeC:-10
an|jumeau|Anneau jumeau|4|3|k_double:1,potP:20
an|gardien|Anneau du gardien|2|2|blockC:-15,block:8
an|pretre|Anneau du pèlerin|3|2|FOI:5,healP:12
an|lynx|Anneau du lynx|5|3|DEX:6,backP:15
an|mage|Anneau des sept sceaux|6|4|INT:8,k_multi:1
am|bois|Pendentif de bois|0|0|st:8
am|dent|Collier de crocs|1|1|crit:4
am|phare|Médaillon de Valebrume|1|2|xpP:8,hp:15
am|foret|Goutte de sève|2|2|k_medit:1,SAG:4
am|toile|Amulette arachnéenne|2|2|statP:20,res_poison:20
am|fiolea|Fiole-pendentif|3|2|fl:1,potP:15
am|manaam|Amulette du bouclier d'âme|4|4|k_mshield:1,mpP:15
am|coeurg|Cœur gelé|4|3|k_shatter:1,res_glace:25,VIT:5
am|ankh|Ankh d'or|5|3|k_second:1,hpR:3
am|oeil|Œil d'Azhar|5|4|k_judge:1,k_raise:1,SAG:8
am|coeurf|Cœur de forge|6|3|k_sparks:1,k_soulf:1
am|croixn|Croix noircie|6|4|k_rally:1,ls:3
am|soleilam|Soleil captif|7|4|k_sun:1,k_aura:1,FOI:8
am|neantam|Larme de Vael'Thar|8|6|k_hole:1,k_arch:1,allP:12
am|couronneam|Éclat de couronne|7|5|k_avatar:1,VIT:6,FOI:6
am|isolde|Médaille d'Isolde|4|4|k_counter:1,k_hparry:1,DEF:8
ac|pierre|Pierre à aiguiser|1|1|atkP:4
ac|carquois|Carquois ciré|1|1|rangedP:10
ac|trefle|Trèfle séché|1|1|CHA:4
ac|gourde|Gourde sans fond|2|2|st:20,stRP:12
ac|poupee|Poupée d'osier|2|3|k_sac:1,sumHP:25
ac|lanterne|Lanterne à lucioles|2|2|lootP:15,mpR:1
ac|alambic|Alambic de poche|3|3|k_catal:1,bombP:15
ac|sangle|Sangle du porteur|3|2|weight:30,poise:10
ac|cornes|Cor des Silences|4|3|k_summonwolf:1,sumP:15
ac|sablier|Sablier fêlé|5|4|cdr:12,k_perf:1
ac|scarab|Scarabée porte-chance|5|3|CHA:10,goldP:20
ac|charbon|Charbon éternel|6|3|k_firepool:1,el_feu:12
ac|aimant|Aimant d'âmes|4|2|k_magnet:1,xpP:6
ac|prisme|Prisme élémentaire|6|4|k_prism:1,reactP:30
ac|dague|Dague cachée|5|3|k_venomstep:1,bld:8
ac|larmes|Larmes de saule|3|2|cdr:6,SAG:4
ac|sceau|Sceau brisé|7|4|k_execute:1,bossP:15
ac|masquea|Demi-masque d'ivoire|7|4|k_ghost:1,crit:8
`.trim().split('\n').map(l=>{const[k,id,n,t,r,fx]=l.split('|');return{id:k+'_'+id,n,slot:{an:'anneau',am:'amulette',ac:'acc'}[k],t:+t,r:+r,fx:pfx(fx)}});
/* matériaux. p : v vie, m mana, e endurance, f force, t toxique, u purifiant, + élément */
const MATS={};
`fer|Minerai de fer|1|o|f1|#a08a78
argent|Argent natif|2|o|u1|#c9d4dc
tourbe|Fer des marais|3|o|t1|#7a6a4a
mithril|Mithril brut|4|o|m1|#8fd0ff
or|Or des rois|5|o|u1,f1|#ffd76a
obsid|Obsidienne vive|6|o|feu1|#6a3a4a
astral|Acier astral|7|o|neant1|#c08aff
marguerite|Achillée des plaines|1|h|v2|#f4f0e6
menthe|Menthe d'eau|1|h|m2|#8affc0
gentiane|Gentiane jaune|1|h|e2|#ffe06a
luciole|Champignon luciole|2|h|m2,u1|#5affd0
mandragore|Mandragore|2|h|f2|#a57a4a
belladone|Belladone|2|h|t2|#8a4ac4
nenuphar|Cœur de nénuphar|3|h|v2,eau1|#f4c0d8
fielgaz|Mousse à gaz|3|h|t2,terre1|#b9d44a
edelweiss|Edelweiss|4|h|v3|#ffffff
lichen|Lichen de givre|4|h|glace2|#bfeaff
aloes|Aloès des tombeaux|5|h|v2,u2|#6fc49a
scarabf|Fleur-scarabée|5|h|e2,f1|#2fa09c
ignis|Pavot d'ignis|6|h|feu2|#ff7a4a
soufre|Soufre cristallin|6|h|feu1,t2|#ffe45c
lunaria|Lunaria|7|h|m3|#d4c4ff
nocturne|Rose nocturne|7|h|ombre2|#6a4a9a
croc|Croc de loup|1|m|f2|#efe6cc
peau|Peau tannée|1|m|e1|#a57a4a
os|Os blanchi|1|m|terre1|#ddd4ba
gelee|Gelée translucide|1|m|v1,eau1|#6fc45a
soie|Soie d'araignée|2|m|e2|#e8e4f0
venin|Glande à venin|2|m|t2|#9ae03c
seve|Sève ancienne|2|m|v2,terre1|#d9a24a
essence|Essence spectrale|2|m|m2,ombre1|#a8c8ff
bile|Bile de crapaud|3|m|t2,eau1|#a8b04a
oeil|Œil parasite|3|m|m1,t1|#f4ece0
ecailles|Écaille luisante|3|m|e1,eau1|#5ab0c4
fourrure|Fourrure blanche|4|m|e2,glace1|#eef4fa
coeurglace|Noyau de glace|4|m|glace2,m1|#9fe6ff
cornes|Corne de troll|4|m|f3|#c9b48a
dard|Dard de scorpion|5|m|t3|#c98a3a
bandelette|Bandelette bénie|5|m|u2|#e6d9b4
sable|Sable de tonnerre|5|m|foudre2|#ffe45c
cornedem|Corne démoniaque|6|m|f2,feu1|#8f2a2a
noyau|Noyau de magma|6|m|feu2,f1|#ff8a2a
cendrev|Cendre vive|6|m|e2,feu1|#8a7a7a
plume|Plume d'ange déchu|7|m|lumiere2|#f4f0ff
fragvide|Fragment du vide|7|m|neant2|#b05cff
galvanite|Galvanite|4|m|foudre2,f1|#fff08a
b_masque|Éclat de masque blanc|0|b|ombre2,u1|#efe6da
b_garrick|Blason fendu de Garrick|1|b|f3,ombre1|#8f96a8
b_sylvara|Cœur de Sylvara|2|b|v4,terre2|#a8f07a
b_morghul|Estomac de Morghul|3|b|t4,v2|#c4d04a
b_tharok|Éclat de Tharok|4|b|glace3,f3|#bfeeff
b_azhar|Souffle d'Azhar|5|b|ombre3,m3|#ffd86b
b_ignaroth|Sang d'Ignaroth|6|b|feu3,f3|#ff5a2a
b_aldren|Larme d'Aldren|7|b|lumiere2,v3,m3|#ffe7a8
b_vael|Ichor divin|8|b|neant3,v4,m4|#d9b4ff
poussiere|Poussière d'enchantement|2|x|m1|#c98aff
eclatr|Éclat runique|3|x|m1|#8ad0ff
trans1|Quintessence|5|x|v2,m2,f2|#ffffff`.split('\n').forEach(l=>{const[id,n,t,k,p,c]=l.split('|');const q={};for(const a of p.split(',')){const m=a.match(/^([a-z]+)(\d)$/);q[m[1]]=+m[2]}MATS[id]={id,n,t:+t,k,p:q,c}});
/* consommables. fx=buff ou action */
const CONS={
  p_soin:{n:'Potion de soin',c:'#e0404a',use:'heal',v:.35},p_mana:{n:'Potion de mana',c:'#4a7aff',use:'mana',v:.5},p_end:{n:'Tonique d\'endurance',c:'#9ad04a',use:'buff',d:60,m:{stRP:60,st:20}},p_regen:{n:'Baume de régénération',c:'#ff8aa0',use:'buff',d:45,m:{hpR:5}},
  e_force:{n:'Élixir du géant',c:'#d97a2a',use:'elix',d:180,m:{atkP:20,poise:20}},e_arcane:{n:'Élixir arcanique',c:'#7a5cff',use:'elix',d:180,m:{spP:22,mpRP:30}},e_celer:{n:'Élixir de célérité',c:'#ffe45c',use:'elix',d:150,m:{asp:14,spd:10}},e_chance:{n:'Élixir de bonne fortune',c:'#c98aff',use:'elix',d:240,m:{lootP:35,CHA:10,goldP:30}},e_pierre:{n:'Élixir de pierre',c:'#a0988a',use:'elix',d:180,m:{defP:30,resA:10}},e_bete:{n:'Élixir de la bête',c:'#8a2a3a',use:'elix',d:60,m:{atkP:35,asp:18,ls:6,spP:-40}},e_immo:{n:'Élixir d\'immortalité',c:'#fff0b0',use:'elix',d:300,m:{k_last:1,hpR:6}},
  antidote:{n:'Antidote',c:'#8affc0',use:'cure'},boue:{n:'Mixture instable',c:'#6a6a4a',use:'bomb',el:'terre',d:.8},corne:{n:'Corne de rappel',c:'#d9c49a',use:'recall'},larme:{n:'Larme d\'oubli',c:'#a8d8ff',use:'respec'},mbombe:{n:'Couteau de lancer',c:'#cfd6e0',use:'bomb',el:'phys',d:1,knife:1},encens:{n:'Encens de Cendre',c:'#b0a0a0',use:'buff',d:300,m:{xpP:20}},
};
for(const e of ['feu','glace','foudre','eau','terre','poison','lumiere','ombre','neant']){CONS['b_'+e]={n:{feu:'Bombe incendiaire',glace:'Bombe de givre',foudre:'Bombe galvanique',eau:'Outre d\'orage',terre:'Bombe à éclats',poison:'Bombe toxique',lumiere:'Fiole d\'aube',ombre:'Fumigène d\'ombre',neant:'Singularité en bouteille'}[e],c:ELC[e],use:'bomb',el:e,d:2.4};
  CONS['h_'+e]={n:'Huile '+{feu:'de feu',glace:'de givre',foudre:'électrique',eau:'des marées',terre:'de roche',poison:'venimeuse',lumiere:'bénite',ombre:'d\'ombre',neant:'du vide'}[e],c:ELC[e],use:'oil',el:e,d:90};CONS['r_'+e]={n:'Philtre anti-'+ELN[e].toLowerCase(),c:ELC[e],use:'elix',d:240,m:{['res_'+e]:45},res:1}}
const consDesc=(c,q=1)=>{const k=1+(q-1)*.25,t=c.m?Object.entries(c.m).map(([a,b])=>modText(a,a[0]==='k'?b:Math.round(b*k))).join(' · '):'';switch(c.use){case'heal':return`Rend ${Math.round(c.v*k*100)} % des PV.`;case'mana':return`Rend ${Math.round(c.v*k*100)} % du mana.`;case'buff':case'elix':return t+` (${Math.round(c.d*k)} s)`;case'bomb':return`Projectile explosif : dégâts ${ELN[c.el].toLowerCase()} de zone (×${(c.d*k).toFixed(1)}).`;case'oil':return`Enduit l'arme : dégâts ${ELN[c.el].toLowerCase()} et altération pendant ${c.d} s.`;case'cure':return'Retire toutes les altérations.';case'recall':return'Retourne au dernier sanctuaire.';case'respec':return'Réattribue caractéristiques et talents.'}return''};
/* alchimie : la somme des propriétés décide du résultat, du plus spécifique au plus simple */
const RECIPES=[['e_immo',p=>p.v>=4&&p.m>=3&&p.boss&&p.fl('k_immo'),'Vie 4 · Mana 3 · ingrédient de boss · talent requis'],['e_bete',p=>p.boss&&p.f>=3&&p.t>=2,'Force 3 · Toxique 2 · ingrédient de boss'],['b_',p=>p.elq>=2&&p.t>=2,'Élément 2 · Toxique 2'],['h_',p=>p.elq>=2&&p.f>=2,'Élément 2 · Force 2'],['r_',p=>p.elq>=2&&p.v>=2,'Élément 2 · Vie 2'],['e_force',p=>p.f>=3&&p.v>=2,'Force 3 · Vie 2'],['e_pierre',p=>p.u>=2&&p.f>=2,'Pureté 2 · Force 2'],['e_chance',p=>p.u>=2&&p.m>=2,'Pureté 2 · Mana 2'],['e_arcane',p=>p.m>=2&&p.f>=2,'Mana 2 · Force 2'],['e_celer',p=>p.e>=2&&p.f>=2,'Endurance 2 · Force 2'],['p_regen',p=>p.v>=2&&p.e>=2,'Vie 2 · Endurance 2'],['antidote',p=>p.u>=3,'Pureté 3'],['p_soin',p=>p.v>=3,'Vie 3'],['p_mana',p=>p.m>=3,'Mana 3'],['p_end',p=>p.e>=3,'Endurance 3'],['h_poison',p=>p.t>=3,'Toxique 3']];
const PROPN={v:'Vie',m:'Mana',e:'Endurance',f:'Force',t:'Toxique',u:'Pureté'};
/* runes à enchâsser : 3 rangs */
const RUNES={ru_for:['Rune d\'Ur','Force',{FOR:3},'#d9742f'],ru_dex:['Rune de Sol','Dextérité',{DEX:3},'#7ab648'],ru_int:['Rune d\'Ansuz','Intelligence',{INT:3},'#5a8cff'],ru_vit:['Rune de Berk','Vie',{hpP:3},'#d9483b'],ru_sag:['Rune de Lagu','Mana',{mpP:4,mpR:.4},'#4ac4c4'],ru_foi:['Rune de Dag','Foi',{FOI:3},'#ffe07a'],ru_crit:['Rune de Tyr','Critique',{crit:2.5,critD:5},'#ff6a6a'],ru_asp:['Rune de Raido','Vitesse',{asp:3},'#ffe45c'],ru_ls:['Rune de Naud','Sang',{ls:1.2},'#b0304a'],ru_def:['Rune d\'Algiz','Garde',{defP:5,poise:4},'#8f9ab0'],ru_feu:['Rune de Kenaz','Feu',{el_feu:7,res_feu:5},'#ff7a2a'],ru_glace:['Rune d\'Isa','Glace',{el_glace:7,res_glace:5},'#8fe4ff'],ru_foudre:['Rune de Thor','Foudre',{el_foudre:7,res_foudre:5},'#ffe45c'],ru_neant:['Rune vide','Néant',{el_neant:7,el_ombre:7},'#b05cff'],ru_cha:['Rune de Perth','Chance',{CHA:4,lootP:5},'#c98aff']};
const AFFIX=[['robuste','hp',12,1.6],['du sage','mp',8,.7],['du fil','atkP',3,.12],['arcanique','spP',3,.13],['du lynx','crit',1.5,.05],['du supplice','critD',5,.22],['preste','asp',1.5,.05],['du voyageur','spd',1.5,.03],['de garde','def',4,.5],['du chêne','poise',4,.2],['vampirique','ls',.8,.025],['du puits','mpR',.3,.02],['du fortuné','lootP',4,.12],['de l\'avare','goldP',6,.15],['du titan','poiseD',5,.18],['du bourreau','execP',5,.16],['des braises','el_feu',4,.14],['du givre','el_glace',4,.14],['de l\'orage','el_foudre',4,.14],['putride','el_poison',4,.14],['de l\'aube','el_lumiere',4,.14],['des ténèbres','el_ombre',4,.14],['du vide','el_neant',4,.14],['du rempart','resA',2,.09],['du taureau','heavyP',4,.13],['de l\'aigle','rangedP',4,.13],['du meneur','sumP',5,.18],['de hâte','cdr',1.5,.06],['de vie','hpR',.4,.03],['du colosse','FOR',1,.07],['du danseur','DEX',1,.07],['de l\'oracle','INT',1,.07],['du moine','SAG',1,.07],['du pèlerin','FOI',1,.07],['du bœuf','VIT',1,.07]];
const DYES={d_rouge:['Garance','#b02a34'],d_bleu:['Guède','#2f4f9c'],d_vert:['Vert de Sylvara','#3f8a4a'],d_noir:['Noir de fumée','#1c1a22'],d_blanc:['Blanc de Tharok','#eaf0f6'],d_or:['Or d\'Azhar','#e0b040'],d_violet:['Pourpre royale','#6a2f9c'],d_orange:['Braise d\'Ignaroth','#e0642a'],d_cyan:['Lueur des profondeurs','#3fc4c4'],d_rose:['Rose de Valebrume','#d9708f'],d_neant:['Encre du Néant','#3a1a6a']};
/* index général */
const BASE={};for(const w of WEAPONS)BASE[w.id='w_'+w.id]=w;for(const x of[...SHIELDS,...ARMORS,...JEWELS])BASE[x.id]=x;
const slotKind=s=>s==='arme2'?'arme':s.startsWith('anneau')?'anneau':s.startsWith('acc')?'acc':s;
let _uid=Date.now()%1e9;
function mkItem(b,il,r,o={}){const B=BASE[b];if(!B){console.warn('objet inconnu',b);return null}r=Math.max(B.r,r??B.r);const it={u:(++_uid).toString(36)+irnd(0,1295).toString(36),b,il:clamp(Math.round(il),1,112),r,up:0,af:[],sk:[]};const n=[0,1,2,3,4,5,6][r]-(B.r>=3?1:0),pool=AFFIX.slice();for(let i=0;i<n;i++){const a=pool.splice(irnd(0,pool.length-1),1)[0];it.af.push([a[1],+((a[2]+a[3]*it.il)*rnd(.8,1.15)*(B.slot==='arme'||B.slot==='torse'?1:.7)).toFixed(1),a[0]])}
  const ns=r>=5?3:r>=3?2:r>=1&&chance(.5+r*.2)?1:0;it.ns=['anneau','amulette','acc','ceinture','cape'].includes(B.slot)?0:ns;return Object.assign(it,o)}
const itemName=it=>{const B=BASE[it.b],a=!B.uniq&&B.r<3&&it.af[0]?' '+it.af[0][2]:'';return B.n+a+(it.up?' +'+it.up:'')};
