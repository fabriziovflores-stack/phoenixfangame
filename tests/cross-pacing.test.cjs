/* Real engine fade and statement pacing, deterministic clock + simulated DOM. */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const engine=read("js/engine.js"),a=engine.indexOf("const CROSS_PACING="),b=engine.indexOf("/* interrogatorio directo",a);
if(a<0||b<0)throw Error("pacing anchor");
const result=new Function("assert",`
const ACTA={};const globalThis={ACTA};
`+read("js/acta/frame-clock.js")+`
const el={dim:{style:{transition:"opacity .35s",opacity:""}},box:{style:{}},name:{textContent:""},text:{textContent:""}};
const $=k=>el[k];const ndsFrames=n=>n*gameTime.step;
let X={tag:"Contrainterrogatorio",idx:0,list:[{text:"Prueba"}],def:{who:"tito"}},mode="dialog",busy=false,CAJA_ESPERA=false,waiting=()=>{},ritmoNDS=true,crossEpoch=0,canTalk=false,blipWho,events=[],draws=0,writes=0,phase="";
const CHARS={tito:{name:"Don Tito",voice:700}};
const resetCrossHUD=()=>{crossEpoch++;phase="idle"},cancelarTexto=()=>{},renderControls=()=>{el.box.style.visibility=CAJA_ESPERA?"hidden":"";},marcaRitmo=n=>events.push([n,gameTime.frame()]);
const setScene=()=>{draws++},endEvidenceScene=()=>{},vuelveMusica=()=>{},setCrossPhase=p=>phase=p,velocidadLinea=s=>s.speed??35;
function typeText(){writes++}const finishCrossStatement=()=>{};
`+engine.slice(a,b)+`
showStatement();assert.equal(mode,"loc");assert.equal(busy,true);assert.equal(el.box.style.visibility,"hidden");assert.equal(writes,0);
gameTime.stepTicks(15);assert.equal(draws,0);assert.equal(writes,0);assert.ok(+el.dim.style.opacity<1);
gameTime.stepTicks(1);assert.equal(draws,1);assert.equal(el.dim.style.opacity,"1");assert.equal(writes,0);
gameTime.pause();gameTime.stepTicks(100);assert.equal(el.dim.style.opacity,"1");gameTime.pause(false);
gameTime.stepTicks(7);assert.equal(el.dim.style.opacity,"1");assert.equal(writes,0);gameTime.stepTicks(1);assert.equal(el.dim.style.opacity,"1");gameTime.stepTicks(15);assert.equal(writes,0);gameTime.stepTicks(1);assert.equal(writes,1);assert.equal(draws,1);assert.equal(mode,"cross");assert.equal(phase,"writing");assert.equal(typeText.vel,ndsFrames(3));assert.equal(el.dim.style.opacity,"");
assert.deepEqual(events,[["cross fade out",0],["cross fade swap",16],["cross fade in start",24],["cross fade in complete",40]]);
showStatement();assert.equal(writes,2);assert.equal(gameTime.stats().pending,0);assert.equal(draws,2);
mode="dialog";showStatement("loop");gameTime.stepTicks(55);assert.equal(writes,2);gameTime.stepTicks(1);assert.equal(writes,3);
mode="dialog";showStatement();gameTime.stepTicks(20);assert.equal(el.dim.style.opacity,"1");cancelCrossTransition();gameTime.stepTicks(100);assert.equal(writes,3);assert.equal(gameTime.stats().pending,0);assert.equal(el.dim.style.opacity,"");
mode="dialog";X.list[0].speed=80;showStatement("entry");assert.equal(writes,4);assert.equal(typeText.vel,80);
ritmoNDS=false;mode="dialog";delete X.list[0].speed;showStatement();assert.equal(writes,5);assert.equal(typeText.vel,35);
return "PASS return 16+8+16, loop 32+8+16, lock, pause, no fade navigation, cancellation, explicit speed and legacy";
`)(assert);console.log(result);
