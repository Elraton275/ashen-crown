'use strict';
/* cartes.js — la carte de chaque région, dessinée à l'encre sur un vieux parchemin ; seul l'exploré est révélé */
const CP=5,GLYPH={},glyphe=(n,v,c)=>{const k=n+v+c;if(GLYPH[k])return GLYPH[k];const P=new Painter(26,28,13,24,1);P.mat='grain';const I='#3a2a20',D=mixH(c,'#1a100c',.35);switch(n){
 case'mont':{const h=13+v*2;P.poly([[-9,0],[-4,-h*.55],[-1,-h],[3,-h*.6],[9,0]],c,1,.45,{m:'roche',side:.7});P.line(-1,-h,1,-h*.5,I);P.line(1,-h*.5,0,-2,I);for(let i=0;i<3;i++)P.line(3+i*1.6,-h*.45+i*2.4,2+i*1.8,-1,D)}break;
 case'neige':{const h=14+v*2;P.poly([[-9,0],[-4,-h*.55],[-1,-h],[3,-h*.6],[9,0]],c,1,.45,{m:'roche',side:.7});P.poly([[-4,-h*.6],[-1,-h],[3,-h*.62],[1,-h*.5],[-1,-h*.62],[-2,-h*.46]],'#f4f8ff',1,.8,{m:'lisse'});P.line(1,-h*.5,0,-2,I)}break;
 case'arbre':P.line(0,0,0,-4,'#5a4028',1.6);P.ball(0,-8,5+v*.6,5,c,{m:'feuille',rag:.3});break;
 case'sapin':P.line(0,0,0,-3,'#5a4028',1.4);for(let i=0;i<3;i++)P.poly([[-5.4+i*1.4,-2-i*4],[0,-8-i*4],[5.4-i*1.4,-2-i*4]],c,1,.4,{m:'aiguille'});break;
 case'mort':P.line(0,0,0,-8,c,1.6);P.line(0,-5,-4,-10,c);P.line(0,-7,4,-12,c);P.line(0,-8,-1,-13,c);break;
 case'dune':P.poly([[-10,0],[-3,-6-v],[2,-5-v],[10,0]],c,1,.55,{m:'lisse',side:.5});P.line(-3,-6-v,4,-1,D);break;
 case'pic':P.poly([[-5,0],[-2,-10-v*2],[0,-14-v*2],[4,0]],c,.95,.3,{m:'roche',side:.6});P.line(0,-13-v*2,-1,-2,'#ff8a3a');break;
 case'cristal':for(const[x,h,l]of[[-4,8,-2],[0,13,0],[4,9,2]])P.poly([[x-2,0],[x+l,-h],[x+2,0]],c,1,.45,{m:'cristal'});break;
 case'champi':P.line(0,0,0,-6,'#d8ccb0',2);P.ball(0,-8,6,4.6,c,{m:'chair',cut:(a,b)=>b>1.4});P.px(-2,-10,'#fff',1,1);P.px(2,-9,'#fff',1,1);break;
 case'tour':P.poly([[-4,0],[-3.4,-11],[3.4,-11],[4,0]],c,.95,.4,{m:'pierre'});for(let i=0;i<3;i++)P.px(-3.6+i*2.8,-13,c,1.8,2);P.px(-.8,-7,I,1.6,2.6);break;
 case'corail':for(const s of[-1,0,1])P.tube([[s,0,1.4],[s*4,-6,1.1],[s*5,-11,.4]],c,{m:'grain'});break;
 case'maison':P.poly([[-6,0],[6,0],[6,-5],[-6,-5]],'#d8c49a',.95,.5,{m:'bois'});P.poly([[-7.4,-5],[7.4,-5],[3,-11],[-3,-11]],c,1,.45,{m:'ecaille'});P.px(-1,-3,I,2,3);break}
 return GLYPH[k]=P.outline(.2).rogne()};
