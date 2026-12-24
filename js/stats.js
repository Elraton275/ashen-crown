'use strict';
/* stats.js — calcul centralisé : toutes les sources passent par add(), qui garde l'origine de chaque valeur */
const eff=n=>n<=30?n:n<=60?30+(n-30)*.6:48+(n-60)*.3;
const wBase=il=>10+2.1*il+.028*il*il;
const itemPow=it=>{const B=BASE[it.b],F=WST[B.fam];return wBase(it.il)*F.d*(1+.06*it.r)*(1+.055*it.up)};
const itemDef=it=>{const B=BASE[it.b],s=B.slot;return(SLD[s]||(s==='bouclier'?.22:0))*(7+2.7*it.il)*(.65+.35*(B.w??1))*(1+.06*it.r)*(1+.06*it.up)};
const xpNeed=l=>Math.round((6+2.1*l)*37*(1+l*.012));
const condOk=(c,S)=>!c||c.split('|').some(o=>o.split('&').every(k=>k[0]==='!'?!S.f[k.slice(1)]:S.f[k]));
const mlv=k=>G.S.mast[k]?.l||0;
function reqOk(req,o={}){const S=G.S;for(const k in req){if(k==='lore'){if(!S.f['lore_'+req[k]])return false}else if(k==='talent')return false;else if(k.startsWith('m_')){if(mlv(k.slice(2))<req[k])return false}else if((G.P?.s?.A?.[k]??S.at[k])<req[k])return false}return true}
const LOREN={manuscrit:'Manuscrit de Vesper (Laboratoire, Marais)',serment:'Serment du Néant (Mine des Condamnés, Profondeurs)'};
const reqText=req=>Object.entries(req||{}).filter(([k])=>k!=='talent').map(([k,v])=>({t:k==='lore'?LOREN[v]:k.startsWith('m_')?`Maîtrise ${MAST[k.slice(2)]} ${v}`:`${ATTR[k][0]} ${v}`,ok:reqOk({[k]:v})}));
function calcStats(S,bf=[]){const s={src:{}},add=(k,v,l)=>{if(!v)return;s[k]=(s[k]||0)+v;(s.src[k]??=[]).push([l,v])};for(const k in MODS)s[k]=0;for(const k in FLAGS)s[k]=0;
  const mods=(o,m,l)=>{for(const k in o)if(k!=='spell')add(k,k.startsWith('k_')?1:o[k]*m,l)};
  for(const t in S.tal){const[tr,i]=t.split('.'),T=TREES[tr]?.t[i];if(T)mods(T[2],S.tal[t],'Talent : '+T[0])}
  const sets={};let w=0,def=0,armUp=0;
  for(const sl in S.eq){const it=S.eq[sl];if(!it||sl==='arme2')continue;const B=BASE[it.b],nm=B.n;mods(B.fx,1+(B.r>=3?0:it.il*.012),nm);for(const[k,v]of it.af)add(k,v,nm);for(const r of it.sk){const[id,q]=r.split(':'),R=RUNES[id];if(R)for(const k in R[2])add(k,R[2][k]*+q*(S.tal['ench.3']?2:1),R[0])}if(it.en?.m)mods(it.en.m,1,'Enchantement');
    if(B.set)sets[B.set]=(sets[B.set]||0)+1;if(B.slot!=='arme'){const d=itemDef(it);def+=d;if(it.up&&ARMSL.includes(B.slot))armUp+=d}w+=(B.w??(B.slot==='arme'?{dague:.4,epee:1,double:1,arc:.7,baton:.6,grimoire:.4,sceptre:.8,lance:1.2,hache:1.4,arbalete:1.5,hallebarde:1.9,espadon:2.4,marteau:2.6}[B.fam]:B.slot==='bouclier'?1.4:0))*(B.slot==='torse'?2:1)}
  for(const k in sets)for(const n of[2,4,6])if(sets[k]>=n)mods(SETS[k].b[n],1,`Ensemble ${STY[k].n} (${n})`);s.sets=sets;
  for(const b of bf)if(b.m)mods(b.m,b.q||1,b.n);
  const A=s.A={};for(const a in ATTR)A[a]=S.at[a]+Math.round(s[a]||0);const e=a=>eff(A[a]);
  add('hp',90+S.lv*6,'Niveau');add('hp',e('VIT')*9,'Vitalité');add('healP',e('VIT')*.5,'Vitalité');add('mp',30+S.lv*.8,'Niveau');add('mp',e('SAG')*4,'Sagesse');add('mpR',.8+e('SAG')*.055,'Sagesse');add('durP',e('SAG')*.6,'Sagesse');add('st',90+e('END')*2,'Endurance');add('stRP',e('END')*1,'Endurance');
  add('poiseD',e('FOR')*.8,'Force');add('asp',e('DEX')*.32,'Dextérité');add('crit',4+e('DEX')*.2,'Dextérité');add('dodgeC',-e('DEX')*.5,'Dextérité');add('spP',e('INT')*1.7,'Intelligence');add('enchP',e('INT')*.6,'Intelligence');add('def',e('DEF')*1.7,'Défense');add('block',e('DEF')*.4,'Défense');add('poise',e('DEF')*.8,'Défense');add('healP',e('FOI')*1,'Foi');add('el_lumiere',e('FOI')*1.3,'Foi');add('resA',e('FOI')*.2,'Foi');add('lootP',e('CHA')*1.2,'Chance');add('crit',e('CHA')*.12,'Chance');add('goldP',e('CHA'),'Chance');
  if(s.k_armorer)def+=armUp*.25;add('def',def,'Équipement');if(s.k_faithdef)add('def',A.FOI*1.5,'Serment');s.DEF=s.def*(1+s.defP/100);if(s.k_living)add('spP',s.DEF*.12,'Armure Vivante');
  s.HP=Math.round(s.hp*(1+s.hpP/100));s.MP=Math.round(s.mp*(1+s.mpP/100));s.ST=Math.round(s.st);
  s.cap=7+(e('END')*.16+e('FOR')*.08)*(1)+7*s.weight/100;s.load=w;s.heavy=w>s.cap*1.35?2:w>s.cap?1:0;
  const wp=S.eq.arme;if(wp){const B=BASE[wp.b],F=WST[B.fam];let sc=0;s.scal=[];for(const a in B.sc){const v=a in ATTR?A[a]:(S.mast[a]?.l||0),q=GR[B.sc[a]]*eff(v)*.016;sc+=q;s.scal.push([a in ATTR?ATTR[a][0]:MAST[a],B.sc[a],q])}const m=S.mast[B.fam]?.l||0;s.wp=itemPow(wp)*(1+sc)*(1+m*.012)*(s.k_temper?1+wp.up*.02:1);s.wf=B.fam;s.F=F;s.wel=wp.en?.el||B.el;s.welP=(B.el?30:0)+(wp.en?.el?28:0)}else{s.wp=wBase(1)*.6;s.wf='epee';s.F={...WST.dague,r:18,n:2};s.wel=null;s.welP=0}
  const mag=s.F.mag;s.sb=(9+2*Math.max(mag?wp.il:0,S.lv*.9)+.026*Math.max(mag?wp.il:0,S.lv*.9)**2)*(s.wf==='baton'?1.3:s.wf==='grimoire'?1.22:s.wf==='sceptre'?1.12:.88)*(mag?1+.055*wp.up:1);
  s.twohand=!S.eq.bouclier;if(s.k_twohand&&s.twohand)add('allP',18,'Deux mains');if(s.k_bossp){const n=Object.keys(S.f).filter(f=>f.startsWith('boss_')).length;add('allP',4*n,'Trophées de boss')}
  s.crit=Math.min(75,s.crit);s.cdr=Math.min(50,s.cdr);s.costP=Math.max(-60,s.costP);s.dodgeC=Math.max(-65,s.dodgeC);s.asp=Math.min(70,s.asp);s.ls=Math.min(15,s.ls);s.spd=clamp(s.spd,-40,35);return s}
