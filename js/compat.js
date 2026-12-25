/* compat.js — iPhone et navigateurs plus anciens (iOS 15 et suivants) : remplace ce qui leur manque avant que le jeu ne démarre */
(function(){
  function at(n){n=Math.trunc(n)||0;if(n<0)n+=this.length;return n<0||n>=this.length?undefined:this[n]}
  [Array,String,Uint8Array,Float32Array,Uint16Array,Uint32Array,Int32Array].forEach(function(C){if(!C.prototype.at)Object.defineProperty(C.prototype,'at',{value:at,writable:true,configurable:true})});
  if(!Object.hasOwn)Object.hasOwn=function(o,k){return Object.prototype.hasOwnProperty.call(o,k)};
  if(!self.structuredClone)self.structuredClone=function(o){return JSON.parse(JSON.stringify(o))};
  /* son : anciennes versions sans promesse */
  if(!self.AudioContext&&self.webkitAudioContext){var P=self.webkitAudioContext.prototype,d=P.decodeAudioData;P.decodeAudioData=function(b,ok,ko){var s=this;return new Promise(function(r,j){d.call(s,b,function(x){if(ok)ok(x);r(x)},function(e){if(ko)ko(e);j(e)})})}}
})();
