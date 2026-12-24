'use strict';
/* visages.js — visages des portraits redessinés : crâne mieux construit, lumière franche venant de la gauche, regard, nez et bouche travaillés */
Object.assign(Bust.prototype,{
  tete(){const v=this.v,cx=this.cx,j=v.j||0;return this.f?[[cx-19.4,47],[cx-19.2,58],[cx-17,68-j*.4],[cx-10.6,78],[cx-1.6,84.6],[cx+4.6,84.8],[cx+11.6,78.4],[cx+16.8,68],[cx+18.4,57],[cx+18,45],[cx+12.6,31.6],[cx-1,26.4],[cx-14,32]]
    :[[cx-20.6,46],[cx-20.4,59],[cx-19.4-j*.7,69],[cx-15.2-j*.9,79],[cx-6.8,86.2+j*.4],[cx+7,86.6+j*.4],[cx+14.8+j*.6,80.4],[cx+18.6+j*.8,70],[cx+19.8,58],[cx+19.2,44],[cx+13,31],[cx-1,25.4],[cx-15,31]]},
  visage(){const v=this.v,g=this.g,cx=this.cx,s=this.sk,f=this.f,H=this.tete(),A=v.age||0,n=(v.nez||0)+(f?-.2:.35),nx=cx+4.8,ch=tn(s,.34),o1=tn(s,-.24),o2=tn(s,-.46),o3=tn(s,-.68);
    if(!v.noear){const ex=cx-20,ey=61;if(v.elf)this.fill([[ex+3,54],[ex-10,46],[ex-4,60],[ex+1,68],[ex+4,66]],this.lin(ex-8,48,ex+4,66,tn(s,.12),tn(s,-.22)));this.fill([[ex+3,53.6],[ex-2.6,53],[ex-3.8,59],[ex-1.4,66.6],[ex+3,68.4]],tn(s,.04));this.fill([[ex+2.4,56],[ex-.8,56],[ex-1.8,60],[ex-.2,64.6],[ex+2.4,66]],o2,.8);this.line([[ex-2.6,55],[ex-3,60],[ex-1.2,65.6]],ch,.9,.8);if(v.boucle)this.el(ex-.6,69.6,1.6,2,'#8a6a24').el(ex-.9,69.2,1,1.3,v.boucle)}
    this.fill(H,this.lin(cx-18,34,cx+18,80,tn(s,.12),[.5,tn(s,.02)],[1,tn(s,-.1)]));
    this.clip(H,()=>{
      /* ombre franche du côté droit, avec un reflet froid au bord */
      this.fill([[cx+25,22],[cx+9,29],[cx+15.4,42],[cx+13.4,51],[cx+17,59],[cx+12.4,66],[cx+10.4,74],[cx+6,81],[cx-4,93],[cx+27,95]],o1,.92);
      this.fill([[cx+25,34],[cx+17.6,46],[cx+18.6,59],[cx+14.6,70],[cx+8.6,81],[cx+2,93],[cx+27,95]],o2,.72);
      this.line([[cx+19,50],[cx+18.4,62],[cx+14.4,74],[cx+8,83.4]],mixH(s,'#8a7ac0',.5),1.5,.42);
      /* pommette et mâchoire */
      this.fill([[cx-22,63],[cx-15.6,66.4],[cx-10.8,73],[cx-9.6,80],[cx-3,90],[cx-24,90]],o1,f?.42:.68);
      if(!f||A>1)this.fill([[cx-22,70],[cx-16.6,72],[cx-13.4,79],[cx-8,90],[cx-24,90]],o2,.3+A*.06);
      if(v.creux||A>2){this.fill([[cx-17.4,66],[cx-11.6,69],[cx-9.4,77],[cx-14.6,78]],o2,v.creux?.6:.3)}
      /* orbites */
      this.fill([[cx-15.4,52.6],[cx-8,49.8],[cx-.8,52.8],[cx+.4,58],[cx-3,61.6],[cx-8.4,62.8],[cx-14.6,60.6]],o1,.8);
      this.fill([[cx+7.4,53],[cx+12.6,50],[cx+18,53],[cx+17.6,60],[cx+12.8,62.2],[cx+8.4,60]],o2,.62);
      /* plans éclairés */
      this.fill([[cx-15,37],[cx-6,31.6],[cx+5,33.4],[cx+7,43],[cx-2,46.4],[cx-13,46.8]],ch,.42);
      this.fill([[cx-16.6,62.8],[cx-9,64],[cx-4.4,66.6],[cx-7,70],[cx-13,69.6]],tn(s,.46),.58);
      this.fill([[cx-3,80.6],[cx+4.6,80.4],[cx+5,83.6],[cx-1,84.6]],ch,.55);
      this.soft(cx-10,68,8,5,v.fard||'#e0604a',f?.32:.18);this.soft(cx+13.4,67,5,4.6,v.fard||'#e0604a',f?.24:.12);
      this.soft(cx,29,23,9,o3,v.st==='chauve'&&!v.tt?0:.6)});
    /* nez : arête éclairée, flanc à l'ombre, narines */
    this.fill([[nx-3,51.6],[nx-.4,51],[nx+1.2,60],[nx+1.4+n*.5,67],[nx-1.6,68.4],[nx-3,63]],tn(s,.3),.72);
    this.fill([[nx-.2,51],[nx+2.8,53.6],[nx+3.6+n*.5,61],[nx+5+n*.8,67.4],[nx+3.4+n*.4,70.6],[nx+.8,69]],o2,.86);
    this.el(nx-3.1-n*.4,68.6,1.7+n*.2,1.7,tn(s,-.04)).el(nx+3.6+n*.5,68.7,1.5+n*.2,1.6,o2);
    this.el(nx+.1,67.5+n*.2,3+n*.6,2.6+n*.35,tn(s,.08));this.el(nx-.9,66.3+n*.2,1.4+n*.3,1.2,tn(s,.66),.9);
    this.el(nx-2,70.2+n*.25,1.15,.65,o3);this.el(nx+2.3,70.2+n*.25,1,.6,tn(s,-.8));
    this.fill([[nx-3.4,71],[nx,72.2],[nx+4,70.8],[nx+2,74.2],[nx-1.8,74.2]],o1,.7);
    /* âge */if(A){const w=tn(s,-.5);this.line([[nx-5.4,69],[nx-8.4,73.4],[nx-8.2,77.6]],w,.95,.4+A*.18);this.line([[nx+5.4,69.4],[nx+8,73.6],[nx+7.2,77.6]],w,.85,.34+A*.16);if(A>1){for(let i=0;i<A;i++)this.line([[cx-10,39.6+i*3.2],[cx,38.4+i*3.2],[cx+10.6,40+i*3.2]],w,.75,.55);for(const y of[58,60,61.8])this.line([[cx-16.2,y],[cx-19.2,y-.4+(y-60)*.5]],w,.6,.7);this.line([[cx-13,63.4],[cx-8,65],[cx-3.6,63.4]],w,.85,.65);this.line([[cx+9,63.2],[cx+13,64.6],[cx+16.4,62.8]],w,.75,.6)}}
    if(v.taches)for(let i=0;i<15;i++)this.el(cx-15+this.h(i,31)*29,62.4+this.h(i,32)*6,.55,.5,tn(s,-.42),.75);
    if(v.peint){const p=v.peint;if(p.k==='lignes'){for(const x of[cx-12,cx-8.4])this.line([[x,63],[x-.6,73]],p.c,1.6,.95);this.line([[cx+12.6,63],[cx+12,72]],p.c,1.5,.9)}else if(p.k==='bande')this.clip(H,()=>this.poly([[cx-24,52],[cx+24,51],[cx+24,61.6],[cx-24,63]],p.c,.74));else if(p.k==='front'){this.fill([[cx+2,34],[cx+5,40],[cx+2,46],[cx-1,40]],p.c,.95);this.line([[cx-8,41],[cx-3,43]],p.c,1,.9);this.line([[cx+7,43],[cx+12,41]],p.c,1,.9)}}
    if(v.cic){const L={joue:[[cx-16,59],[cx-12,66],[cx-10.4,75]],oeil:[[cx-11,45],[cx-9.2,56],[cx-10.2,68]],nez:[[cx-7,63],[nx,61.6],[cx+13,64.4]],levre:[[cx+3.8,71],[cx+2.4,80]]}[v.cic]||[[cx-16,59],[cx-10.4,75]];this.line(L,tn(s,-.44),2,.85);this.line(L.map(p=>[p[0]-.6,p[1]]),tn(s,.46),.9,.95)}},
  yeux(){const v=this.v,cx=this.cx,s=this.sk,ex=v.ex||'calme',cl=this.o.cl,f=this.f,dk=tn(v.cil||'#24121c',-.1),ir=v.ey||'#4a2f1c',A=v.age||0;
    const E=(x,w,far)=>{const y=57+(ex==='triste'?.5:0),h=(f?3.75:3.05)*(ex==='dur'||ex==='rus'?.78:ex==='doux'?.94:ex==='fou'?1.25:1)*(A>2?.86:1),sl=(ex==='triste'?-1:ex==='dur'?1:.5)*(far?-1:1)*.55;
      if(v.patch&&!far){this.fill([[x-7,52],[x,50.6],[x+6.6,52.6],[x+5.6,61],[x,64],[x-6,61]],'#1d1520');this.line([[x-6,53],[x-13,48]],'#1d1520',1.7);this.line([[x+6,53],[cx+18,39]],'#1d1520',1.7);this.line([[x-5.4,53],[x+5,53.4]],'#5a4a5a',.8);return}
      if(cl){this.fill([[x-w,y+.6-sl*.6],[x,y-2.6],[x+w,y+.6+sl*.6],[x,y+2.6]],tn(s,-.12),.9);this.line([[x-w,y+.8-sl*.6],[x,y+2.5],[x+w,y+.8+sl*.6]],dk,1.7);return}
      const W=[[x-w,y+.7-sl],[x-w*.5,y-h*.84],[x+w*.3,y-h*.94],[x+w,y+.3+sl],[x+w*.5,y+h*.66],[x-w*.4,y+h*.72]];this.fill(W,v.blanc||(far?'#d8cbd0':'#f2e8e0'));
      this.clip(W,()=>{const ix=x+(v.reg??.6),r=(f?3.1:2.6)*(ex==='fou'?.72:1);if(!v.vide){this.el(ix,y-.1,r,r*1.12,tn(ir,-.62));this.el(ix,y+.3,r*.8,r*.9,ir);this.el(ix+.3,y+r*.52,r*.6,r*.42,tn(ir,.6),.95);if(v.fente)this.poly([[ix-.6,y-2.8],[ix+.6,y-2.8],[ix+.6,y+2.8],[ix-.6,y+2.8]],'#140a14');else this.el(ix,y,r*.44,r*.5,'#120812');this.el(ix-r*.42,y-r*.5,1.05,1.05,'#ffffff');this.el(ix+r*.45,y+r*.42,.5,.5,'#ffffff',.75)}else{this.soft(ix,y,5.4,4.4,v.vide,1);this.el(ix,y,1.8,1.7,'#ffffff')}this.poly([[x-w-1,y-h-1.4],[x+w+1,y-h-1.4],[x+w+1,y-h*.34],[x-w-1,y-h*.3]],'#3a2038',.42)});
      /* paupières : trait épais en haut, fin en bas ; cils seulement pour les femmes */
      this.line([[x-w-.6,y+1-sl],[x-w*.5,y-h*.9],[x+w*.3,y-h],[x+w+.4,y+.5+sl]],dk,f?2.1:1.8);if(f){this.line([[x+(far?w:-w),y+.6+(far?sl:-sl)],[x+(far?w+2:-w-2.6),y-1.2+(far?sl:-sl)]],dk,1.3)}
      this.line([[x-w*.7,y+h*.78],[x,y+h*.92],[x+w*.6,y+h*.76]],tn(s,-.58),.85,.85);this.line([[x-w*.9,y-h*1.38],[x-w*.1,y-h*1.72],[x+w*.85,y-h*1.36]],tn(s,-.55),.95,.75);this.line([[x-w*.6,y+h*1.12],[x+w*.3,y+h*1.2]],tn(s,.3),.8,.4);
      if(v.khol)this.line([[x-w-1,y+1.2],[x,y+h*1.02],[x+w+.6,y+1]],'#1a1018',1.4,.95);if(v.vide)this.soft(x+.7,y,9,8,v.vide,.55)};
    E(cx-7.6,f?6.1:5.7,0);E(cx+12.6,f?4.9:4.6,1);
    /* sourcils : pleins, plus bas, avec du mouvement */const b=v.sc||tn(this.hc,-.3),bw=(v.bw||(f?1.6:2.5))*(A>1?.9:1.08),by=v.bas?50.4:49.2,k={calme:[.2,0],dur:[2.9,-.8],triste:[-2.4,1.6],doux:[-.4,-.7],rus:[1.8,-2.2],fou:[-1,-2.6],fier:[.9,-1.5]}[ex]||[0,0];
    if(!v.sansc){const y=by-(cl?-.4:0);this.fill([[cx-15.6,y+2.6+k[1]*.6],[cx-9.6,y-.9+k[1]],[cx-2,y+k[0]],[cx-1.6,y+bw+k[0]],[cx-9,y-.7+bw+k[1]]],b);this.line([[cx-13,y+1.1+k[1]*.7],[cx-8.6,y-.3+k[1]],[cx-3.4,y+.7+k[0]]],tn(b,.3),.6,.6);this.fill([[cx+18.6,y+2.4+k[1]*.4],[cx+14,y-.9+(ex==='rus'?-1.4:k[1])],[cx+7.8,y+.1+k[0]],[cx+7.8,y+bw*.9+k[0]],[cx+13.8,y-.7+bw+(ex==='rus'?-1.4:k[1])]],tn(b,-.18))}},
  bouche(){const v=this.v,x=this.cx+4,y=77,s=this.sk,f=this.f,m=this.o.m||0,ex=v.ex||'calme',lip=v.lip||mixH(s,'#b0403c',f?.52:.24),dk=tn(mixH(s,'#5a1420',.65),-.42),c={calme:.2,dur:-.5,triste:-1.1,doux:1.3,rus:.8,fou:1.6,fier:.5}[ex]||0,w=f?6:7;
    if(m){const h=m===1?2:3.5;this.fill([[x-w*.82,y],[x-w*.3,y-1.7],[x+w*.35,y-1.7],[x+w*.82,y],[x+w*.35,y+h],[x-w*.35,y+h]],'#3a0e18');this.poly([[x-w*.52,y-1.1],[x+w*.52,y-1.1],[x+w*.42,y+.2],[x-w*.42,y+.2]],'#f2e8dc',.95);if(m>1)this.el(x,y+h-.7,w*.38,1,'#b04a4a');this.line([[x-w*.82,y],[x-w*.3,y-1.8],[x+w*.35,y-1.8],[x+w*.82,y]],tn(lip,-.2),1.4);this.line([[x-w*.55,y+h*.8],[x,y+h+.6],[x+w*.55,y+h*.8]],tn(lip,.16),1.7)}
    else{this.fill([[x-w,y-c*.7],[x-w*.34,y-2.1],[x-.2,y-1.3],[x+w*.36,y-2.1],[x+w*.92,y-c*.7-(ex==='rus'?1:0)],[x,y+.6]],tn(lip,-.26));this.fill([[x-w*.72,y-c*.2+.3],[x,y+.5],[x+w*.7,y-c*.2+.3],[x+w*.3,y+3],[x-w*.3,y+3]],tn(lip,.14));this.el(x-1.3,y+1.6,1.9,.65,tn(lip,.6),.75);this.line([[x-w,y-c*.8],[x-w*.4,y+.1],[x+w*.4,y+.1],[x+w*.92,y-c*.8-(ex==='rus'?1.2:0)]],dk,1.25);this.el(x-w,y-c*.8,.8,.7,dk,.7)}
    this.fill([[x-3.6,y+3.8+(m?1.8:0)],[x+3.6,y+3.8+(m?1.8:0)],[x+2,y+5.8+(m?1.8:0)],[x-2,y+5.8+(m?1.8:0)]],tn(s,-.32),.62);
    if(v.crocs)for(const q of[-1,1])this.poly([[x+q*3-1,y+.6],[x+q*3+1,y+.6],[x+q*3.2,y-3]],'#f2e6cc')}
});
/* cadrage plus serré : on voit d'abord le visage */
{const d0=Bust.prototype.dessin;Bust.prototype.dessin=function(){const v=this.v,g=this.g;if(v.objet||v.ailes)return d0.call(this);const nf=this.o.nofond;if(!nf)this.fond();this.o={...this.o,nofond:1};const z=v.enf?1.12:v.tt?.p||v.tt?.k==='cornes'||v.tt?.k==='bois'?1.08:1.17;g.save();g.translate(54,2);g.scale(z,z);g.translate(-54,-2);d0.call(this);g.restore();this.o={...this.o,nofond:nf};return this.c}}