const CARTO={vhal:['arbre','#6a8a3a','mont'],foret:['arbre','#3a7a5a','sapin'],marais:['mort','#6a6a3a','arbre'],mont:['neige','#8a94a4','sapin'],desert:['dune','#c89a5a','mont'],enfer:['pic','#5a3430','mort'],cita:['tour','#7a6a94','mort'],neant:['cristal','#8a5ac0','pic'],ys:['corail','#5a9a90','tour'],cendre:['cristal','#c88a5a','pic'],orage:['mont','#6a7494','sapin'],lune:['champi','#7a5ac0','arbre'],trone:['tour','#b89a5a','mont']};
function carteArt(M,z){if(M._art)return M._art;const L=PAL[M.pal]||PAL.vhal,W=M.W*CP,H=M.H*CP,c=mkCanvas(W,H),g=c.getContext('2d'),im=g.createImageData(W,H),d=new Uint32Array(im.data.buffer),PA='#cdb48a',col=(a,k)=>{const h=mixH(PA,a,k);return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]};
 const C={1:col(L.g[1],.34),2:col('#f0dcb0',.62),3:col(L.a[1],.42),4:col(L.l[1],.62),5:col('#6a5038',.46),6:col('#b8a88c',.7),7:col('#8a6440',.6)},K=new Uint8Array(W*H);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=(x/CP+(vn(x/9,y/9,3)-.5)*1.5+(vn(x/3.4,y/3.4,5)-.5)*.5)|0,Y=(y/CP+(vn(x/9,y/9,13)-.5)*1.5+(vn(x/3.4,y/3.4,15)-.5)*.5)|0;let k=M.at(X,Y)||5;const e=M.at(x/CP|0,y/CP|0);if(e===7||e===6)k=e;else if(k===7||k===6)k=e||5;K[y*W+x]=k}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,k=K[i],q=C[k]||C[1];let l=.86+vn(x/38,y/38,7)*.2+(vn(x/5,y/5,8)-.5)*.1+(_vh(x,y,2)-.5)*.07;const r=x<W-1?K[i+1]:k,b=y<H-1?K[i+W]:k,eau=k===4;if((r===4)!==eau||(b===4)!==eau)l*=.3;else if(eau){const n=Math.min(x,y,W-1-x,H-1-y)>5&&(K[i-4]!==4||K[i+4]!==4||K[i-4*W]!==4||K[i+4*W]!==4),o=(y+(_s(x/7+vn(x/20,y/20,4)*6)*1.6|0))%9===0&&vn(x/11,y/7,9)>.5;if(n)l*=.78;else if(o)l*=1.22}else if((r===5)!==(k===5)||(b===5)!==(k===5))l*=.5;else if(k===2&&((r!==2&&r!==7)||(b!==2&&b!==7)))l*=.72;else if(k===6&&((x%7===0)||(y%5===0)))l*=.84;
  /* taches et pliures du parchemin */if(vn(x/60,y/60,21)>.72)l*=.93;if(Math.abs(x-W/3)<1||Math.abs(x-W*2/3)<1||Math.abs(y-H/2)<1)l*=.9;d[i]=I(Math.min(255,q[0]*l)|0,Math.min(255,q[1]*l)|0,Math.min(255,q[2]*l)|0)}
 g.putImageData(im,0,0);
 const[n1,cc,n2]=CARTO[z]||CARTO.vhal,G_=[];for(let y=1;y<M.H;y++)for(let x=1;x<M.W-1;x++){const k=M.at(x,y),h=_vh(x,y,61);if(k===5&&(x+y*2)%3===0&&h<.62&&M.at(x,y+1)===5)G_.push([x*CP+_vh(x,y,62)*5,y*CP+CP+_vh(x,y,63)*4,glyphe(_vh(x>>3,y>>3,64)>.3?n1:n2,h*4.8|0,_vh(x>>3,y>>3,64)>.3?cc:mixH(cc,'#6a5a48',.4))])}
 for(const p of M.props)if(/^(house|hut|domus)$/.test(p.n))G_.push([p.x/16*CP,p.y/16*CP,glyphe('maison',0,ZLOOK[M.pal]?.house?.r||'#a5483a')]);
 G_.sort((a,b)=>a[1]-b[1]);g.globalAlpha=.94;for(const[x,y,q]of G_)g.drawImage(q,x-q.ax|0,y-q.ay|0);g.globalAlpha=1;return M._art=c}
/* bord brûlé autour de ce qui est connu */
function carteExploree(M,z){const A=carteArt(M,z),W=A.width,H=A.height,c=mkCanvas(W,H),g=c.getContext('2d');g.drawImage(A,0,0);const im=g.getImageData(0,0,W,H),d=im.data,fw=M.fw,fh=M.fh,S=(x,y)=>x<0||y<0||x>=fw||y>=fh?0:M.seen[y*fw+x]?1:0,q=CP*4;for(let y=0;y<H;y++){const v=y/q-.5,Y=Math.floor(v),fy=v-Y;for(let x=0;x<W;x++){const u=x/q-.5,X=Math.floor(u),fx=u-X;let s=(S(X,Y)*(1-fx)+S(X+1,Y)*fx)*(1-fy)+(S(X,Y+1)*(1-fx)+S(X+1,Y+1)*fx)*fy;const i=(y*W+x)*4;if(s<.999){s+=(vn(x/7,y/7,31)-.5)*.42+(vn(x/2.4,y/2.4,33)-.5)*.16;if(s<.42){d[i+3]=0;continue}const k=s<.47?.16:s<.54?.42:s<.66?.72:1;d[i]*=k;d[i+1]*=k*(k<1?.86:1);d[i+2]*=k*(k<1?.74:1)}}}g.putImageData(im,0,0);return c}
