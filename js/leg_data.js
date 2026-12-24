'use strict';
/* leg_data.js — les douze donjons interdits : règles, gardiens, objets mythiques, et leurs effets */
Object.assign(FLAGS,{
 k_croissant:'Chaque attaque légère projette un croissant de lune.',k_chasse:'Un loup du Veneur combat toujours à tes côtés.',k_derniere:'Une hémorragie éclabousse : les ennemis proches saignent aussi.',k_pas:'Après une esquive, ton ombre frappe à l\'endroit que tu as quitté.',k_arret:'Une esquive parfaite arrête le temps 1,6 s (recharge 12 s).',k_eruption:'Les attaques lourdes ouvrent une ligne d\'éruptions.',k_verdict:'Une parade parfaite marque l\'ennemi : ton prochain coup inflige le triple.',k_maree:'Chaque troisième coup soulève une vague qui repousse tout.',k_revers:'Un tiers des dégâts de mêlée frappe une seconde fois, une seconde plus tard.',k_tonnerre:'Marcher charge le marteau. À pleine charge, le coup suivant fait tomber la foudre.',k_reflets:'En combat, ton reflet se bat avec toi.',k_rancon:'Un coup mortel est payé en fragments (30 par niveau) au lieu de ta vie.'});
/* règle : [nom, phrase affichée à la porte, rappel court] */
const REGLES={
 sec:['Sans fiole','« Ici, personne n\'a bu depuis la corde. » Les fioles de soin ne marchent pas. Ce que tu tues peut te soigner.','Fioles vides'],
 noir:['La nuit pleine','« Éteins ta lampe, elle les énerve. » Tu ne vois qu\'à quelques pas. Eux te voient très bien.','Nuit pleine'],
 sang:['La saignée','« Entrez, on a soif. » Ta vie coule sans arrêt. Chaque coup que tu portes t\'en rend un peu.','Tu saignes'],
 traque:['Celui qui marche','« Ne cours pas. Ne t\'arrête pas non plus. » Quelque chose te suit, lentement, à travers les murs. On ne peut pas le blesser.','Il marche'],
 temps:['Le sablier','« Il t\'en reste moins que tu crois. » Le temps est compté. Chaque ennemi tué y remet quelques grains.','Sablier'],
 maree:['La gueule','« Quand le sol inspire, trouve une dalle claire. » À intervalles réguliers, tout brûle sauf quelques cercles pâles.','Le sol respire'],
 champ:['Rien que des champions','« Le roi ne reçoit que ses égaux. » Tous les ennemis sont des champions.','Tous champions'],
 souffle:['La dernière bouffée','« L\'air est dans les cloches. L\'air est vieux. » Tu te noies peu à peu. Respire près des bulles.','Air'],
 verre:['Fragile','« Tout casse, ici. Surtout vous. » Tu subis plus du double de dégâts. Tu en infliges le double.','Tout casse'],
 foudre:['Ne t\'arrête pas','« Elle cherche ce qui ne bouge pas. » La foudre tombe sur toi, encore et encore. Bouge.','Bouge'],
 silence:['Silence','« Aucun mot sur cette scène. » Ni sort, ni potion. Les fioles de soin sont tolérées.','Silence'],
 reprise:['Tous ceux d\'avant','« On vous attend. Tous. » Les échos des seigneurs vaincus, à la suite. Aucun repos avant la fin.','Aucun repos']};
