/* node tests/pywright-timing.test.js. Deterministic integration with the real markup parser. */
const fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const engine=read("js/engine.js"),runtime=read("js/acta/pywright-core.js")+"\n"+read("js/acta/pywright-runtime.js");
const parser=engine.slice(engine.indexOf("const CODE_RE="),engine.indexOf("/* Si una frase"));
new Function(`
let now=0,id=0,typing=false,tTimer=null,seqOn=false,seqUntil=0,cur={mood:"normal",pose:""},canTalk=true,talk=0,blips=0,done=0,frames=[],sounds=[],available=true;
const callbacks=new Map(),requestAnimationFrame=f=>{callbacks.set(++id,f);return id;},cancelAnimationFrame=i=>callbacks.delete(i),clearTimeout=()=>{};
const tick=ms=>{now+=ms;const batch=[...callbacks.values()];callbacks.clear();batch.forEach(f=>f(now));};
const until=(fn)=>{for(let i=0;i<500&&!fn();i++)tick(16.667);if(!fn())throw Error("timeout");};
const T={letra:35,pausa:450,coma:100,punto:180,suspensivos:450},ACTA={};
const el={innerHTML:"",style:{},classList:{add(){},remove(){}},appendChild(){}},$=()=>el,document={createElement:()=>({textContent:""})};
function typeText(){}typeText.vel=35;
function stopSeq(){seqOn=false;seqUntil=0;}function playActaClip(){}function showStatement(){}function showQuestion(){}
function partirFrase(el,t){return t.includes("|page|")?t.split("|page|"):null;}
function esc(t){return t;}
function setTalk(v){talk=!!v;}function renderSprite(){}function shake(){}function flash(){}function anim(){}
function paintActaFrame(w,f){if(!available)return false;frames.push(f.key);return true;}
const SFX={blip(){blips++;},type(){blips++;},hit(){sounds.push(frames.at(-1));}};
const assert=(v,m)=>{if(!v)throw Error(m);};
`+parser+runtime+`
typeText("Hola [r]Justo[/r].[p][m=think] Sí.","",700,()=>done++);
until(()=>done===1);assert(blips>0&&!talk&&cur.mood==="think"&&el.innerHTML.includes("span"),"texto, blip, marcas y boca");
typeText("Uno|page|Dos","",700,()=>done++);until(()=>!!typeText.pending);typeText.pending();until(()=>done===2);assert(el.innerHTML==="Dos","página");
typeText("Viejo","",700,()=>done+=100);const old=typeText.finish;typeText("Nuevo","",700,()=>done++);old();typeText.finish();typeText.finish();assert(done===3,"callback antiguo");
playActaClip("ines",{frames:[{key:"a",duration:60},{key:"b",duration:60,sound:"hit"},{key:"c",duration:60}],length:180,loops:1});typeText("Después","",700,()=>done++);tick(250);until(()=>done===4);assert(frames.join()==="a,b,c"&&sounds.join()==="b"&&!seqOn&&!typing,"fotogramas y audio sincronizados");
available=false;playActaClip("ines",{frames:[{key:"a",duration:60}],length:60,loops:1});until(()=>!seqOn);assert(ACTA.pywrightTiming.stats.missing===1,"recurso ausente");
assert(ACTA.pywrightTiming.stats.errors.length===0,"errores");
`)();
console.log("OK: texto, blips, marcas, paginación, cancelación, clip, señal sonora y recurso ausente.");
