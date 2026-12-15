/* node tests/cross-nds.test.js */
const fs=require("node:fs"),path=require("node:path"),s=fs.readFileSync(path.join(__dirname,"../js/engine.js"),"utf8");
const cut=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);if(i<0||j<0)throw Error(a);return s.slice(i,j);};
const assert=(v,m)=>{if(!v)throw Error(m)};
new Function("assert",`
// Adaptador para las pruebas aisladas con reloj simulado preexistente.
const gameTime={step:1000/59.8261,now:()=>typeof now==="number"?now:Date.now(),setTimeout:(...a)=>setTimeout(...a),clearTimeout:(...a)=>clearTimeout(...a),setInterval:(...a)=>setInterval(...a),clearInterval:(...a)=>clearInterval(...a),requestAnimationFrame:(...a)=>requestAnimationFrame(...a),cancelAnimationFrame:(...a)=>cancelAnimationFrame(...a)};

const ndsFrames=n=>n*1000/59.8261;
`+cut("const LOGO_MS=","function cancelLogo(")+`
for(const kind of ["testimony","cross","direct"]){
 for(const short of [true,false]){
  const p=logoPlan(kind,short);
  assert(p.entry+p.flash+p.hold+p.exit===p.total,"total");
  assert(logoPose(p,0).x1===-240&&logoPose(p,1).x1===-230,"10 px per frame");
  assert(logoPose(p,p.entry).white===1,"flash at meeting");
  assert(logoPose(p,p.entry+p.flash).white===0,"flash finished");
  const last=logoPose(p,p.total-1);
  if(kind==="testimony")assert(last.x1>180&&last.y1===0,"horizontal accelerating exit");
  else assert(last.y1===-126&&last.y2===126,"vertical 7px exit");
 }
}
`)(assert);
new Function("assert",`
// Adaptador para las pruebas aisladas con reloj simulado preexistente.
const gameTime={step:1000/59.8261,now:()=>typeof now==="number"?now:Date.now(),setTimeout:(...a)=>setTimeout(...a),clearTimeout:(...a)=>clearTimeout(...a),setInterval:(...a)=>setInterval(...a),clearInterval:(...a)=>clearInterval(...a),requestAnimationFrame:(...a)=>requestAnimationFrame(...a),cancelAnimationFrame:(...a)=>cancelAnimationFrame(...a)};

let mode="cross",busy=false,typing=true,recordPhase="closed",jobs=new Map(),seq=0,finished=0,continued=0;
const ndsFrames=n=>n*1000/59.8261,setTimeout=f=>{jobs.set(++seq,f);return seq;},clearTimeout=i=>jobs.delete(i);
const buttons=[{disabled:false},{disabled:false}],controls={querySelectorAll:()=>buttons},bot={dataset:{}},advance={disabled:false},tag={textContent:""};
const $=k=>({botS:bot,controls,crossAdvance:advance,tag}[k]);
let X={tag:"Contrainterrogatorio"};
const typeText={finish(){typing=false;finished++;},pending:null};
`+cut('let crossPhase="idle"','function showStatement()')+`
setCrossPhase("writing");syncTestimonyTag();
assert(!crossReady()&&buttons.every(b=>b.disabled)&&!advance.disabled&&tag.textContent==="Contrainterrogatorio","writing locked");
advanceCrossText();assert(finished===1&&!crossReady(),"finishing page not yet ready");
typeText.pending=()=>{typeText.pending=null;continued++;};advanceCrossText();assert(continued===1,"next page");
finishCrossStatement(crossEpoch);assert(crossPhase==="entering"&&!crossReady(),"enter before ready");
for(const f of jobs.values())f();jobs.clear();
assert(crossReady()&&buttons.every(b=>!b.disabled)&&advance.disabled,"controls ready");
recordPhase="open";assert(!crossReady(),"modal guard");recordPhase="closed";
resetCrossHUD();setCrossPhase("writing");const old=crossEpoch;finishCrossStatement(old);resetCrossHUD();assert(jobs.size===0&&!crossReady(),"reset cancels pending controls");finishCrossStatement(old);assert(jobs.size===0,"stale callback ignored");
mode="dialog";X={tag:"Testimonio"};syncTestimonyTag();assert(tag.textContent==="Testimonio","testimony marker");mode="loc";syncTestimonyTag();assert(!tag.textContent,"marker hidden on transition");
`)(assert);
console.log("OK: discrete title movement, flash, exits, phases, pagination, reset and marker.");

new Function("assert",`
// Adaptador para las pruebas aisladas con reloj simulado preexistente.
const gameTime={step:1000/59.8261,now:()=>typeof now==="number"?now:Date.now(),setTimeout:(...a)=>setTimeout(...a),clearTimeout:(...a)=>clearTimeout(...a),setInterval:(...a)=>setInterval(...a),clearInterval:(...a)=>clearInterval(...a),requestAnimationFrame:(...a)=>requestAnimationFrame(...a),cancelAnimationFrame:(...a)=>cancelAnimationFrame(...a)};

let busy=false,mode="idle",done=0,now=0,rafId=0,queue=new Map(),listener=null,pauses=0,jingles=0;
const ndsFrames=n=>n*1000/59.8261,requestAnimationFrame=f=>{queue.set(++rafId,f);return rafId;},cancelAnimationFrame=i=>queue.delete(i);
function tick(n){for(let i=0;i<n;i++){now+=1000/60;const jobs=[...queue.values()];queue.clear();jobs.forEach(fn=>fn(now));}}
const nodes=new Map();function node(){const cls=new Set();return {style:{setProperty(){}},className:"",innerHTML:"",textContent:"",classList:{add(x){cls.add(x)},remove(x){cls.delete(x)},contains:x=>cls.has(x)},querySelector(k){return $(k)},appendChild(x){nodes.set(x.id,x)}}}
function $(k){if(!nodes.has(k))nodes.set(k,node());return nodes.get(k);}
const document={createElement:node,addEventListener(k,f){listener=f},removeEventListener(k,f){if(listener===f)listener=null;}};
const cancelarTexto=()=>{},renderControls=()=>{},music=()=>{},FISCAL="fallas",SFX={ultimo:null,testimony(){jingles++;this.ultimo={pause(){pauses++;}};}};
`+cut("const LOGO_MS=",'let crossPhase="idle"')+`
logoCard("assets/hud/titulo-contra.png","Testimonio",()=>done++,true);
assert(busy&&!listener&&$("vsS").style.display==="block","first title blocks and has VS");
tick(300);assert(done===1&&!busy&&queue.size===0&&$("vsS").style.display==="none","complete once, both screens clean");
logoCard("assets/hud/titulo-contra.png","Testimonio",()=>done++,true);tick(5);
assert(!!listener,"repeat can skip");listener({stopPropagation(){},preventDefault(){}});tick(60);
assert(done===2&&pauses===1&&!listener&&!busy,"skip executes exit once and stops shortened sound");
logoCard("assets/hud/titulo-testimonio.png","Prueba",()=>done++,false);tick(5);cancelLogo();tick(300);
assert(done===2&&pauses===2&&!busy&&queue.size===0&&!listener,"cancel no stale callback");
assert(jingles===3,"one title sound per invocation");
`)(assert);
console.log("OK: full logo lifecycle, repeat skip, reset, one jingle per title.");