const LEGD=[];
{const D=(z,x,y,n,look,lv,rooms,rule,boss,item)=>{const p=P('dun',x,y,{id:'L_'+z,n,look,pal:z,lv,rooms,boss,item,leg:1,rule});ZONES[z].pois.push(p);LEGD.push(p)};
D('vhal',28,46,'Le Puits aux Pendus','crypte',22,9,'sec','leg_corde','w_m_croissant');
D('foret',130,74,'La Nuit sous l\'écorce','cave',30,9,'noir','leg_veneur','w_m_veneur');
D('marais',12,40,'La Fosse aux Sangsues','crypte',38,9,'sang','leg_sangsue','w_m_goutte');
D('mont',136,92,'Le Couloir blanc','fortress',46,10,'traque','leg_marcheur','u_m_pas');
D('desert',85,94,'Le Sablier de Sekhem','pyramid',52,9,'temps','leg_sekhem','ac_m_sablier');
D('enfer',38,86,'La Gueule du dessous','cave',58,10,'maree','leg_belphar','w_m_gueule');
D('cita',30,14,'L\'Oubliette des Rois','crypte',66,9,'champ','leg_aldric','b_m_verdict');
D('ys',132,69,'L\'Abîme de Dahut','cave',76,10,'souffle','leg_dahut','w_m_dahut');
D('cendre',14,72,'La Maison de verre','fortress',84,10,'verre','leg_soeur','w_m_revers');
D('orage',37,92,'Le Nid de la Foudre','cave',90,10,'foudre','leg_tempete','w_m_orage');
D('lune',27,30,'Le Théâtre du silence','fortress',96,10,'silence','leg_toi','u_m_masque');
D('trone',12,47,'La Première Dette','crypte',104,10,'reprise','leg_mort','am_m_rancon')}
const legLv=p=>p.lv+(G.S?.legr?.[p.id]||0)*5;
/* ---- objets mythiques ---- */
`m_croissant|Le Croissant des Pendus|epee|1|5|#e8ecff|#3a2a4a|4|ombre|FOR:B,DEX:B,INT:C|k_croissant:1,k_moon:1,crit:8|Douze cordes l'ont tenue en l'air. Elle n'est jamais tombée.
m_veneur|L'Arc du Veneur|arc|2|5|#8ad0a0|#4a3a24|3|poison|DEX:S,SAG:C|k_chasse:1,k_multi:1,rangedP:15|Il respire. Le loup vient avec.
m_goutte|La Dernière Goutte|dague|3|5|#e03a4a|#2a0f18|3||DEX:S,END:C|k_derniere:1,k_bleedheal:1,bld:25,ls:4|Il en restait une. Elle t'attendait.
m_gueule|Gueule-d'en-bas|espadon|6|5|#ff7a3a|#2a0f10|3|feu|FOR:S,INT:C|k_eruption:1,k_igboom:1,heavyP:25|Pose-la par terre et le sol se souvient qu'il a faim.
m_dahut|La Clé des vannes|lance|9|5|#7ae0e0|#1c4a5c|4|eau|DEX:S,SAG:B|k_maree:1,k_soak:1,atkP:15|Elle voulait seulement voir la mer de plus près.
m_revers|Reflet et Revers|double|10|5|#fff0dc|#a04a3a|4|lumiere|DEX:S,CHA:B|k_revers:1,k_storm:1,asp:8|Le premier coup est pour toi. Le second est pour ton reflet.
m_orage|Naissance-du-Tonnerre|marteau|11|5|#dce8ff|#2c3a7a|4|foudre|FOR:S,END:B|k_tonnerre:1,k_chain:1,poiseD:30|Il gronde quand on le berce.`.split('\n').forEach(l=>{const[id,n,fam,t,r,m,h,v,el,sc,fx,lore]=l.split('|');BASE['w_'+id]={id:'w_'+id,n,slot:'arme',fam,t:+t,r:+r,m,h,v:+v,el:el||null,sc:Object.fromEntries(sc.split(',').map(s=>s.split(':'))),fx:pfx(fx),lore,myth:1,uniq:1}});
BASE.b_m_verdict={id:'b_m_verdict',n:'Le Verdict d\'Aldric',slot:'bouclier',t:7,r:5,m:'#c8a8f0',tr:'#ffe08a',v:4,el:'ombre',fx:pfx('k_verdict:1,k_hparry:1,block:15,parryW:20'),myth:1,uniq:1};
for(const[id,n,slot,st,t,r,fx]of[['m_pas','Les Pas d\'avant','pieds','noir',4,5,'k_pas:1,spd:10,dodgeC:-20'],['m_masque','Le Masque du Premier Rôle','tete','renarde',12,5,'k_reflets:1,allP:8,crit:8']]){const b={id:'u_'+id,n,slot,st,t,r,w:.8,fx:pfx(fx),uniq:1,myth:1};ARMORS.push(b);BASE[b.id]=b}
BASE.ac_m_sablier={id:'ac_m_sablier',n:'Le Sablier de Sekhem',slot:'acc',t:5,r:5,fx:pfx('k_arret:1,k_riposte:1,cdr:12,crit:6'),myth:1,uniq:1};
BASE.am_m_rancon={id:'am_m_rancon',n:'La Toute Première Dette',slot:'amulette',t:13,r:6,fx:pfx('k_rancon:1,allP:15,hpP:15,resA:10'),myth:1,uniq:1};
/* ---- gardiens : de vrais boss, avec trois visages chacun ---- */
const legb=(id,n,title,z,lv,body,o,hp,dmg,spd,ph,x)=>{MOBS[id]={id,n,title,z,lv,body,o:{...o,id},hp,dmg,spd,mv:'boss',leg:1,mini:1,el:'phys',weak:[],res:[],mat:[],r:13,poise:240,desc:title,ph:ph.map(p=>({...p,atk:p.atk.map(pAtk)})),atk:[],mus:'boss3',...x}};
legb('leg_corde','Maître Corde','Le dernier bourreau de Vhalendor',1,22,'hum',{look:{skin:'#8a7a70',hair:23,face:'wrap',glow:'#ff4a3a',morph:2},E:{torse:'noir',mains:'noir',jambes:'bandit',pieds:'noir',cape:'necro'},w:'w_bourreau',sc:1.55},5200,36,42,[
 {at:1,atk:['slash:r54,w.55,cd1.6,n2','wrap:r170,w.6,cd4,sp170','leapslam:r58,w.8,cd4,d1.3','throw:r190,w.6,cd3,sp250']},
 {at:.62,say:'« Le suivant. »',atk:['slash:r56,w.46,cd1.4,n3','wrap:r180,w.5,cd3.2,sp200','leapslam:r64,w.7,cd3.2,d1.3','summon:r190,w.8,cd12,n2','ring:r180,w.7,cd4.6,n14,sp130,e=ombre']},
 {at:.28,say:'« … Le suivant. Le suivant. Le suivant. »',atk:['slash:r58,w.38,cd1.2,n4','spin:r66,w.5,cd3,d1.1','leapslam:r70,w.6,cd2.6,d1.35','fan:r200,w.45,cd2.8,n5,sp230','ring:r190,w.55,cd3.4,n20,sp150,e=ombre']}],{hu:1,und:1,weak:['lumiere'],res:['ombre'],mat:['os','peau'],sum:'dechu',desc:'Il a pendu trois rois, un cheval et sa propre ombre.'});
