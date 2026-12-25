'use strict';
/* outils_decor.js — petites formes réutilisées par les décors : dents, mousse, crânes, fissures */
const _s=Math.sin,_c=Math.cos;
const K={
 /* dent : cône courbe */
 dent(P,x,y,l,a,w=1.6,c='#e8dcc0'){P.tube([[x,y,w],[x+_c(a)*l*.55,y+_s(a)*l*.55,w*.7],[x+_c(a)*l,y+_s(a)*l,.35]],c,{m:'os'})},
 /* rangée de dents entre deux points, pointant vers dir */
 dents(P,x0,y0,x1,y1,n,l,dir,c='#e8dcc0',w=1.4){for(let i=0;i<n;i++){const t=(i+.5)/n,k=.65+.6*_vh(i,n,7);K.dent(P,lerp(x0,x1,t),lerp(y0,y1,t)+_s(t*3.14)*(dir>0?-.8:.8),l*k,dir*1.57+(_vh(i,3,n)-.5)*.5,w*(.8+.4*k),c)}},
 /* œil : orbite creuse, iris qui luit, pupille */
 oeil(P,x,y,r,c='#ff4a2a',o={}){P.ball(x,y,r*1.75,r*1.45,o.orb||'#1a0c14',{b:-.3,m:'lisse'});P.ball(x,y,r,r*(o.pl||.92),c,{b:.22,m:'lisse'});if(r>=1.4){if(o.fente)P.line(x,y-r*.7,x,y+r*.7,'#120608',.9);else P.px(x-.5,y-.5,'#120608',r>2.4?2:1,r>2.4?2:1);P.px(x-r*.5,y-r*.6,'#ffffff')}else P.px(x,y,'#fff6e0')},
 /* corne annelée le long de points */
 corne(P,pts,c='#5a4a40',o={}){P.tube(pts,c,{m:'os',an:o.an??9,b:o.b||0});const e=pts[pts.length-1];P.px(e[0],e[1],o.bout||'#fff2d0')},
 crane(P,x,y,r,o={}){const c=o.c||'#d8ccae';P.ball(x,y-r*.25,r,r*.95,c,{m:'os'});P.ball(x+(o.d||0)*r*.2,y+r*.55,r*.62,r*.5,c,{m:'os',b:-.08});for(const s of[-1,1])P.ball(x+s*r*.4+(o.d||0)*r*.2,y,r*.28,r*.32,o.o||'#1a0e14',{b:-.4,m:'lisse'});if(o.y)for(const s of[-1,1])P.px(x+s*r*.4+(o.d||0)*r*.2-.5,y-.3,o.y);if(r>3)for(let i=-1;i<=1;i++)P.px(x+i*r*.24+(o.d||0)*r*.2,y+r*.85,'#3a2a24',1,1.2)},
 chaine(P,x0,y0,x1,y1,c='#6a6470',mou=4){const n=Math.max(3,Math.hypot(x1-x0,y1-y0)/3.4|0);for(let i=0;i<=n;i++){const t=i/n,x=lerp(x0,x1,t),y=lerp(y0,y1,t)+_s(t*3.14)*mou;if(i%2)P.ball(x,y,1.7,1.15,c,{m:'metal'});else P.ball(x,y,1.05,1.7,c,{m:'metal',b:-.12})}},
 /* flammes : langues dressées */
 flamme(P,x,y,w,h,a,cs=['#ff5a1a','#ffa02a','#fff0a0'],n=5){for(let k=0;k<cs.length;k++){const z=1-k*.27;for(let i=0;i<n;i++){const u=(i+.5)/n-.5,H=h*z*(.55+.45*_c(u*3))*(.75+.35*_s(a*TAU*2+i*2.1+k));P.tube([[x+u*w*z,y,w*z/n*.85],[x+u*w*z*.9+_s(a*TAU+i)*1.4,y-H*.5,w*z/n*.6],[x+u*w*z*.6+_s(a*TAU*2+i*1.7)*2.2,y-H,.4]],cs[k],{m:'lisse',b:.28})}}},
 /* lambeaux de tissu qui pendent */
 lambeau(P,x,y,w,h,c,a=0,o={}){const n=o.n||4;for(let i=0;i<n;i++){const u=(i+.5)/n-.5,H=h*(.62+.5*_vh(i,n,o.g||3)),s=_s(a*TAU+i*.9)*1.8;P.poly([[x+(u-.5/n)*w-.4,y],[x+(u+.5/n)*w+.4,y],[x+(u+.42/n)*w+s*.6,y+H*.6],[x+u*w+s,y+H],[x+(u-.4/n)*w+s*.6,y+H*.66]],c,o.hi||.36,.14,{m:'tissu',side:.2})}},
 /* fissures luisantes */
 fissure(P,x,y,n,l,a,c,o={}){let X=x,Y=y;const r=mulberry((x*31+y*17+n)|0);for(let i=0;i<n;i++){a+=(r()-.5)*1.3;const x2=X+_c(a)*l,y2=Y+_s(a)*l;for(let q=0;q<=l*P.s;q++){const t=q/(l*P.s),A=Math.round(P.ox+lerp(X,x2,t)*P.s),B=Math.round(P.oy+lerp(Y,y2,t)*P.s);if(P.plein(A,B))P.px(lerp(X,x2,t),lerp(Y,y2,t),c)}if(r()<.35&&!o.sec)K.fissure(P,X,Y,2,l*.7,a+(r()<.5?1:-1),c,{sec:1});X=x2;Y=y2}},
 mousse(P,x,y,w,c='#6a8a3a'){for(let i=0;i<w*1.2;i++){const u=_vh(i,x|0,4)-.5;P.px(x+u*w,y+_vh(i,y|0,9)*2.4-Math.abs(u)*1.5,mixH(c,_vh(i,2,2)<.5?'#1a2a14':'#c8e07a',.3),1,_vh(i,7,7)<.3?2:1)}},
 pustule(P,x,y,r,c,pt='#ffe07a'){P.ball(x,y,r,r*.9,c,{m:'gelee',b:.1});P.ball(x-.2*r,y-.3*r,r*.42,r*.4,pt,{m:'lisse',b:.25})},
 cote(P,x,y,s,w,h,c,o={}){P.tube([[x,y,1.5],[x+s*w*.7,y+h*.1,1.4],[x+s*w,y+h*.55,1.2],[x+s*w*.62,y+h,.7]],c,{m:'os',b:o.b||0})},
 /* griffes d'une main ouverte */
 griffes(P,x,y,a,l,n,c,w=1.5,ec=1.1){for(let i=0;i<n;i++){const u=(i/(n-1)-.5)*ec,b=a+u;P.tube([[x,y,w*1.2],[x+_c(b)*l*.5,y+_s(b)*l*.5,w],[x+_c(b+u*.4)*l,y+_s(b+u*.4)*l,.4]],c,{m:'os'})}},
};
