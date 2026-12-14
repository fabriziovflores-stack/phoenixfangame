/* node tests/av-sync.test.js — regresión determinista, navegador simulado */
const fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const audio=read("js/audio.js"),engine=read("js/engine.js");
const harness=`
let created=0,timer=0;
const setInterval=()=>++timer,clearInterval=()=>{};
class Audio {constructor(){created++;this.paused=true;this.volume=1;this.src="";this.listeners={};}
 addEventListener(k,f){(this.listeners[k]??=new Set()).add(f);}
 removeEventListener(k,f){this.listeners[k]?.delete(f);}
 play(){this.paused=false;return Promise.resolve();}pause(){this.paused=true;}}
const MUSIC_GAME={a:"a.mp3",b:"b.mp3"},MUSICA_LOCAL=false,MUSIC_FILES={};
const assert=(v,m)=>{if(!v)throw Error(m);};
`;
new Function(harness+audio+`
AC={state:"running",currentTime:0};
prepareEffect("voice.wav");const count=created;
const h1=playEffect("voice.wav");const h2=playEffect("voice.wav");
assert(created===count,"No crear Audio al reproducir");
assert(ACTIVE_EFFECTS.size===1,"Reutilizar y cancelar efecto anterior");
h2.pause();assert(ACTIVE_EFFECTS.size===0,"Detener efecto");
music("a");const first=musicEl;music("b");assert(!first.paused,"Fundido previo");
music(null,true);assert(musicEls.every(e=>e.paused&&!e._fade),"Cortar ambas pistas");
const node={stop(){this.stopped=true;}};SYNTH_NODES.add(node);music(null,true);assert(node.stopped,"Detener notas programadas");
`)();
const part=engine.slice(engine.indexOf("function cancelTyping()"),engine.indexOf("function esc(s)"));
new Function(`
let now=0,next=0,typing=false,tTimer=null,canTalk=true,cur=null,done=0,blips=0,talk=0;
const frames=new Map(),performance={now:()=>now};
const requestAnimationFrame=f=>{frames.set(++next,f);return next;},cancelAnimationFrame=id=>frames.delete(id);
const tick=t=>{now=t;const batch=[...frames.values()];frames.clear();batch.forEach(f=>f(t));};
const el={innerHTML:"",style:{},classList:{add(){},remove(){}},appendChild(){}},$=()=>el,document={createElement:()=>({textContent:""})};
const T={letra:35,pausa:450,coma:100,punto:180,suspensivos:450};
const partirFrase=()=>null,parseText=t=>[...t].map(ch=>({ch})),esc=t=>t,renderSprite=()=>{},setTalk=v=>talk=v;
const SFX={blip(){blips++;},type(){blips++;}};
const assert=(v,m)=>{if(!v)throw Error(m);};
`+part+`
typeText("abcdef","",700,()=>done++);const before=blips;tick(5000);
assert(blips-before<=1,"Sin ráfagas de audio tras pausa");
const old=typeText.finish;typeText("nuevo","",700,()=>done++);old();assert(done===0,"Callback antiguo cancelado");
typeText.finish();typeText.finish();assert(done===1&&!typing,"Finalización una sola vez");
assert(!talk,"Boca cerrada al terminar");
`)();
console.log("OK: ocho verificaciones de audio y texto.");