legb('leg_veneur','Le Veneur','Maître de la Grande Chasse',2,30,'hum',{look:{skin:'#5a7a5a',hair:23,face:'skull',glow:'#9aff8a'},E:{torse:'sylvestre',tete:'glace',cape:'chasseur',mains:'chasseur',jambes:'chasseur',pieds:'chasseur'},w:'w_arcsylve',sc:1.5},7600,38,78,[
 {at:1,atk:['fan:r230,w.5,cd1.8,n3,sp260','shot:r250,w.4,cd1.2,sp320,arrow1','dash:r180,w.45,cd3.4,sp340','rain:r220,w.8,cd5,n8,e=poison']},
 {at:.6,say:'Un cor sonne, tout près de ton oreille.',atk:['fan:r240,w.42,cd1.6,n5,sp280','summon:r220,w.7,cd11,n2','dash:r190,w.38,cd2.6,sp380','spikes:r200,w.6,cd3.4,n11,e=poison','rain:r230,w.7,cd4.4,n10,e=poison']},
 {at:.28,say:'« Cours. C\'est plus joli. »',atk:['fan:r250,w.34,cd1.3,n7,sp300','blinkslash:r60,w.42,cd2.4,e=poison','ring:r220,w.5,cd3,n20,sp170,e=poison','dash:r200,w.32,cd2.2,sp420','rain:r230,w.6,cd4,n12,e=poison']}],{hu:1,und:1,el:'poison',weak:['feu','lumiere'],res:['poison','terre'],mat:['seve','croc'],sum:'loup',desc:'Il ne chasse que ce qui a déjà gagné.'});
