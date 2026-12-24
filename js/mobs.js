'use strict';
/* mobs.js — où et comment les monstres apparaissent : chaque espèce dans son milieu, par petits groupes de la même espèce,
   loin des villages, des sanctuaires et des chemins ; peu d'attaquants à la fois ; arrivées annoncées dans les salles. */
const MILIEU={loup:'bois',sanglier:'pre',gelee:'eau',souris:'bois',banditE:'route',corbeau:'pre',epouv:'pre',
 araignee:'bois',sporeux:'bois',follet:'eau',gobe:'bois',dame:'eau',lutin:'pre',cerf:'pre',souchard:'bois',sorciereF:'ruine',
 crapaud:'eau',moustique:'eau',noye:'eau',limace:'pre',sangsue:'eau',alchi:'route',parasite:'ruine',totem:'ruine',croco:'eau',
 loupb:'bois',troll:'roche',golemg:'roche',spectreg:'ruine',harpie:'roche',eclatv:'roche',crabeg:'eau',gele:'ruine',ours:'bois',
 scorpion:'pre',momie:'ruine',assassinM:'route',serpent:'pre',vautour:'pre',scarabee:'roche',gardienP:'ruine',pretre:'ruine',
 diablotin:'route',salamandre:'eau',chevfeu:'route',elemf:'eau',scorie:'roche',molosse:'pre',magma:'eau',craneard:'ruine',damne:'ruine',
 gardeR:'route',lancier:'route',ange:'ruine',magev:'ruine',gargouille:'ruine',chiend:'pre',armure:'ruine',oeilroy:'pre',abime:'eau',
 noyeR:'eau',meduse:'eau',murene:'eau',raie:'eau',crabec:'eau',sirene:'eau',naufrage:'ruine',golemv:'roche',cavaliere:'route',lamevive:'ruine',moineF:'ruine',geantO:'roche',renardN:'bois',phalene:'bois',automate:'route',jardinier:'pre',heuremorte:'ruine',huissier:'route',gardeO:'route',dette:'ruine'};
/* ce qu'il y a autour d'une case : eau, chemin, paroi ou grands arbres, dallage, roche */
function milieuDe(M,x,y,arb){const n={eau:0,route:0,bois:0,ruine:0,roche:0,pre:0};let rt=99,mur=0;for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){const k=M.at(x+i,y+j),d=Math.max(Math.abs(i),Math.abs(j));if(k===4&&d<4)n.eau++;else if(k===2||k===7)rt=Math.min(rt,d);else if(k===5&&d<4)mur++;else if(k===6&&d<4)n.ruine++;else if(k===3&&d<3)n.roche++;if(d<4&&arb.has((y+j)*M.W+x+i))n.bois++}
  return{rt,eau:n.eau>1?3:0,bois:n.bois>1?3:mur>5?2:n.bois,ruine:n.ruine>3?3:0,roche:n.roche>7?3:n.roche>3?1.5:0,pre:mur<2&&n.eau<2&&n.bois<3?3:0,route:rt>2&&rt<6?3:0}}
function peuple(M,z,Z,R,okp,occ,entries,e0,far){const W=M.W,H=M.H,arb=new Set();for(const p of M.props)if((PROPS[p.n]?.[3].s||0)>=1&&/oak|pine|pomm|giant|arbre|mangrove|dead|bigshroom|palm|cactus|souch/.test(p.n))arb.add((p.y>>4)*W+(p.x>>4));
  const doux_=z==='vhal',N=doux_?25:Z.i>8?38:33,min=doux_?11:9,L=[],sp=[...new Set(Z.spawn)],vu={};let essais=0;
  while(L.length<N&&essais++<N*170){const x=4+R()*(W-8)|0,y=4+R()*(H-8)|0;if(!okp(x,y)||M.sol[y*W+x])continue;if(L.some(q=>dist(q[0],q[1],x,y)<min))continue;if(M.spawns.some(o=>dist(o.x,o.y,x,y)<min+1))continue;
    /* zones calmes : villages, sanctuaires, portes */if(entries.some(p=>dist(p.x,p.y,x,y)<(p.r||6)+(doux_?9:7)))continue;
    const f=milieuDe(M,x,y,arb),d=clamp(dist(x,y,e0.x,e0.y)/far,0,1),rang=clamp(d*1.08,0,.999)*sp.length;if(f.rt<3)continue;
    let best=null,bs=1.2;for(let i=0;i<sp.length;i++){const id=sp[i],h=MILIEU[id],s=(h?f[h]:1.6)-Math.abs(i+.5-rang)*.5-(vu[id]||0)*.34+R()*.7;if(s>bs){bs=s;best=id}}if(!best)continue;
    const m=MOBS[best],lourd=m.hp>130||['root','turret','ambush','guard','guard2','awake','duel','caster'].includes(m.mv),pack=m.mv==='pack';let n=lourd?1:pack?2:1;if(d>.35&&!lourd&&R()<.55)n++;if(!doux_&&d>.6&&pack&&R()<.4)n++;if(doux_&&d<.22)n=1;n=Math.min(3,n);
    vu[best]=(vu[best]||0)+1;L.push([x,y]);M.spawns.push({x,y,ids:Array(n).fill(best),r:2.4,lv:Math.round(lerp(Z.lv[0],Z.lv[1],clamp(d*1.05,0,1)))})}
  /* camps : trois hommes au plus dans la première région, quatre ailleurs */for(const s of M.spawns)if(s.camp&&s.ids.length>(doux_?3:4))s.ids=s.ids.slice(0,doux_?3:4)}
/* combien de monstres peuvent s'occuper du héros en même temps, selon son niveau */
const maxMob=()=>{const S=G.S,l=S?.lv||1,b=l<5?2:l<11?3:l<22?4:5;return S?.diff==='cendre'?b+2:S?.diff==='conte'?Math.max(2,b-1):b};
const enChasse=()=>{let n=0;for(const q of G.mobs)if(q.aggro&&!q.dead&&!q.ally&&!q.d.boss&&dist(q.x,q.y,G.P.x,G.P.y)<330)n++;return n};
/* un monstre qui n'a pas encore vu le héros attend si la mêlée est pleine ; frappé, il réagit toujours */
const place=m=>m.d.boss||m.elite||m.d.mini||G.M.dark||G.M.arena||enChasse()<maxMob();
/* chacun son tour : deux coups préparés à la fois, trois plus tard */
const tour=m=>{if(m.d.boss||m.elite||m.d.mini)return true;let n=0;for(const q of G.mobs)if(q!==m&&q.st==='wind'&&!q.dead&&!q.ally)n++;return n<((G.S?.lv||1)<8?1:(G.S?.lv||1)<24?2:3)+(G.S?.diff==='cendre'?1:0)};
/* salles de donjon : groupes d'une ou deux espèces, plus petits au début */
function groupe(pool,n,lv,R){n=Math.min(n,lv<8?2:lv<18?3:4);const a=pool[R()*pool.length|0],b=R()<.45?pool[R()*pool.length|0]:a;return Array.from({length:n},(_,i)=>i===n-1?b:a)}
