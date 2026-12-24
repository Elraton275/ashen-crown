'use strict';
/* hero.js — personnage modulaire : corps, cheveux, 8 emplacements d'armure, armes et boucliers en couches */
const SKINS=['#fbe3d0','#f3cdb0','#eab98f','#dca177','#cd8c60','#b8774c','#a2643d','#8a5232','#714128','#5a3220','#452519','#331b13','#9fb0a8','#b99cc4'];
const HAIRC=['#17141c','#33231c','#54341f','#7c4b26','#a86e35','#d9a650','#f0d99a','#efe9e2','#9a9aa8','#a5311f','#d9582b','#5d2a6e','#2c4f8f','#2d7a6b','#c9628f'];
const EYEC=['#4a2f1c','#2b5d8c','#3d7d4a','#7a7f8c','#b8862b','#7c3fa0','#b32d2d','#3fb6c4'];
const HAIRS=['Rasé','Court','Ébouriffé','Raie de côté','Carré','Mi-long','Long','Très long','Queue-de-cheval','Queue haute','Chignon','Double chignon','Tresse','Deux tresses','Crête','Bouclé','Afro','Frange longue','Undercut','Moine','Locks','Vagues','Guerrier nordique','Chauve'];
const MORPHS=[{n:'Athlétique',w:0,h:0},{n:'Svelte',w:-.7,h:.6},{n:'Robuste',w:1,h:0},{n:'Menue',w:-1,h:-1.2,c:1},{n:'Élancée',w:-.6,h:.4,c:1},{n:'Voluptueuse',w:.5,h:-.3,c:1},{n:'Trapue',w:1.3,h:-1.6}];
const BEARDS=['Aucune','Barbe de trois jours','Moustache','Bouc','Barbe courte','Barbe longue','Favoris'];
const SCARS=['Aucune','Joue gauche','Œil droit','Balafre en croix','Menton'],TATTOOS=['Aucun','Runes du bras','Marque frontale','Peintures de guerre','Cercle arcanique'],MARKS=['Aucune','Tache claire','Grain de beauté','Marque de Cendre'];
/* familles esthétiques : m=métal, c=tissu, t=liseré, g=lueur ; h/b/p = casque, torse, épaules */
const STY={
  nu:{n:''},
  vagabond:{n:'du Vagabond',m:'#7d6a55',c:'#7a5a3e',t:'#b59a6c',h:'hood',b:'tunic',p:'cloth',k:'#5d4630'},
  ecuyer:{n:'de l\'Écuyer',m:'#8d8f98',c:'#6e3b2c',t:'#c79a57',h:'coif',b:'leather',p:'leather',k:'#7a2f2a'},
  arcaniste:{n:'de l\'Arcaniste',m:'#6b6f9a',c:'#38316b',t:'#c9a94e',h:'hood',b:'robe',p:'cloth',k:'#2c2658'},
  chevalier:{n:'du Chevalier',m:'#a3adbd',c:'#8f2731',t:'#d9b45a',h:'knight',b:'plate',p:'plate',k:'#8f2731'},
  bandit:{n:'du Coupe-jarret',m:'#6d6a66',c:'#4b4a3c',t:'#8c3b2b',h:'mask',b:'leather',p:'leather',k:'#3c3a30'},
  chasseur:{n:'du Chasseur',m:'#7b6b52',c:'#3f5a35',t:'#b98a4a',h:'feather',b:'leather',p:'fur',k:'#38502f'},
  sylvestre:{n:'Sylvestre',m:'#6f7f3f',c:'#2f5a3c',t:'#c7d66a',g:'#9ef07a',h:'leaf',b:'tunic',p:'leaf',k:'#4c7a35'},
  sorcier:{n:'du Sorcier',m:'#7c5a9c',c:'#4b2a66',t:'#e0b04a',g:'#c58cff',h:'witch',b:'robe',p:'cloth',k:'#3a1f52'},
  marais:{n:'de Chitine',m:'#6e7a3a',c:'#3e4a33',t:'#a7b04c',g:'#b9e04a',h:'chitin',b:'plate',p:'spike',k:'#3c4a2c'},
  alchimiste:{n:'de l\'Alchimiste',m:'#a5793f',c:'#5a4a3a',t:'#6fc28a',g:'#7dffb0',h:'goggles',b:'coat',p:'leather',k:'#4a3b2e'},
  glace:{n:'de Givre',m:'#8fc4e8',c:'#3f5f8f',t:'#eef8ff',g:'#9fe6ff',h:'horned',b:'plate',p:'spike',k:'#dfe9f2'},
  desert:{n:'des Rois Morts',m:'#d6a63c',c:'#e6d3a3',t:'#2f8f9c',g:'#ffd86b',h:'pharaoh',b:'tunic',p:'plate',k:'#c9b27a'},
  assassin:{n:'de l\'Ombre',m:'#4a4a5a',c:'#23222e',t:'#8a2336',h:'mask',b:'leather',p:'leather',k:'#1c1b26'},
  necro:{n:'du Nécromancien',m:'#b9b39a',c:'#2a2433',t:'#6fd6a0',g:'#7affc0',h:'skull',b:'robe',p:'bone',k:'#1d1826'},
  demon:{n:'Démoniaque',m:'#7a2028',c:'#2b1218',t:'#ff8a3c',g:'#ff6a2a',h:'horns',b:'plate',p:'spike',k:'#5a1218'},
  dragon:{n:'Draconique',m:'#b5522d',c:'#4a2a22',t:'#f0b04a',g:'#ffb35a',h:'dragon',b:'plate',p:'scale',k:'#7a2c1a'},
  noir:{n:'du Chevalier Noir',m:'#3f4250',c:'#1c1c26',t:'#8c93a8',h:'great',b:'plate',p:'spike',k:'#14141c'},
  sacre:{n:'Sacrée',m:'#ece6d2',c:'#f4efe0',t:'#e8b93f',g:'#ffe79a',h:'halo',b:'plate',p:'plate',k:'#f0e8d0'},
  royal:{n:'Royale',m:'#d9b45a',c:'#4a2168',t:'#fff0b8',g:'#ffe07a',h:'crown',b:'plate',p:'plate',k:'#5d2a86'},
  abyssal:{n:'Abyssale',m:'#3a2a5c',c:'#15101f',t:'#b05cff',g:'#b05cff',h:'void',b:'plate',p:'spike',k:'#1a1030'},
  civil:{n:'Bourgeoise',m:'#8a7a6a',c:'#3d6a7a',t:'#e6d2a0',h:'cap',b:'coat',p:'cloth',k:'#7a4a3a'},
};
const dyeSty=(S,d)=>d?{...S,m:mixH(S.m,d,.55),c:mixH(S.c,d,.7),k:mixH(S.k,d,.7)}:S;
const DEF_LOOK=()=>({skin:2,morph:0,hair:2,hairC:2,eye:1,beard:0,scar:0,tat:0,mark:0});

