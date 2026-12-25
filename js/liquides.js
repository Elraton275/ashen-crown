'use strict';
/* liquides.js — eau et lave : tuile de 128 px, bruit périodique, 12 images */
const LQN=128,LQF=12;
const pn=(x,y,p,s)=>{const xi=Math.floor(x),yi=Math.floor(y);let fx=x-xi,fy=y-yi;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);const w=v=>((v%p)+p)%p,a=hash(w(xi),w(yi),s),b=hash(w(xi+1),w(yi),s),c=hash(w(xi),w(yi+1),s),d=hash(w(xi+1),w(yi+1),s);return(a*(1-fx)+b*fx)*(1-fy)+(c*(1-fx)+d*fx)*fy};
const _lq2={};
liquid=function(Zk,fr){const k=Zk+fr;if(_lq2[k])return _lq2[k];const[t,a,b,c]=PAL[Zk].l,N=LQN,cv=mkCanvas(N,N),x=cv.getContext('2d'),im=x.createImageData(N,N),d=new Uint32Array(im.data.buffer),A=ramp(a),B=ramp(b),Cc=CI(c),HI=CI(mixH(a,b,.34)),NB=[A[1],A[2],A[3],CI(mixH(a,c,.1)),CI(mixH(a,c,.2))],ph=fr/LQF,sw=Zk==='marais';
  let pts=null;if(t==='lava'){pts=[];const G_=6,cs=N/G_;for(let j=0;j<G_;j++)for(let i=0;i<G_;i++){const q=hash(i,j,41)*TAU,r=hash(i,j,42);pts.push([(i+.5+(hash(i,j,43)-.5)*.7+Math.cos(q+ph*TAU)*.13*r)*cs,(j+.5+(hash(i,j,44)-.5)*.7+Math.sin(q+ph*TAU)*.13*r)*cs,hash(i,j,45)])}}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){let col;const u=i/16,v=j/11.636;/* 8 × 11 cellules */
    if(t==='lava'){let d1=1e9,d2=1e9,pk=0;const wx=i+(pn(i/8,j/8,16,3)-.5)*7,wy=(j+(pn(i/8,j/8,16,4)-.5)*7);for(const p of pts){let dx=Math.abs(wx-p[0]),dy=Math.abs(wy-p[1]);dx=Math.min(dx,N-dx);dy=Math.min(dy,N-dy)*1.35;const q=dx*dx+dy*dy;if(q<d1){d2=d1;d1=q;pk=p[2]}else if(q<d2)d2=q}
      const e=Math.sqrt(d2)-Math.sqrt(d1),pu=.5+.5*Math.sin((ph+pk)*TAU),w=2.2+pu*1.6,bay=BAY[(j&3)*4+(i&3)];if(e<w*.42)col=Cc;else if(e<w)col=B[4];else if(e<w*1.9+bay*1.6)col=B[3];else if(e<w*2.7+bay*2)col=A[3];else{const s=pn(i/6.4,j/6.4,20,6)*1.6+pk*.8+bay*.6;col=I(...(s>1.5?[92,30,30]:s>.8?[66,24,28]:[46,18,26]))}}
    else if(t==='star'){const s=pn(u+ph*0,v*8/11,8,7)*.6+pn(u*2,v*16/11,16,8)*.4,q=hash(i,j,3);col=q>.9965?Cc:q>.993&&((fr+(q*9999|0))%LQF)<5?B[5]:NB[s>.62?4:s>.52?3:s>.42?2:s>.3?1:0]}
    else{const y8=j/16,wx=(pn(u,y8+ph*8,8,11)-.5)*1.5,wy=(pn(u-ph*8,y8,8,12)-.5)*1.5,n1=pn(u*2+wx+ph*16,y8*3+wy,sw?16:16,13),n2=pn(u*2-wx,y8*3-wy+ph*24,24,14),dp=pn(u*.5,y8*.5,4,15),e=Math.abs(n1-n2),bay=BAY[(j&3)*4+(i&3)]*.05;
      if(sw){const al=pn(u*2,y8*2,16,17)*.6+pn(u*4,y8*4,32,18)*.4;col=al+bay>.6?B[al>.68?4:3]:al+bay>.52?B[2]:e<.035?B[3]:A[dp+bay>.55?3:2];if(hash(i>>1,j>>1,19)>.996)col=Cc}
      else col=e<.018+dp*.02?(e<.009&&dp>.45?Cc:B[4]):e<.07+bay?B[3]:dp+bay>.6?HI:dp+bay>.4?A[3]:A[2]}
    d[j*N+i]=col}
  x.putImageData(im,0,0);return _lq2[k]=cv};

