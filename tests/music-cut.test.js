/* node tests/music-cut.test.js — prueba aislada del corte musical, no mide salida de audio. */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const source=fs.readFileSync(path.join(__dirname,"../js/audio.js"),"utf8");
const scenario=new Function(`
// Adaptador para las pruebas aisladas con reloj simulado preexistente.
const gameTime={step:1000/59.8261,now:()=>typeof now==="number"?now:Date.now(),setTimeout:(...a)=>setTimeout(...a),clearTimeout:(...a)=>clearTimeout(...a),setInterval:(...a)=>setInterval(...a),clearInterval:(...a)=>clearInterval(...a),requestAnimationFrame:(...a)=>requestAnimationFrame(...a),cancelAnimationFrame:(...a)=>cancelAnimationFrame(...a)};

let id=0;
const timers=new Map(),setInterval=fn=>{timers.set(++id,fn);return id;},clearInterval=k=>timers.delete(k);
class Audio{
  constructor(){this.paused=true;this.volume=1;this.currentTime=0;}
  addEventListener(){}
  play(){this.paused=false;return Promise.resolve();}
  pause(){this.paused=true;}
}
const MUSIC_GAME={a:"a.mp3",b:"b.mp3",c:"c.mp3"},MUSICA_LOCAL=false,MUSIC_FILES={};
`+source+`
AC={};
music("a");
const first=musicEl;
music("b");
if(first.paused||!timers.has(first._fade))throw Error("El fundido normal debe mantenerse");
music(null,true);
if(musicEls.some(e=>!e.paused||e._fade)||timers.size)throw Error("El corte debe detener ambas pistas");
music("a");
music(null);
if(musicEls.every(e=>e.paused))throw Error("Debe conservarse el fundido a silencio");
music(null,true);
if(musicEls.some(e=>!e.paused||e._fade)||timers.size)throw Error("Corte a silencio repetido");
music("b");
music("b");
if(musicEl.paused)throw Error("No interrumpir el mismo tema");
music("c",true);
if(musicEls.filter(e=>!e.paused).length!==1||curTrack!=="c"||timers.size)throw Error("Cambio inmediato sin pista residual");
return true;`);
assert.equal(scenario(),true);
console.log("OK: fundidos normales y cortes inmediatos, incluso desde silencio lógico.");