/* pose : bb=balancement, f1/f2=pas avant/arrière, u1/u2=levée, ln=inclinaison, cr=accroupi, al=bras gauche */
const POSES={
  idle:[0,.35,.7,.35].map(b=>({bb:b,al:0})),
  run:[...Array(8)].map((_,i)=>{const a=i/8*TAU;return{bb:-Math.abs(Math.sin(a))*1.3+.4,f1:Math.sin(a)*3.4,f2:-Math.sin(a)*3.4,u1:Math.max(0,Math.cos(a))*2.4,u2:Math.max(0,-Math.cos(a))*2.4,al:-Math.sin(a)*2.6,ln:1.1}}),
  wind:[{bb:.6,f1:1.8,f2:-1.8,ln:-1.2,al:2,cr:.6}],strike:[{bb:.5,f1:3.2,f2:-3,ln:2.4,al:-2,cr:1}],rec:[{bb:.2,f1:2.2,f2:-2,ln:1,al:-1,cr:.4}],
  cast:[{bb:-.4,f1:1,f2:-1,ln:-.6,al:4,up:1},{bb:-.8,f1:1,f2:-1,ln:1,al:5,up:1}],block:[{bb:.9,f1:1.6,f2:-1.6,cr:1.3,al:3,ln:.4}],hurt:[{bb:.3,f1:-1.4,f2:1.6,ln:-2.6,al:-2}],drink:[{bb:-.3,al:0,ln:-.8}],
};
function drawHero(P,L,dir,ps,E,gh){ // gh : dessine seulement l'équipement (icônes)
  const M=MORPHS[L.morph]||MORPHS[0],sk=SKINS[L.skin]||L.skin,sR=ramp(sk),bb=ps.bb||0,cr=ps.cr||0,f1=ps.f1||0,f2=ps.f2||0,u1=ps.u1||0,u2=ps.u2||0,ln=dir==='s'?(ps.ln||0):0,al=ps.al||0;
  const hw=4.1+M.w*.75,hip=-10.5-M.h*.6+cr+bb*.4,sh=-19-M.h+cr*1.2+bb,hd=-24.2-M.h+cr*1.3+bb,side=dir==='s',back=dir==='u';
  const g=s=>E[s]&&STY[E[s].st]&&E[s].st!=='nu'?dyeSty(STY[E[s].st],E[s].dye):null,to=g('torse'),lg=g('jambes'),bt=g('pieds'),gl=g('mains'),ep=g('epaules'),cp=g('cape'),be=g('ceinture'),he=g('tete');
  const long=to&&(to.b==='robe'||to.b==='coat'),K=c=>CI(c);
  const cape=(front)=>{if(!cp)return;const c=cp.k,fl=(side?-ln*1.2:0)-Math.abs(f1)*.5*(side?1:0),sw=Math.sin((f1||bb*2)*.8)*.9;
    if(side){P.poly([[-1.5,sh-1.5],[1,sh-1],[-1.6+fl*.4,hip],[-3.2+fl,-2.2+cr*.4],[-7.4+fl*1.6,-1.6+sw],[-5.4+fl*.6,hip+1]],c,.72,.22,{fold:1.5});if(cp.t)P.line(-7+fl*1.6,-2+sw,-3.2+fl,-2.4,ramp(cp.t)[3])}
    else if(back){P.poly([[-hw-.8,sh-1.6],[hw+.8,sh-1.6],[hw+2.2+sw,-2.4],[2+sw,-1.2],[-2+sw,-1.8],[-hw-2.2+sw,-2.2]],c,.75,.25,{fold:1.25,ph:sw});if(cp.t){P.line(-hw-1.6+sw,-3,hw+1.6+sw,-3,ramp(cp.t)[3]);P.px(-.5,sh+3,ramp(cp.t)[4],1,3);P.px(-1.5,sh+4,ramp(cp.t)[4],3,1)}}
    else{P.poly([[-hw-1.4,sh],[hw+1.4,sh],[hw+2.6+sw,-2.6],[-hw-2.6+sw,-2.6]],c,.4,.08,{fold:1.3})}};
  const leg=(x,f,u,near)=>{const fx=side?x+f:x,fy=-u-(side?0:Math.max(0,-f)*.35),kx=side?x+f*.65+.5:x,ky=hip/2-.2-u*.6;
    if(!gh)P.cap(x,hip,kx,ky,2.1,1.8,sk,{b:near?0:-.13}).cap(kx,ky,fx,fy-1.4,1.7,1.5,sk,{b:near?0:-.13});
    if(!gh&&!lg)P.cap(x,hip,x+(kx-x)*.45,hip+2.6,2.3,2.2,'#cfc4ae',{b:near?0:-.13});
    if(lg){const pl=lg.b==='plate',c=pl?lg.m:lg.c;P.cap(x,hip,kx,ky,2.4,2.05,lg.c,{b:near?0:-.13}).cap(kx,ky,fx,fy-1.6,pl?2.1:1.9,1.7,c,{b:near?0:-.13});if(pl){P.ball(kx+(side?.5:0),ky,1.6,1.5,lg.m,{b:.1});P.px(kx-.5,ky-1,ramp(lg.t)[4])}}
    if(bt){const pl=bt.b==='plate',c=pl?bt.m:mixH(bt.c,'#2a1a10',.35);P.cap(kx*.3+fx*.7,ky*.35+fy*.65-1,fx,fy-1.3,2,1.9,c,{b:near?0:-.13}).ball(fx+(side?1.2:0),fy-.9,side?2.7:2.05,1.35,c,{b:near?0:-.1});P.px(fx-1.5,fy-4,ramp(bt.t)[near?4:3],3,1)}
    else if(!gh)P.ball(fx+(side?.9:0),fy-.8,side?2.2:1.7,1.1,sk)};
  const arm=(sx,ax,ay,far)=>{const ex=(sx+ax)/2+(side?-.6:Math.sign(sx)*.7),ey=(sh+ay)/2+.5,o={b:far?-.15:0},slv=to&&(to.b==='robe'||to.b==='coat'||to.b==='tunic'||to.b==='plate'||to.b==='leather');
    if(!gh)P.cap(sx,sh+.6,ex,ey,1.6,1.45,sk,o).cap(ex,ey,ax,ay,1.4,1.2,sk,o);
    if(!gh&&L.tat===1&&!slv){P.px(ex-.5,ey-1,'#2f6f8c');P.px(ex-.5,ey+1,'#2f6f8c')}
    if(slv){P.cap(sx,sh+.6,ex,ey,1.95,1.75,to.b==='plate'?mixH(to.m,to.c,.35):to.c,o);if(to.b!=='tunic')P.cap(ex,ey,ax,ay-.8,1.7,to.b==='robe'?2.2:1.5,to.b==='plate'?to.m:to.c,o)}
    if(gl){P.cap((ex+ax)/2,(ey+ay)/2,ax,ay,gl.b==='plate'?1.9:1.7,1.7,gl.b==='plate'?gl.m:mixH(gl.c,'#3a2414',.3),o);P.px((ex+ax)/2-1,(ey+ay)/2-.6,ramp(gl.t)[3],2,1)}
    else if(!gh)P.ball(ax,ay,1.45,1.4,sk,o)};
  const pauldron=(x,far)=>{if(!ep)return;const y=sh-.2,o={b:far?-.12:.05},c=ep.m;switch(ep.p){case'plate':P.ball(x,y,2.9,2.5,c,o);P.px(x-2,y+1.4,ramp(ep.t)[4],4,1);break;case'spike':P.ball(x,y,2.8,2.3,c,o);{const d=side?0:Math.sign(x);P.poly([[x-1+d,y-1.4],[x+1+d,y-1.2],[x+d*2.4,y-5]],c,1,.5)}if(ep.g)P.px(x-.5,y,ep.g);break;case'scale':P.ball(x,y+1,2.7,2,c,{b:-.1});P.ball(x,y-.4,2.7,2,c,o);P.px(x-1,y-1,ramp(ep.t)[4]);break;
    case'fur':for(let i=-2;i<=2;i++)P.ball(x+i,y+(i&1)*.8,1.5,1.7,'#9c8468',{n:2});break;case'leaf':for(let i=-1;i<=1;i++)P.ball(x+i*1.6,y+Math.abs(i),1.8,1.3,i?ep.k:ep.m,{rot:i*.6});break;case'bone':P.ball(x,y,2.3,2,'#d9d0b4',o);P.px(x-1,y,'#1a1020');P.px(x+.7,y,'#1a1020');break;case'cloth':P.ball(x,y+.3,2.4,2,ep.c,o);break;default:P.ball(x,y,2.5,2,mixH(ep.c,'#5a3a20',.4),o);P.px(x-1,y+1,ramp(ep.t)[3],2,1)}};
  const torso=()=>{const w=side?hw-1:hw,x=ln*.5;
    if(!gh){P.cap(x,sh+1.6,x*.4,hip-.6,w,w*.82,sk);if(M.c)side?P.ball(x+1.9,sh+3.6,1.9,1.8,'#cfc4ae'):!back&&P.ball(-1.7,sh+3.6,2,1.7,'#cfc4ae').ball(1.7,sh+3.6,2,1.7,'#cfc4ae');P.cap(-w*.5+x*.4,hip-.4,w*.5+x*.4,hip-.4,1.7,1.7,'#cfc4ae')}
    if(to){const pl=to.b==='plate',c=pl?to.m:to.c;
      if(long){const sw=(f1||0)*.35;P.poly([[-w*.85+x*.4,hip-1],[w*.85+x*.4,hip-1],[w+1.9+(side?sw:0),-1.6],[w*.2,-1],[-w-1.9-(side?sw:0),-1.6]],to.c,.62,.24,{fold:1.35,ph:sw});P.line(-w-1.4,-2.6,w+1.4,-2.6,ramp(to.t)[3]);if(to.b==='coat'&&!back)P.poly([[-.8,hip],[.8,hip],[2,-2],[-2,-2]],'#2a1f1a',.4,.2)}
      else P.poly([[-w*.9+x*.4,hip-1.4],[w*.9+x*.4,hip-1.4],[w+.8,hip+3.4],[-w-.8,hip+3.4]],pl?mixH(to.m,to.c,.5):to.c,.55,.3,{fold:pl?2:1.4});
      P.cap(x,sh+1.6,x*.4,hip-1,w+.45,w*.85+.3,c);
      if(M.c&&!side&&!back&&!pl)P.ball(-1.6,sh+3.8,2,1.6,c,{b:.06}).ball(1.6,sh+3.8,2,1.6,c,{b:.06});
      const tr=ramp(to.t);
      if(pl){if(!back){P.line(x+(side?w*.5:0),sh+.6,x*.4+(side?w*.4:0),hip-2,ramp(c)[5]);P.line(-w*.7+x,sh+4.6,w*.7+x,sh+4.6,ramp(c)[1]);P.px(-1+x+(side?1:0),sh+2,tr[4],2,2);if(to.g)P.px(-.5+x+(side?1:0),sh+2.3,to.g)}else P.line(x,sh+1,x,hip-2,ramp(c)[1]);if(!side)P.poly([[-1.5,hip-.5],[1.5,hip-.5],[1.3,hip+5],[0,hip+6],[-1.3,hip+5]],to.k,.7,.35)}
      else if(to.b==='leather'){P.line(-w*.8+x,sh,w*.6,hip-2,ramp('#3a2414')[2],1);P.px(x-.5,sh+3.5,tr[4]);if(!back)for(let i=0;i<3;i++)P.px(x+(side?w*.5:0),sh+2+i*2,tr[3])}
      else{P.line(-2+x,sh-.6,x,sh+2.4,tr[3]);P.line(2+x,sh-.6,x,sh+2.4,tr[3]);if(to.g)P.px(x-.5,sh+3.4,to.g);if(to.b!=='tunic'&&!back)P.line(x,sh+2.4,x*.4,hip-1,tr[2])}}
    if(be){P.cap(-w*.75+x*.4,hip-1.2,w*.75+x*.4,hip-1.2,1.1,1.1,mixH(be.c,'#3a2414',.45));if(!back)P.px(x*.4-1+(side?1:0),hip-2,ramp(be.t)[4],2,2);P.px(-w*.8,hip-.6,ramp(be.m)[3],2,2)}};
  const head=()=>{const x=ln*.9,y=hd,rx=4.7,ry=5;
    if(!gh){P.cap(x*.8,y+3,x*.7,sh+.4,1.7,2,sk,{b:-.15});P.ball(x,y,rx,ry,sk);
      if(!back&&L.face){const o=side?2.2:0,G=L.glow||'#ff4a3a';if(L.face==='skull'){P.ball(x-2+o,y-.2,1.5,1.6,'#120a18');if(!side)P.ball(x+2,y-.2,1.5,1.6,'#120a18');P.px(x-2.3+o,y-.4,G);if(!side)P.px(x+1.7,y-.4,G);P.px(x-.4+o,y+1.8,'#120a18');for(let i=-1;i<=1;i++)P.px(x+i*1.5+(side?1.6:-.2),y+3.2,'#120a18',.7,1.3)}
        else if(L.face==='dead'){P.px(x-2.6+o,y-.8,'#120a18',1.8,1.8);if(!side)P.px(x+1,y-.8,'#120a18',1.8,1.8);P.px(x-2.1+o,y-.4,G);if(!side)P.px(x+1.5,y-.4,G);P.px(x-1.4+o*.6,y+2.4,'#2a0a12',3,1.4)}
        else if(L.face==='wrap'){for(let i=-4;i<5;i+=2)P.line(x-4,y+i+.6,x+4,y+i-.4,sR[1],.8);P.px(x-2.4+o,y-.6,G,1.4,1);if(!side)P.px(x+1,y-.6,G,1.4,1)}else if(L.face==='blank'){P.line(x+(side?2.6:0),y-4,x+(side?3:0),y+4,sR[1],.6)}}
      else if(!back){const ey=mixH(EYEC[L.eye]||'#4a2f1c','#160c1c',.42),bl='#fbf6ea',so=mixH(typeof L.hairC==='string'?L.hairC:HAIRC[L.hairC]||'#3a2418','#1a0e14',.45);
        /* visage net : deux yeux qui regardent droit, sourcils, ombre du nez, bouche */
        if(side){P.px(x+2.9,y-.6,bl,1,2);P.px(x+2,y-.6,ey,1.1,2.1);P.px(x+1.5,y-2.2,so,2.6,1);P.px(x+4.3,y+1,sR[2],1,1.2);P.px(x+2.3,y+3,mixH(sk,'#7a2630',.6),1.9,1)}
        else{for(const q of[-1,1]){P.px(x+(q<0?-3.2:2.2),y-.6,bl,1,2);P.px(x+(q<0?-2.3:1.2),y-.6,ey,1.15,2.1);P.px(x+(q<0?-3.3:1.1),y-2.3,so,2.3,1);P.px(x+(q<0?-3.6:2.6),y+1.7,mixH(sk,'#d8604a',.3),1.1,.9)}P.px(x-.5,y+1,sR[2],1.1,1.3);P.px(x-1.1,y+3,mixH(sk,'#7a2630',.6),2.3,1)}
        if(side)P.ball(x-1.2,y+.4,1.1,1.4,sk,{b:-.08});
        if(L.scar===1){P.line(x-3.2,y+.5,x-1.6,y+2.8,'#a84a4a')}else if(L.scar===2)P.line(x+2,y-3,x+2.2,y+2,'#b05050');else if(L.scar===3){P.line(x-2.6,y-.4,x+2.6,y+2.6,'#a84a4a');P.line(x+2.6,y-.6,x-1,y+2.6,'#a84a4a')}else if(L.scar===4)P.line(x-.6,y+3.4,x+1.2,y+4.6,'#a84a4a');
        if(L.tat===2){P.px(x-.5,y-3,'#2f7f9c',1,2);P.px(x-1.5,y-2.4,'#2f7f9c',3,1)}else if(L.tat===3){P.px(x-3.4,y+1.2,'#a32a2a',2,1);P.px(x+1.6,y+1.2,'#a32a2a',2,1)}else if(L.tat===4){P.px(x+(side?1:2.4),y+1.8,'#8a5cff');P.px(x+(side?0:3.4),y+.8,'#8a5cff');P.px(x+(side?0:3.4),y+2.6,'#8a5cff')}
        if(L.mark===1)P.ball(x-2.4,y+1.8,1.2,1,sR[4]?mixH(sk,'#fff4e6',.4):sk);else if(L.mark===2)P.px(x+2,y+2.2,'#2a1610');else if(L.mark===3){P.px(x-3,y-2.6,'#1a1020',1,2);P.px(x-2.2,y-1.8,'#5a2a6e')}
        const hb=HAIRC[L.hairC];if(L.beard){const B=L.beard;if(B===1){for(let i=-3;i<=3;i++)if(i&1)P.px(x+i,y+3.4+(3-Math.abs(i))*.3,mixH(sk,hb,.5))}if(B===2||B===5)P.px(x+(side?1.6:-2),y+2,ramp(hb)[3],side?3:4,1);if(B===3)P.ball(x+(side?2.6:0),y+4.4,1.4,1.3,hb);if(B===4)P.ball(x+(side?1.2:0),y+3.8,side?3.2:3.8,1.9,hb,{cut:(a,b)=>b<-.2&&Math.abs(a)<2});if(B===5)P.poly([[x-3.6+(side?1:0),y+2.4],[x+3.6+(side?1:0),y+2.4],[x+1.6+(side?1:0),y+8],[x-1+(side?1:0),y+8]],hb,.7,.4,{fold:2.4});if(B===6){P.px(x-4,y,ramp(hb)[3],1,3);P.px(x+3.2,y,ramp(hb)[3],1,3)}}}
      hair(x,y)}
    if(he)helm(x,y)};
  const hair=(x,y)=>{const n=HAIRS[L.hair],h=HAIRC[L.hairC],full=he&&['knight','great','hood','horned','skull','void','dragon','mask','pharaoh','chitin'].includes(he.h);if(n==='Chauve'||full&&!['Long','Très long','Deux tresses','Tresse'].includes(n))return;const cov=he&&!['halo','crown','leaf','goggles'].includes(he.h);
    const face=side?(a,b)=>a>.6&&b>-1.6:back?null:(a,b)=>b>-1.4&&Math.abs(a)<3.6-(b>0?0:.6),o={n:1.3,cut:face};
    const len=(l,w=1)=>{if(back)P.poly([[x-4.8,y-1],[x+4.8,y-1],[x+4.2*w,y+l],[x,y+l+1],[x-4.2*w,y+l]],h,.68,.35,{fold:2});else if(side)P.poly([[x-5,y-2],[x-.8,y-2],[x-1.4,y+l*.8],[x-3.6,y+l],[x-5.4*w,y+l*.9]],h,.62,.3,{fold:2});else{P.poly([[x-5.1,y-2],[x-3.4,y-2],[x-3.3,y+l*.85],[x-4.8*w,y+l]],h,.6,.35);P.poly([[x+3.4,y-2],[x+5.1,y-2],[x+4.8*w,y+l],[x+3.3,y+l*.85]],h,.55,.3)}};
    const top=(v=.6,rag=0)=>{if(!cov)P.ball(x-(side?.5:0),y-1.1,4.8+v,4.6+v,h,{...o,rag});else if(!full)P.ball(x-(side?.7:0),y,5,5,h,{n:1,cut:(a,b)=>b<-1.5||(face&&face(a,b))})};
    switch(n){case'Rasé':if(!cov)P.ball(x-(side?.3:0),y-.7,4.75,4.7,mixH(h,sk,.4),{cut:(a,b)=>b>-1.8||(side&&a>2.6)});break;case'Court':top(.4);break;case'Ébouriffé':top(.9,.45);if(!cov){P.poly([[x-4,y-5],[x-2,y-5.6],[x-4.6,y-8]],h,.9,.6);P.poly([[x-1,y-6],[x+1.4,y-6],[x+1,y-9]],h,.95,.6);P.poly([[x+2,y-5],[x+4,y-4],[x+5.4,y-7]],h,.8,.5)}break;case'Raie de côté':top(.5);if(!cov&&!back)P.poly([[x-1,y-5],[x+4,y-4.6],[x+4.4,y-1.6],[x+1,y-3]],h,.85,.5);break;
      case'Carré':len(3.4);top(.6);if(!back&&!side&&!cov)P.poly([[x-3.6,y-4],[x+3.6,y-4],[x+3.4,y-1.6],[x-3.4,y-1.6]],h,.8,.55,{fold:2});break;case'Mi-long':len(5);top(.6);break;case'Long':len(8.5);top(.6);break;case'Très long':len(13,.95);top(.6);break;
      case'Queue-de-cheval':top(.4);if(back)P.cap(x,y+1,x,y+9,1.9,1,h,{n:1});else if(side)P.cap(x-4.6,y,x-7+ln*-.4,y+7.5,1.7,.9,h,{n:1});break;case'Queue haute':top(.4);if(!cov){P.cap(x-(side?3.4:0),y-5.6,x-(side?7.6:2.2),y+3,2,1,h,{n:1});P.px(x-(side?3.8:.8),y-6,'#b5342f',2,1)}break;case'Chignon':top(.4);if(!cov)P.ball(x-(side?3.4:0),y-6.4,2.3,2.2,h,{n:1});break;case'Double chignon':top(.4);if(!cov)P.ball(x-3.6,y-5.6,2.1,2,h,{n:1}).ball(x+(side?.6:3.6),y-5.8,2.1,2,h,{n:1});break;
      case'Tresse':top(.4);for(let i=0;i<5;i++)back?P.ball(x+(i&1?.4:-.4),y+2+i*2.2,1.7-i*.12,1.5,h):P.ball(side?x-5-i*.25:x+4.6,y+2+i*2,1.4-i*.1,1.3,h);break;case'Deux tresses':top(.5);for(let i=0;i<5;i++){P.ball(x-4.7+(side?1:0),y+2+i*2,1.4-i*.1,1.3,h);if(!side)P.ball(x+4.7,y+2+i*2,1.4-i*.1,1.3,h)}break;
      case'Crête':if(!cov){if(side)for(let i=0;i<5;i++)P.poly([[x-4+i*1.7,y-4],[x-2+i*1.7,y-4.6],[x-4.4+i*1.6,y-9+Math.abs(i-2)*.7]],h,.95,.5);else P.poly([[x-1.3,y-3],[x+1.3,y-3],[x+1,y-9],[x-1,y-9]],h,.95,.45)}break;case'Bouclé':for(const q of[[-4,-1],[-4.4,1.6],[-3,-4],[0,-5.4],[3,-4],[4,-1],[4.4,1.6]])if(!(side&&q[0]>2&&q[1]>-3))if(!(cov&&q[1]<-2))P.ball(x+q[0]-(side?1:0),y+q[1],2.3,2.2,h,{n:1});if(back)P.ball(x,y,4.8,4.8,h,{n:2});break;case'Afro':if(!cov)P.ball(x-(side?.8:0),y-2.4,7,6.4,h,{n:2.2,rag:.2,cut:face});break;
      case'Frange longue':len(3);top(.7);if(!back&&!cov)P.poly([[x-(side?-1:4),y-4.4],[x+(side?4.6:2),y-4.4],[x+(side?4.2:-1),y+1.4],[x-(side?-2:3.8),y+.2]],h,.85,.5,{fold:2});break;case'Undercut':if(!cov){P.ball(x-(side?.3:0),y-.7,4.75,4.7,mixH(h,sk,.5),{cut:(a,b)=>b>-1||(face&&face(a,b))});P.ball(x+(side?.4:.6),y-4,4.4,2.6,h,{n:1})}break;case'Moine':P.ball(x-(side?.4:0),y-.4,5.1,4.4,h,{n:1,cut:(a,b)=>b<-2.6||(face&&face(a,b))});break;
      case'Locks':for(let i=-2;i<=2;i++)if(back||Math.abs(i)>1||side&&i<0)P.cap(x+i*2-(side?1.4:0),y-1,x+i*2.2-(side?1.8:0),y+7+(i&1),1,.8,h,{n:2});top(.8,.2);break;case'Vagues':len(7,1.15);top(.8);if(!cov&&!back)P.ball(x-2.4,y-3.6,2.4,1.5,h).ball(x+2,y-3.8,2.4,1.5,h);break;case'Guerrier nordique':top(.2);if(!cov){P.ball(x-(side?1:0),y-4.4,3,2.4,h,{n:1})}for(let i=0;i<4;i++)back?P.ball(x,y+i*2.2,1.5,1.4,h):P.ball(side?x-5:x-4.8,y+1+i*2,1.2,1.2,h);if(!back)P.px(x-5,y+8,'#d9b45a',2,1);break}};
  const helm=(x,y)=>{const m=he.m,c=he.c,t=ramp(he.t),g=he.g,vis=(yy=-.6,w=4)=>{if(back)return;if(side)P.px(x+.8,y+yy,'#0a0710',4,1.3);else P.px(x-w+.6,y+yy,'#0a0710',w*2-1.2,1.3);if(g){if(side)P.px(x+2.6,y+yy,g,1.4,1);else{P.px(x-2.4,y+yy,g,1.2,1);P.px(x+1.4,y+yy,g,1.2,1)}}};
    switch(he.h){case'hood':P.ball(x-(side?.8:0),y-.6,5.7,6,c,{cut:back?null:side?(a,b)=>a>1.4&&b>-2.6&&b<4:(a,b)=>Math.abs(a)<3.5&&b>-2.4&&b<4.4});if(!back)P.poly([[x-4.6,y+4],[x+4.6,y+4],[x+2,y+6.4],[x-2,y+6.4]],c,.6,.35);if(side)P.poly([[x-5,y-3],[x-3,y-5.6],[x-8.4,y-1.6]],c,.7,.4);break;
      case'coif':P.ball(x,y-.6,5.3,5.6,m,{n:2,cut:back?null:side?(a,b)=>a>1.6&&b>-2:(a,b)=>Math.abs(a)<3.3&&b>-2&&b<4});break;case'mask':P.ball(x-(side?.7:0),y-.6,5.6,5.9,c,{cut:back?null:side?(a,b)=>a>1.4&&b>-2.2&&b<1.4:(a,b)=>Math.abs(a)<3.6&&b>-2.2&&b<1.2});if(!back)P.px(x-(side?-1:3.2),y+1.4,t[2],side?4:6.4,1);break;
      case'knight':P.ball(x,y-.2,5.4,5.8,m);if(!back){vis();for(let i=0;i<3;i++)P.px(x+(side?1.6+i:i*1.6-2),y+2.4,'#15101c',.8,.9);P.line(x+(side?4.6:0),y-5,x+(side?5.2:0),y-1.4,ramp(m)[5])}P.px(x-5,y+4,t[4],10,1);P.cap(x-(side?1:0),y-5.6,x-(side?5.6:0),y-(side?5:8.6),1.6,1.1,he.k,{n:1.4});if(!side)P.cap(x,y-8,x,y-5.6,1.4,1.6,he.k,{n:1.4});break;
      case'great':P.poly([[x-5,y-4.6],[x-2.6,y-6.4],[x+2.6,y-6.4],[x+5,y-4.6],[x+4.6,y+5],[x-4.6,y+5]],m,.85,.35,{side:.35});vis(-1,4.2);if(!back){P.px(x+(side?3:-.5),y-5,t[4],1,9);P.px(x-(side?-1:4),y-2.2,t[3],side?4:8,1)}break;
      case'horned':case'horns':{P.ball(x,y-.4,5.3,5.6,m);vis();const H=he.h==='horns'?ramp('#2a1a1c'):ramp('#e8e0cc');const hn=(d)=>{P.cap(x+d*4.2,y-3,x+d*7,y-5,1.5,1.2,H);P.cap(x+d*7,y-5,x+d*(he.h==='horns'?6.4:8),y-9,1.2,.5,H)};if(side)P.cap(x-1,y-4,x-3.4,y-8,1.5,1.2,H).cap(x-3.4,y-8,x-.6,y-11,1.2,.4,H);else{hn(-1);hn(1)}P.px(x-4.6,y-2.4,t[4],9.2,1);break}
      case'crown':P.poly([[x-4.8,y-3],[x-5,y-7.6],[x-3,y-5.4],[x-1.6,y-8],[x,y-5.6],[x+1.6,y-8],[x+3,y-5.4],[x+5,y-7.6],[x+4.8,y-3]],m,1,.5);P.px(x-.5+(side?2:0),y-4.6,'#d6304a',1.4,1.4);P.px(x-3.6,y-4.4,g||'#fff');P.px(x+3,y-4.4,g||'#fff');break;
      case'witch':P.poly([[x-3.8,y-3.6],[x+3.8,y-3.6],[x+.8-(side?2:0),y-11],[x-3-(side?2.4:0),y-13]],c,.75,.4,{fold:1});P.ball(x,y-3.4,8.4,2.1,c);P.px(x-3.8,y-5.4,t[4],7.6,1);if(g)P.px(x-.5,y-5.6,g);break;
      case'skull':P.ball(x,y-1,5.4,5.2,'#ddd4ba');if(!back){if(side)P.ball(x+2.4,y-.4,1.5,1.6,'#120a18');else P.ball(x-2.1,y-.4,1.5,1.6,'#120a18').ball(x+2.1,y-.4,1.5,1.6,'#120a18');if(g){P.px(x-2.4+(side?4.4:0),y-.8,g);if(!side)P.px(x+1.7,y-.8,g)}for(let i=-1;i<=1;i++)P.px(x+i*1.6-.3+(side?2:0),y+3,'#120a18',.7,1.6)}P.ball(x-(side?2.6:0),y+1.4,side?3.6:5.6,side?5:back?5:.1,c);break;
      case'pharaoh':P.poly([[x-5.4,y-4],[x+(side?3.4:5.4),y-4],[x+(side?1:6.4),y+5.4],[x+(side?-1:3.8),y+5.4],[x+(side?0:3.9),y-1.4],[x-(side?0:3.9),y-1.4],[x-(side?1:3.8),y+5.4],[x-6.4,y+5.4]],m,.8,.4,{fold:2.4});P.ball(x-(side?.4:0),y-3,5.4,3.6,m,{cut:(a,b)=>b>1.6});if(back)P.poly([[x-5,y-3],[x+5,y-3],[x+5.6,y+5],[x-5.6,y+5]],m,.75,.4,{fold:2});if(!back){P.px(x-.6+(side?4:0),y-6.4,t[4],1.4,3);if(g)P.px(x-.4+(side?4:0),y-6.8,g)}break;
      case'goggles':P.px(x-5,y-3.4,ramp('#3a2414')[3],10,1.4);if(!back){P.ball(x-2.1+(side?4:0),y-2.8,1.8,1.7,m);P.px(x-2.4+(side?4:0),y-3.2,g||'#fff');if(!side){P.ball(x+2.1,y-2.8,1.8,1.7,m);P.px(x+1.8,y-3.2,g||'#fff')}}break;
      case'feather':P.ball(x-(side?.3:0),y-3.6,5.6,2.9,c);P.ball(x+(side?1:0),y-2.4,6.4,1.4,c,{b:-.08});P.cap(x-2,y-4.4,x-6.4,y-9,.9,.5,t[4]&&he.t);break;case'cap':P.ball(x-(side?.6:0),y-4,5.4,3,c);P.ball(x-2.4,y-6,3,1.7,c,{b:.08});P.px(x-5,y-2.2,t[3],10,1);break;
      case'leaf':for(let i=-3;i<=3;i++)P.ball(x+i*1.6,y-4.4-(3-Math.abs(i))*.35,1.6,1,i&1?he.k:m,{rot:i*.4-1.2});if(g)P.px(x-.5+(side?2:0),y-4.4,g);P.cap(x-3.4,y-5,x-5.4,y-9.6,.8,.5,'#6a4a2c').cap(x+3.4,y-5,x+5.4,y-9.6,.8,.5,'#6a4a2c');break;
      case'halo':P.ball(x-(side?.3:0),y-1.2,5.3,5,m,{cut:back?null:side?(a,b)=>a>1.2&&b>-1.4:(a,b)=>Math.abs(a)<3.3&&b>-1.2});P.px(x-4.4,y-3,t[4],8.8,1);{const r=side?2.4:6;for(let a=0;a<TAU;a+=.16/P.s)P.px(x-(side?4:0)+Math.cos(a)*r,y-7.4+Math.sin(a)*(side?5:1.7),g||'#ffe79a')}break;
      case'chitin':P.ball(x,y-.6,5.6,5.6,m,{n:1.4});vis(-.4);for(let i=-1;i<=1;i++)P.poly([[x+i*2.6-1,y-5],[x+i*2.6+1,y-5],[x+i*3.6,y-8.6+Math.abs(i)]],m,1,.5);P.cap(x-3,y+3.4,x+(side?3:-1),y+5,1,.6,m);break;
      case'dragon':P.ball(x,y-.6,5.6,5.6,m,{n:1.6});vis(0);P.poly([[x-(side?-1:4),y-3],[x+(side?7:4),y-2.6],[x+(side?6.4:2),y-.6],[x-(side?-1:2),y-.6]],m,.9,.6);P.cap(x-(side?2:3.4),y-4.4,x-(side?8:6.4),y-8.4,1.5,.5,he.t);if(!side)P.cap(x+3.4,y-4.4,x+6.4,y-8.4,1.5,.5,he.t);for(let i=0;i<3;i++)P.poly([[x-1+(side?-i*2:0),y-5-i*(side?-.4:1)],[x+1+(side?-i*2:0),y-5-i*(side?-.4:1)],[x+(side?-i*2-1:0),y-8-i*(side?-.8:.6)]],he.t,1,.5);break;
      case'void':P.ball(x,y-.4,5.4,5.8,m);if(!back)P.ball(x+(side?1.6:0),y+.2,side?3:3.6,3.8,'#07040c');if(g&&!back){P.px(x-2+(side?3:0),y-.6,g,1.2,1);if(!side)P.px(x+1,y-.6,g,1.2,1)}for(let i=-2;i<=2;i++)P.poly([[x+i*2-.8,y-4.6],[x+i*2+.8,y-4.6],[x+i*2.7,y-10+Math.abs(i)*1.4]],m,1,.5);break}};
  // ordre des couches
  const hx=side?1.4:2.1+M.w*.2;
  if(!back)cape();
  if(side){arm(.6+ln*.5,2+al*-1,hip-1.5-(ps.up?6:0),1);leg(-.2,f2,u2,0);leg(.2,f1,u1,1)}else{leg(-hx,f1,u1,1);leg(hx,f2,u2,1)}
  torso();
  if(!side){const s=back?1:-1;arm(-s*-1*(hw+.9)*1,(-s*-1)*(hw+1.7),hip-1+al*.35-(ps.up?5:0),0);pauldron(s*(hw+.7));pauldron(-s*(hw+.7))}
  if(back)cape();{const s0=P.s,x0=P.ox,y0=P.oy,k=gh?1:.87,py=sh+1.4;P.s=s0*k;P.ox=x0+ln*.7*s0*(1-k);P.oy=y0+py*s0*(1-k);head();P.s=s0;P.ox=x0;P.oy=y0}if(side){if(cp)P.ball(ln*.5-.6,sh-1,2.7,1.5,cp.k);pauldron(ln*.5,0)}
  return{hw,hip,sh,hd,ln}
}
/* bras armé : dessiné à part pour suivre exactement l'angle de l'arme */
function armSprite(L,E,q,z=1){const P=new Painter(Math.ceil(24*z),Math.ceil(24*z),12*z,12*z,z);const g=s=>E[s]&&E[s].st!=='nu'?dyeSty(STY[E[s].st],E[s].dye):null,to=g('torse'),gl=g('mains'),a=q/16*TAU,x=Math.cos(a)*6.2,y=Math.sin(a)*6.2,sk=SKINS[L.skin]||L.skin;
  P.cap(0,0,x,y,1.6,1.3,sk).ball(x,y,1.5,1.4,sk);if(to)P.cap(0,0,x*.62,y*.62,1.95,1.7,to.b==='plate'?to.m:to.c);if(gl)P.cap(x*.55,y*.55,x,y,1.8,1.7,gl.b==='plate'?gl.m:mixH(gl.c,'#3a2414',.3));return P.outline().canvas()}

