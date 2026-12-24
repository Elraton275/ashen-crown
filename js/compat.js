/* compat.js — iPhone et navigateurs plus anciens (iOS 15 et suivants) : remplace ce qui leur manque avant que le jeu ne démarre */
(function(){
  function at(n){n=Math.trunc(n)||0;if(n<0)n+=this.length;return n<0||n>=this.length?undefined:this[n]}
  [Array,String,Uint8Array,Float32Array,Uint16Array,Uint32Array,Int32Array].forEach(function(C){if(!C.prototype.at)Object.defineProperty(C.prototype,'at',{value:at,writable:true,configurable:true})});
  if(!Object.hasOwn)Object.hasOwn=function(o,k){return Object.prototype.hasOwnProperty.call(o,k)};
  if(!self.structuredClone)self.structuredClone=function(o){return JSON.parse(JSON.stringify(o))};
  /* son : anciennes versions sans promesse */
  if(!self.AudioContext&&self.webkitAudioContext){var P=self.webkitAudioContext.prototype,d=P.decodeAudioData;P.decodeAudioData=function(b,ok,ko){var s=this;return new Promise(function(r,j){d.call(s,b,function(x){if(ok)ok(x);r(x)},function(e){if(ko)ko(e);j(e)})})}}
  /* habillage : feuilles de style sans mélange de couleurs ni sélecteur :has */
  var S=self.CSS&&CSS.supports,neuf=S&&CSS.supports('color','color-mix(in srgb,red 50%,blue)')&&CSS.supports('selector(:has(a))');
  if(/[?&]ancien\b/.test(location.search))neuf=false;
  if(neuf)return;
  self.ANCIEN=1;
  [].forEach.call(document.querySelectorAll('link[rel=stylesheet]'),function(l){l.href=l.getAttribute('href').replace(/\.css/,'.ancien.css')});
  var q=0;function maj(){q=0;var n=document.querySelector('#menu>nav'),h=document.getElementById('hud'),b=document.getElementById('boss');if(n){n.classList.toggle('anc-o',!!n.querySelector('.tabs'));var a=false;[].forEach.call(n.children,function(c){if(c.tagName==='H2')a=true});n.classList.toggle('anc-t',a)}if(h&&b)h.classList.toggle('anc-b',!b.hidden);[].forEach.call(document.querySelectorAll('#feed div'),function(e){e.classList.toggle('anc-img',!!e.querySelector('canvas'))})}
  document.addEventListener('DOMContentLoaded',function(){new MutationObserver(function(){if(!q){q=1;Promise.resolve().then(maj)}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});maj()});
})();
