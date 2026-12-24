'use strict';
/* livre2b.js — Livre II : armes, armures et bijoux des cinq régions, paliers d'objets jusqu'au niveau 100 */
/* palier d'un niveau : 0 à 7 pour le Livre I, 9 à 13 pour le Livre II (8 est réservé au Néant) */
const TMAX=13,tierOf=lv=>lv<58?clamp(Math.floor((lv+3)/7.2)+(lv<8?1:0),0,7):clamp(9+Math.floor((lv-58)/8),9,TMAX),tierPrev=t=>t===9?7:t-1,matTier=lv=>lv<58?clamp(Math.floor(lv/7.2)+1,1,7):tierOf(lv),tierLv=t=>t<9?[t*6,t*7+8]:[58+(t-9)*8,58+(t-9)*8+14];
/* ---- armes de région : une par famille et par terre. id|nom|famille|forme|r|effets|mot ---- */
{const REG={
 corail:{t:9,m:['#6ab8b0','#4a9a9a','#a0d8c8'],h:'#1f3a4c',el:'eau',s:'SAG:D',l:`
epee|Lame de ressac|2|k_soak:1,statP:15|Elle revient toujours.
espadon|Mât brisé|2|poiseD:25,atkP:10|Un navire entier derrière chaque coup.
dague|Ouvre-huître|3|k_venomstep:1,crit:8|On y trouve rarement une perle.
hache|Hache d'abordage|2|bld:20,k_rally:1|Manche court, vie pareille.
marteau|Tête de baleine|3|k_quake:1,poiseD:20|Elle a gardé l'air surpris.
lance|Gaffe du passeur|2|k_pierce:1,atkP:10|Pour ramener les gens. Ou non.
hallebarde|Trident du port|3|k_wide:1,aoeP:15|Trois pointes, une seule opinion.
arc|Arc en fanon|2|k_multi:1,rangedP:12|Il claque comme une voile.
arbalete|Harpon à ressort|3|poiseD:25,rangedP:15|Prévu pour plus gros que toi.
baton|Bois flotté|2|k_echo:1,mpP:10|Il a vu des pays qui n'existent plus.
sceptre|Corne de brume|3|sumP:25,k_link:1|Quelque chose répond, au large.
grimoire|Journal de bord|2|cdr:12,mpRP:15|La dernière page est mouillée.
double|Crochets jumeaux|3|k_dancer:1,bld:12|Le capitaine avait deux mains en moins.`},
 verrev:{t:10,m:['#ffd8a0','#ffb87a','#ffe8c8'],h:'#7a3f2c',el:'feu',s:'INT:D',l:`
epee|Vitrail|2|k_wide:1,crit:6|Le saint dessus n'approuve pas.
espadon|Pan de cathédrale|3|k_triple:1,atkP:10|La lumière passe. Le reste, non.
dague|Tesson|2|bld:18,crit:8|Rien de plus simple. Rien de pire.
hache|Fend-Braise|3|k_igboom:1,heavyP:15|Encore chaude du four.
marteau|Canne du Maître|3|k_firepool:1,poiseD:20|Il soufflait dedans. Il frappait avec.
lance|Coulée|2|k_pierce:1,statP:20|Une goutte de verre longue de six pieds.
hallebarde|Faux de cendre|2|k_rage:1,bld:12|Moissonne ce qui a déjà brûlé.
arc|Arc de braise-neuve|3|k_igboom:1,rangedP:12|Une plume de phénix par trait.
arbalete|Lance-escarbilles|2|aoeP:20,statP:20|Bruyante et contente.
baton|Tisonnier|3|k_firepool:1,spP:12|Le feu écoute quand il parle.
sceptre|Lampe sans huile|2|k_aura:1,healP:15|Elle brûle ce que tu lui racontes.
grimoire|Livre en feu|3|k_over:1,spP:10|Lis vite.
double|Les Miroitantes|3|k_cycle:1,k_storm:1|Quatre lames, dont deux vraies.`},
 fulgur:{t:11,m:['#b0ccff','#8ab0f0','#dce8ff'],h:'#2c3868',el:'foudre',s:'DEX:D',l:`
epee|Paratonnerre|2|k_thunder:1,crit:6|Il attire ce qu'il repousse.
espadon|Colonne d'air|3|k_quake:1,k_chain:1|Le ciel a une colonne vertébrale.
dague|Étincelle|2|k_dancer:1,asp:8|Toute petite. Comme le début d'un incendie.
hache|Mord-Nuée|3|k_fracture:1,atkP:12|Manche en os de drac.
marteau|Gros temps|3|k_colossus:1,poiseD:25|Prévision : averse de casques.
lance|Hampe de foudre|3|k_tfoudre:1,k_pierce:1|Tiens-la par le bon bout.
hallebarde|Girouette|2|k_wide:1,spd:6|Elle montre d'où vient la mort.
arc|Arc des hauteurs|3|k_chain:1,rangedP:15|Bandé avec une corde d'orage.
arbalete|Bobine|2|k_thunder:1,poiseD:20|Volta l'a signée. Volta s'est excusée.
baton|Perche à orages|3|k_chain:1,spP:12|À ne pas lever. Sauf si.
sceptre|Main du tonnerre|2|k_smite:1,healP:15|Une bénédiction très forte. En volume.
grimoire|Traité de l'éclair|3|k_reson:1,cdr:10|Lisible seulement une seconde sur dix.
double|Coup sur coup|3|k_storm:1,asp:6|L'éclair, puis le tonnerre.`},
 argentl:{t:12,m:['#dcc8ff','#b89af0','#f0e4ff'],h:'#3c2c60',el:'ombre',s:'CHA:D',l:`
epee|Rayon de lune|3|k_moon:1,crit:8|Elle ne coupe bien que la nuit. Il fait toujours nuit.
espadon|Grande aiguille|3|k_lowfury:1,k_triple:1|Elle marquait les heures. Elle les achève.
dague|Minute|2|k_execute:1,backP:20|Il n'en faut pas plus.
hache|Serpe de minuit|2|bld:20,ls:3|Pour les fleurs et pour les cous.
marteau|Balancier|3|k_quake:1,poiseD:30|Un coup à droite, un coup à gauche.
lance|Épingle à songes|2|k_pierce:1,k_shadowstrike:1|On y pique ceux qu'on veut garder.
hallebarde|Croissant|3|k_moon:1,aoeP:15|Pleine lune : interdit de sortir.
arc|Arc de soie|3|k_ghost:1,rangedP:15|Silencieux comme une phalène qui a raison.
arbalete|Mécanique douce|2|crit:12,critD:20|Dix-sept rouages, un seul regret.
baton|Bâton du veilleur|3|k_arch:1,spP:12|Il s'éteint quand tu dors. Ne dors pas.
sceptre|Hochet lunaire|2|sumP:25,k_pack:1|Quelque chose rit dans le noir.
grimoire|Contes de minuit|3|k_echo:1,k_multi:1|Aucun ne finit bien, mais ils finissent.
double|Paupières|3|k_bleedheal:1,k_ghost:1|Elles se ferment. Toi aussi.`},
 orp:{t:13,m:['#ffe6a0','#f0c860','#fff4d0'],h:'#6a4c1c',el:'lumiere',s:'FOI:C',l:`
epee|Première épée|3|k_smite:1,k_bossp:1|Avant elle, on se disputait à la main.
espadon|Poids du serment|3|k_colossus:1,k_lowfury:1|Un serment par livre d'acier.
dague|Coupe-ficelle|3|k_execute:1,crit:10|Elle a coupé la première promesse.
hache|Hache des bornes|3|k_quake:1,atkP:12|Elle disait où finissait un royaume.
marteau|Maillet du juge|3|k_judge:1,k_pwave:1|Affaire classée.
lance|Sceptre de guerre|3|k_pierce:1,k_riposte:1|Pour les rois qui sortent encore.
hallebarde|Garde du seuil|3|k_fortress:1,block:15|Personne n'est passé. Personne n'a essayé.
arc|Arc du témoin|3|k_multi:1,crit:8|Il voit la fin avant la flèche.
arbalete|Mise en demeure|3|bossP:20,poiseD:25|Dernier avis.
baton|Bâton du héraut|3|k_channel:1,spP:15|Trois coups, et tout le monde se tait.
sceptre|Première prière|3|k_aura:1,k_overheal:1|Elle demandait seulement la pluie.
grimoire|Copie conforme|3|k_echo:1,k_arch:1|Ton nom y est déjà. En bas, à droite.
double|Droit et Devoir|3|k_cycle:1,k_storm:1|Ils ne sont jamais d'accord.`}};
const SC={epee:'FOR:B,DEX:B',espadon:'FOR:S',dague:'DEX:S',hache:'FOR:A,DEX:D',marteau:'FOR:S',lance:'DEX:A,FOR:C',hallebarde:'FOR:B,DEX:B',arc:'DEX:S',arbalete:'DEX:B,FOR:B',baton:'INT:S',sceptre:'SAG:B,FOI:B',grimoire:'INT:A,SAG:C',double:'DEX:A'};
for(const k in REG){const R=REG[k];R.l.trim().split('\n').forEach((l,i)=>{const[fam,n,r,fx,lore]=l.split('|'),id='w_'+k+'_'+fam,sc=Object.fromEntries(SC[fam].split(',').map(s=>s.split(':'))),[a,g]=R.s.split(':');sc[a]??=g;BASE[id]={id,n,slot:'arme',fam,t:R.t,r:+r,m:R.m[i%3],h:R.h,v:(i*3+R.t)%5,el:R.el,sc,fx:pfx(fx),lore}})}}
/* ---- pièces de légende du Livre II ---- */
`l_phare|Grand-Feu, la lanterne d'Azenor|hallebarde|9|4|#ffe8a0|#2f5f70|3|lumiere|FOR:A,FOI:B|k_sun:1,k_aura:1,aoeP:20|Elle guidait les navires. Elle guide encore, mais vers le fond.
l_codex|Ce que la mer a lu|grimoire|9|4|#3f8a9a|#1c3a48|2|eau|INT:S,SAG:B|k_soak:1,k_echo:1,mpP:12|L'encre est repartie avec la marée. Les mots sont restés.
l_ressac|Ressac, le bras de la Reine|espadon|9|5|#ff9a8a|#24505c|3|eau|FOR:S,SAG:C|k_colossus:1,k_soak:1,ls:4|Morwenna en avait huit. Elle n'avait besoin que de celui-ci.
l_four|Couve-Feu|marteau|10|4|#ff9a4a|#4a2a24|1|feu|FOR:S,END:C|k_firepool:1,k_igboom:1,heavyP:20|Maître Fournaise l'appelait « mon petit dernier ».
l_eclat|L'Éclat qui chante|dague|10|4|#fff0d0|#a05a3a|4|lumiere|DEX:S,INT:C|k_storm:1,k_shatter:1,asp:8|Il chante juste avant. Écoute bien.
l_cloche|Tocsin|marteau|11|4|#c8b478|#3a3c5c|0|foudre|FOR:A,FOI:A|k_thunder:1,k_pwave:1,poiseD:30|L'Abbé ne l'entendait pas. Toi, si.
l_mere|Fille aînée|epee|11|5|#dce8f8|#8a6a3a|4|foudre|FOR:A,DEX:A|k_enchcast:1,k_dancer:1,k_thunder:1|Elle t'a choisi. Ne la fais pas mentir.
l_plume|Plume de tempête|arc|11|4|#8ab8ff|#e8e0d0|3|foudre|DEX:S|k_chain:1,k_multi:1,rangedP:15|L'oiseau est encore attaché à l'autre bout.
l_dent|Dent de Skarn-Ohr|hache|11|5|#eef4ff|#2c3a70|4|foudre|FOR:S,DEX:C|k_quake:1,k_chain:1,critD:35|Une seule. Il en a gardé quatre-vingt-dix-neuf.
l_faucille|Coupe-Rêves|hache|12|4|#c8a0ff|#4a6a3a|3|poison|FOR:A,INT:B|k_gas:1,bld:25,ls:3|Belladone taillait court.
l_aiguille|L'Aiguille des secondes|lance|12|5|#f0e0b0|#4a3a70|4|neant|DEX:S,INT:B|k_perf:1,k_pierce:1,asp:10|Elle avance même quand le temps s'arrête.
l_somme|Le Grand Sommeil|baton|12|4|#a07ae8|#2a1f48|2|ombre|INT:S,CHA:C|k_arch:1,k_moon:1,cdr:10|On le tient à deux mains. On le lâche en bâillant.
l_plumeor|La Plume du Greffier|grimoire|13|5|#ffe08a|#6a2030|4|lumiere|INT:S,FOI:A|k_multi:1,k_reson:1,k_echo:1|Ce qu'elle écrit devient dû.
l_orrin|Peur-du-Soir, l'épée du Premier|espadon|13|5|#fff0b8|#8a6428|4|lumiere|FOR:S,FOI:B|k_smite:1,k_lowfury:1,k_last:1|Orrin dormait avec. Orrin ne dormait pas.
l_balance|La Balance|sceptre|13|5|#e8c860|#3a1c2c|3|neant|SAG:S,FOI:A|k_link:1,k_hole:1,sumN:1|Elle penche du côté de celui qui la tient. C'est tout le problème.
l_quittance|Quittance|epee|13|6|#fffbe0|#c02a3a|4|neant|FOR:A,DEX:A,INT:A,FOI:A|k_execute:1,k_bossp:1,k_hole:1,critD:50|« Pour solde de tout compte. »`.split('\n').forEach(l=>{const[id,n,fam,t,r,m,h,v,el,sc,fx,lore]=l.split('|');BASE['w_'+id]={id:'w_'+id,n,slot:'arme',fam,t:+t,r:+r,m,h,v:+v,el:el||null,sc:Object.fromEntries(sc.split(',').map(s=>s.split(':'))),fx:pfx(fx),lore}});
/* ---- boucliers ---- */
`corailb|Écu de nacre|9|2|#a8dcd0|#2f6a78|3|eau|res_eau:30,block:12
hublot|Hublot|9|3|#8aa0a0|#c9a05a|1||k_fortress:1,poise:25
vitraux|Rosace|10|3|#ffb87a|#5a3a78|1|lumiere|k_reflect:1,k_absorb:1
egidef|Égide de fulgurite|11|3|#9ab8f0|#ffe070|3|foudre|k_pwave:1,thorns:35
lunaireb|Pleine lune|12|3|#e4d4ff|#7a5ac0|1|ombre|k_mshield:1,parryW:20
porteor|Porte du Premier|13|3|#f0d070|#8a5a24|2|lumiere|k_aegis:1,def:40,block:15
silence2|Fin de non-recevoir|13|4|#fff0c0|#a02a3a|4|neant|k_counter:1,k_hparry:1,k_reflect:1`.split('\n').forEach(l=>{const[id,n,t,r,m,tt,v,el,fx]=l.split('|');BASE['b_'+id]={id:'b_'+id,n,slot:'bouclier',t:+t,r:+r,m,tr:tt,v:+v,el:el||null,fx:pfx(fx)}});
/* ---- dix ensembles ---- */
Object.assign(STY,{
 naufrage:{n:'du Naufragé',m:'#5f8f8c',c:'#24505c',t:'#ff9a7a',g:'#8affea',h:'great',b:'plate',p:'spike',k:'#1c3c4a'},
 ondine:{n:'de l\'Ondine',m:'#7ac8c0',c:'#2a6a80',t:'#e8f8f0',g:'#a4fff0',h:'halo',b:'robe',p:'leaf',k:'#1f5668'},
 verrier:{n:'du Verrier',m:'#d8a070',c:'#5a3a34',t:'#ffe0a0',g:'#ffb04a',h:'coif',b:'plate',p:'plate',k:'#7a4434'},
 phenix:{n:'du Phénix',m:'#e08a4a',c:'#8a2f24',t:'#ffd070',g:'#ff9a3a',h:'feather',b:'leather',p:'leaf',k:'#c0502a'},
 orageux:{n:'des Cimes',m:'#7a8cc0',c:'#2c3868',t:'#e0ecff',g:'#8ac8ff',h:'horned',b:'plate',p:'spike',k:'#34427a'},
 dracon2:{n:'de la Dragonnière',m:'#5a4a7a',c:'#3a2a4a',t:'#ffb04a',g:'#8ac0ff',h:'dragon',b:'leather',p:'scale',k:'#4a2c54'},
 veilleur:{n:'du Veilleur',m:'#a890d8',c:'#3a2c64',t:'#ffd8ff',g:'#ffa0f4',h:'witch',b:'robe',p:'cloth',k:'#4c3688'},
 renarde:{n:'du Renard',m:'#c8743a',c:'#4a2c54',t:'#fff0e0',g:'#ffb04a',h:'mask',b:'leather',p:'fur',k:'#a0502c'},
 premier:{n:'du Premier Garde',m:'#ecc864',c:'#8a5a24',t:'#fffbe0',g:'#fff0a0',h:'knight',b:'plate',p:'plate',k:'#b03040'},
 greffe:{n:'du Greffe',m:'#4a3a4a',c:'#1f1a28',t:'#ffe08a',g:'#ffd860',h:'hood',b:'robe',p:'cloth',k:'#17131d'}});
{const NS={
 naufrage:{t:9,r:2,w:1.35,p:{poise:5,hp:16},b:{2:{hpP:6},4:{poise:30},6:{k_titan:1,k_vital:1}}},
 ondine:{t:9,r:3,w:.5,p:{spP:2,mpR:.4},b:{2:{el_eau:18},4:{k_soak:1},6:{k_flow:1,k_wetaoe:1}}},
 verrier:{t:10,r:2,w:1.2,p:{def:6,res_feu:4},b:{2:{thorns:20},4:{el_feu:15},6:{k_shatter:1,k_reflect:1}}},
 phenix:{t:10,r:3,w:.7,p:{asp:1,spd:1},b:{2:{asp:6},4:{k_tfeu:1},6:{k_phoenix:1,k_igboom:1}}},
 orageux:{t:11,r:3,w:1.3,p:{poiseD:4,hp:18},b:{2:{el_foudre:18},4:{k_tfoudre:1},6:{k_thunder:1,k_colossus:1}}},
 dracon2:{t:11,r:3,w:.8,p:{rangedP:3,crit:1},b:{2:{crit:8},4:{k_pierce:1},6:{k_storm:1,critD:35}}},
 veilleur:{t:12,r:3,w:.45,p:{spP:3,cdr:1},b:{2:{mpP:14},4:{k_moon:1},6:{k_arch:1,k_spellcrit:1}}},
 renarde:{t:12,r:3,w:.65,p:{crit:1.5,lootP:3},b:{2:{backP:20},4:{k_ghost:1},6:{k_shadowstrike:1,k_execute:1}}},
 premier:{t:13,r:3,w:1.3,p:{hpP:1.5,def:8},b:{2:{resA:12},4:{k_aegis:1},6:{k_smite:1,k_bossp:1,k_rally:1}}},
 greffe:{t:13,r:3,w:.5,p:{allP:1.5,mpP:1.5},b:{2:{allP:8},4:{cdr:12},6:{k_echo:1,k_over:1,sumN:1}}}};
Object.assign(SETS,NS);for(const s in NS){const S=NS[s],y=STY[s],nn=NOUN[y.b==='plate'?'plate':y.b==='robe'||y.b==='tunic'?'cloth':'leather'];for(const sl of ARMSL){const b={id:'a_'+s+'_'+sl,n:nn[sl]+' '+y.n,slot:sl,t:S.t,r:S.r,st:s,w:S.w,fx:{...S.p},set:s};ARMORS.push(b);BASE[b.id]=b}}}
`bottesys|Bottes de marée basse|pieds|naufrage|9|4|k_soak:1,spd:8,res_eau:30
heaumev|Heaume soufflé|tete|verrier|10|4|k_reflect:1,k_spellcrit:1,crit:8
cuirassedr|Cuirasse d'os de dragon|torse|dracon2|11|4|k_vital:1,k_tfoudre:1,hpP:12
capevent|Cape des grands vents|cape|orageux|11|4|dodgeC:-25,spd:10,k_perf:1
robesonge|Robe d'une nuit entière|torse|veilleur|12|5|k_mshield:1,k_arch:1,mpP:25,k_medit:1
boisdeverre|Bois de Vorgane|tete|phenix|10|5|k_curse:1,k_triple:1,atkP:12,crit:8`.split('\n').forEach(l=>{const[id,n,slot,st,t,r,fx]=l.split('|');const b={id:'u_'+id,n,slot,st,t:+t,r:+r,w:.8,fx:pfx(fx),uniq:1};ARMORS.push(b);BASE[b.id]=b});
/* ---- bijoux ---- */
`an|perle|Anneau de la perle noire|9|3|el_eau:16,k_flow:1
an|corde|Nœud de marin|9|2|poise:20,hpP:6
an|braise2|Bague de cendre tiède|10|2|el_feu:16,statP:15
an|phenix|Anneau du premier matin|10|4|k_phoenix:1,hpR:4
an|foudroye|Anneau du foudroyé|11|4|k_tfoudre:1,k_thunder:1,el_foudre:15
an|cordee|Anneau de cordée|11|2|END:8,stRP:20
an|minuit|Anneau de minuit une|12|4|k_execute:1,k_moon:1,crit:8
an|reve|Bague du dormeur|12|3|mpP:15,k_medit:1
an|serment|Anneau du serment|13|3|allP:8,VIT:6
an|premier|Alliance d'Orrin|13|5|k_last:1,k_rally:1,allP:10,hpP:10
am|conque|Conque de Dahut|9|4|k_echo:1,mpRP:25,SAG:8
am|sable|Goutte de verre|10|4|k_shatter:1,crit:10,critD:20
am|griffe|Griffe montée|11|3|bossP:15,atkP:8
am|lune|Larme de lune|12|3|ls:4,el_ombre:16
am|sceau13|Sceau acquitté|13|3|resA:15,hpP:10
ac|boussole|Boussole qui ment|9|4|lootP:35,k_magnet:1,CHA:12
ac|miroir|Miroir de poche|10|4|k_reflect:1,parryW:25,k_riposte:1
ac|montre|Montre de l'Horloger|12|5|cdr:20,k_perf:1,k_flow:1
ac|neuf|La neuvième queue|12|5|k_igboom:1,k_ghost:1,CHA:15
ac|dette|Reconnaissance de dette|13|5|k_goldhit:1,goldP:60,allP:10
ac|plomb|Lest de plongeur|9|2|weight:40,def:25
ac|escarb|Escarbille en cage|10|3|k_sparks:1,el_feu:12
ac|aimantf|Aiguille affolée|11|3|k_chain:1,asp:5
ac|cle|Clé de remontoir|12|3|asp:6,cdr:8`.split('\n').forEach(l=>{const[k,id,n,t,r,fx]=l.split('|');const b={id:k+'_'+id,n,slot:{an:'anneau',am:'amulette',ac:'acc'}[k],t:+t,r:+r,fx:pfx(fx)};BASE[b.id]=b});
/* ---- tirages et forge jusqu'au dernier palier ---- */
rollBase=function(lv,slot){const t=tierOf(lv),lo=tierPrev(t);const pool=Object.values(BASE).filter(b=>(!slot||b.slot===slot)&&(b.t===t||b.t===lo)&&!b.uniq&&!b.myth&&b.r<4&&!(b.slot==='arme'&&b.r>=3&&b.t===t&&chance(.5)));if(!pool.length)return'w_soldat';const kinds=slot?null:['arme','arme','arme','arm','arm','arm','arm','bouclier','jewel','jewel'],k=kinds&&pick(kinds),p2=k?pool.filter(b=>k==='arm'?ARMSL.includes(b.slot):k==='jewel'?['anneau','amulette','acc'].includes(b.slot):b.slot===k):pool;return pick(p2.length?p2:pool).id};
