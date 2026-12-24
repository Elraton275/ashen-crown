'use strict';
/* core.js — utilitaires, aléa, bruit, événements, entrées, audio */
const T=16, TAU=Math.PI*2;
const $=(s,r=document)=>r.querySelector(s);
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, dist=(ax,ay,bx,by)=>Math.hypot(ax-bx,ay-by);
const angDiff=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2, easeOut=t=>1-Math.pow(1-t,3);
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a), irnd=(a,b)=>Math.floor(rnd(a,b+1)), pick=(a,r=Math.random)=>a[Math.floor(r()*a.length)], chance=p=>Math.random()<p;
const hash=(x,y,s=0)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
function noise(x,y,s=0){const xi=Math.floor(x),yi=Math.floor(y);let fx=x-xi,fy=y-yi;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
  const a=hash(xi,yi,s),b=hash(xi+1,yi,s),c=hash(xi,yi+1,s),d=hash(xi+1,yi+1,s);return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy}
const fbm=(x,y,s=0)=>noise(x,y,s)*.55+noise(x*2.1,y*2.1,s+7)*.3+noise(x*4.3,y*4.3,s+13)*.15;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mkCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const fmt=n=>{n=Math.round(n);return n>=1e6?(n/1e6).toFixed(1)+'M':n.toLocaleString('fr-FR')};

/* --- bus d'événements : quêtes, succès et maîtrises s'y abonnent --- */
const Bus={h:{},on(e,f){(this.h[e]??=[]).push(f)},emit(e,d){for(const f of this.h[e]||[])f(d)}};

/* --- réglages --- */
/* rangement : fichiers sur le disque dans la version PC, stockage du navigateur sinon */
const Desk=self.AshenPC||(self.AshenMobile?{get:k=>AshenMobile.get(k),put:(k,v)=>AshenMobile.put(k,v),full(){},folder:null,quit:()=>AshenMobile.quit(),mob:1}:null),Store={get:k=>Desk?Desk.get(k):localStorage.getItem(k),set:(k,v)=>Desk?Desk.put(k,v):localStorage.setItem(k,v)};
const Settings=Object.assign({vol:.8,mus:.55,sfx:.8,shake:1,vib:1,fog:1,bloom:1,post:1,layout:'azerty',dead:.22,aim:1,dmgNum:1,flash:1,bigText:0,fps:0,autoAim:1,keys:null},
  (()=>{try{return JSON.parse(Store.get('ashen.settings')||'{}')}catch{return{}}})());
const saveSettings=()=>{try{Store.set('ashen.settings',JSON.stringify(Settings))}catch{}};

