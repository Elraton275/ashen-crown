'use strict';
/* poses.js — squelette commun à tous les bipèdes : mouvements calculés, jamais dessinés image par image */
const arc=(u,a,b)=>clamp((u-a)/(b-a),0,1),lisse=t=>t*t*(3-2*t),vite=t=>1-Math.pow(1-t,3),
  dirA=(a,e)=>[Math.cos(a)*Math.cos(e),Math.sin(a)*Math.cos(e),Math.sin(e)];
/* proportions par défaut (en pixels) */
const OSS={hz:16.5,buste:12.5,ep:5.7,ha:2.7,j1:8.4,j2:8.6,b1:6.6,b2:6.8,tete:6.1,cou:3.2};
/* coups : de quel angle à quel angle, hauteur de l'arme ; u = avancement 0-1 */
const COUPS={
  taille:{a:[2.3,-1.9],e:[.35,-.12],r:8.5,z:19}, revers:{a:[-2.1,2.1],e:[.1,.05],r:8.5,z:19}, fend:{a:[.5,.05],e:[2.2,-.42],r:9,z:21,haut:1},
  estoc:{a:[.5,0],e:[.1,0],r:4,z:19,pousse:9}, tour:{a:[2.4,-5.6],e:[.05,-.05],r:9,z:17}, monte:{a:[1.2,-.4],e:[-.9,1.2],r:8,z:15}};