const dmgRed=(def,lv)=>def/(def+40+9*lv);
const mobHP=(m,lv)=>Math.round(m.hp*(m.boss||m.leg?1.8+Math.pow(lv/12,1.75):1.1+Math.pow(lv/11,1.6)));
const mobDmg=(m,lv)=>m.dmg*(m.boss||m.leg?1.25*(1+lv/10):(1+lv/12)*Math.min(1.45,.95+lv/45));
const mobXP=(m,lv)=>Math.round((6+2.1*lv)*clamp(Math.sqrt(m.hp/(22+3*m.lv)),.6,2.2)*(m.boss||m.leg?14:m.mini?6:1));
/* maîtrises : gain réduit quand l'ennemi est trop faible pour le niveau de maîtrise */
function gainM(k,x,lv=G.S.lv){const S=G.S,m=S.mast[k]??={l:0,x:0};if(m.l>=50)return;if(!MCRAFT.includes(k)){const gap=lv*1.1+4-m.l;if(gap<=0)return;x*=clamp(gap/6,.1,1)}m.x+=x;const n=l=>14+l*9;while(m.x>=n(m.l)&&m.l<50){m.x-=n(m.l);m.l++;UI.toast(`Maîtrise ${MAST[k]} ${m.l}`,'#c9b48a');if([5,10,20,30].includes(m.l)){S.tp++;UI.toast('+1 point de talent','#ffd98a')}Bus.emit('mast',k)}}