/* --- armes : dessinées pointe à droite, poignée en (14,14) --- */
const WFAM={epee:{n:'Épée',L:19},espadon:{n:'Espadon',L:29},dague:{n:'Dague',L:11},hache:{n:'Hache',L:18},marteau:{n:'Marteau',L:20},lance:{n:'Lance',L:32},hallebarde:{n:'Hallebarde',L:31},arc:{n:'Arc',L:8},arbalete:{n:'Arbalète',L:13},baton:{n:'Bâton magique',L:27},sceptre:{n:'Sceptre',L:16},grimoire:{n:'Grimoire',L:9},double:{n:'Armes doubles',L:15}};
const ELC={phys:'#e8e4dc',feu:'#ff7a2a',glace:'#8fe4ff',foudre:'#ffe45c',eau:'#4a9cff',terre:'#c08a4a',poison:'#9ae03c',saign:'#d6263c',lumiere:'#fff0a0',ombre:'#7a5cc4',neant:'#c04cff'};
const _ws={};
function weaponSprite(w,big=1){const k=w.fam+w.m+w.h+(w.el||'')+Math.min(10,w.up||0)+w.v+big;if(_ws[k])return _ws[k];
  const P=new Painter(Math.ceil(56*big),Math.ceil(28*big),14*big,14*big,big),m=w.m||'#a9b3c2',h=w.h||'#6a4a2c',up=w.up||0,g=w.el&&w.el!=='phys'?ELC[w.el]:up>=5?'#ffd98a':null,F=w.fam,v=w.v||0,gd=up>=7?mixH(m,'#ffe6a0',.35):m,L=WFAM[F].L+(up>=10?2:0),R=ramp(gd);
  const blade=(x0,L,wd,yy=0)=>{const c=v%5;if(c===1)P.poly([[x0,yy-wd],[x0+L*.7,yy-wd-1.6],[x0+L,yy-wd-3],[x0+L*.75,yy+wd-1.4],[x0,yy+wd]],gd,1,.45);else if(c===2){P.poly([[x0,yy-wd],[x0+L-3,yy-wd],[x0+L,yy],[x0+L-3,yy+wd],[x0,yy+wd]],gd,1,.4);for(let i=2;i<L-4;i+=4){P.poly([[x0+i,yy-wd],[x0+i+2.6,yy-wd],[x0+i+2.8,yy-wd-1.8]],gd,1,.8);P.poly([[x0+i,yy+wd],[x0+i+2.6,yy+wd],[x0+i+2.8,yy+wd+1.8]],gd,.5,.3)}}else if(c===3){const p=[];for(let i=0;i<=6;i++)p.push([x0+i/6*(L-2),yy-wd+Math.sin(i*2.1)*.9]);p.push([x0+L,yy]);for(let i=6;i>=0;i--)p.push([x0+i/6*(L-2),yy+wd+Math.sin(i*2.1)*.9]);P.poly(p,gd,1,.4)}else if(c===4)P.poly([[x0,yy-wd*.7],[x0+L*.75,yy-wd*1.35],[x0+L,yy],[x0+L*.75,yy+wd*1.35],[x0,yy+wd*.7]],gd,1,.4);else P.poly([[x0,yy-wd],[x0+L-3,yy-wd],[x0+L,yy],[x0+L-3,yy+wd],[x0,yy+wd]],gd,1,.4);
    if(up>=3||g)for(let i=2;i<L-3;i+=(up>=5?2:3))P.px(x0+i,yy-.5,g||R[1],up>=5?1.4:1,1);else P.line(x0+1,yy-.5,x0+L-4,yy-.5,R[2])};
  const grip=(a,b,w=1)=>P.cap(a,0,b,0,w,w,h,{n:1.5});
  switch(F){case'epee':case'double':grip(-3,1);P.ball(-4,0,1.4,1.4,w.tr||'#d9b45a');P.cap(2,-3.6,2,3.6,1,1,w.tr||'#d9b45a');blade(3,L-3,1.7);break;case'espadon':grip(-7,2,1.1);P.ball(-8,0,1.8,1.8,w.tr||'#d9b45a');P.cap(3,-5.4,3,5.4,1.2,1.2,w.tr||'#d9b45a');blade(4,L-4,2.7);break;case'dague':grip(-3,1);P.cap(2,-2.4,2,2.4,.8,.8,w.tr||'#d9b45a');blade(2.6,L-2.6,1.3);break;
    case'hache':P.cap(-5,0,L-1,0,1,1,h,{n:1.5});P.poly([[L-7,-1],[L-1,-1],[L+1,-7],[L-4,-7.6],[L-9,-6]],gd,1,.5);if(v%2)P.poly([[L-7,1],[L-1,1],[L+1,7],[L-4,7.6],[L-9,6]],gd,.6,.3);P.line(L-8,-6.6,L,-7,R[5]);if(g||up>=3)P.px(L-4,-4.4,g||R[1],2,1);break;
    case'marteau':P.cap(-6,0,L-3,0,1.1,1.1,h,{n:1.5});P.poly([[L-6,-6],[L+1,-6],[L+1,6],[L-6,6]],gd,.95,.35,{side:.2});P.px(L-6,-6,R[5],7,1);P.px(L-6,3.4,w.tr||'#d9b45a',7,1);P.px(L-6,-3.6,w.tr||'#d9b45a',7,1);if(v%2)P.poly([[L-4,-6],[L-1,-6],[L-2.4,-9.6]],gd,1,.6);if(g||up>=3)P.px(L-3.4,-1,g||R[1],2,2);break;
    case'lance':P.cap(-12,0,L-7,0,.95,.95,h,{n:1});P.poly([[L-8,-1],[L-6,-2.8],[L+1,0],[L-6,2.8],[L-8,1]],gd,1,.4);P.px(L-9,-1.4,w.tr||'#b5342f',2,3);if(g||up>=3)P.px(L-5,-.5,g||R[1],3,1);break;
    case'hallebarde':P.cap(-12,0,L-7,0,1,1,h,{n:1});P.poly([[L-7,-1],[L-5,-1.6],[L+1,0],[L-5,1.4]],gd,1,.5);P.poly([[L-11,-1],[L-6,-1],[L-4,-7],[L-9,-8.4],[L-13,-5]],gd,1,.5);P.poly([[L-9,1],[L-7,1],[L-10,5.4]],gd,.7,.4);if(g||up>=3)P.px(L-9,-4.6,g||R[1],2,1);break;
    case'arc':for(let i=-10;i<=10;i++){const q=i/10,x=6-q*q*7;P.ball(x,i,1.05,1,h,{n:1});}P.ball(6,0,1.5,2.4,w.tr||'#d9b45a');P.line(-1,-10,-1,10,'#e8e0d0',.7);P.poly([[-1,-10],[1.5,-12],[1,-9]],gd,1,.5);P.poly([[-1,10],[1.5,12],[1,9]],gd,.7,.4);if(g||up>=3){P.px(3,-6,g||R[4]);P.px(3,6,g||R[4])}break;
    case'arbalete':P.cap(-5,0,L-2,0,1.5,1.3,h,{n:1});for(let i=-7;i<=7;i++){const q=i/7;P.ball(L-3-q*q*4,i,1,1,gd)}P.line(L-7,-7,2,0,'#e8e0d0',.7);P.line(L-7,7,2,0,'#e8e0d0',.7);P.px(4,-.5,g||'#e8e4dc',L-3,1);break;
    case'baton':P.cap(-10,0,L-6,0,1.05,1,h,{n:1.4});{const c=g||w.tr||'#8fd0ff';if(v%3===0){P.cap(L-7,0,L-3,-4,1,.8,h).cap(L-7,0,L-3,4,1,.8,h);P.ball(L-2,0,2.7,2.7,c)}else if(v%3===1){for(let a=.7;a<5.6;a+=.25)P.ball(L-3-Math.cos(a)*4,Math.sin(a)*4,1,1,h);P.ball(L-3,0,2,2,c)}else{P.poly([[L-7,-2],[L-2,-3.6],[L+2,0],[L-2,3.6],[L-7,2]],c,1,.5)}P.px(L-8,-1.4,w.tr||'#d9b45a',1.4,3)}break;
    case'sceptre':P.cap(-4,0,L-5,0,1,1,w.tr||'#d9b45a');P.ball(L-3,0,3.2,3.2,gd);P.ball(L-3,0,1.8,1.8,g||'#fff0a0');for(const a of[0,1.57,-1.57])P.poly([[L-3+Math.cos(a)*2.6-Math.sin(a),Math.sin(a)*2.6+Math.cos(a)],[L-3+Math.cos(a)*2.6+Math.sin(a),Math.sin(a)*2.6-Math.cos(a)],[L-3+Math.cos(a)*5.6,Math.sin(a)*5.6]],gd,1,.6);break;
    case'grimoire':P.poly([[0,-5],[8,-5.6],[9,5],[0,5.6]],m,.85,.4);P.poly([[1,-4],[2,-4],[2,4.6],[1,4.6]],w.tr||'#d9b45a',.9,.5);P.ball(5.2,0,1.8,1.8,g||'#c58cff');P.px(8.4,-4.4,'#efe6cc',1,9);break}
  return _ws[k]=P.outline().canvas()}