/* --- entrées --- */
const ACTIONS={up:'Haut',down:'Bas',left:'Gauche',right:'Droite',atk:'Attaque légère',heavy:'Attaque lourde (maintenir : charger)',dodge:'Esquive',use:'Interagir',pot:'Potion rapide',s1:'Compétence principale',guard:'Blocage / parade',s2:'Compétence secondaire',s3:'Pouvoir rapide ◄',s4:'Pouvoir rapide ►',item:'Objet rapide ▲',swap:'Changer d\'arme ▼',lock:'Verrouiller',menu:'Menu',map:'Carte',pause:'Pause'};
const DEF_KEYS={up:['KeyW','ArrowUp'],down:['KeyS','ArrowDown'],left:['KeyA','ArrowLeft'],right:['KeyD','ArrowRight'],atk:['Mouse0','KeyJ'],heavy:['Mouse2','KeyK'],dodge:['Space'],use:['KeyE'],pot:['KeyQ'],s1:['Digit1','KeyU'],guard:['ShiftLeft','KeyL'],s2:['Digit2','KeyI'],s3:['Digit3','KeyO'],s4:['Digit4','KeyP'],item:['KeyR'],swap:['KeyF'],lock:['KeyC'],menu:['Tab'],map:['KeyM'],pause:['Escape']};
const PAD={atk:2,heavy:3,dodge:1,use:0,pot:4,s1:5,guard:6,s2:7,item:12,swap:13,s3:14,s4:15,lock:11,menu:8,pause:9,map:10};
const Input={dev:'kb',ps:false,held:{},press:{},rel:{},mx:0,my:0,mouse:{x:0,y:0,used:0},aim:null,raw:{},padPrev:{},rebind:null,uiq:[],touch:false,
  keys(){return Settings.keys||DEF_KEYS},
  label(a){
    if(this.dev==='pad'){const b=PAD[a];const ps={0:'✕',1:'○',2:'□',3:'△',4:'L1',5:'R1',6:'L2',7:'R2',8:'Share',9:'Options',10:'L3',11:'R3',12:'▲',13:'▼',14:'◄',15:'►'},xb={0:'A',1:'B',2:'X',3:'Y',4:'LB',5:'RB',6:'LT',7:'RT',8:'View',9:'Menu',10:'L3',11:'R3',12:'▲',13:'▼',14:'◄',15:'►'};return(this.ps?ps:xb)[b]||'?'}
    return this.keyName((this.keys()[a]||['?'])[0])},
  keyName(c){const az={KeyW:'Z',KeyA:'Q',KeyQ:'A',KeyZ:'W',KeyM:'?',Semicolon:'M'};if(Settings.layout==='azerty'){az.KeyM=',';if(az[c])return az[c]}
    return({Mouse0:'Clic G',Mouse2:'Clic D',Mouse1:'Clic M',Space:'Espace',ShiftLeft:'Maj',ShiftRight:'Maj D',ControlLeft:'Ctrl',Tab:'Tab',Escape:'Échap',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Enter:'Entrée'})[c]||c.replace(/^Key|^Digit/,'')},
  down(code){if(this.rebind){this.rebind(code);this.rebind=null;return}
    this.raw[code]=1;this.setDev('kb');for(const a in this.keys())if(this.keys()[a].includes(code)&&!this.held[a]){this.held[a]=1;this.press[a]=.16}},
  up(code){delete this.raw[code];for(const a in this.keys())if(this.keys()[a].includes(code)&&!this.keys()[a].some(k=>this.raw[k])){this.held[a]=0;this.rel[a]=1}},
  setDev(d){if(this.dev!==d){this.dev=d;Bus.emit('device',d)}},
  hit(a){if(this.press[a]>0){this.press[a]=0;return true}return false},
  clear(){this.press={};this.rel={};this.uiq=[]},
  poll(dt){
    for(const a in this.press)this.press[a]-=dt;
    let gp=null;try{for(const g of navigator.getGamepads?.()||[])if(g&&g.connected&&(!gp||g.mapping==='standard'))gp=g}catch{}
    let x=(this.held.right?1:0)-(this.held.left?1:0),y=(this.held.down?1:0)-(this.held.up?1:0);
    if(this.tx||this.ty){x=this.tx;y=this.ty}
    if(gp){this.ps=/sony|playstation|dualsense|dualshock|054c/i.test(gp.id);const dz=Settings.dead;
      const ax=gp.axes[0]||0,ay=gp.axes[1]||0,m=Math.hypot(ax,ay);if(m>dz){const k=Math.min(1,(m-dz)/(1-dz))/m;x=ax*k;y=ay*k;this.setDev('pad')}
      const rx=gp.axes[2]||0,ry=gp.axes[3]||0;this.aim=Math.hypot(rx,ry)>dz+.1?Math.atan2(ry,rx):null;
      for(const a in PAD){const v=gp.buttons[PAD[a]];const on=v&&(v.pressed||v.value>.4);if(on&&!this.padPrev[a]){this.held[a]=1;this.press[a]=.16;this.setDev('pad')}
        if(!on&&this.padPrev[a]){this.held[a]=0;this.rel[a]=1}this.padPrev[a]=on}
      // navigation menus
      const nav={u:gp.buttons[12]?.pressed||ay<-.55,d:gp.buttons[13]?.pressed||ay>.55,l:gp.buttons[14]?.pressed||ax<-.55,r:gp.buttons[15]?.pressed||ax>.55,ok:gp.buttons[0]?.pressed,back:gp.buttons[1]?.pressed,x:gp.buttons[2]?.pressed,y:gp.buttons[3]?.pressed,tl:gp.buttons[4]?.pressed,tr:gp.buttons[5]?.pressed};
      this.navT??={};for(const k in nav){if(nav[k]){const t=this.navT[k]||0;if(t<=0){this.uiq.push(k);this.navT[k]=t===0?.32:.09}this.navT[k]-=dt;if(this.navT[k]===0)this.navT[k]=-.001}else this.navT[k]=0}
      if(Math.abs(ry)>.3)this.uiScroll=ry*600*dt;else this.uiScroll=0;
      this.gp=gp}
    const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}this.mx=x;this.my=y;
  },
  vibe(ms,a=.5,b=.5){if(!Settings.vib)return;try{if(this.dev==='pad')this.gp?.vibrationActuator?.playEffect('dual-rumble',{duration:ms,strongMagnitude:a,weakMagnitude:b});else if(this.touch)(self.AshenMobile?AshenMobile.vib(ms|0):navigator.vibrate?.(ms))}catch{}}
};
addEventListener('keydown',e=>{if(e.target.matches?.('input[type=text],textarea')){if(e.code==='Escape')e.target.blur();return}
  if(['Tab','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)||(e.code==='Escape'))e.preventDefault();
  Audio2.unlock();const n={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',KeyW:'u',KeyS:'d',KeyA:'l',KeyD:'r',Enter:'ok',Space:'ok',KeyE:'ok',Escape:'back',Backspace:'back',KeyX:'x',KeyC:'y',PageUp:'tl',PageDown:'tr',KeyQ:'tl',KeyR:'tr'}[e.code];
  if(n&&!Input.rebind)Input.uiq.push(n);if(!e.repeat)Input.down(e.code)});
addEventListener('keyup',e=>Input.up(e.code));
addEventListener('blur',()=>{for(const a in Input.held)Input.held[a]=0;Input.raw={};Bus.emit('blur')});
addEventListener('contextmenu',e=>e.preventDefault());

/* --- audio : tout est synthétisé --- */
/* l'iPhone ne permet pas le plein écran à une page : le bouton n'y apparaît pas */
const PLEIN=!!(document.fullscreenEnabled&&document.documentElement.requestFullscreen);
const Audio2={ac:null,
  unlock(){if(this.ac){if(this.ac.state!=='running'&&this.ac.state!=='closed')try{this.ac.resume()?.catch?.(()=>{})}catch{}return}
    try{const A=window.AudioContext||window.webkitAudioContext;this.ac=new A();const a=this.ac;this.master=a.createGain();const c=a.createDynamicsCompressor();this.master.connect(c);c.connect(a.destination);
      this.mus=a.createGain();this.fx=a.createGain();this.mus.connect(this.master);this.fx.connect(this.master);
      const len=a.sampleRate*2.6,b=a.createBuffer(2,len,a.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
      this.rev=a.createConvolver();this.rev.buffer=b;const rg=a.createGain();rg.gain.value=.5;this.rev.connect(rg);rg.connect(this.master);
      this.noise=a.createBuffer(1,a.sampleRate,a.sampleRate);const n=this.noise.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;
      this.apply()}catch{this.ac=null}},
  apply(){if(!this.ac)return;this.master.gain.value=Settings.vol;this.mus.gain.value=Settings.mus*.5;this.fx.gain.value=Settings.sfx*.7},
  tone(f0,f1,dur,type='square',vol=.2,at=0,out=this.fx,wet=0,atk=.004){const a=this.ac;if(!a)return;const t=a.currentTime+at,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(Math.max(20,f0),t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+atk);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(out);if(wet){const w=a.createGain();w.gain.value=wet;g.connect(w);w.connect(this.rev)}o.start(t);o.stop(t+dur+.02)},
  nz(dur,f0,f1,vol=.3,q=1,type='bandpass',at=0,wet=0,out=this.fx){const a=this.ac;if(!a)return;const t=a.currentTime+at,s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=this.noise;s.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
    g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(out);if(wet){const w=a.createGain();w.gain.value=wet;g.connect(w);w.connect(this.rev)}s.start(t,Math.random()*.8);s.stop(t+dur+.02)},
  last:{},
  play(n,p=1){if(!this.ac||this.ac.state!=='running')return;const now=this.ac.currentTime;if(now-(this.last[n]||-1)<.035)return;this.last[n]=now;const v=rnd(.93,1.07)*p,t=(...a)=>this.tone(...a),z=(...a)=>this.nz(...a);
    switch(n){
      case'swing':z(.13,900*v,2600*v,.22,1.4);break;case'swingH':z(.26,420*v,1500*v,.35,1.2);break;
      case'hit':z(.09,2600*v,500,.5,.8);t(210*v,60,.1,'square',.22);break;case'hitH':z(.2,1500*v,160,.75,.6);t(120*v,35,.26,'sawtooth',.4);break;
      case'crit':z(.12,4200,900,.5,.8);t(980*v,340,.18,'square',.16,0,this.fx,.3);t(150,40,.2,'sawtooth',.3);break;
      case'hurt':t(260*v,90,.2,'sawtooth',.28);z(.12,700,200,.4);break;case'block':z(.08,3400,1800,.4,3);t(520*v,410,.12,'square',.15);break;
      case'parry':t(1320,1290,.6,'triangle',.4,0,this.fx,.8);t(1980,1960,.45,'sine',.25,0,this.fx,.8);z(.06,6000,3000,.4,2);break;
      case'break':z(.35,900,90,.7,.6);t(90,30,.4,'square',.35);break;case'dodge':z(.18,500*v,1500,.16,.9);break;
      case'step':z(.05,300*v,140,.07,1);break;case'stepStone':z(.035,1300*v,600,.05,2);break;case'stepWater':z(.12,900*v,350,.09,1.2);break;case'stepSnow':z(.09,2400*v,1500,.05,1);break;
      case'feu':z(.45,300,1400*v,.4,.7,'bandpass',0,.2);t(140,60,.3,'sawtooth',.12);break;case'boom':z(.7,900,50,.95,.4,'lowpass',0,.4);t(100,24,.6,'sine',.7);break;
      case'glace':t(1700*v,2600,.2,'triangle',.18,0,this.fx,.5);t(2400*v,1500,.3,'sine',.14,.05,this.fx,.5);z(.15,6000,3000,.15,2);break;
      case'foudre':z(.28,5000,300,.6,.5,'highpass',0,.3);t(80,900*v,.05,'sawtooth',.3);t(900,60,.2,'square',.14,.04);break;
      case'eau':z(.4,500,1500,.3,2);t(320*v,700,.2,'sine',.14);break;case'terre':z(.4,220,60,.9,.6,'lowpass');t(70*v,32,.35,'square',.3);break;
      case'poison':t(220*v,120,.3,'sine',.2);z(.3,600,300,.16,4);break;case'lumiere':[523,659,784,1046].forEach((f,i)=>t(f*v,f*v,.5,'triangle',.12,i*.05,this.fx,.8));break;
      case'ombre':t(200*v,60,.45,'sawtooth',.16,0,this.fx,.6);z(.4,1200,200,.16,3);break;case'neant':t(60,220*v,.5,'sawtooth',.2,0,this.fx,.7);t(63,40,.6,'square',.14,0,this.fx,.6);break;
      case'invocation':[220,277,330].forEach((f,i)=>t(f*v,f*1.5*v,.5,'triangle',.13,i*.07,this.fx,.8));break;
      case'heal':[440,554,659,880].forEach((f,i)=>t(f,f,.35,'sine',.16,i*.06,this.fx,.5));break;case'drink':[0,.12,.24].forEach(d=>t(260,420,.08,'sine',.2,d));break;
      case'pick':t(780*v,1180*v,.09,'square',.1);t(1180*v,1180*v,.14,'square',.09,.07);break;case'gold':t(1500*v,1500*v,.06,'square',.07);t(2000*v,2000*v,.16,'square',.07,.05);break;
      case'rare':[523,659,784,1046,1318].forEach((f,i)=>t(f,f,.4,'square',.08,i*.08,this.fx,.6));break;
      case'lvl':[392,523,659,784,1046].forEach((f,i)=>{t(f,f,.6,'square',.09,i*.1,this.fx,.6);t(f/2,f/2,.7,'triangle',.16,i*.1)});break;
      case'ui':t(620,620,.03,'square',.05);break;case'ok':t(520,780,.07,'square',.08);break;case'no':t(200,140,.14,'square',.1);break;case'open':z(.12,700,1900,.1,1);t(330,495,.1,'triangle',.1);break;
      case'shrine':[196,294,392,588].forEach((f,i)=>{t(f,f,2.4,'sine',.2,i*.1,this.fx,1);t(f*2.76,f*2.76,1.2,'sine',.05,i*.1,this.fx,1)});break;
      case'die':t(300,40,1.6,'sawtooth',.28,0,this.fx,.8);z(1.4,500,60,.4,.6,'lowpass');break;case'kill':z(.25,900*v,110,.4,.7);t(190*v,45,.28,'sawtooth',.2);break;
      case'roar':t(150*v,55,1,'sawtooth',.42,0,this.fx,.5,.06);t(97*v,40,1.1,'square',.3,0,this.fx,.5,.05);z(.9,500,150,.6,.8,'bandpass',0,.4);break;
      case'growl':t(170*v,90,.3,'sawtooth',.13);z(.25,420,200,.13,2);break;case'hiss':z(.35,4200,2500,.16,2);break;case'bone':[0,.05,.09].forEach(d=>z(.03,2200*v,1500,.25,5,'bandpass',d));break;case'screech':t(900*v,1500,.28,'sawtooth',.1,0,this.fx,.4);break;
      case'chest':t(120,170,.3,'square',.1);z(.3,300,800,.2,3);break;case'door':z(.8,180,60,.7,.8,'lowpass');t(60,40,.7,'square',.2);break;case'forge':z(.05,5000,3000,.4,5);t(1050*v,1000,.45,'triangle',.2,0,this.fx,.5);break;
      case'shoot':z(.09,2200*v,700,.25,1);t(420*v,160,.09,'triangle',.18);break;case'warn':t(880,880,.09,'square',.07);break;case'charge':t(300,900,.25,'triangle',.1);break;case'react':z(.3,2500,200,.6,.5,'bandpass',0,.4);t(440*v,1320,.2,'square',.12,0,this.fx,.5);break;
      case'thunder':z(2.2,260,40,.6,.4,'lowpass',0,.6);break;
    }},
  /* musique générative : gamme + accords par région, couche combat ajoutée en temps réel */
  M:{track:null,step:0,next:0,combat:0},
  tracks:{ // racine midi, gamme, accords (degrés), tempo, timbre
    title:{r:50,s:[0,2,3,5,7,8,10],c:[0,5,3,4],bpm:62,l:'triangle',d:.45},crypt:{r:45,s:[0,1,3,5,7,8,10],c:[0,0,5,1],bpm:54,l:'sine',d:.28},
    vhal:{r:50,s:[0,2,3,5,7,9,10],c:[0,3,6,0,5,3,4,4],bpm:84,l:'triangle',d:.6},town:{r:55,s:[0,2,4,5,7,9,11],c:[0,4,5,3],bpm:92,l:'triangle',d:.7},
    foret:{r:47,s:[0,2,3,5,7,8,11],c:[0,5,0,4],bpm:70,l:'sine',d:.5},marais:{r:43,s:[0,1,3,5,6,8,10],c:[0,1,0,5],bpm:60,l:'sine',d:.35},mont:{r:52,s:[0,2,3,5,7,8,10],c:[0,2,5,6],bpm:66,l:'triangle',d:.42},
    desert:{r:50,s:[0,1,4,5,7,8,10],c:[0,1,0,6],bpm:88,l:'square',d:.55},enfer:{r:41,s:[0,1,3,5,6,8,11],c:[0,0,1,4],bpm:96,l:'sawtooth',d:.4},cita:{r:48,s:[0,2,3,5,7,8,11],c:[0,5,3,4],bpm:76,l:'triangle',d:.55},neant:{r:40,s:[0,2,4,6,8,10],c:[0,3,1,4],bpm:50,l:'sine',d:.4},
    boss:{r:45,s:[0,2,3,5,7,8,11],c:[0,0,5,4,0,3,1,4],bpm:142,l:'sawtooth',d:.8,boss:1},boss2:{r:42,s:[0,1,3,5,7,8,11],c:[0,1,5,4,3,1,0,4],bpm:156,l:'square',d:.85,boss:1},fin:{r:53,s:[0,2,4,5,7,9,11],c:[0,3,5,4,0,3,4,0],bpm:66,l:'triangle',d:.7}},
  music(n){if(this.M.track!==n){this.M.track=n;this.M.step=0;this.M.next=0;this.M.seed=irnd(1,9999)}},
  tick(){const a=this.ac,M=this.M,K=this.tracks[M.track];if(!a||a.state!=='running'||!K)return;const sp=60/K.bpm/4;if(M.next<a.currentTime)M.next=a.currentTime+.05;
    while(M.next<a.currentTime+.18){const at=M.next-a.currentTime,s=M.step,bar=Math.floor(s/16),b=s%16,ch=K.c[bar%K.c.length],f=(deg,o=0)=>{const n=K.s.length;return 440*Math.pow(2,(K.r+K.s[((deg%n)+n)%n]+12*(Math.floor(deg/n)+o)-69)/12)},out=this.mus;
      if(b===0){const L=sp*16;for(const [i,d]of[0,2,4].entries()){this.tone(f(ch+d,0),f(ch+d,0),L*1.1,K.boss?'sawtooth':'triangle',K.boss?.035:.07,at,out,.7,L*.3);if(!i)this.tone(f(ch,-1),f(ch,-1),L*1.05,'sine',.2,at,out,.2,.05)}}
      const h=hash(s%64,Math.floor(bar/8),M.seed),h2=hash(s%32,3,M.seed);
      if(h<K.d*(b%4===0?1:b%2===0?.7:.25)){const d=ch+[0,2,4,7,1,5][Math.floor(h2*6)];this.tone(f(d,1),f(d,1),sp*(h2>.6?6:3),K.l,K.l==='sawtooth'||K.l==='square'?.035:.09,at,out,.8,.008)}
      if(M.combat>.05||K.boss){const v=K.boss?1:M.combat;if([0,3,6,8,11,14].includes(b))this.tone(f(ch,-1),f(ch,-1),sp*1.6,'sawtooth',.09*v,at,out,.05);
        if(b%8===0)this.tone(130,38,.22,'sine',.5*v,at,out);if(b%8===4)this.nz(.16,1700,500,.2*v,.8,'bandpass',at,.15,out);if(b%2===0)this.nz(.03,7000,6000,.06*v,1,'highpass',at,0,out);
        if(K.boss&&bar%4===3&&b>11)this.nz(.09,300,120,.4,.8,'lowpass',at,.2,out)}
      M.step++;M.next+=sp}},
};