legb('leg_sangsue','Mère-Grand','Elle a le même âge que la soif',3,38,'slug',{a:'#8a2434',b:'#3a0f1c',c:'#ff8a7a',g:'#ffe04a',sc:2.7},10500,44,34,[
 {at:1,atk:['bite:r52,w.45,cd1.6,d1.2','suck:r190,w.8,cd6,d.35','lob:r210,w.6,cd2.8,n4,e=poison','slam:r74,w.8,cd3,d1.25']},
 {at:.6,say:'« Viens là, mon petit. Tu es tout pâle. »',atk:['bite:r56,w.38,cd1.3,d1.2','suck:r210,w.7,cd5,d.4','summon:r200,w.7,cd10,n3','ring:r200,w.55,cd3.4,n20,sp120,e=poison','lob:r220,w.5,cd2.4,n6,e=poison']},
 {at:.3,say:'Elle gonfle. Elle est pleine de quelqu\'un.',atk:['charge:r230,w.55,cd2.8,sp330,d1.3','suck:r230,w.6,cd4.4,d.45','radial:r220,w.7,cd3.8,n9,e=poison','ring:r220,w.5,cd3,n26,sp140,e=poison','slam:r90,w.7,cd2.6,d1.35']}],{beast:1,drain:1,el:'poison',weak:['feu','saign'],res:['poison','eau'],mat:['bile','venin'],sum:'sangsue',r:20,snd:'hiss',desc:'On dit « saigner à blanc ». Elle préfère à rouge.'});
if(!MOBS.sangsue)MOBS.leg_sangsue.sum='crapaud';
legb('leg_marcheur','Celui qui marche derrière','Il n\'est jamais pressé',4,46,'hum',{look:{skin:'#2a3040',hair:23,face:'blank',glow:'#bfeaff'},E:'noir',w:'w_colosse',sc:1.75},14000,50,30,[
 {at:1,atk:['slash:r66,w.7,cd2,n2,e=glace','slam:r78,w.9,cd3,d1.35,e=glace','spikes:r220,w.8,cd3.6,n12,e=glace','wavea:r220,w.8,cd4.2,e=glace']},
 {at:.6,say:'Il s\'arrête. C\'est la première fois. C\'est pire.',atk:['blinkslash:r70,w.5,cd2.6,e=glace','slash:r70,w.55,cd1.7,n3,e=glace','radial:r230,w.8,cd4,n8,e=glace','ring:r210,w.6,cd3.6,n18,sp120,e=glace']},
 {at:.28,say:'« … »',atk:['blinkslash:r74,w.4,cd1.8,e=glace','leapslam:r88,w.7,cd3,d1.4,e=glace','beamspin:r240,w.9,cd6,e=glace','slash:r74,w.42,cd1.4,n4,e=glace','ring:r220,w.5,cd3,n26,sp140,e=glace']}],{hu:1,und:1,el:'glace',weak:['feu'],res:['glace','phys'],mat:['coeurglace','fourrure'],desc:'Il marchait déjà quand la montagne était petite.'});
legb('leg_sekhem','Sekhem','L\'heure juste',5,52,'hum',{look:{skin:'#2a2420',hair:23,face:'wrap',glow:'#ffe04a'},E:'desert',w:'w_pharaon',sc:1.55},24000,56,54,[
 {at:1,atk:['slash:r62,w.5,cd1.5,n3,e=lumiere','spikes:r230,w.65,cd3,n13,e=terre','fan:r220,w.45,cd2.4,n7,sp200,e=lumiere','lob:r210,w.6,cd3.6,n4,e=terre']},
 {at:.62,say:'« Tic. »',atk:['blinkslash:r66,w.44,cd2.2,e=lumiere','radial:r230,w.7,cd3.8,n10,e=terre','summon:r210,w.8,cd12,n2','ring:r220,w.55,cd3.2,n22,sp150,e=lumiere']},
 {at:.3,say:'« Tac. »',atk:['blinkslash:r70,w.36,cd1.7,e=lumiere','rain:r230,w.65,cd3.6,n14,e=terre','beamspin:r240,w.8,cd5.6,e=lumiere','slash:r66,w.36,cd1.2,n4,e=lumiere','radial:r240,w.6,cd3.4,n12,e=terre']}],{hu:1,und:1,el:'lumiere',weak:['ombre','eau'],res:['terre','lumiere'],mat:['bandelette','dard'],sum:'momie',desc:'Il connaît l\'heure de ta mort. Il trouve que tu traînes.'});