const _ss={};
function shieldSprite(w,side,big=1){const k=w.v+w.m+w.t+(w.el||'')+(w.up>=5?1:0)+side+big;if(_ss[k])return _ss[k];const P=new Painter(Math.ceil(24*big),Math.ceil(26*big),12*big,13*big,big),m=w.m,t=w.t||'#d9b45a',c=w.c||mixH(m,'#5a1c24',.6),q=side?.55:1,v=w.v%6,em=w.el?ELC[w.el]:w.up>=5?'#ffd98a':null;
  const S={0:[[-5.4,-6.5],[5.4,-6.5],[5.4,1],[0,7.6],[-5.4,1]],1:null,2:[[-6,-8],[6,-8],[6,8],[-6,8]],3:[[-6,-5],[0,-8],[6,-5],[5,3],[0,9],[-5,3]],4:[[-6.5,-7],[-3,-5],[0,-7.6],[3,-5],[6.5,-7],[5,3],[0,8.6],[-5,3]],5:[[-4.6,-7],[4.6,-7],[7,0],[4,7],[-4,7],[-7,0]]}[v];
  if(S){P.poly(S.map(a=>[a[0]*q,a[1]]),t,1,.45);P.poly(S.map(a=>[a[0]*.78*q,a[1]*.8]),v===2?m:c,.8,.35,{side:.3})}else{P.ball(0,0,7*q,7,m,{n:.5});P.ball(0,0,5.4*q,5.4,c);P.ball(0,0,2.1*q,2.1,t)}
  if(v===0||v===4){P.px(-.5*q,-5,t,1,10);P.px(-3.6*q,-2.6,t,7*q,1)}if(v===2)for(const y of[-5,0,5])P.px(-5*q,y,ramp(t)[3],10*q,1);if(v===3)P.poly([[0,-5],[2.6*q,0],[0,5],[-2.6*q,0]],t,1,.5);if(em)P.ball(0,0,1.5*q,1.5,em);
  return _ss[k]=P.outline().canvas()}

