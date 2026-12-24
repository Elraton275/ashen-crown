'use strict';
/* audio.js — moteur sonore : bruitages enregistrés (paquets), voix par famille de créature, pas par matière,
   ambiances de biome, sources de proximité, sons isolés dans l'espace, musique orchestrale à deux couches.
   La synthèse de core.js (Audio2.syn) reste en secours tant que les paquets ne sont pas chargés. */
Settings.amb??=.8;
Audio2.syn=Audio2.play;Audio2.src=null;
Object.assign(Audio2,{
  base:'snd/',raw:{},buf:new Map(),lastV:{},vox:0,A:{},Au:0,spT:4,T:null,dead_:[],mc:new Map(),
  unlock(){if(this.ac){if(this.ac.state!=='running'&&this.ac.state!=='closed')try{this.ac.resume()?.catch?.(()=>{})}catch{}return}
    try{const C=window.AudioContext||window.webkitAudioContext,a=this.ac=this.mk?this.mk():new C({latencyHint:'interactive'});
      const g=v=>{const n=a.createGain();n.gain.value=v;return n};this.master=g(1);
      const lim=a.createDynamicsCompressor();lim.threshold.value=-9;lim.knee.value=8;lim.ratio.value=8;lim.attack.value=.003;lim.release.value=.16;this.master.connect(lim);lim.connect(a.destination);
      this.fx=g(1);this.ui=g(1);this.am=g(1);this.mus=g(1);this.duck=g(1);this.mus.connect(this.duck);this.duck.connect(this.master);for(const b of[this.fx,this.ui,this.am])b.connect(this.master);
      this.rev=a.createConvolver();this.rg=g(.3);this.rev.connect(this.rg);this.rg.connect(this.master);this.env('plein');
      this.noise=a.createBuffer(1,a.sampleRate,a.sampleRate);const n=this.noise.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;
      this.apply();a.resume?.();this.loadPacks()}catch(e){this.ac=null}},
  /* les deux paquets sont chargés puis décodés en tâche de fond, quatre sons à la fois : plus aucun retard en jeu */
  async loadPacks(){for(const k of[0,1])try{const r=await fetch(this.base+`pack_${k}.mp3`);if(!r.ok)throw 0;this.raw[k]=await r.arrayBuffer();const q=[];for(const n in SNDX.fx)if(SNDX.fx[n][0]===k)for(let i=1;i<SNDX.fx[n].length;i++)q.push([n,i]);
      const first=/^(ui|ok|back|swing|hit|st_|dodge|v_)/;q.sort((a,b)=>first.test(b[0])-first.test(a[0]));const go=async()=>{while(q.length){const[n,i]=q.shift();if(!this.buf.has(n+'#'+i)){this.get(n,i);await this.wait.get(n+'#'+i)}}};this.warmed=Promise.all([go(),go(),go(),go()])}catch{}},
  /* décodage à la première écoute, puis en mémoire (les plus anciens sont oubliés) */
  wait:new Map(),
  get(n,i){const k=n+'#'+i,b=this.buf.get(k);if(b)return b===1?null:b;const L=SNDX.fx[n],R=L&&this.raw[L[0]];if(!R)return null;this.buf.set(k,1);const[o,l]=L[i];
    this.wait.set(k,this.ac.decodeAudioData(R.slice(o,o+l)).then(d=>{this.buf.set(k,d)},()=>{this.buf.delete(k)}).then(()=>this.wait.delete(k)));return null},
  apply(){if(!this.ac)return;const t=this.ac.currentTime,s=(p,v)=>p.gain.setTargetAtTime(v,t,.03);s(this.master,Settings.vol*1.15);s(this.mus,Settings.mus*1.35);s(this.fx,Settings.sfx);s(this.ui,Settings.sfx*.9);s(this.am,Settings.amb*.9)},
  /* réverbération du lieu */
  env(k){if(!this.ac||this.ek===k)return;this.ek=k;const a=this.ac,[t,br,w]={plein:[.7,2600,.10],foret:[1.1,2200,.16],ville:[.9,3600,.14],neige:[1.6,2400,.14],grotte:[2.6,2600,.42],salle:[3.4,3800,.45],vide:[4.6,1800,.55]}[k],n=a.sampleRate*t|0,b=a.createBuffer(2,n,a.sampleRate);
    for(let c=0;c<2;c++){const d=b.getChannelData(c);let y=0;const al=1-Math.exp(-6.28*br/a.sampleRate);for(let i=0;i<n;i++){const u=i/n;y+=al*(1-u*.7)*((Math.random()*2-1)-y);d[i]=y*Math.pow(1-u,3.2)*(i<a.sampleRate*.012?.2:1)*3}for(let q=0;q<7;q++){const i=(.008+Math.random()*.07)*a.sampleRate|0;if(i<n)d[i]+=(Math.random()<.5?-1:1)*.6}}
    this.rev.buffer=b;this.rg.gain.setTargetAtTime(w,a.currentTime,.3)},
  /* joue un son enregistré. o : v volume, r hauteur, at délai, x/y position, wet réverbération, bus, i variante */
  shot(n,o={}){const a=this.ac,L=SNDX.fx[n];if(!a||a.state!=='running'||!L)return 0;const N=L.length-1;let i=o.i??1+(Math.random()*N|0);if(o.i===undefined&&N>1&&i===this.lastV[n])i=i%N+1;this.lastV[n]=i;const b=this.get(n,i);if(!b){const w=this.wait.get(n+'#'+i);if(w&&!o.re){const t0=a.currentTime,q={...o,i,re:1};if(q.x===undefined&&this.src&&!o.dry){q.x=this.src.x;q.y=this.src.y}w.then(()=>{if(a.currentTime-t0<.16)this.shot(n,q)});return 1}return 0}if(this.vox>46&&!o.pri)return 1;
    let v=o.v??1,pan=0,lp=0,wet=o.wet??.5,x=o.x,y=o.y;if(x===undefined&&this.src&&!o.dry){x=this.src.x;y=this.src.y}
    if(x!==undefined&&G.P){const dx=x-(G.cam?.x??G.P.x),dy=y-(G.cam?.y??G.P.y),d=Math.hypot(dx,dy*1.2);if(d>460)return 1;pan=clamp(dx/260,-.85,.85);v*=1/(1+Math.pow(d/150,1.8));if(d>120)lp=Math.max(900,15000*Math.exp(-(d-120)/140));wet+=d/500}
    if(v<.012)return 1;const s=a.createBufferSource(),g=a.createGain(),t=a.currentTime+(o.at||0);s.buffer=b;s.playbackRate.value=(o.r||1)*(o.fix?1:rnd(.95,1.055));g.gain.value=v*(o.fix?1:rnd(.88,1.05));let k=s;
    if(lp){const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;k.connect(f);k=f}if(pan){const p=a.createStereoPanner();p.pan.value=pan;k.connect(p);k=p}k.connect(g);g.connect(o.bus||this.fx);if(wet>0&&!o.bus){const w=a.createGain();w.gain.value=wet;g.connect(w);w.connect(this.rev)}
    s.start(t);this.vox++;s.onended=()=>this.vox--;return s},
  /* --- noms utilisés par le jeu --- */
  play(n,p=1,o={}){if(!this.ac||this.ac.state!=='running')return;const now=this.ac.currentTime;if(now-(this.last[n]||-1)<(n==='ui'?.045:.03))return;this.last[n]=now;
    const M=this.map[n],vol=p<1?.55+p*.45:1,r=p<1?.86+p*.14:p;if(M){const q=typeof M==='string'?[M,{}]:M;if(this.shot(q[0],{...q[1],r:(q[1].r||1)*r,v:(q[1].v||1)*vol,...o}))return}
    else if(SNDX.fx[n]&&this.shot(n,{r,v:vol,...o}))return;
    if(!this.raw[0]||!SNDX.fx[M?.[0]||n])this.syn(n,p)},
  map:{ui:['ui',{}],ok:['ok',{wet:.2}],rare:['j_rare',{fix:1,wet:.2,pri:1}],lvl:['j_lvl',{fix:1,wet:.2,pri:1}],legend:['j_legend',{fix:1,pri:1}],quest:['j_quete',{fix:1,pri:1,wet:.1}],questF:['j_queteF',{fix:1,pri:1,wet:.1}],
    shoot:['bow',{}],pick:['pick',{wet:.1}],gold:['gold',{wet:.1}],growl:['m_loup_a',{}],hiss:['m_serpent_a',{}],screech:['m_oiseau_a',{}],bone:['m_os_i',{v:2}],hurt:['v_hm_hurt',{}]},
  jingle(n,d=2.4,k=.35){if(this.shot('j_'+n,{fix:1,pri:1,wet:.1,dry:1})&&this.duck){const g=this.duck.gain,t=this.ac.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(k,t,.06);g.setTargetAtTime(1,t+d,.7)}},
  /* --- créatures --- */
  fam(m){if(m.vf)return m.vf;const d=m.d,b=d.body,id=d.id,q={skullf:'os',slime:'gelee',bat:'bat',bird:'oiseau',spider:'insecte',crab:'insecte',scorp:'insecte',fly:'insecte',shroom:'gelee',elem:'cristal',plant:'gobelin',treant:'bois',ghost:'spectre',toad:'grenouille',slug:'gelee',worm:'serpent',eye:'neant',statue:'golem',golem:'golem',mimic:'bois',imp:'gobelin',angel:'cristal',tent:'neant',sylvara:'bois',morghul:'grenouille',tharok:'golem',ignaroth:'dragon',vael:'neant',ours:'demon',sanglier:'bete',cerf:'bete',croco:'serpent',molosse:'loup'}[b];let f=q;
    if(b==='quad')f=/loup|molosse|chien|cerb/.test(id)?'loup':/croco|salam/.test(id)?'serpent':'bete';
    if(b==='hum'||b==='homme'){const L=d.o.look||{},E0=d.o.E0||d.o.E,pl=typeof E0==='string'?E0:'';f=/caster|blink/.test(d.mv)?'mage':L.face==='skull'?'os':/noir|garde|royal|acier|cendre|givre/.test(pl)||/dechu|gele|chevfeu|garde|lancier|armure|garrick|aldren|capitaine/.test(id)?'chevalier':d.und?'mort':'humain'}
    if(/troll|yeti/.test(id))f='demon';if(/elemf/.test(id))f='demon';if(/follet/.test(id))f='spectre';if(id==='azhar')f='mort';if(id==='sansvisage')f='mort';m.vf=f||'humain';m.vr=clamp(1.16-(m.r-6)*.028,.55,1.25)*(.94+hash(id.length,id.charCodeAt(1),7)*.14)*(d.boss?.82:d.mini?.86:1);return m.vf},
  voice(m,k,v=1){const f=this.fam(m);if(!SNDX.fx['m_'+f+'_'+k])return;const now=this.ac?.currentTime||0;if(k!=='d'&&now-(m.vt||-9)<(k==='h'?.22:.5))return;if(k==='h'&&chance(.45)&&!m.d.boss)return;m.vt=now;this.shot('m_'+f+'_'+k,{x:m.x,y:m.y,r:m.vr,v:v*(m.d.boss?1.35:m.d.mini?1.2:1)})},
  mat:{os:'hitbone',golem:'hitstone',bois:'hitwood',gelee:'hitslime',grenouille:'hitslime',spectre:'hitghost',neant:'hitghost',cristal:'hitcrystal',chevalier:'hitmetal'},
  impact(m,heavy,cr){m.hkT=G.t;m.hkA=Math.atan2(m.y-G.P.y,m.x-G.P.x);const o={x:m.x,y:m.y},f=this.fam(m),t=this.mat[f]||'hit';if(cr)this.shot('crit',{...o,v:.85});if(heavy)this.shot('hitH',{...o,v:cr?.6:.95});this.shot(t,{...o,v:cr?.6:heavy?.75:1,r:heavy?.86:1});this.voice(m,'h',.8)},
  weapon(fam,heavy){const n={dague:'swingT',double:'swingT',epee:'swing',lance:'swing',hallebarde:'swing',espadon:'swingH',hache:'swingH',marteau:'swingB',masse:'swingB',poings:'swingB',baton:'swingM',sceptre:'swingB',grimoire:'swingM'}[fam]||'swing';this.shot(heavy&&n!=='swingH'?'swingH':n,{r:heavy?.92:1,v:heavy?1.1:1,wet:.25});if(heavy&&chance(.7))this.hero('eff',.8)},
  hero(k,v=1){const L=G.S?.look;const f=L&&(L.morph===1||L.morph===4||/^f/i.test(G.S.gen||'')||G.S.pron===0&&G.S.gen===0)?'hf':'hm';this.shot('v_'+f+'_'+k,{v,wet:.3})},
  step(s,hv,o={}){if(!this.shot('st_'+s,{v:o.v||1,r:hv?.88:1,wet:.35,...o})){if(!this.raw[0])this.syn('step');return}if(hv&&!o.x)this.shot('maille',{v:hv>1?1:.55,wet:.15})},
  lettre(s=0){this.shot('lettre',{r:.75+s*.6,v:.8,bus:this.ui})},
  /* --- ambiance --- */
  async loop_(n){const a=this.ac,L={g:a.createGain(),v:0,d:1};L.g.gain.value=0;L.g.connect(this.am);this.A[n]=L;try{const r=await fetch(this.base+`amb_${n}.mp3`),b=await a.decodeAudioData(await r.arrayBuffer()),s=a.createBufferSource(),D=SNDX.amb[n],o=Math.max(.02,(b.duration-D)/2);s.buffer=b;s.loop=true;s.loopStart=o;s.loopEnd=o+D;s.connect(L.g);s.start(0,o+Math.random()*D);L.s=s;L.d=0}catch{delete this.A[n]}},
  scene(){const M=G.M,P=G.P,S=G.S,o={};if(!M||!P)return o;const day=isDay(),h=S.time,nt=clamp(day?(h<8?(8-h)/2:h>18?(h-18)/2:0):1,0,1),pal=M.pal;let en='plein';
    if(M.inside){o.town=.22;en='ville'}else if(M.dark){const c={crypt:'crypte',vhal:'crypte',foret:'grotte',marais:'grotte',mont:'grotte',desert:'crypte',enfer:'enfer',cita:'crypte',neant:'neant',ys:'grotte',cendre:'enfer',orage:'grotte',lune:'neant',trone:'crypte'}[pal]||'crypte';o[c]=1;en=c==='grotte'?'grotte':c==='neant'?'vide':'salle'}
    else if(M.arena){o[{garrick:'cita',sylvara:'foret',morghul:'marais',tharok:'mont',azhar:'desert',ignaroth:'enfer',aldren:'cita',vael:'neant',morwenna:'marais',vorgane:'desert',skarn:'mont',horloger:'neant',creancier:'cita'}[M.arena]||'cita']=.8;if(/morwenna|skarn/.test(M.arena))o.pluie=.7;if(M.arena==='morghul')o.pluie=.7;if(M.arena==='tharok')o.blizzard=.6;en=M.arena==='vael'?'vide':'salle'}
    else{const T=M.town,u=T?clamp(1.5-dist(T.x*16,T.y*16,P.x,P.y)/(T.r*16),0,1):0,z=SNDX.amb[pal]?pal:SNDX.amb[bp(pal)]?bp(pal):'vhal',wood=/vhal|foret|marais/.test(pal);o[z]=(1-u*.75)*(wood?1-nt*.55:1);if(u>.02&&!/enfer|neant/.test(pal))o.town=u*(1-nt*.7);if(wood)o.nuit=nt*(pal==='marais'?.5:.9);
      const st=G.storm||1,wx=ZONES[M.zone]?.wx;if(wx==='rain')o.pluie=.45*st;if(wx==='snow')o.blizzard=.3*st;en=pal==='foret'?'foret':pal==='mont'?'neige':pal==='neant'?'vide':u>.4?'ville':'plein'}
    this.env(en);
    // proximité : eau, lave, feux
    let w=0,l=0;const tx=P.x>>4,ty=P.y>>4,lava=pal==='enfer'||pal==='cendre';for(let j=-8;j<=8;j+=2)for(let i=-10;i<=10;i+=2){const k=M.at(tx+i,ty+j);if(k===4){const q=1/(1+(i*i+j*j)/14);if(lava)l+=q;else w+=q}}if(w>.25)o[pal==='marais'?'eauA':w>7?'merA':'eauA']=Math.min(.95,w*.12)*(pal==='neant'?0:1);if(l>.2)o.laveA=Math.min(1,l*.16);
    let f=0;for(const q of Render.fires||[]){const d=dist(q[0],q[1],P.x,P.y);if(d<190)f=Math.max(f,(1-d/190)**1.6*(q[2]||1))}if(f>.03)o.feuA=f*.9;return o},
  spots(){const M=G.M,P=G.P,nt=!isDay(),z=M.dark?'dong':M.town&&dist(M.town.x*16,M.town.y*16,P.x,P.y)<M.town.r*17?'town':bp(M.pal);const L={dong:['goutte','goutte','chaine','souffle','eboulis','murmure'],town:nt?['hibou','cloche']:['oiseau','oiseau','cloche',G.S.time<9?'coq':'oiseau'],vhal:nt?['hibou','rafale','howl','corbeau']:['corbeau','rafale','oiseau','cloche'],foret:nt?['hibou','branche','howl','murmure']:['branche','oiseau','oiseau','branche'],marais:nt?['gargouille','hibou','murmure']:['gargouille','gargouille','branche','corbeau'],mont:['rafale','rafale','eboulis','howl'],desert:['rafale','corbeau','rafale'],enfer:['grondement','eboulis','eboulis','souffle'],cita:['cloche','grondement','chaine','murmure','corbeau'],neant:['murmure','souffle','cloche']}[z]||['rafale'];
    if(M.inside)return;const n=pick(L),q=rnd(TAU),d=rnd(110,230);this.shot(n==='howl'?'howl':'sp_'+n,{x:P.x+Math.cos(q)*d,y:P.y+Math.sin(q)*d,v:n==='howl'?1.1:1.5,bus:this.am,r:rnd(.92,1.06)})},
  updAmb(dt){this.Au-=dt;if(this.Au>0)return;this.Au=.3;const on=G.mode==='play'||G.mode==='title',W=on&&G.M&&G.S?this.scene():{},t=this.ac.currentTime,k=G.P?.dead?.15:Cine.on?.35:1;for(const n in W)if(W[n]>.02&&!this.A[n]&&SNDX.amb[n])this.loop_(n);
    for(const n in this.A){const L=this.A[n],v=(W[n]||0)*k;L.g.gain.setTargetAtTime(v,t,.55);if(v>.01)L.z=0;else if((L.z=(L.z||0)+.3)>9&&L.s){try{L.s.stop()}catch{}L.g.disconnect();delete this.A[n]}}
    if(on&&G.mode==='play'&&!G.P?.dead&&(this.spT-=.3)<0){this.spT=rnd(5,13)*(G.combatT>0?1.8:1);this.spots()}
    // cœur qui bat quand la vie est basse
    const P=G.P;if(G.mode==='play'&&P?.s&&!P.dead&&P.hp<P.s.HP*.28&&!G.lock){this.hb=(this.hb||0)-.3;if(this.hb<=0){this.hb=.9;this.shot('heartbeat',{v:.9-P.hp/P.s.HP*1.6,fix:1,dry:1,wet:0})}}},
  /* --- musique : couche d'exploration + couche de combat, calées à l'échantillon --- */
  async track(n){const c=this.mc.get(n);if(c){this.mc.delete(n);this.mc.set(n,c);return c}const f=async u=>this.ac.decodeAudioData(await(await fetch(this.base+u)).arrayBuffer()),X=SNDX.mus[n],p=Promise.all([f(`mus_${n}.mp3`),X[1]?f(`cbt_${n}.mp3`):null]);this.mc.set(n,p);if(this.mc.size>(this.mk?2:4)){const k=this.mc.keys().next().value;if(k!==n)this.mc.delete(k)}return p},
  music(n){if(this.M.track===n)return;this.M.track=n;const o=this.T,a=this.ac;if(!a){this.want=null;return}this.want=n;if(o){o.end=1;const t=a.currentTime;o.g.gain.cancelScheduledValues(t);o.g.gain.setTargetAtTime(0,t,n==='boss'||n==='boss2'?.25:.8);setTimeout(()=>{for(const s of o.S)try{s.stop()}catch{}o.g.disconnect()},5000);this.T=null}if(n&&SNDX.mus[n])this.begin(n)},
  async begin(n){try{const B=await this.track(n);if(this.want!==n||this.T?.n===n)return;const a=this.ac,T={n,B,L:SNDX.mus[n][0],S:[],g:a.createGain(),c:a.createGain(),next:a.currentTime+.12};T.g.gain.value=0;T.g.gain.setTargetAtTime(1,a.currentTime,/boss/.test(n)?.05:1.1);T.c.gain.value=0;T.c.connect(T.g);T.g.connect(this.mus);this.T=T}catch{}},
  tick(){const a=this.ac;if(!a||a.state!=='running')return;const dt=Math.min(.1,a.currentTime-(this.tt||a.currentTime));this.tt=a.currentTime;if(this.M.track&&!this.T&&this.want!==this.M.track){this.want=this.M.track;this.begin(this.M.track)}
    const T=this.T;if(T){if(a.currentTime>T.next-1.2){const at=Math.max(a.currentTime+.05,T.next);for(const[i,b]of T.B.entries())if(b){const s=a.createBufferSource();s.buffer=b;s.connect(i?T.c:T.g);s.start(at);T.S.push(s);s.onended=()=>{T.S=T.S.filter(q=>q!==s)}}T.next=at+T.L}
      if(T.B[1]){const v=this.M.combat>.5?1:0;if(v!==T.cv){T.cv=v;T.c.gain.setTargetAtTime(v,a.currentTime,v?.35:1.6)}}}
    this.updAmb(dt)},
});
/* --- branchements : on enveloppe quelques fonctions du jeu plutôt que d'y semer des appels --- */
{const at=(f,g)=>function(m,...a){const o=Audio2.src;Audio2.src=m;try{g?.(m,...a);return f(m,...a)}finally{Audio2.src=o}};
  goM=at(goM);startM=at(startM,(m,a)=>{if(!m.ally&&chance(m.d.boss?.55:.7))Audio2.voice(m,'t')});ringE=at(ringE);
  const _k=killMob;killMob=function(m,o){if(m.dead)return;const s=Audio2.src;Audio2.src=m;try{_k(m,o)}finally{Audio2.src=s}if(!m.ally||m.r>5){Audio2.voice(m,'d',1.1);if(m.r>12)Audio2.shot('fall',{x:m.x,y:m.y,at:.25,r:.8})}};
  const _h=hurtRaw;hurtRaw=function(v,el){const d=G.P.dead;_h(v,el);if(!d)Audio2.hero(G.P.dead?'die':'hurt',G.P.dead?1.1:.9)};
}
