'use strict';
/* son.js — branche le moteur sonore sur la version 5 : ambiances des quatre mondes, voix, économie de mémoire sur téléphone */
const MOB=!self.AshenPC&&matchMedia('(pointer:coarse)').matches&&!matchMedia('(any-pointer:fine)').matches;
const _isDay=()=>true;
Object.assign(Audio2,{
  fam(m){m.vr??=clamp(1.16-((m.d.r||8)-6)*.03,.6,1.25)*(m.elite?.84:1)*(m.d.boss?.8:1)*(.94+hash(m.id||1,3,7)*.13);return m.vf=m.d.fam||'humain'},
  hero(k,v=1){this.shot('v_hm_'+k,{v,wet:.3})},
  scene(){const M=G.M,o={};if(!M||!G.P)return o;const p=M.base;if(M.hub){o.neant=.35;o.crypte=.7;o.feuA=.35;this.env('salle');return o}if(p==='crypt'){o.crypte=1;this.env('salle')}else if(p==='foret'){o.foret=.7;o.nuit=.55;this.env('foret')}else if(p==='marais'){o.marais=1;o.nuit=.3;this.env('foret')}else if(p==='mont'){o.mont=1;this.env('vide')}else if(p==='desert'){o.desert=1;this.env('vide')}else if(p==='enfer'){o.enfer=1;o.laveA=.45;this.env('grotte')}else if(p==='cita'){o.cita=.95;this.env('salle')}else{o.neant=1;this.env('vide')}return o},
  spots(){const M=G.M,P=G.P;if(!M||!P)return;const L={crypt:['goutte','goutte','chaine','souffle','murmure'],foret:['hibou','branche','murmure','branche'],marais:['hibou','murmure','goutte','corbeau'],mont:['rafale','rafale','souffle'],desert:['rafale','souffle','corbeau'],enfer:['grondement','eboulis','souffle'],cita:['cloche','grondement','chaine','corbeau'],neant:['murmure','souffle','cloche']}[M.base]||['souffle'];const q=rnd(TAU),d=rnd(110,230);this.shot('sp_'+pick(L),{x:P.x+Math.cos(q)*d,y:P.y+Math.sin(q)*d,v:1.4,bus:this.am,r:rnd(.92,1.06)})},
  updAmb(dt){this.Au-=dt;if(this.Au>0)return;this.Au=.3;const on=!document.hidden,W=on&&G.M?this.scene():{},t=this.ac.currentTime,k=G.P?.mort?.15:1;for(const n in W)if(W[n]>.02&&!this.A[n]&&SNDX.amb[n])this.loop_(n);for(const n in this.A){const L=this.A[n],v=(W[n]||0)*k;L.g.gain.setTargetAtTime(v,t,.55);if(v>.01)L.z=0;else if((L.z=(L.z||0)+.3)>7&&L.s){try{L.s.stop()}catch{}L.g.disconnect();delete this.A[n]}}
    if(on&&G.etat==='jeu'&&(this.spT-=.3)<0){this.spT=rnd(6,14)*(G.mobs.length?1.8:1);this.spots()}const P=G.P;if(G.etat==='jeu'&&P&&!P.mort&&P.pv<P.S.pv*.28){this.hb=(this.hb||0)-.3;if(this.hb<=0){this.hb=.9;this.shot('heartbeat',{v:.9-P.pv/P.S.pv*1.6,fix:1,dry:1,wet:0})}}}
});
Object.assign(Audio2.map,{shot:['swingM',{v:.8}]});{const s0=Audio2.shot;Audio2.shot=function(n,o){const M=this.map[n];if(!SNDX.fx[n]&&M&&typeof M!=='string')return s0.call(this,M[0],{...M[1],...o});return s0.call(this,n,o)}}
/* téléphone : son en 32 kHz, décodé à la demande et oublié au-delà de 220 extraits, deux musiques en mémoire */
if(MOB){const AC=self.AudioContext||self.webkitAudioContext;Audio2.mk=()=>{try{return new AC({latencyHint:'interactive',sampleRate:32000})}catch{return new AC()}};
  Audio2.loadPacks=async function(){for(const k of[0,1])try{const r=await fetch(this.base+`pack_${k}.mp3`);if(r.ok)this.raw[k]=await r.arrayBuffer();if(!k)for(const n of['ui','ok','back','swing','swingH','hit','hitH','dodge','hitbone','crit','st_pierre'])for(let i=1;i<(SNDX.fx[n]?.length||0);i++)this.get(n,i)}catch{}this.warmed=Promise.resolve()};
  const g=Audio2.get;Audio2.get=function(n,i){const r=g.call(this,n,i);if(this.buf.size>220)for(const[k,v]of this.buf){if(v!==1){this.buf.delete(k);break}}return r}}
