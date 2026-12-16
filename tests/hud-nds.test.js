/* node tests/hud-nds.test.js — execute actual HUD functions with a deterministic DOM/clock. */
const fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8"),src=read("js/engine.js"),audio=read("js/audio.js");
const cut=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+1));
const assert=(v,m)=>{if(!v)throw Error(m)};
const records=cut(src,'let recordPhase=','function renderRecord(')+cut(src,'function closeRecord(','/* botones */');
const ev=cut(src,'let evBoxId=','function say(');
new Function("assert","F",`
// Adaptador para las pruebas aisladas con reloj simulado preexistente.
const ACTA={ndsFlow:F};const gameTime={step:1000/59.8261,clearScope:scope=>{for(const [k,j] of jobs)if(j.scope===scope)jobs.delete(k);},now:()=>typeof now==="number"?now:Date.now(),setTimeout:(...a)=>setTimeout(...a),clearTimeout:(...a)=>clearTimeout(...a),setInterval:(...a)=>setInterval(...a),clearInterval:(...a)=>clearInterval(...a),requestAnimationFrame:(...a)=>requestAnimationFrame(...a),cancelAnimationFrame:(...a)=>cancelAnimationFrame(...a)};

let now=0,id=0,jobs=new Map(),paused=0,resumed=0,cancelled=0,opened=0,completed=0,jingles=0,ducked=0,restored=0;
const setTimeout=(fn,ms,scope)=>{jobs.set(++id,{fn,at:now+ms,scope});return id;},clearTimeout=k=>jobs.delete(k);
function tick(ms){const end=now+ms;for(;;){const next=[...jobs].sort((a,b)=>a[1].at-b[1].at)[0];if(!next||next[1].at>end)break;jobs.delete(next[0]);now=next[1].at;next[1].fn();}now=end;}
const nodes=new Map();function $(k){if(!nodes.has(k)){const cls=new Set();nodes.set(k,{style:{},dataset:{},innerHTML:"",textContent:"",hidden:true,className:"",classList:{add(...v){v.forEach(x=>cls.add(x));},remove(...v){v.forEach(x=>cls.delete(x));},contains:x=>cls.has(x),toggle(x,b){if(b)cls.add(x);else cls.delete(x);}},querySelectorAll:()=>[],querySelector:s=>$(k+s),replaceChildren(){this.innerHTML="";}});}return nodes.get(k);}
// Minimal DOM for the real evidence-overlay nodes (including image load and dimensions).
const document={createElement(tag){
  const node={tagName:tag.toUpperCase(),className:"",textContent:"",innerHTML:"",img:null,
    querySelector(s){if(s!=="img"||!this.innerHTML.includes("<img"))return null;
      return this.img??={complete:true,naturalWidth:this.innerHTML.includes("b.png")?160:64,naturalHeight:64,addEventListener(){}};
    }};
  return node;
}};
const evidenceBox=$("evbox");
evidenceBox.replaceChildren=function(...children){this.children=children;this.innerHTML="";};
evidenceBox.contains=function(node){return this.children?.some(c=>c===node||c.img===node)||false;};
let typing=false,X=null,pc=0,EV_PEND=null,busy=false,recTab="pruebas",REC={},mode="dialog",waiting=null,canTalk=true,G={pos:"defensa"};
const EVIDENCE=[{id:"a",name:"Autopsia",desc:"Datos."}],PROFILES=[{id:"j",name:"Justo"}],EVIMG={a:"a.png",b:"b.png"},T={letra:35},ndsFrames=n=>n*1000/59.8261,esc=s=>s,miniFace=()=>"",recPic=x=>x.id;
const recItems=()=>recTab==="pruebas"?EVIDENCE:PROFILES;
function typeText(s,style,v,cb){cb?.();}typeText.pause=()=>paused++;typeText.resume=()=>resumed++;
const marcaRitmo=()=>{},cancelarTexto=()=>cancelled++,renderRecord=()=>opened++,renderControls=()=>{},advance=()=>waiting?.(),duckEvidenceMusic=()=>ducked++,resetEvidenceDuck=()=>restored++;
const SFX={ok(){},atras(){},ding(){jingles++;}};
`+records+ev+`
openRecord("pruebas");openRecord("pruebas");assert(recordPhase==="opening"&&paused===1&&opened===1,"modal opens once");
tick(210);assert(recordPhase==="open","open state");
recordChange(()=>{recTab="perfiles";REC.sel=0;});tick(180);rememberRecord();
recordChange(()=>{recTab="pruebas";REC.sel=recordIndex();});tick(180);assert(recordSelection.perfiles==="j"&&recordSelection.pruebas==="a","selection per tab");
closeRecord(()=>completed++);closeRecord(()=>completed+=100);tick(180);
assert(recordPhase==="closed"&&resumed===1&&completed===1,"close/resume once");
openRecord();tick(210);closeRecord(()=>completed++,true);assert(completed===1,"presentation waits for exit");tick(180);assert(completed===2&&cancelled===1&&resumed===1,"presentation once, no stale resume");
openRecord();resetRecordHUD();tick(250);assert(recordPhase==="closed","reset invalidates open timer");
const b={id:"b",name:"Cinturón",desc:"Objeto."};evBeat(b,"Fallas",()=>completed++);
assert(EVIDENCE.length===2&&evAcquire&&recordPhase==="opening"&&jingles===1&&ducked===1,"dual-screen acquisition");
assert(evBoxId==="b"&&$("evbox").classList.contains("acquiring")&&!$("evpanel").classList.contains("on"),"corner instead of panel");
openRecord();tick(210);assert(recordUsable()&&REC.sel===1&&!recordCanPresent(),"real record opens on new evidence");
recordSelect(1);tick(290);assert(REC.view==="det","inspect acquired item");
recordChange(()=>{REC.view="grid";recTab="perfiles";REC.sel=0;});tick(180);
assert(recItems()[REC.sel].name==="Justo","profiles accessible during acquisition");
closeRecord();closeRecord();tick(180);assert(!evAcquire&&recordPhase==="closed"&&completed===3&&restored===1,"acquisition returns once");
evBeat(b,"Fallas",()=>completed++);tick(210);closeRecord();resetRecordHUD();tick(210);
assert(!evAcquire&&completed===3&&EVIDENCE.length===2,"reset cancels continuation and avoids duplicates");
showEvBox("b");assert($("evbox").classList.contains("evWide")&&$("evbox").children[1].textContent==="Cinturón","real overlay: wide image and name");showEvBox("b",undefined,true);assert($("evbox").classList.contains("evUpdated"),"update marker");for(let i=0;i<100;i++)tickEv({});assert(evBoxId==="b"&&$("evbox").classList.contains("on"),"no expiration after 100 lines");
tickEv({evHide:true});assert(evBoxId===null&&!$("evbox").classList.contains("on"),"explicit hide");
showEvBox("a");G.pos="fiscalia";tickEv({});assert($("evbox").classList.contains("L"),"follow prosecutor");tickEv({evSide:"right"});tickEv({});assert($("evbox").classList.contains("R"),"explicit side persists");evidenceCue("ev=b:left");assert(evBoxId==="b"&&$("evbox").classList.contains("L"),"inline replacement");evidenceCue("evside=auto");G.pos="defensa";tickEv({});assert($("evbox").classList.contains("R"),"return to auto");evidenceCue("ev=off");assert(evBoxId===null,"inline hide");showEvBox("a");EV_PEND="b";evidenceBoundary({cmd:"music"});assert(evBoxId==="a"&&EV_PEND==="b","music does not clear");evidenceBoundary({cmd:"cross"});assert(evBoxId===null&&EV_PEND===null,"new process clears");
`)(assert,require("../js/acta/nds-flow.js"));
new Function("assert",`
// Adaptador para las pruebas aisladas con reloj simulado preexistente.
const gameTime={step:1000/59.8261,now:()=>typeof now==="number"?now:Date.now(),setTimeout:(...a)=>setTimeout(...a),clearTimeout:(...a)=>clearTimeout(...a),setInterval:(...a)=>setInterval(...a),clearInterval:(...a)=>clearInterval(...a),requestAnimationFrame:(...a)=>requestAnimationFrame(...a),cancelAnimationFrame:(...a)=>cancelAnimationFrame(...a)};

let tick=null,musicG={gain:{value:.55}},MUSIC_VOL=.5,FADE_MS=900,evidenceDuck=1,duckTimer=null,duckGeneration=0,musicEls=[{volume:.5},{volume:.5}];
const setInterval=f=>{tick=f;return 1;},clearInterval=()=>{tick=null;};
`+cut(audio,"function setEvidenceDuck(","musicEls.forEach(e=>")+`
duckEvidenceMusic();assert(musicEls.every(x=>x.volume===.25)&&musicG.gain.value===.275,"duck without restart");
for(let i=0;i<60;i++)tick();assert(musicEls.every(x=>x.volume===.5)&&musicG.gain.value===.55&&tick===null,"volume restoration");
`)(assert);
console.log("OK: HUD modal, pause/resume, selection, single presentation, acquisition, held evidence, BGM duck.");
