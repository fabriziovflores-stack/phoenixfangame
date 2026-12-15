/* node tests/camara-nds.test.js */
const fs=require("node:fs"),path=require("node:path"),s=fs.readFileSync(path.join(__dirname,"../js/engine.js"),"utf8");
const cut=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+1)),assert=(v,m)=>{if(!v)throw Error(m)};
new Function("assert",`
// Adaptador para las pruebas aisladas con reloj simulado preexistente.
const ACTA={};
${fs.readFileSync(path.join(__dirname,"../js/acta/nds-script.js"),"utf8")}
const gameTime={step:1000/59.8261,now:()=>typeof now==="number"?now:Date.now(),setTimeout:(...a)=>setTimeout(...a),clearTimeout:(...a)=>clearTimeout(...a),setInterval:(...a)=>setInterval(...a),clearInterval:(...a)=>clearInterval(...a),requestAnimationFrame:(...a)=>requestAnimationFrame(...a),cancelAnimationFrame:(...a)=>cancelAnimationFrame(...a)};

const location={search:""},HD=false;
`+cut("const PAN_MS=260","function cameraCanvas(")+`
for(const a of COURT_ORDER)for(const b of COURT_ORDER){
 const r=cameraRoute(a,b);if(a===b){assert(r===null,"same view");continue;}
 assert(r.positions.length===Math.abs(PAN_POS[a]-PAN_POS[b])+1,"all intervening views");
 assert(cameraX(r,0)===r.start&&cameraX(r,30)===r.end,"exact endpoints");
 for(let i=1;i<=30;i++)assert((cameraX(r,i)-cameraX(r,i-1))*Math.sign(r.end-r.start)>=0,"monotonic");
 assert(cameraX(r,15)===(r.start+r.end)/2,"midpoint");
}
assert(cameraRoute("juez","defensa")===null,"non-pan view");
`)(assert);
console.log("OK: both directions, intermediate witness, 30 frames, integer crop and endpoints.");

(async()=>{
const run=new Function("assert",`
// Adaptador para las pruebas aisladas con reloj simulado preexistente.
const ACTA={};
${fs.readFileSync(path.join(__dirname,"../js/acta/nds-script.js"),"utf8")}
const gameTime={step:1000/59.8261,now:()=>typeof now==="number"?now:Date.now(),setTimeout:(...a)=>setTimeout(...a),clearTimeout:(...a)=>clearTimeout(...a),setInterval:(...a)=>setInterval(...a),clearInterval:(...a)=>clearInterval(...a),requestAnimationFrame:(...a)=>requestAnimationFrame(...a),cancelAnimationFrame:(...a)=>cancelAnimationFrame(...a)};

let now=0,rafId=0,tid=0,jobs=new Map(),timers=new Map(),sound=0,events=[],done=[],removed=0,missing=false;
const location={search:""},HD=false,ritmoNDS=true,ndsFrames=n=>n*1000/59.8261;
const G={pos:"defensa"},cur={who:"ines",mood:"normal"},CERCA0="";let CERCA=CERCA0;
const requestAnimationFrame=f=>{jobs.set(++rafId,f);return rafId;},cancelAnimationFrame=i=>jobs.delete(i);
const setTimeout=f=>{timers.set(++tid,f);return tid;},clearTimeout=i=>timers.delete(i);
function cls(){const x=new Set();return {add(...a){a.forEach(v=>x.add(v));},remove(...a){a.forEach(v=>x.delete(v));},contains:v=>x.has(v)};}
const context=()=>({drawImage(){},setTransform(){},save(){},restore(){},translate(){},scale(){}});
const canvas=()=>({width:256,height:192,getContext:context,getBoundingClientRect:()=>({left:0,top:0,width:256,height:192}),remove(){removed++;}});
const nodes={stage:{classList:cls(),getBoundingClientRect:()=>({left:0,top:0,width:256,height:192})},topS:{classList:cls(),appendChild(){}},sprite:{classList:cls()},bg:canvas(),spr:canvas(),desk:canvas()};
const $=k=>nodes[k],document={createElement:canvas},ImageData=class{};
const scnImg=()=>({complete:!missing,naturalWidth:missing?0:256}),getFrame=(w,m,p,a,b,cb)=>cb(canvas(),w+"|cerca|juicio|base"),SFX={whoosh(){sound++;}},marcaRitmo=x=>events.push(x);
async function flush(){for(let i=0;i<12;i++)await Promise.resolve();}
function tick(n){for(let i=0;i<n;i++){now+=1000/60;const q=[...jobs.values()];jobs.clear();q.forEach(f=>f(now));}}
`+cut("const PAN_MS=260","/* La escena se oscurece")+`
return (async()=>{
swipe("fiscalia",{who:"fallas"},x=>done.push(x));await flush();
assert(nodes.topS.classList.contains("cameraMoving")&&sound===1&&done.length===0,"begins once");
tick(80);assert(done.join()==="true"&&!nodes.topS.classList.contains("cameraMoving")&&jobs.size===0&&removed===1,"finish once");
assert(events.join()==="camara inicio,camara fin","timing events");
swipe("estrado",{who:"tito"},x=>done.push(x));await flush();tick(6);cancelCamera();tick(80);
assert(done.length===1&&jobs.size===0&&timers.size===0&&!nodes.topS.classList.contains("cameraMoving"),"reset cancels without callback");
missing=true;swipe("estrado",{who:"tito"},x=>done.push(x));await flush();
assert(done.join()==="true,false"&&jobs.size===0&&timers.size===0,"unavailable resources fall back");
assert(CERCA===CERCA0,"atlas context restored");
})();
`);await run(assert);console.log("OK: camera start/end once, no stale reset callback, missing asset fallback, atlas context restored.");
})().catch(e=>{console.error(e);process.exitCode=1;});
