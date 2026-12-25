'use strict';
/* fiches.js — caractéristiques exactes, légende et vitrine animée de chaque objet.
   b : force actuelle de la lame (elle grandit à chaque gardien vaincu) ; F : multiplicateur du feu ; E : des éclairs */
const n_=v=>v>=10?Math.round(v):Math.round(v*10)/10, vF=v=>String(n_(v)).replace('.',','), s_=v=>vF(v)+' s';
const DET={
  braise:{d:(b,F)=>[['Quand','3e coup'],['Brûlure',vF(9*b*F)+' / s'],['Durée','3 s']],l:'Arrachée au bûcher d’une reine. Elle n’a pas fini de crier.'},
  huile:{d:()=>[['Dégâts','+25 %'],['Sur','ennemis en feu']],l:'Trois gouttes suffisent. Une quatrième, et tu cours.'},
  pas:{d:(b,F)=>[['Flammes',vF(10*b)+' / s'],['Brûlure',vF(9*b*F)+' / s'],['Au sol','2,2 s']],l:'Le cuir est froid. C’est le sol qui a peur.'},
  volcan:{d:b=>[['Explosion',vF(26*b)],['Rayon','50'],['Brûlure','2 s']],l:'Il bat encore, une fois par siècle.'},
  torche:{d:(b,F)=>[['Chance','25 %'],['Brûlure',vF(9*b*F)+' / s'],['Durée','3 s']],l:'Le gardien est mort debout. Elle, elle a continué.'},
  tiede:{d:()=>[['Soin','3 PV'],['Quand','un ennemi en feu meurt']],l:'Les cendres de quelqu’un qui t’aimait bien.'},
  brasier:{d:(b,F)=>[['Propagation','56'],['Brûlure',vF(9*b*F)+' / s'],['Durée','3 s']],l:'Un soleil d’avant les rois.'},
  gelure:{d:()=>[['Pour geler',(fam('givre',3)?3:5)+' coups'],['Gel',s_(a_('hiver')?3:1.5)],['Ralenti','45 %']],l:'La bête n’avait plus chaud depuis longtemps.'},
  eclats:{d:()=>[['Dégâts','+60 %'],['Sur','ennemis gelés']],l:'Fait pour casser les lacs. Et ce qu’il y a dedans.'},
  manteau:{d:()=>[['Rayon','64'],['Gel',s_(a_('hiver')?3.2:1.6)],['Quand','on te touche']],l:'Cousu avec le dernier flocon de Vhal.'},
  glisse:{d:()=>[['Gel',s_(a_('hiver')?3:1.5)],['Quand','tu traverses un ennemi']],l:'Naëlle patinait avec. Elle tombait beaucoup.'},
  stalac:{d:b=>[['Dégâts',vF(20*b)],['Rayon','26'],['Froid','+3 coups']],l:'Elle a mis mille ans à tomber. Pas toi.'},
  sangfroid:{d:()=>[['Dégâts reçus','-35 %'],['Sous','35 % de vie']],l:'Quand tout brûle, reste de glace.'},
  hiver:{d:()=>[['Durée du gel','x2']],l:'Le sable y tombe vers le haut, en silence.'},
  etinc:{d:(b,F,E)=>[['Chance','25 %'],['Dégâts',vF(15*b*E)],['Cibles',a_('conduc')?'4':'2']],l:'Volée à un orage qui dormait.'},
  nuage:{d:(b,F,E)=>[['Dégâts',vF(24*b*E)],['Toutes les','3 s'],['Portée','210']],l:'Il te suit depuis l’enfance. Il s’est attaché.'},
  vif:{d:()=>[['Vitesse d’attaque','+15 %']],l:'Ne le bois pas. Bon, d’accord, bois-le.'},
  plume:{d:()=>[['Vitesse de course','+15 %']],l:'L’oiseau est passé si vite qu’il l’a oubliée.'},
  surch:{d:(b,F,E)=>[['Dégâts',vF(26*b*E)],['Cibles','toutes'],['Portée','200']],l:'Il ne cligne qu’au dernier moment. Fais pareil.'},
  conduc:{d:()=>[['Rebonds','+2 ennemis']],l:'Un maillon par ami perdu.'},
  pile:{d:()=>[['Recharge','-0,25 s'],['Par','éclair']],l:'Posé sur une poitrine, il réveille n’importe quoi.'},
  croc:{d:()=>[['Soin','2 PV'],['Quand','un ennemi meurt']],l:'Le vampire l’a perdu en mordant le Courtier.'},
  entaille:{d:b=>[['Saignement',vF(3.4*b)+' / s'],['Cumul','8 fois'],['Durée','3 s']],l:'Le barbier de la cour était très demandé.'},
  rage:{d:()=>[['Dégâts','jusqu’à +60 %'],['Maintenant','+'+Math.round(60*(1-G.P.pv/G.P.S.pv))+' %']],l:'Il rit quand tu saignes. C’est un bon conseiller.'},
  pacte:{d:()=>[['Dégâts','+35 %'],['Vie maximum','-20']],l:'Signé d’une écriture que tu connais.'},
  soif:{d:()=>[['Soin','1 PV par ennemi'],['Quand','3e coup']],l:'Il se remplit tout seul. Ne demande pas de quoi.'},
  hemo:{d:b=>[['Explosion',vF(20*b)],['Rayon','44'],['Entailles','+2']],l:'Elle ne pousse que sur les champs de bataille.'},
  gros:{d:()=>[['Vie maximum','+25']],l:'Trop grand pour une seule poitrine.'},
  dague:{d:()=>[['Critique','+12 %'],['Maintenant',Math.round(G.P.S.crit*100)+' %']],l:'Trouvée dans ton dos, un matin.'},
  dos:{d:()=>[['Dégâts','+50 %'],['Où','dans le dos']],l:'Celui qui le portait était ton meilleur ami.'},
  voile:{d:()=>[['Critique','garanti'],['Pendant','1,6 s'],['Après','une esquive']],l:'Tissé avec l’heure où l’on ne voit plus ses mains.'},
  double:{d:b=>[['Explosion',vF(28*b)],['Rayon','46'],['Délai','0,6 s']],l:'Il te ressemble. Il est plus poli.'},
  execution:{d:()=>[['Sous','15 % de vie'],['Sauf','les gardiens']],l:'Le bourreau n’a jamais raté. Une seule fois.'},
  ombre2:{d:()=>[['Esquives d’affilée','+1']],l:'La tienne en avait assez de courir seule.'},
  couteaux:{d:b=>[['Dégâts','3 x '+vF(12*b)],['Quand','tu esquives']],l:'Un cirque a brûlé. Le lanceur, lui, court encore.'},
  plaque:{d:()=>[['Dégâts reçus','-12 %']],l:'Bosselée par des coups que tu ne connais pas encore.'},
  poids:{d:b=>[['Recul','+70 %'],['Choc au mur',vF(22*b)]],l:'Il faut deux hommes pour la porter. Ou un mort têtu.'},
  fendoir:{d:()=>[['3e coup','+40 %']],l:'Elle a ouvert les portes du trône, autrefois.'},
  allonge:{d:()=>[['Portée','+20 %']],l:'Trente centimètres de plus. Personne ne s’en plaint.'},
  garde:{d:()=>[['Bloque','1 coup'],['Revient en',fam('acier',3)?'5 s':'10 s']],l:'Il se souvient d’avoir promis quelque chose.'},
  epines:{d:b=>[['Riposte',vF(25*b)],['Quand','on te touche']],l:'Embrasse-moi, disait la dame de fer.'},
  souffle:{d:()=>[['Soin','10 PV'],['Quand','tu gagnes un niveau']],l:'Dur comme la pierre. Le goût aussi.'},
  fragment:{d:()=>[['Choix','4 objets au lieu de 3']],l:'Elle murmure des noms. Jamais le tien.'},
  bourse:{d:()=>[['Or','x2']],l:'Le marchand jure que ce n’est pas la sienne.'},
  sablier:{d:()=>[['Ralenti','0,95 s au lieu de 0,5 s'],['Quand','esquive parfaite']],l:'Quelqu’un l’a mis en gage. Une nuit entière.'},
  vie2:{d:b=>[['Retour avec','40 % de vie'],['Choc',vF(20*b)],['Usage','1 fois']],l:'Pour une fois, tu ne recommenceras pas du début.'},
  jumelle:{d:()=>[['2e frappe','35 % des dégâts'],['Quand','chaque coup']],l:'Forgée pour deux sœurs. L’une manque.'},
  ashen:{d:()=>[['Dégâts','+25 %'],['Vie maximum','+25']],l:'Le cœur de la première couronne. Il est tiède.'},
  livre:{d:()=>[['Recharge du pouvoir','-35 %']],l:'La dernière page est arrachée. Proprement.'},
  ailes3:{d:()=>[['Sauts en l’air','+1']],l:'Elles ne volent plus. Elles s’en souviennent.'},
  aerien:{d:()=>[['Dégâts en l’air','+35 %']],l:'Il ne se bat jamais au sol. Question de dignité.'},
  comete:{d:b=>[['Explosion',vF(26*b)],['Rayon','68'],['Quand','tu plonges']],l:'Tombée du ciel. Elle a aimé ça.'},
  follet:{d:b=>[['Dégâts',vF(11*b)],['Toutes les','1,5 s'],['Brûlure','2 s']],l:'Il égare les voyageurs. Toi, il t’a adopté.'},
  empreinte:{d:b=>[['Dégâts',vF(8*b)],['Froid','+2 coups'],['Rayon','62']],l:'Là où tu sautes, il neige un peu.'},
  rebond:{d:()=>[['Rend','esquive et sauts'],['Quand','un ennemi meurt']],l:'Tant que ça meurt, tu ne touches plus le sol.'},
  frenesie:{d:()=>[['Vitesse','+8 % par mort'],['Cumul','5 fois'],['Durée','5 s']],l:'Il ne sait plus s’arrêter de rire.'},
  elan:{d:()=>[['Course','+35 %'],['Pendant','2 s'],['Après','une esquive']],l:'Le précédent propriétaire court toujours.'},
  corbeau:{d:b=>[['Dégâts',vF(17*b)],['Toutes les','2,1 s'],['Portée','230']],l:'Il choisit les yeux en premier. Par politesse.'},
  vent:{d:b=>[['Dégâts',vF(16*b)],['Traverse','tout'],['Quand','3e coup']],l:'Si fine qu’elle coupe après coup.'},
  glouton:{d:()=>[['Âmes','+30 %']],l:'L’urne est petite. Son appétit, non.'},
  echo:{d:()=>[['2e départ','60 % des dégâts'],['Délai','0,4 s']],l:'Tout ce que tu fais, quelqu’un le refait derrière toi.'},
  eclatM:{d:()=>[['Vie maximum','-15']],l:'Ton reflet n’est pas revenu.'}
};
/* n : niveau du pouvoir, d : dégâts multipliés, r : taille multipliée */
const DETP={
  souffle:{d:(b,F,E,w)=>[['Dégâts',vF(36*w.d)],['Brûlure',vF(9*b*F)+' / s'],['Portée',n_(112*w.r)]],l:'On apprend à parler avec. Une seule fois.'},
  nova:{d:(b,F,E,w)=>[['Dégâts',vF(20*w.d)],['Gel',s_(a_('hiver')?3.8:1.9)],['Rayon',n_(92*w.r)]],l:'Un hiver entier, plié en huit.'},
  orage:{d:(b,F,E,w)=>[['Dégâts',vF(34*w.d*E)],['Cibles',4+w.n+(a_('conduc')?2:0)],['Portée','240']],l:'Il choisit ses amis au hasard.'},
  ronde:{d:(b,F,E,w)=>[['Dégâts',vF(13*w.d)+' par passage'],['Lames',2+w.n],['Durée','7 s']],l:'Elles dansaient déjà avant ton arrivée.'},
  ruee:{d:(b,F,E,w)=>[['Dégâts','3 x '+vF(14*w.d)],['Distance',n_(150*w.r)],['Intouchable','0,4 s']],l:'Tu arrives avant ta décision.'},
  gouffre:{d:(b,F,E,w)=>[['Explosion',vF(46*w.d)],['Rayon',n_(66*w.r)],['Aspire à','140']],l:'Quelqu’un, en bas, a ouvert la bouche.'},
  meteore:{d:(b,F,E,w)=>[['Impact',vF(64*w.d)],['Brûlure','3 s'],['Rayon',n_(62*w.r)]],l:'Même les étoiles vendent leur mort.'},
  cri:{d:(b,F,E,w)=>[['Dégâts',vF(16*w.d)],['Bonus','+30 % pendant '+(5+w.n)+' s'],['Rayon',n_(104*w.r)]],l:'Ta voix. Celle d’avant le contrat.'},
  moisson:{d:(b,F,E,w)=>[['Dégâts',vF(24*w.d)],['Soin','4 PV par ennemi'],['Au plus',(12+w.n*4)+' PV']],l:'Le Courtier appelle ça une avance.'},
  nuee:{d:(b,F,E,w)=>[['Dégâts',(6+w.n*2)+' x '+vF(13*w.d)],['Visée','automatique']],l:'Des frères. Ils ne ratent jamais les réunions.'},
  lune:{d:(b,F,E,w)=>[['Dégâts',vF(36*w.d)],['Traverse','tout, murs compris'],['Hauteur',n_(48*w.r)]],l:'Un morceau de nuit blanche.'},
  envol:{d:(b,F,E,w)=>[['Dégâts','4 x '+vF(12*w.d)],['Rayon',n_(40*w.r)],['Rend','ton double saut']],l:'Personne ne surveille le plafond.'},
  piques:{d:(b,F,E,w)=>[['Dégâts',vF(24*w.d)+' par pointe'],['Pointes',(4+w.n)*2],['Projette','en l’air']],l:'Un jardinier très en colère.'},
  crochet:{d:(b,F,E,w)=>[['Dégâts',vF(20*w.d)],['Assomme',s_(1+w.n*.3)],['Portée','290']],l:'Viens là. On n’a pas fini.'},
  ombres:{d:(b,F,E,w)=>[['Dégâts',(2+w.n)+' x '+vF(27*w.d)],['Portée','260']],l:'Tes morts, pour une fois, sont de ton côté.'},
  tornade:{d:(b,F,E,w)=>[['Dégâts',vF(33*w.d)+' / s'],['Durée',s_(2.4+w.n*.3)],['Soulève','les légers']],l:'Une dispute qui a pris le large.'},
  dome:{d:(b,F,E,w)=>[['Durée',s_(2.4+w.n*.4)],['Explosion',vF(38*w.d)],['Tirs','renvoyés']],l:'Trois secondes de paix. C’est déjà beaucoup.'},
  regard:{d:(b,F,E,w)=>[['Dégâts',vF(89*w.d)+' / s'],['Durée',s_(.75+w.n*.15)],['Portée','360']],l:'Ne cligne pas.'},
  pluie:{d:(b,F,E,w)=>[['Dégâts',vF(17*w.d)+' par épée'],['Épées',7+w.n*2]],l:'Une armée entière a lâché prise en même temps.'},
  temps:{d:(b,F,E,w)=>[['Arrêt',s_(1.9+w.n*.5)],['Touche','tout le monde']],l:'Volé à quelqu’un qui n’en avait plus besoin.'}
};
const DETA={epee:'Elle était dans ton cercueil. Elle s’impatientait.',dague:'Deux crocs de la même mâchoire. Ils s’ennuient séparés.',espadon:'Le roi mort tenait debout grâce à elle.',lance:'La garde royale en avait mille. Il en reste une.',hache:'Le bourreau l’a posée le jour où il a reconnu un visage.',marteau:'Une main de golem. Elle se referme encore, parfois.',faux:'Le Courtier la prête. Il ne la vend pas.',arc:'La corde est faite d’un hurlement.'};
/* toutes les caractéristiques d'une fiche, avec les vrais chiffres du moment */
function carac(k,ty,nv){const P=G.P,b=P?.S?.base||1,D=P?.S?.deg||1,F=P&&fam('feu',3)?2:1,E=P&&fam('foudre',3)?2:1;if(ty==='rel')return DET[k]?.d(b,F,E,D)||[];if(ty==='pouv'){const n=clamp(nv||P?.nv?.[k]||1,1,3),q=NIVP[n-1];return[...DETP[k].d(b,F,E,{d:D*q[0],r:q[1],n}),['Recharge',s_(POUV[k].cd*(P?.S?.cdp||1))]]};const A=ARMES[k],S=P?.S||{vat:1,port:1},T_=A.c.reduce((s,c)=>s+c.d*(c.ch||.68)/S.vat,0),deg=A.c.map(c=>c.deg*(c.n||1)*D*(k===P?.arme||1?1:1)),tot=deg.reduce((a,c)=>a+c,0);return[['Coups',A.c.map(c=>vF(c.deg*D)+(c.n?' x '+c.n:'')).join(' · ')],['Dégâts par seconde',vF(tot/T_)],['Cadence',vF(A.c.length/T_)+' coups / s'],['Portée',A.tir?'à distance':String(Math.round(Math.max(...A.c.map(c=>c.sol?c.sol+26:c.r))*S.port))]]}
function jauges(k){const A=ARMES[k],T_=A.c.reduce((s,c)=>s+c.d*(c.ch||.68),0),m=Math.max(...A.c.map(c=>c.deg*(c.n||1)));return[['Force',clamp(m/68,0,1)],['Vitesse',clamp(A.c.length/T_/7,0,1)],['Portée',A.tir?1:clamp((Math.max(...A.c.map(c=>c.sol?c.sol+18:c.r))-24)/44,0,1)]]}
const legende=(k,ty)=>ty==='rel'?DET[k]?.l:ty==='pouv'?DETP[k]?.l:DETA[k];
/* ================= vitrine : l'objet en grand, en volume, qui tourne dans son décor ================= */
const VK=new Corps(170,170,85,100),VT=mkCanvas(170,170);VT.fixe=1;VK.gp=1.6;
const THEMES={feu:['#1c0608','#5a1a10','#c4481a'],givre:['#061226','#17406e','#5fa8d8'],foudre:['#120e2a','#3a2f6a','#a89030'],sang:['#14040a','#4e0f1e','#a02036'],ombre:['#0c0618','#321a5c','#6a3ab0'],acier:['#0c1018','#2c3648','#66748e'],or:['#150c06','#4a3212','#b0842a'],arme:['#0e0c16','#2e2a42','#5c5678']};
const _vf={};
/* fond peint par famille : dégradé tramé et motif */
function fondV(th,W,H){const k=th+W+'x'+H;if(_vf[k])return _vf[k];const c=mkCanvas(W,H),g=c.getContext('2d'),im=g.createImageData(W,H),d=im.data,C=(THEMES[th]||[mixH(th,'#08050c',.86),mixH(th,'#08050c',.62),mixH(th,'#08050c',.2)]).map(rgb);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const q=Math.hypot((x-W/2)/(W*.62),(y-H*.5)/(H*.78)),t=clamp(1-q+(fbm(x/15,y/11,5)-.5)*.5,0,1),b=BAYER[(y&3)*4+(x&3)]+.47,u=Math.min(1,Math.floor(t*6+b)/6),a=u<.5?C[0]:C[1],e=u<.5?C[1]:C[2],v=u<.5?u*2:(u-.5)*1.15,i=(y*W+x)*4;for(let j=0;j<3;j++)d[i+j]=a[j]+(e[j]-a[j])*v;d[i+3]=255}g.putImageData(im,0,0);const cl=(o)=>{const z=THEMES[th]||C.map(q=>'#'+q.map(v=>v.toString(16).padStart(2,'0')).join(''));return mixH(z[0],'#000000',o||.35)};g.fillStyle=cl();
  const P=(...p)=>{g.beginPath();for(const q of p)g.lineTo(q[0],q[1]);g.fill()};switch(th){case'feu':for(let i=0;i<W/7;i++){const h=8+hash(i,3)*H*.3,x=i*7;P([x-6,H],[x-3+hash(i,4)*3,H-h*.5],[x+hash(i,5)*4,H-h],[x+4,H-h*.45],[x+8,H])}break;case'givre':for(let i=0;i<W/9;i++){const h=8+hash(i,6)*H*.36,x=i*9;P([x-5,H],[x+hash(i,7)*8-4,H-h],[x+6,H]);const h2=5+hash(i,8)*H*.22;P([x-4,0],[x+hash(i,9)*6-3,h2],[x+5,0])}break;case'foudre':for(let i=0;i<9;i++)for(let j=0;j<3;j++){g.beginPath();g.arc(i*W/8,2+j*3-hash(i,j)*7,W*.09*(1-j*.2),0,TAU);g.fill()}break;case'sang':for(let i=0;i<W/6;i++){const l=4+hash(i,10)*H*.42,x=i*6|0;g.fillRect(x,0,3+(i%3===0),l|0);g.fillRect(x-1,(l|0)-2,5+(i%3===0),4)}break;case'ombre':for(let i=0;i<7;i++){const x=i*W/6,h=H*(.24+hash(i,11)*.3);g.beginPath();g.moveTo(x-W*.13,H);g.quadraticCurveTo(x-W*.05,H-h*.4,x+Math.sin(i)*9,H-h);g.quadraticCurveTo(x+W*.04,H-h*.3,x+W*.13,H);g.fill()}break;case'acier':for(const[x,r]of[[W*.1,H*.34],[W*.92,H*.42]]){for(let i=0;i<10;i++){const a=i/10*TAU;g.save();g.translate(x,H*.86);g.rotate(a);g.fillRect(r-2,-4,7,8);g.restore()}g.beginPath();g.arc(x,H*.86,r,0,TAU);g.arc(x,H*.86,r*.6,0,TAU,true);g.fill()}break;default:for(const s of[0,1]){const x=s?W-9:0;g.fillRect(x,0,9,H);g.fillRect(x-(s?4:0),0,13,7);g.fillRect(x-(s?4:0),H-8,13,8)}}
  return _vf[k]=c}
