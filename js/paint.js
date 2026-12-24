'use strict';
/* paint.js — mini-moteur de dessin pixel : volumes ombrés, rampes de teintes, contours sélectifs */
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v/16-.47);
const rgb=h=>{if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]};
const I=(r,g,b,a=255)=>((a<<24)|(clamp(b,0,255)<<16)|(clamp(g,0,255)<<8)|clamp(r,0,255))>>>0;
const _ci={},CI=h=>_ci[h]??=I(...rgb(h));
const hex=(r,g,b)=>'#'+[r,g,b].map(v=>clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join('');
const mixH=(a,b,t)=>{a=rgb(a);b=rgb(b);return hex(lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t))};
const _rp={};
/* 6 teintes, l'ombre tire vers le violet froid et la lumière vers l'or pâle */
function ramp(h,k=1){if(Array.isArray(h))return h;return _rp[h+k]??=[mixH(h,'#120a24',.78*k),mixH(h,'#1c1236',.55*k),mixH(h,'#2a1c48',.27*k),h,mixH(h,'#ffeec8',.28*k),mixH(h,'#fffbe8',.6*k)].map(CI)}
/* ---- matières : relief fin ajouté à la lumière d'un volume. (i,j) pixel, h bruit, retourne un écart de clarté ---- */
const _vh=(x,y,s)=>{let n=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(s|0,2147483647);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
const vn=(x,y,s=1)=>{const a=Math.floor(x),b=Math.floor(y);let u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);const p=_vh(a,b,s),q=_vh(a+1,b,s),r=_vh(a,b+1,s),t=_vh(a+1,b+1,s);return p+(q-p)*u+(r-p)*v+(p-q-r+t)*u*v};
/* cellules : distance au grain le plus proche, au second, et décalage vers lui */
const _cl=[0,0,0,0,0];const cel=(x,y,c,s,sy=1)=>{const gx=Math.floor(x/c),gy=Math.floor(y/c/sy);let a=1e9,b=1e9,ox=0,oy=0,id=0;for(let m=-1;m<=1;m++)for(let n=-1;n<=1;n++){const X=(gx+n+.18+.64*_vh(gx+n,gy+m,s))*c,Y=(gy+m+.18+.64*_vh(gx+n,gy+m,s+9))*c*sy,dx=x-X,dy=(y-Y)/sy,d=dx*dx+dy*dy;if(d<a){b=a;a=d;ox=dx;oy=dy;id=(gx+n)*31+(gy+m)*17}else if(d<b)b=d}_cl[0]=Math.sqrt(a);_cl[1]=Math.sqrt(b);_cl[2]=ox;_cl[3]=oy;_cl[4]=id;return _cl};
const MATIERE={
 lisse:()=>0,
 grain:(i,j)=>(vn(i*.45,j*.45,2)-.5)*.16+(_vh(i,j,5)-.5)*.07,
 ecaille:(i,j,nx,ny,q)=>{const c=Math.max(4,Math.round(6*q)),h=Math.max(3,Math.round(4*q)),k=Math.floor(j/h),r=k&1?c>>1:0,X=((((i+r)%c)+c)%c+.5)/c*2-1,Y=((j%h)+h)%h/h,b=1-X*X*.75,id=_vh(Math.floor((i+r)/c),k,3);return Y>b?-.27:(b-Y<.34?-.1:Y<.3?.15:.04)-X*.07+(id-.5)*.14},
 poil:(i,j,nx,ny,q)=>{const k=_vh(Math.floor(i*.9+j*(nx*.55+.12)),Math.floor((j-nx*3)/(3.4*q)),7),m=vn(i*.18,j*.12,4);return(k-.5)*.34+(m-.5)*.18},
 ecorce:(i,j,nx,ny,q)=>{const w=vn(i*.12,j*.07,3)*5,n=vn((i+w)*.62/q,j*.13/q,6);return n<.3?-.3:n<.4?-.12:(n-.55)*.34+(vn(i*.3,j*.34,9)-.5)*.1},
 feuille:(i,j,nx,ny,q)=>{const c=cel(i,j,3.7*q,11,.86);return c[1]-c[0]<.62?-.27:-(c[2]*.55+c[3]*.75)*.16/q+(_vh(c[4],3,8)-.5)*.2},
 aiguille:(i,j,nx,ny,q)=>{const r=Math.floor((j+Math.abs(((i%7)+7)%7-3.5)*.9)/(3*q)),k=_vh(Math.floor(i/1.6),r,4);return(k-.5)*.4-((((j+Math.abs(((i%7)+7)%7-3.5)*.9)/(3*q))%1+1)%1>.72?.16:0)},
 pierre:(i,j,nx,ny,q)=>{const c=cel(i,j,7.4*q,21,.8),e=c[1]-c[0];return e<.55?-.24:(_vh(c[4],5,2)-.5)*.2-(c[2]*.5+c[3]*.8)*.03/q+(_vh(i,j,9)>.93?-.12:0)+(e<1.5&&c[2]+c[3]<0?.1:0)},
 roche:(i,j,nx,ny,q)=>{const n=vn(i*.16/q,j*.2/q,31),m=vn(i*.42/q,j*.5/q,7);const k=Math.floor((n*.7+m*.3)*6)/6;return(k-.45)*.5+(Math.abs(n-.5)<.025?-.2:0)},
 metal:(i,j,nx,ny,q,l)=>(l-.5)*.42+(l>.7&&l<.78?.16:0)+(_vh(Math.floor((i+j)*.5),Math.floor((i-j)*.14),3)>.9?-.13:0)+(vn(i*.22,j*.22,8)-.5)*.1,
 os:(i,j,nx,ny,q)=>{const n=vn(i*.24,j*.3,14);return(Math.abs(n-.5)<.018?-.24:0)+(_vh(i,j,6)<.05?-.2:0)+(vn(i*.5,j*.16,5)-.5)*.16},
 tissu:(i,j,nx,ny,q)=>{const w=vn(i*.1,j*.045,5)*5,f=Math.sin((i+w)*.85/q);return f*.13+(vn(i*.3,j*.08,8)-.5)*.14},
 chair:(i,j,nx,ny,q)=>{const n=vn(i*.13,j*.13,41)+vn(i*.3,j*.3,4)*.35,v=Math.abs(n-.68);return v<.022?-.26:v<.05?.08:(vn(i*.34,j*.34,17)-.5)*.2+(_vh(i,j,3)>.965?.16:0)},
 cristal:(i,j,nx,ny,q)=>{const a=Math.floor((i*.9+j*.5)/(4.2*q)),b=Math.floor((i*.55-j*.8)/(6*q)),f=((i*.9+j*.5)/(4.2*q))%1;return((a+b)&1?.13:-.1)+(Math.abs(f)<.16?.24:0)},
 bois:(i,j,nx,ny,q)=>{const n=vn(i*.09,j*.75/q,12);return(n-.5)*.34+(Math.abs(n-.42)<.03?-.16:0)},
 gelee:(i,j,nx,ny,q,l)=>(ny>.2?.2*ny:0)-(Math.abs(nx)>.8?.08:0)+(vn(i*.25,j*.25,6)-.5)*.12+(_vh(i,j,8)>.982?.3:0),
 vide:(i,j)=>(vn(i*.12,j*.12,77)-.55)*.4+(_vh(i,j,12)>.985?.7:0),
 braise:(i,j,nx,ny,q)=>{const c=cel(i,j,6*q,51,.85),e=c[1]-c[0];return e<.7?.42:(_vh(c[4],9,2)-.5)*.12-.08},
 mousse:(i,j)=>(_vh(i,j,2)-.5)*.3+(vn(i*.4,j*.4,3)-.5)*.3
};
/* 11 teintes tirées des 6 de la rampe : dégradés plus fins sans tramage grossier */
const fin_=r=>r.f11??=(()=>{const o=[];for(let k=0;k<11;k++){const a=k>>1,A=r[a];if(!(k&1)){o.push(A);continue}const B=r[a+1];o.push(I(((A&255)+(B&255))/2,((A>>8&255)+(B>>8&255))/2,((A>>16&255)+(B>>16&255))/2))}return o})();
const _rampes=[null];
class Painter{
  constructor(w,h,ox=w/2,oy=h-4,s=1){this.w=w;this.h=h;this.ox=ox;this.oy=oy;this.s=s;const n=w*h;this.b=new Uint32Array(n);this.L=new Float32Array(n);this.R=new Uint16Array(n);this.Z=new Uint16Array(n);this.X=new Int8Array(n);this.Y=new Int8Array(n);this.T=new Uint8Array(n);this.z=0;this.mat=Painter.mat;this.q=1;this.clip=null}
  put(x,y,c){if(x>=0&&y>=0&&x<this.w&&y<this.h){const i=y*this.w+x;this.b[i]=c;this.R[i]=0}}
  /* pixel d'un volume : on garde de quoi l'éclairer plus tard */
  vol(x,y,r,l,nx,ny,n,t){if(x<0||y<0||x>=this.w||y>=this.h)return;const i=y*this.w+x;if(n)l+=(_vh(x,y,5)-.5)*n*.12;this.L[i]=l;this.R[i]=this.r;this.Z[i]=this.z;this.X[i]=nx*120;this.Y[i]=ny*120;this.T[i]=t;let v=l*5;this.b[i]=r[v<0?0:v>5?5:Math.round(v)]}
  deb(col,o){const r=ramp(col);if(r.id===undefined){r.id=_rampes.length;_rampes.push(r)}this.r=r.id;this.z++;const m=o.m||(this.mm&&this.mm.get(col))||this.mat||'grain';this.tm=MNUM[m]??1;return r}
  plein(a,b){return a>=0&&b>=0&&a<this.w&&b<this.h&&!!this.b[b*this.w+a]}
  px(x,y,c,w=1,h=1){const s=this.s,a=Math.round(this.ox+x*s),b=Math.round(this.oy+y*s),ww=Math.max(1,Math.round(w*s)),hh=Math.max(1,Math.round(h*s));c=typeof c==='string'?CI(c):c;for(let j=0;j<hh;j++)for(let i=0;i<ww;i++)this.put(a+i,b+j,c);return this}
  shade(r,l,x,y,n){let v=l*5.2+BAY[(y&3)*4+(x&3)]*.55;if(n)v+=(hash(x,y,5)-.5)*n;return r[v<0?0:v>5?5:v|0]}
  ball(x,y,rx,ry,col,o={}){const r=this.deb(col,o),s=this.s,cx=this.ox+x*s,cy=this.oy+y*s;rx*=s;ry*=s;const n=o.n||0,rg=o.rag||0,bi=o.b||0,ca=Math.cos(o.rot||0),sa=Math.sin(o.rot||0),R=Math.max(rx,ry)+1,t=this.tm;
    for(let j=Math.floor(cy-R);j<=cy+R;j++)for(let i=Math.floor(cx-R);i<=cx+R;i++){let dx=i+.5-cx,dy=j+.5-cy;const u=(dx*ca+dy*sa)/rx,v=(-dx*sa+dy*ca)/ry;let d=u*u+v*v;if(rg)d+=(hash(i,j,3)-.5)*rg;if(d>1)continue;if(o.cut&&o.cut(dx/s,dy/s))continue;
      const z=Math.sqrt(Math.max(0,1-d)),nx=dx/rx,ny=dy/ry;this.vol(i,j,r,.5+bi+(-nx*.34-ny*.46+(z-.62)*.42),nx,ny,n,t)}return this}
  cap(x0,y0,x1,y1,r0,r1,col,o={}){const r=this.deb(col,o),s=this.s,t_=this.tm;x0=this.ox+x0*s;y0=this.oy+y0*s;x1=this.ox+x1*s;y1=this.oy+y1*s;r0*=s;r1*=s;const R=Math.max(r0,r1)+1,dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy||1e-6;
    for(let j=Math.floor(Math.min(y0,y1)-R);j<=Math.max(y0,y1)+R;j++)for(let i=Math.floor(Math.min(x0,x1)-R);i<=Math.max(x0,x1)+R;i++){const px=i+.5-x0,py=j+.5-y0,t=clamp((px*dx+py*dy)/L,0,1),q=r0+(r1-r0)*t,ex=px-dx*t,ey=py-dy*t,d=(ex*ex+ey*ey)/(q*q);if(d>1)continue;
      const z=Math.sqrt(1-d);this.vol(i,j,r,.5+(o.b||0)+(-ex/q*.34-ey/q*.42+(z-.62)*.4),ex/q,ey/q,o.n||0,t_)}return this}
  /* tube courbe : pts=[[x,y,r],...] lissés ; tentacules, cornes, branches, queues */
  tube(pts,col,o={}){const r=this.deb(col,o),s=this.s,tm=this.tm,Q=[];for(let k=0;k<pts.length-1;k++){const p0=pts[Math.max(0,k-1)],p1=pts[k],p2=pts[k+1],p3=pts[Math.min(pts.length-1,k+2)],n=Math.max(3,Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])*s/clamp(Math.max(p1[2],p2[2])*s*.22,.55,2)));for(let i=0;i<n;i++){const t=i/n,t2=t*t,t3=t2*t,f=a=>.5*(2*p1[a]+(p2[a]-p0[a])*t+(2*p0[a]-5*p1[a]+4*p2[a]-p3[a])*t2+(3*p1[a]-p0[a]-3*p2[a]+p3[a])*t3);Q.push([this.ox+f(0)*s,this.oy+f(1)*s,Math.max(.45,(p1[2]+(p2[2]-p1[2])*t)*s)])}}const e=pts[pts.length-1];Q.push([this.ox+e[0]*s,this.oy+e[1]*s,Math.max(.45,e[2]*s)]);
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of Q){x0=Math.min(x0,q[0]-q[2]);x1=Math.max(x1,q[0]+q[2]);y0=Math.min(y0,q[1]-q[2]);y1=Math.max(y1,q[1]+q[2])}x0=Math.max(0,Math.floor(x0));y0=Math.max(0,Math.floor(y0));x1=Math.min(this.w-1,Math.ceil(x1));y1=Math.min(this.h-1,Math.ceil(y1));const W=x1-x0+1;if(W<1||y1<y0)return this;const D=new Float32Array(W*(y1-y0+1)).fill(1),bx=new Float32Array(D.length),by=new Float32Array(D.length),bt=new Float32Array(D.length);
    for(let k=0;k<Q.length;k++){const[cx,cy,q]=Q[k];for(let j=Math.max(y0,Math.floor(cy-q));j<=Math.min(y1,cy+q);j++)for(let i=Math.max(x0,Math.floor(cx-q));i<=Math.min(x1,cx+q);i++){const ex=(i+.5-cx)/q,ey=(j+.5-cy)/q,d=ex*ex+ey*ey,m=(j-y0)*W+i-x0;if(d<D[m]){D[m]=d;bx[m]=ex;by[m]=ey;bt[m]=k/Q.length}}}
    for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const m=(j-y0)*W+i-x0,d=D[m];if(d>=1)continue;const z=Math.sqrt(1-d);let l=.5+(o.b||0)+(-bx[m]*.34-by[m]*.44+(z-.62)*.42);if(o.an){const g=(bt[m]*o.an)%1;l+=g<.2?-.2:g<.4?.1:0}this.vol(i,j,r,l,bx[m],by[m],o.n||0,tm)}return this}
  /* polygone : la luminosité va de hi (haut) à lo (bas) */
  poly(p,col,hi=.75,lo=.35,o={}){const r=this.deb(col,o),t=this.tm,s=this.s,q=p.map(a=>[this.ox+a[0]*s,this.oy+a[1]*s]);let y0=1e9,y1=-1e9,x0=1e9,x1=-1e9;for(const a of q){y0=Math.min(y0,a[1]);y1=Math.max(y1,a[1]);x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0])}
    for(let j=Math.floor(y0);j<=y1;j++)for(let i=Math.floor(x0);i<=x1;i++){const X=i+.5,Y=j+.5;let c=false;for(let a=0,b=q.length-1;a<q.length;b=a++)if((q[a][1]>Y)!==(q[b][1]>Y)&&X<(q[b][0]-q[a][0])*(Y-q[a][1])/(q[b][1]-q[a][1])+q[a][0])c=!c;if(!c)continue;
      let l=lerp(hi,lo,(Y-y0)/(y1-y0||1));const u=(X-x0)/(x1-x0||1)-.5;if(o.side)l-=u*o.side;if(o.fold)l+=Math.sin((X-this.ox)/s*o.fold+(o.ph||0))*.14;this.vol(i,j,r,l,u*1.4,(Y-y0)/(y1-y0||1)-.5,o.n||0,t)}return this}
  line(x0,y0,x1,y1,c,w=1){const s=this.s,n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*s)+1;c=typeof c==='string'?CI(c):c;for(let i=0;i<=n;i++){const t=i/n;this.px(lerp(x0,x1,t),lerp(y0,y1,t),c,w,w)}return this}
  /* éclairage final : matière, ombre portée entre volumes, arêtes, contre-jour froid */
  eclaire(){if(this.fait)return this;this.fait=1;const w=this.w,h=this.h,{b,L,R,Z,X,Y,T}=this,q=this.q,o=new Uint32Array(b),rim=this.rim?rgb(this.rim):null;
    for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){const k=R[i];if(!k)continue;const nx=X[i]/120,ny=Y[i]/120,z=Z[i];let l=L[i];l+=MLIST[T[i]](x,y,nx,ny,q,l);
      /* ombre portée par ce qui passe devant, côté lumière */
      let a=0;for(let d=1;d<=3;d++){const u=x-(d>>1),v=y-d;if(v<0||u<0)break;const m=v*w+u;if(b[m]>>>24&&Z[m]>z){a=.2-.045*d;break}}
      if(!a&&x>0&&Z[i-1]>z&&b[i-1]>>>24)a=.09;if(!a&&x<w-1&&Z[i+1]>z&&b[i+1]>>>24)a=.07;l-=a;
      /* arête éclairée : au-dessus, le vide ou un volume plus lointain */
      if(y>0){const m=i-w;if(!(b[m]>>>24))l+=.1;else if(Z[m]<z&&!(R[m]===k&&T[m]===T[i]&&T[i]===TIS))l+=.085}
      if(y<h-1&&!(b[i+w]>>>24))l-=.07;
      let v=l*10+BAY[(y&3)*4+(x&3)]*.12;v=v<0?0:v>10?10:Math.round(v);let c=fin_(_rampes[k])[v];
      if(rim&&x<w-1&&(!(b[i+1]>>>24)||y<h-1&&!(b[i+w+1]>>>24))&&nx>.1){c=I((c&255)*.45+rim[0]*.55,(c>>8&255)*.45+rim[1]*.55,(c>>16&255)*.45+rim[2]*.55)}
      o[i]=c}
    this.b=o;return this}
  outline(k=.24,force){this.eclaire();const w=this.w,h=this.h,b=this.b,o=new Uint32Array(b);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(b[i]>>>24)continue;let c=0;if(y<h-1&&b[i+w]>>>24)c=b[i+w];else if(y>0&&b[i-w]>>>24)c=b[i-w];else if(x<w-1&&b[i+1]>>>24)c=b[i+1];else if(x>0&&b[i-1]>>>24)c=b[i-1];
      if(c)o[i]=force??I((c&255)*k+6|0,((c>>8)&255)*k+3|0,((c>>16)&255)*k+14|0)}this.b=o;return this}
  /* image rognée au plus juste : rien de coupé, rien de perdu */
  rogne(){this.eclaire();const b=this.bbox()||[0,0,1,1],[x,y,w,h]=b,c=mkCanvas(w,h),d=new Uint32Array(w*h);for(let j=0;j<h;j++)d.set(this.b.subarray((y+j)*this.w+x,(y+j)*this.w+x+w),j*w);c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.buffer),w,h),0,0);c.ax=Math.round(this.ox-x);c.ay=Math.round(this.oy-y);return c}
  canvas(){this.eclaire();const c=mkCanvas(this.w,this.h);c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(this.b.buffer),this.w,this.h),0,0);c.ax=this.ox;c.ay=this.oy;return c}
  bbox(){let x0=1e9,y0=1e9,x1=-1,y1=-1;for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)if(this.b[y*this.w+x]>>>24){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}return x1<0?null:[x0,y0,x1-x0+1,y1-y0+1]}
}
Painter.mat='grain';const MLIST=Object.values(MATIERE),MNUM=Object.fromEntries(Object.keys(MATIERE).map((k,i)=>[k,i])),TIS=MNUM.tissu;
/* silhouette unie (flash d'impact, ombre portée) mise en cache par image */
function tinted(c,col){c._t??={};if(c._t[col])return c._t[col];const n=mkCanvas(c.width,c.height),x=n.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);n.ax=c.ax;n.ay=c.ay;return c._t[col]=n}
/* halos radiaux */
const _gl={};function glow(col,r){r=Math.max(2,Math.round(r));const k=col+r;if(_gl[k])return _gl[k];const c=mkCanvas(r*2,r*2),x=c.getContext('2d'),g=x.createRadialGradient(r,r,0,r,r,r),[R,G,B]=rgb(col);
  g.addColorStop(0,`rgba(${R},${G},${B},1)`);g.addColorStop(.25,`rgba(${R},${G},${B},.55)`);g.addColorStop(.6,`rgba(${R},${G},${B},.15)`);g.addColorStop(1,`rgba(${R},${G},${B},0)`);x.fillStyle=g;x.fillRect(0,0,r*2,r*2);return _gl[k]=c}