if(!MOBS.momie)MOBS.leg_sekhem.sum='scarabee';
legb('leg_belphar','Belphar','La cave de l\'enfer',6,58,'hum',{look:{skin:'#6a1a1a',hair:23,face:'dead',glow:'#ffb04a',morph:2},E:'demon',w:'w_enclume',sc:2},34000,60,40,[
 {at:1,atk:['slam:r90,w.85,cd2.4,d1.35,e=feu','breath:r150,w.7,cd3.4,d.6,e=feu','charge:r240,w.65,cd3.6,sp310,d1.3,e=feu','lob:r220,w.6,cd3,n5,e=feu']},
 {at:.6,say:'« Sept t\'a parlé de moi ? Il cuisine mal. »',atk:['slam:r96,w.72,cd2.1,d1.35,e=feu','radial:r240,w.7,cd3.6,n10,e=feu','summon:r210,w.8,cd12,n3','rain:r240,w.7,cd4,n12,e=feu']},
 {at:.28,say:'Le plafond transpire.',atk:['leapslam:r104,w.62,cd2.6,d1.4,e=feu','rain:r250,w.6,cd3.4,n16,e=feu','ring:r240,w.5,cd3,n26,sp160,e=feu','breath:r170,w.55,cd2.8,d.65,e=feu','charge:r260,w.5,cd2.8,sp380,d1.3,e=feu']}],{hu:1,el:'feu',weak:['eau','glace'],res:['feu','terre'],mat:['noyau','ignis'],sum:'diablotin',r:16,desc:'L\'enfer range en bas ce dont il a honte.'});
legb('leg_aldric','Aldric','Le roi qu\'on a effacé',7,66,'hum',{look:{skin:'#b8a8c8',hair:6,hairC:7,beard:5,face:'dead',glow:'#c08aff'},E:'royal',w:'w_dernierroi',sh:'b_couronneb',sc:1.6},38000,66,52,[
 {at:1,atk:['slash:r64,w.55,cd1.9,n2,e=ombre','bash:r44,w.4,cd3.4,d.7','dash:r220,w.45,cd3,sp370,e=ombre','spikes:r230,w.62,cd3.2,n13,e=ombre']},
 {at:.62,say:'« Dis mon nom. »',atk:['slash:r68,w.46,cd1.7,n3,e=ombre','leapslam:r90,w.68,cd3,d1.35,e=ombre','ring:r230,w.52,cd3,n24,sp150,e=neant','summon:r210,w.8,cd13,n2']},
 {at:.3,say:'« DIS-LE. »',atk:['blinkslash:r76,w.38,cd1.8,e=neant','radial:r250,w.6,cd3.2,n12,e=neant','slash:r70,w.38,cd1.5,n4,e=ombre','hole:r220,w.7,cd6,e=neant','leapslam:r98,w.56,cd2.6,d1.4,e=ombre']}],{hu:1,und:1,el:'ombre',weak:['lumiere'],res:['ombre','neant'],mat:['fragvide'],sum:'armure',desc:'Les livres ont un trou de vingt ans. Il en est le bord.'});
if(!MATS.fragvide)MOBS.leg_aldric.mat=[];
legb('leg_dahut','Dahut','Celle qui ouvrit les vannes',9,76,'hum',{look:{skin:'#a8dcd8',hair:7,hairC:13,morph:4,face:'dead',glow:'#d8ffff'},E:'ondine',w:'w_m_dahut',sc:1.35},42000,70,84,[
 {at:1,atk:['thrust:r84,w.36,cd1.2,n3,e=eau','dash:r220,w.4,cd2.6,sp400,e=eau','wavea:r240,w.6,cd3.2,e=eau','fan:r220,w.42,cd2.4,n7,sp190,e=eau']},
 {at:.62,say:'« Maman m\'avait dit de ne pas toucher à la clé. »',atk:['thrust:r88,w.3,cd1,n4,e=eau','blinkslash:r66,w.4,cd2,e=eau','ring:r230,w.5,cd3,n24,sp140,e=eau','lob:r230,w.5,cd2.8,n6,e=eau','radial:r240,w.65,cd3.8,n9,e=eau']},
 {at:.3,say:'« Tu respires fort. J\'aimais bien, respirer. »',atk:['dash:r240,w.3,cd1.7,sp460,e=eau','wavea:r250,w.42,cd2,e=eau','suck:r220,w.7,cd6,d.4','ring:r240,w.42,cd2.6,n30,sp160,e=eau','thrust:r92,w.26,cd.9,n5,e=eau']}],{hu:1,und:1,el:'eau',weak:['foudre'],res:['eau','glace'],mat:['algue','nacre'],desc:'Seize ans. Une clé. Toute la mer.'});