/* --- sujet animé : met en cache les images de chaque apparence --- */
const AVZ=1.36;/* le héros et les habitants, à l'échelle du monde */
class Avatar{
  constructor(look,sc=1){this.sc=sc;this.look={...DEF_LOOK(),...look};this.E={};this.c={};this.arms={};this.info={}}
  set(look,E){this.look={...DEF_LOOK(),...look};this.E=E;this.c={};this.arms={}}
  frame(anim,i,dir){const k=anim+i+dir;if(this.c[k])return this.c[k];const z=this.sc,P=new Painter(Math.ceil(48*z),Math.ceil(52*z),24*z,47*z,z);const pn=POSES[anim].length,ps=POSES[anim][(((i|0)%pn)+pn)%pn];const inf=drawHero(P,this.look,dir,ps,this.E);const c=P.outline().canvas();c.inf=inf;return this.c[k]=c}
  arm(a){const q=((Math.round(a/TAU*16)%16)+16)%16;return this.arms[q]??=armSprite(this.look,this.E,q,this.sc)}
}
/* rendu complet : corps + bras armé + arme + bouclier. o:{x,y,face,anim,i,wa(angle arme),reach,behind,weapon,weapon2,shield,block,alpha,flash,rot,sc} */
function drawAvatar(g,av,o){
  const a=((o.face%TAU)+TAU)%TAU,Z=av.sc,dir=a>Math.PI*.25&&a<Math.PI*.75?'d':a>Math.PI*1.25&&a<Math.PI*1.75?'u':'s',flip=dir==='s'&&Math.cos(a)<0,f=av.frame(o.anim,o.i,dir),inf=f.inf,x=Math.round(o.x),y=Math.round(o.y);
  g.save();g.translate(x,y);if(o.rot){g.translate(0,-15*Z);g.rotate(o.rot);g.translate(0,15*Z)}if(flip)g.scale(-1,1);if(o.alpha!==undefined)g.globalAlpha=o.alpha;
  const sx=(dir==='s'?inf.ln*.5:dir==='d'?-(inf.hw+.9):inf.hw+.9)*Z,sy=(inf.sh+.6)*Z;let wa=o.wa??(dir==='u'?-.35:.6);if(flip)wa=Math.PI-wa;
  const tw=c=>o.flash?tinted(c,o.flash):c;
  const armed=()=>{const ar=av.arm(o.armA!==undefined?(flip?Math.PI-o.armA:o.armA):(o.wa===undefined?(dir==='u'?Math.PI*.42:Math.PI*.5):wa));const aa=o.armA!==undefined?(flip?Math.PI-o.armA:o.armA):o.wa===undefined?(dir==='u'?Math.PI*.42:Math.PI*.5):wa,re=6.2*Z,hx=sx+Math.cos(aa)*re,hy=sy+Math.sin(aa)*re;
    const wp=(w,dx=0,dy=0,da=0)=>{const s=weaponSprite(w,Z);g.save();g.translate(hx+dx,hy+dy);g.rotate(wa+da);if(Math.cos(wa)<0&&w.fam!=='arc')g.scale(1,-1);if(o.wscale)g.scale(o.wscale,o.wscale);g.drawImage(tw(s),-s.ax,-s.ay);g.restore()};
    if(o.weapon&&!o.hideW)wp(o.weapon);g.drawImage(tw(ar),Math.round(sx-12*Z),Math.round(sy-12*Z));if(o.weapon?.fam==='double'&&!o.hideW)wp(o.weapon,(dir==='s'?3:dir==='d'?inf.hw*2:-inf.hw*2)*Z,1,o.wa===undefined?.3:-.7)};
  const shield=()=>{if(!o.shield)return;const s=shieldSprite(o.shield,dir==='s'&&!o.block,Z);let px=dir==='s'?(o.block?6+inf.ln:3.5):dir==='d'?(o.block?2:inf.hw+2.6):-(inf.hw+2.6),py=inf.hip-(o.block?6:2.5);if(dir==='u'&&o.block)py-=3;g.drawImage(tw(s),Math.round(px*Z-s.ax),Math.round(py*Z-s.ay))};
  const behind=dir==='u'||(o.wa!==undefined&&Math.sin(o.wa)<-.55&&dir!=='d');
  if(behind){armed();if(dir==='u')shield()}else if(dir==='s'&&!o.block)shield();
  g.drawImage(tw(f),Math.round(-24*Z),Math.round(-47*Z));
  if(!behind)armed();if(dir==='d'||(dir==='s'&&o.block))shield();
  g.restore();return dir}
