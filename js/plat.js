'use strict';
/* plat.js — adaptation à l'appareil : application installée depuis Claude, téléphone, mémoire du son */
const MOB=!self.AshenPC&&matchMedia('(pointer:coarse)').matches&&!matchMedia('(any-pointer:fine)').matches;
const Plat={desk:null,state:null,
  async init(){try{const c=self.claude;if(!c?.use)return;const d=this.desk=await c.use('desktop');if(!d)return;
      if(d.app?.dock)fetch('icon.png').then(r=>r.blob()).then(b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)})).then(u=>d.app.dock.setIcon(u)).catch(()=>{});
      if(!d.fs&&!d.app)this.state=await d.install.state();if(G.mode==='title')this.btn()}catch{}},
  btn(){const m=UI.title.querySelector('.m');if(!m||m.querySelector('[data-a=inst]')||this.state!=='available'&&!(this.state==='installed'&&this.desk.install.open))return;const b=document.createElement('button');b.className='f';b.dataset.a='inst';b.textContent=this.state==='installed'?'Ouvrir l\'application':'Installer sur ce PC';m.append(b)}};
UI.act.inst=()=>{const I=Plat.desk?.install;if(!I)return;(Plat.state==='installed'?I.open():I.request()).then(s=>{if(s==='installed'){Plat.state=s;UI.title.querySelector('[data-a=inst]')?.remove();Plat.btn();UI.toast('Installation en cours. Le jeu apparaîtra dans le menu Démarrer.')}else if(s==='failed'||s==='unavailable')UI.toast('Installation impossible d\'ici. Ouvre le jeu dans l\'application Claude.')}).catch(()=>UI.toast('Installation impossible d\'ici.'))};
{const t=toTitle;toTitle=function(...a){t(...a);Plat.btn()}}
/* téléphone : son en 32 kHz, décodé à la demande et oublié au-delà de 220 extraits, une seule musique d'avance */
if(MOB){const AC=self.AudioContext||self.webkitAudioContext;Audio2.mk=()=>{try{return new AC({latencyHint:'interactive',sampleRate:32000})}catch{return new AC()}};
  Audio2.loadPacks=async function(){for(const k of[0,1])try{const r=await fetch(this.base+`pack_${k}.mp3`);if(r.ok)this.raw[k]=await r.arrayBuffer();if(!k)for(const n of['ui','ok','back','swing','hit','dodge','step_herbe','step_pierre'])for(let i=1;i<(SNDX.fx[n]?.length||0);i++)this.get(n,i)}catch{}this.warmed=Promise.resolve()};
  const g=Audio2.get;Audio2.get=function(n,i){const r=g.call(this,n,i);if(this.buf.size>220)for(const[k,v]of this.buf){if(v!==1){this.buf.delete(k);break}}return r}}