legb('leg_soeur','La Sœur de verre','Elle se fêle quand tu mens',10,84,'hum',{look:{skin:'#fff0e0',hair:7,hairC:7,morph:4,face:'dead',glow:'#ffb04a'},E:'verrier',w:'w_m_revers',sc:1.4},44000,74,80,[
 {at:1,atk:['slash:r58,w.38,cd1.1,n4,e=lumiere','dash:r210,w.4,cd2.6,sp400,e=lumiere','fan:r230,w.42,cd2.2,n9,sp210,e=lumiere','burst:r200,w.6,cd3.6,n20,sp170,e=feu']},
 {at:.6,say:'Une fêlure part de son front et descend jusqu\'à toi.',atk:['blinkslash:r64,w.36,cd1.6,e=lumiere','beam:r250,w.7,cd3.6,d.65,e=lumiere','radial:r240,w.6,cd3.4,n12,e=feu','slash:r62,w.32,cd1,n5,e=lumiere']},
 {at:.28,say:'« Regarde-toi. Regarde-moi. Lequel est la vitre ? »',atk:['beamspin:r250,w.75,cd5,e=lumiere','blinkslash:r66,w.3,cd1.3,e=lumiere','ring:r240,w.42,cd2.6,n32,sp170,e=lumiere','dash:r230,w.3,cd1.8,sp470,e=lumiere','fan:r240,w.34,cd1.8,n13,sp230,e=feu']}],{hu:1,el:'lumiere',weak:['terre','ombre'],res:['lumiere','feu'],mat:['tesson','verrev'],desc:'Le premier verrier n\'avait pas de fille. Il en a soufflé une.'});
legb('leg_tempete','Tempête, l\'aînée','Elle est née avant le bruit',11,90,'drac',{a:'#dce8ff',b:'#8ab8ff',c:'#ffe070',g:'#ffffff',sc:2.4},47000,80,70,[
 {at:1,atk:['breath:r180,w.6,cd2.8,d.65,e=foudre','swoop:r260,w.45,cd2.6,sp420,e=foudre','fan:r240,w.45,cd2.4,n9,sp220,e=foudre','slam:r90,w.7,cd2.8,d1.3,e=foudre']},
 {at:.62,say:'Elle ouvre les ailes. Le tonnerre arrive après, essoufflé.',atk:['beam:r260,w.7,cd3.4,d.7,e=foudre','rain:r250,w.65,cd3.6,n14,e=foudre','swoop:r270,w.38,cd2.1,sp480,e=foudre','ring:r240,w.5,cd3,n28,sp170,e=foudre']},
 {at:.3,say:'Le ciel, en dessous, s\'est tu pour regarder.',atk:['beamspin:r260,w.75,cd5,e=foudre','radial:r260,w.55,cd3,n14,e=foudre','rain:r260,w.55,cd3.2,n18,e=foudre','leapslam:r110,w.56,cd2.6,d1.4,e=foudre','swoop:r280,w.3,cd1.7,sp540,e=foudre']}],{fly:1,beast:1,el:'foudre',weak:['glace','terre'],res:['foudre'],mat:['griffedr','cordeo'],r:19,snd:'roar',desc:'Toutes les autres foudres sont ses petites-filles.'});
legb('leg_toi','Toi','En mieux',12,96,'hum',{look:{mirror:1,skin:2,hair:2},E:'veilleur',w:'w_orp_epee',sc:1.25},50000,86,92,[
 {at:1,atk:['slash:r48,w.32,cd.9,n4,e=ombre','dash:r210,w.34,cd2.4,sp430,e=ombre','dodge:r60,cd1.4','fan:r230,w.4,cd2.4,n7,sp220,e=ombre']},
 {at:.62,say:'Il esquive comme toi. Il n\'a pas tes hésitations.',atk:['slash:r50,w.28,cd.8,n5,e=ombre','blinkslash:r58,w.34,cd1.6,e=ombre','dodge:r64,cd1.2','ring:r230,w.42,cd3,n26,sp160,e=ombre','leapslam:r76,w.5,cd3,d1.3,e=ombre']},
 {at:.3,say:'« Tu veux savoir comment on finit, nous deux ? »',atk:['slash:r52,w.24,cd.7,n6,e=neant','blinkslash:r62,w.28,cd1.2,e=neant','dodge:r70,cd1','radial:r240,w.5,cd3.2,n14,e=neant','dash:r230,w.26,cd1.6,sp500,e=neant']}],{hu:1,el:'ombre',weak:['lumiere'],res:['ombre'],mat:['queue','soiel'],desc:'Il connaît ton texte. Il le joue mieux.'});