/* renvoie toutes les articulations. A : {anim,t (s),u (0-1),vit,coup,arme2m} */
function pose(A,O=OSS){const q={hz:O.hz,av:0,tors:0,cote:0,tete:0,ti:0},t=A.t||0,u=A.u||0;let md=[4.5,O.ep+1.6,O.hz+2],mg=[3.6,-O.ep-1.4,O.hz+2.6],pd=[-1.6,O.ha+.9,0],pg=[2.2,-O.ha-.7,0],w=[.62,.32,.68],n=[0,1,0];
  const an=A.anim;
  if(an==='repos'){const b=Math.sin(t*2.4);q.hz+=b*.35-.6;q.av=.08;md[2]+=b*.4;mg[2]+=b*.45;w=[.6+b*.02,.3,.72];if(A.bas&&!A.mg){/* garde basse, lame derrière */md=[-3.4,O.ep+2.2,O.hz-1.2+b*.3];mg=[1.8,-O.ep-1.6,O.hz-.4+b*.3];pd=[-3.6,O.ha+.9,0];pg=[2.6,-O.ha-.7,0];w=[-.8,.2,-.42+b*.02];n=[0,0,1]}}
  else if(an==='court'){const f=t*(A.cad||11),k=A.vit??1,c=Math.cos(f),s=Math.sin(f),L=7.6*k;pd=[c*L,O.ha,Math.max(0,-s)*5.6*k];pg=[-c*L,-O.ha,Math.max(0,s)*5.6*k];q.hz+=Math.abs(s)*1.5*k-1.6*k;q.av=.3*k;q.tors=-c*.26*k;q.cote=-s*.03;md=[-3.4-c*1.6,O.ep+3.2,O.hz+1.4+Math.abs(c)*.8];mg=[1.6+c*6.4*k,-O.ep-1,O.hz+3.6+Math.max(0,c)*2.4];w=[-.86,.36,.12+s*.05];n=[0,0,1]}
  else if(an==='coup'){const C=COUPS[A.coup]||COUPS.taille,p=lisse(arc(u,0,A.pa??.28)),f=vite(arc(u,A.pa??.28,A.pf??.52)),r=lisse(arc(u,.72,1));const pr=C.a[0]+(C.a[0]>0?.28:-.28)*(1-p)*-1;let a=lerp(pr,C.a[1],f),e=lerp(C.e[0],C.e[1],f);const R=C.r+(C.pousse||0)*(f-(1-p)*.2-(u<(A.pa??.28)?p*.55:0));
    if(r>0){a=lerp(a,.5,r*.8);e=lerp(e,.5,r*.8)}q.tors=clamp(a*.36,-.75,.8);q.av=lerp(-.1,.36,f)*(1-r*.7);q.hz+=-1.2-f*2*(1-r);q.tete=-q.tors*.8;const h=a*.82;md=[Math.cos(h)*R*.9+1.5,Math.sin(h)*R*.9+1.4,C.z+(C.haut?lerp(7,-5,f)*C.haut:0)+(C.z<17?f*5:0)];if(C.haut)md[0]=C.haut>0?lerp(-1,8.4,f):lerp(2,7.4,f);if(C.pousse)md=[lerp(1-p*4.5,11,f)-r*5,4.6-f*2.6,19];w=dirA(a,e);n=C.haut||C.pousse?[0,1,0]:[0,.12,1];
    if(A.deux)mg=v3(md,-3.4,w);else mg=[-2-f*2,-O.ep-3.4,O.hz+3.6];const av=(1-r)*f;pd=[-3-av*4.4,O.ha+1,0];pg=[2.5+av*6,-O.ha-.6,p>0&&f<.4?1.6:0];if(C.a[1]>0){pd=[2.5+av*5.4,O.ha+.6,p>0&&f<.4?1.6:0];pg=[-3-av*4,-O.ha-1,0]}}
  else if(an==='charge'){q.av=-.12;q.tors=.7;q.hz-=1.4;md=[-4,O.ep+2.6,O.hz+8+Math.sin(t*40)*.3];mg=[5,-O.ep-1,O.hz+5];w=dirA(2.3,.9);pd=[-4.6,O.ha+1.4,0];pg=[4,-O.ha-1,0];if(A.deux)mg=v3(md,-3.4,w)}
  else if(an==='esquive'){const k=Math.sin(Math.min(1,u*1.05)*Math.PI);q.hz-=5.4*k;q.av=.35+.62*k;pd=[-7.6*k-1,O.ha+.6,1.6*k];pg=[6.4*k+1,-O.ha-.4,0];md=[-6*k,O.ep+3.4,O.hz+1-3*k];mg=[-5*k+2,-O.ep-3.4,O.hz+2-3*k];w=[-.95,.2,.12];n=[0,0,1]}
  else if(an==='lance'){const p=lisse(arc(u,0,.3)),f=vite(arc(u,.3,.5)),r=lisse(arc(u,.7,1));q.av=lerp(-.16*p,.22,f)*(1-r);q.tors=lerp(-.5*p,.55,f)*(1-r);mg=mel([-2*p+1,-O.ep-2,O.hz+8*p+2],[10,-2.6,O.hz+7],f*(1-r));md=[-2,O.ep+2.8,O.hz+1];w=[-.4,.5,.76];pd=[-3.4,O.ha+.6,0];pg=[2+4*f*(1-r),-O.ha,0]}
  else if(an==='touche'){const k=1-u;q.av=-.42*k;q.hz-=1.6*k;q.tete=.3*k;md=[1-4*k,O.ep+4.6,O.hz+5];mg=[2-3*k,-O.ep-5,O.hz+6];w=[.2,.7,.6];pd=[-4*k-1,O.ha+1,0];pg=[2.6,-O.ha-1,1*k]}
  else if(an==='mort'){const f=vite(arc(u,0,.7));q.ti=-1.45*f;q.hz-=2.5*f*0;q.av=-.2*f;md=[-1,O.ep+4+5*f,O.hz+7];mg=[-1,-O.ep-4-5*f,O.hz+7];w=[.1,.9,.1];pd=[1,O.ha+1.4,0];pg=[2.4*f,-O.ha-1.6,2.6*f]}
  else if(an==='assis'){q.hz-=8.4;q.av=.22;pd=[8,O.ha+1.2,0];pg=[7.4,-O.ha-1.4,0];md=[6.5,4,O.hz-6];mg=[6.5,-4,O.hz-6];w=[.1,.2,1]}
  else if(an==='victoire'){const f=lisse(arc(u,0,.4));q.av=-.08;md=[2,O.ep+1,O.hz+4+15*f];w=[.05,.12,1];mg=[1,-O.ep-1.6,O.hz+1]}
  else if(an==='saute'){const k=clamp(A.vy??0,-1,1);/* -1 monte, 1 tombe */q.av=lerp(.1,.02,(k+1)/2);q.hz+=1;pd=[lerp(-4,-3,(k+1)/2),O.ha+.4,lerp(3,6.5,(k+1)/2)];pg=[lerp(4.6,3.4,(k+1)/2),-O.ha-.3,lerp(8,3.4,(k+1)/2)];md=[-2.5,O.ep+4,O.hz+lerp(1,8,(k+1)/2)];mg=[2.5,-O.ep-4,O.hz+lerp(4,11,(k+1)/2)];w=[-.86,.3,lerp(-.1,.45,(k+1)/2)];n=[0,0,1]}
  else if(an==='glisse'){q.av=-.1;pd=[5.5,O.ha+.5,3];pg=[3,-O.ha-.5,8];md=[-3,O.ep+2,O.hz];mg=[7,-2,O.hz+16];w=[-.7,.3,-.5]}
  else if(an==='plonge'){q.av=.12;q.hz+=2;pd=[-3.5,O.ha+.5,9];pg=[1.5,-O.ha-.5,11];md=[2.6,1.6,O.hz+5];mg=[2.2,-1.2,O.hz+7];w=[.06,0,-1];n=[0,1,0]}
  if(A.mg)mg=A.mg;q.md=md;q.mg=mg;q.pd=pd;q.pg=pg;q.w=w;q.n=n;
  /* buste penché et tourné */
  const B=[0,0,q.hz],sa=Math.sin(q.av),ca=Math.cos(q.av);q.bas=B;q.haut=[sa*O.buste,q.cote*O.buste,q.hz+ca*O.buste];q.ventre=mel(B,q.haut,.42);q.et=[Math.cos(q.tors),Math.sin(q.tors)];
  q.ed=[q.haut[0]-q.et[1]*O.ep,q.haut[1]+q.et[0]*O.ep,q.haut[2]-1.4];q.eg=[q.haut[0]+q.et[1]*O.ep,q.haut[1]-q.et[0]*O.ep,q.haut[2]-1.4];q.crane=[q.haut[0]+sa*O.cou*.6+.7,q.haut[1],q.haut[2]+O.cou+O.tete*.72];
  q.hd=[0,O.ha,q.hz];q.hg=[0,-O.ha,q.hz];[q.gd,q.pd]=plie(q.hd,[pd[0],pd[1],pd[2]+1.6],O.j1,O.j2,[1,.12,.2]);[q.gg,q.pg]=plie(q.hg,[pg[0],pg[1],pg[2]+1.6],O.j1,O.j2,[1,-.12,.2]);
  [q.cd,q.md]=plie(q.ed,md,O.b1,O.b2,[-.5,.9,-.7]);[q.cg,q.mg]=plie(q.eg,mg,O.b1,O.b2,[-.5,-.9,-.7]);q.yaw=q.tors+q.tete;return q}
