'use strict';
/* corps.js — personnages en volume réduits en pixels.
   Chaque corps est fait de boules, de tubes et de facettes placés en 3D, tournés à l'angle voulu, éclairés, puis ramenés
   à quelques teintes avec un trait sombre autour. Aucun dessin par direction : 30° donne vraiment 30°.
   Repère local : x = avant, y = droite, z = haut. */
const INCL=.66,CP=Math.cos(INCL),SP=Math.sin(INCL);
/* matières : [couleur, éclat métallique 0-1, lumière propre] ; rampe de 6 teintes calculée une fois */
const MAT_={},MATL=[];
function mat(c,m=0,e=0){const k=c+m+'|'+e;let i=MAT_[k];if(i===undefined){i=MATL.length;MAT_[k]=i;const[r,g,b]=rgbH(c),R=[];const q=[[.2,.3],[.4,.2],[.66,.09],[.95,0],[1.2,.05],[1.45,.2]];for(let j=0;j<6;j++){const[f,t]=q[j];let x=r*f,y=g*f,z=b*f;if(j<3){x=x*(1-t)+26*t;y=y*(1-t)+16*t;z=z*(1-t)+58*t}else{x=x*(1-t)+255*t;y=y*(1-t)+240*t;z=z*(1-t)+205*t}R.push([Math.min(255,x)|0,Math.min(255,y)|0,Math.min(255,z)|0])}if(m>.5)R.push([255,252,240]);else R.push(R[5]);MATL.push({R,m,e})}return i}
const _rh={};function rgbH(c){return _rh[c]??=[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v/16-.47);
class Corps{
  constructor(w,h,ax,ay,inc=INCL){this.CP=Math.cos(inc);this.SP=Math.sin(inc);this.w=w;this.h=h;this.ax=ax;this.ay=ay;const n=w*h;this.z=new Float32Array(n);this.s=new Float32Array(n);this.m=new Uint8Array(n);this.id=new Uint8Array(n);this.img=new ImageData(w,h);this.lx=-.52;this.ly=.66;this.lz=.54}
  /* début d'un dessin : cap du corps, échelle */
  net(cap,ech=1){this.z.fill(-1e6);this.m.fill(255);this.id.fill(0);this.c=Math.cos(cap);this.si=Math.sin(cap);this.e=ech;this.k=1;this.dx=this.dy=this.dz=0;this.tc=1;this.ts=0;return this}
  /* bascule tout le corps vers l'avant (+) ou l'arrière (-) */
  incline(a){a+=this.t0||0;this.tc=Math.cos(a);this.ts=Math.sin(a);return this}
  /* point local -> caméra [colonne, ligne, profondeur] */
  p(x,y,z){const e=this.e;if(this.ts){const x0=x;x=x0*this.tc+z*this.ts;z=z*this.tc-x0*this.ts+Math.abs(this.ts)*3}x+=this.dx;y+=this.dy;z+=this.dz;const X=(x*this.c-y*this.si)*e,Y=(x*this.si+y*this.c)*e,Z=z*e;return[X+this.ax,this.ay-(Z*this.CP-Y*this.SP),Y*this.CP+Z*this.SP]}
  px_(i,w,nx,ny,nz,m,b){if(w<=this.z[i])return;this.z[i]=w;const M=MATL[m];let l=nx*this.lx+ny*this.ly+nz*this.lz;let s;if(M.e)s=.6+M.e*.16;else if(M.m){const r=Math.max(0,l);s=.27+.46*r+M.m*.55*Math.pow(r,6)+(nx>.55&&ny>-.2?.13:0)+(ny<-.5?.05:0)}else s=.27+.6*Math.max(0,l*.82+.18)+(nx>.72?.09:0);this.s[i]=s+b;this.m[i]=m;this.id[i]=this.k}
  /* boule (écrasable en hauteur d'écran) */
  boule(x,y,z,r,m,b=0){const[cx,cy,cw]=this.p(x,y,z);this.disque(cx,cy,cw,r*this.e,m,b);return this}
  disque(cx,cy,cw,r,m,b){const W=this.w,x0=Math.max(0,Math.ceil(cx-r)),x1=Math.min(W-1,Math.floor(cx+r)),y0=Math.max(0,Math.ceil(cy-r)),y1=Math.min(this.h-1,Math.floor(cy+r)),r2=r*r;if(r<.5){const X=Math.round(cx),Y=Math.round(cy);if(X>=0&&Y>=0&&X<W&&Y<this.h)this.px_(Y*W+X,cw,0,.5,.8,m,b);return}for(let Y=y0;Y<=y1;Y++){const dy=Y-cy;for(let X=x0;X<=x1;X++){const dx=X-cx,q=r2-dx*dx-dy*dy;if(q<0)continue;const h=Math.sqrt(q);this.px_(Y*W+X,cw+h,dx/r,-dy/r,h/r,m,b)}}}
  /* ellipsoïde : rayons avant, droite, haut */
  oeuf(x,y,z,rx,ry,rz,m,b=0,cap=0){const[cx,cy,cw]=this.p(x,y,z),e=this.e,c=this.c*Math.cos(cap)-this.si*Math.sin(cap),s=this.si*Math.cos(cap)+this.c*Math.sin(cap),W=this.w,R=Math.max(rx,ry,rz)*e+1;
    /* direction du regard et axes, dans le repère de l'œuf */
    const ax=1/(rx*e),ay=1/(ry*e),az=1/(rz*e),L=(X,Y,Z)=>[(X*c+Y*s)*ax,(-X*s+Y*c)*ay,Z*az],ux=L(1,0,0),uy=L(0,-this.SP,this.CP),uw=L(0,this.CP,this.SP),A=uw[0]*uw[0]+uw[1]*uw[1]+uw[2]*uw[2];
    for(let Y=Math.max(0,Math.ceil(cy-R));Y<=Math.min(this.h-1,cy+R);Y++)for(let X=Math.max(0,Math.ceil(cx-R));X<=Math.min(W-1,cx+R);X++){const u=X-cx,v=cy-Y,o0=ux[0]*u+uy[0]*v,o1=ux[1]*u+uy[1]*v,o2=ux[2]*u+uy[2]*v,B=o0*uw[0]+o1*uw[1]+o2*uw[2],C=o0*o0+o1*o1+o2*o2-1,D=B*B-A*C;if(D<0)continue;const t=(-B+Math.sqrt(D))/A,q0=o0+uw[0]*t,q1=o1+uw[1]*t,q2=o2+uw[2]*t;/* normale */let n0=q0*ax,n1=q1*ay,n2=q2*az;const NX=n0*c-n1*s,NY=n0*s+n1*c,NZ=n2,l=Math.hypot(NX,NY,NZ)||1;this.px_(Y*W+X,cw+t,NX/l,(NZ*this.CP-NY*this.SP)/l,(NY*this.CP+NZ*this.SP)/l,m,b)}return this}
  /* tube : suite de points [x,y,z,rayon], matière ; lisse entre les points */
  tube(P,m,b=0){for(let i=0;i<P.length-1;i++){const a=P[i],q=P[i+1],A=this.p(a[0],a[1],a[2]),B=this.p(q[0],q[1],q[2]),d=Math.hypot(A[0]-B[0],A[1]-B[1],(A[2]-B[2])*.5),n=Math.max(1,Math.ceil(d/Math.max(.6,Math.min(a[3],q[3])*this.e*.34)));for(let j=i?1:0;j<=n;j++){const t=j/n;this.disque(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,A[2]+(B[2]-A[2])*t,(a[3]+(q[3]-a[3])*t)*this.e,m,b)}}return this}
  /* facette : triangle ou polygone convexe, éclairé à plat, vu des deux côtés */
  face(P,m,b=0){const Q=P.map(p=>this.p(p[0],p[1],p[2]));const[a,q,d]=[Q[0],Q[1],Q[2]];let ux=q[0]-a[0],uy=a[1]-q[1],uz=q[2]-a[2],vx=d[0]-a[0],vy=a[1]-d[1],vz=d[2]-a[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;if(nz<0){nx=-nx;ny=-ny;nz=-nz}const W=this.w;for(let i=1;i<Q.length-1;i++){const B=Q[i],C=Q[i+1],D=(B[1]-C[1])*(a[0]-C[0])+(C[0]-B[0])*(a[1]-C[1]);if(Math.abs(D)<.01)continue;const x0=Math.max(0,Math.floor(Math.min(a[0],B[0],C[0]))),x1=Math.min(W-1,Math.ceil(Math.max(a[0],B[0],C[0]))),y0=Math.max(0,Math.floor(Math.min(a[1],B[1],C[1]))),y1=Math.min(this.h-1,Math.ceil(Math.max(a[1],B[1],C[1])));for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){const l1=((B[1]-C[1])*(X-C[0])+(C[0]-B[0])*(Y-C[1]))/D,l2=((C[1]-a[1])*(X-C[0])+(a[0]-C[0])*(Y-C[1]))/D,l3=1-l1-l2;if(l1<-.02||l2<-.02||l3<-.02)continue;this.px_(Y*W+X,l1*a[2]+l2*B[2]+l3*C[2],nx,ny,nz,m,b)}}return this}
  /* lame à double tranchant : de A vers B, largeur l, épaisseur e, normale N */
  lame(A,B,l,ep,m,N,pointe=.8){const D=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],L=Math.hypot(...D)||1,d=D.map(v=>v/L);let n=N||[0,0,1];const S=[d[1]*n[2]-d[2]*n[1],d[2]*n[0]-d[0]*n[2],d[0]*n[1]-d[1]*n[0]],sl=Math.hypot(...S)||1,s=S.map(v=>v/sl*l),q=[s[1]*d[2]-s[2]*d[1],s[2]*d[0]-s[0]*d[2],s[0]*d[1]-s[1]*d[0]],ql=Math.hypot(...q)||1,e=q.map(v=>v/ql*ep),P=(t,a,b)=>[A[0]+D[0]*t+s[0]*a+e[0]*b,A[1]+D[1]*t+s[1]*a+e[1]*b,A[2]+D[2]*t+s[2]*a+e[2]*b];for(const b of[1,-1]){this.face([P(0,0,b),P(pointe,0,b),P(pointe,1,0),P(0,1,0)],m);this.face([P(0,0,b),P(pointe,0,b),P(pointe,-1,0),P(0,-1,0)],m,-.12);this.face([P(pointe,0,b),P(1,0,0),P(pointe,1,0)],m,.05);this.face([P(pointe,0,b),P(1,0,0),P(pointe,-1,0)],m,-.1)}return this}
  /* point de détail collé sur une surface (œil, rivet) : visible seulement s'il est devant */
  pt(x,y,z,m,w=1,h=1,b=0,mg=1.6){if(this.gp>1){w=Math.round(w*this.e*.82);h=Math.round(h*this.e*.82);mg*=this.e}const[cx,cy,cw]=this.p(x,y,z),X0=Math.round(cx-w/2),Y0=Math.round(cy-h/2);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=X0+i,Y=Y0+j;if(X<0||Y<0||X>=this.w||Y>=this.h)continue;const k=Y*this.w+X;if(cw+mg<this.z[k])continue;this.m[k]=m;this.s[k]=(MATL[m].e?.74:.62)+b;this.z[k]=Math.max(this.z[k],cw)}return this}
  part(){this.k=this.k%250+1;return this}
  /* rend l'image finie : teintes nettes, traits entre les volumes, contour */
  fin(o={}){const{w,h,z,s,m,id}=this,D=this.img.data,cont=o.contour||[16,10,24],fl=o.flash||0,te=o.teinte;let x0=w,y0=h,x1=0,y1=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,j=i*4;if(m[i]===255){let v=0;if(x>0&&m[i-1]!==255||x<w-1&&m[i+1]!==255||y>0&&m[i-w]!==255||y<h-1&&m[i+w]!==255)v=1;if(v){D[j]=cont[0];D[j+1]=cont[1];D[j+2]=cont[2];D[j+3]=255;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}else D[j+3]=0;continue}
      const M=MATL[m[i]];let v=s[i];if(!M.e){/* creux entre deux volumes */let d=0;if(x>0&&m[i-1]!==255)d=Math.max(d,z[i-1]-z[i]);if(x<w-1&&m[i+1]!==255)d=Math.max(d,z[i+1]-z[i]);if(y>0&&m[i-w]!==255)d=Math.max(d,z[i-w]-z[i]);if(y<h-1&&m[i+w]!==255)d=Math.max(d,z[i+w]-z[i]);if(d>2.1)v-=.3;else if(d>1.1)v-=.12;v+=BAYER[(y&3)*4+(x&3)]*.045}
      const c=M.R[v<=0?0:v>=1.02?6:Math.min(5,v*6|0)];let r=c[0],g=c[1],b=c[2];if(te&&!M.e){r=r*(1-te[3])+te[0]*te[3];g=g*(1-te[3])+te[1]*te[3];b=b*(1-te[3])+te[2]*te[3]}if(fl){r+=(255-r)*fl;g+=(250-g)*fl;b+=(240-b)*fl}D[j]=r;D[j+1]=g;D[j+2]=b;D[j+3]=255;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
    this.b=[x0,y0,x1,y1];return this}
  /* pose l'image dans une toile (rognée) avec son point d'ancrage ; e : pixels lumineux à part */
  toile(c){const[x0,y0,x1,y1]=this.b;if(x1<x0){const q=c||mkCanvas(1,1);q.ax=q.ay=0;return q}const W=x1-x0+1,H=y1-y0+1;c??=mkCanvas(W,H);if(c.width<W||c.height<H||c.fixe){if(!c.fixe){c.width=W;c.height=H}}const g=c.g2??=c.getContext('2d',{willReadFrequently:false});if(c.fixe)g.clearRect(0,0,c.width,c.height);g.putImageData(this.img,-x0,-y0,x0,y0,W,H);c.ax=this.ax-x0;c.ay=this.ay-y0;c.lu=null;const{m,w}=this;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const M=MATL[m[y*w+x]];if(M&&M.e>0){(c.lu??=[]).push(x-x0,y-y0,M)}}return c}
}
/* articulation à deux os : coude ou genou, plié vers 'pl' */
function plie(A,B,l1,l2,pl){const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]];let L=Math.hypot(...d)||.01;const mx=(l1+l2)*.995;if(L>mx){const k=mx/L;B=[A[0]+d[0]*k,A[1]+d[1]*k,A[2]+d[2]*k];d[0]*=k;d[1]*=k;d[2]*=k;L=mx}const a=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-a*a)),u=d.map(v=>v/L);let q=pl[0]*u[0]+pl[1]*u[1]+pl[2]*u[2],n=[pl[0]-u[0]*q,pl[1]-u[1]*q,pl[2]-u[2]*q];const nl=Math.hypot(...n)||1;return[[A[0]+u[0]*a+n[0]/nl*h,A[1]+u[1]*a+n[1]/nl*h,A[2]+u[2]*a+n[2]/nl*h],B]}
const v3=(a,k,b)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],mel=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