legb('leg_mort','Le Premier Mort','Il n\'avait pas d\'exemple',13,104,'hum',{look:{skin:'#d9ceb0',hair:23,face:'skull',glow:'#fff0a0'},E:'greffe',w:'w_l_faucille',sc:1.8},60000,94,46,[
 {at:1,atk:['slash:r84,w.5,cd1.5,n3,e=neant','spikes:r250,w.55,cd2.8,n14,e=lumiere','ring:r240,w.5,cd3,n26,sp140,e=neant','summon:r220,w.8,cd13,n2']},
 {at:.7,say:'« Je ne savais pas quoi faire. Personne ne l\'avait fait avant moi. »',atk:['blinkslash:r88,w.42,cd2,e=neant','radial:r260,w.6,cd3.2,n13,e=lumiere','hole:r240,w.7,cd5.6,e=neant','slash:r88,w.42,cd1.3,n4,e=neant']},
 {at:.45,say:'« Alors j\'ai fait semblant de dormir. »',atk:['beamspin:r270,w.75,cd5,e=lumiere','leapslam:r116,w.56,cd2.6,d1.4,e=neant','rain:r260,w.55,cd3.2,n18,e=lumiere','ring:r250,w.42,cd2.6,n34,sp160,e=neant']},
 {at:.2,say:'« C\'est à toi, maintenant. Ne t\'inquiète pas. C\'est très long, mais on s\'habitue. »',atk:['blinkslash:r92,w.3,cd1.2,e=neant','beamspin:r280,w.65,cd4.4,e=neant','radial:r270,w.48,cd2.8,n16,e=lumiere','slash:r92,w.3,cd1,n6,e=neant','rain:r270,w.48,cd3,n20,e=neant']}],{hu:1,und:1,el:'neant',weak:['lumiere','foudre'],res:['neant','ombre'],mat:['poudreor','larmeange'],sum:'promesse',desc:'Avant lui, on s\'arrêtait simplement de bouger.'});
/* échos des anciens seigneurs : mêmes gestes, sans leur couronne */
for(const[b,k]of[['garrick',.42],['sylvara',.4],['morghul',.38],['tharok',.36],['azhar',.36],['ignaroth',.36],['aldren',.3],['morwenna',.26],['vorgane',.26],['skarn',.26],['horloger',.26]]){const B=MOBS[b];MOBS['e_'+b]={...B,id:'e_'+b,n:'Écho de '+B.n.replace(/^Le /,'').replace(/^Sir /,''),title:'Tu l\'avais pourtant enterré',boss:0,leg:1,mini:1,echo:b,hide:1,mv:'boss',hp:Math.round(60000*k*.42),dmg:88,drop:null,z:99}}
/* serviteurs des objets mythiques */
MOBS.s_veneur={...MOBS.s_loup,id:'s_veneur',n:'Loup du Veneur',o:{...MOBS.s_loup.o,id:'s_veneur',a:'#3f7a4a',b:'#c8ff9a',g:'#fff',sc:1.15}};
MOBS.s_double={...MOBS.s_os,id:'s_double',n:'Ton reflet',o:{id:'s_double',look:{mirror:1,skin:2,hair:2},E:'veilleur',w:'w_argentl_epee'}};
MOBS.traqueur={...MOBS.leg_marcheur,id:'traqueur',n:'Celui qui marche derrière',mini:0,leg:0,ph:null,mv:'phase',spd:40,hide:1,z:99,atk:['grab:r34,w.55,cd1.4,d1,e=glace'].map(pAtk),o:{...MOBS.leg_marcheur.o,sc:1.5},poise:9999};