class Vitrine{
  constructor(cv,o){this.cv=cv;this.g=cv.getContext('2d');this.g.imageSmoothingEnabled=false;this.o=o;this.t=rnd(6);this.e=o.e||1.7;this.p=Array.from({length:o.np??12},()=>({x:rnd(cv.width),y:rnd(cv.height),v:rnd(.5,1.3),q:rnd(TAU)}));this.dess(0)}
  dess(dt){this.t+=dt;const{cv,g,o,t}=this,W=cv.width,H=cv.height,cx=W/2|0,cy=H*(o.cy||.54)|0,c=o.c;g.globalAlpha=1;g.globalCompositeOperation='source-over';if(!o.nu)g.drawImage(fondV(o.th,W,H),0,0);else g.clearRect(0,0,W,H);
    /* rayons */g.globalCompositeOperation='lighter';const R=Math.hypot(W,H)*.6,nr=o.r===2?12:8;for(let i=0;i<nr;i++){const a=t*(o.r===2?.34:.2)+i*TAU/nr,w=o.r===2?.13:.1;g.globalAlpha=o.r===2?.17:.09;g.fillStyle=c;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a-w)*R,cy+Math.sin(a-w)*R);g.lineTo(cx+Math.cos(a+w)*R,cy+Math.sin(a+w)*R);g.fill()}g.globalAlpha=.55+.1*Math.sin(t*2);const h=glow(c,H*.5);g.drawImage(h,cx-h.width/2|0,cy-h.height/2|0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
    /* ombre portée, puis l'objet */const b=Math.sin(t*1.8)*2.4;g.globalAlpha=.4;g.fillStyle='#05030a';g.beginPath();g.ellipse(cx,cy+this.e*17,this.e*(8-b*.3),this.e*2,0,0,TAU);g.fill();g.globalAlpha=1;const q=o.i,ar=q[0]==='arme';VK.net((ar&&q[1]==='arc'?2.6:Math.PI/2)+Math.sin(t*.9)*(ar?.5:.42),this.e*(ar?.92:1));VK.lx=-.45;FORMI[q[0]](...q.slice(1),VK);VK.fin().toile(VT);const[x0,y0,x1,y1]=VK.b,X=cx-(x1-x0)/2|0,Y=cy-(y1-y0)/2-3+b|0;if(o.cache){const s=tinted(VT,'#05030a');VT._t={};g.drawImage(s,X,Y)}else{g.drawImage(VT,X,Y);if(VT.lu){g.globalCompositeOperation='lighter';g.globalAlpha=.3+.2*Math.sin(t*3);for(let i=0;i<VT.lu.length;i+=3){g.fillStyle=VT.lu[i+2].css??=`rgb(${VT.lu[i+2].R[4].join()})`;g.fillRect(X+VT.lu[i],Y+VT.lu[i+1],1,1)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}}
    /* poussières de la famille */for(const p of this.p){const f=o.th;if(f==='feu'||f==='or'||f==='ombre'){p.y-=p.v*dt*(f==='feu'?26:12);p.x+=Math.sin(t*2+p.q)*dt*9}else if(f==='givre'){p.y+=p.v*dt*13;p.x+=Math.sin(t*1.4+p.q)*dt*11}else if(f==='sang'){p.y+=p.v*dt*30}else if(f==='foudre'){if(Math.random()<dt*2){p.x=rnd(W);p.y=rnd(H)}}else{p.y-=p.v*dt*9;p.x+=p.v*dt*5}if(p.y<-2)p.y=H+2;if(p.y>H+2)p.y=-2;if(p.x<0)p.x=W;if(p.x>W)p.x=0;g.globalAlpha=(.4+.6*Math.abs(Math.sin(t*2*p.v+p.q)));g.fillStyle=p.v>1.1?'#fff6e0':c;const z=f==='foudre'||f==='givre'&&p.v>1?2:1;g.fillRect(p.x|0,p.y|0,z,f==='sang'?3:z)}g.globalAlpha=1}
}
/* les formes savent dessiner dans un autre corps que celui des petites icônes */
for(const k in FORMI){const f=FORMI[k];FORMI[k]=function(...a){const C=a[a.length-1] instanceof Corps?a.pop():null;if(!C)return f(...a);const o=IKR.k;IKR.k=C;try{return f(...a)}finally{IKR.k=o}}}
const themeDe=(ty,k)=>ty==='rel'?REL[k].f||'or':ty==='arme'?'arme':POUV[k].c;
