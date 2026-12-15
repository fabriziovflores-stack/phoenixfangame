/* Actual record lifecycle + logical clock, mock DOM. */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),F=require("../js/acta/nds-flow.js");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8"),engine=read("js/engine.js");
const cut=(a,b)=>{const i=engine.indexOf(a),j=engine.indexOf(b,i+1);if(i<0||j<0)throw Error(a);return engine.slice(i,j);};
const run=new Function("assert","F",`
const ACTA={ndsFlow:F};const globalThis={ACTA};
`+read("js/acta/frame-clock.js")+`
const nodes={};const $=id=>nodes[id]??(nodes[id]={style:{},dataset:{},classList:{remove(){},add(){},toggle(){}}});
let mode="cross",busy=false,evAcquire=false,pc=10,G={},X={},recTab="pruebas",REC={},paused=0,resumed=0,cancelled=0,presented=[],events=[],renders=0;
const SFX={ok(){},atras(){},hoja(){}},typeText={pause:()=>paused++,resume:()=>resumed++},cancelarTexto=()=>cancelled++,crossReady=()=>true;
const evidence=Array.from({length:10},(_,i)=>({id:"e"+i})),profiles=[{id:"p0"},{id:"p1"}];
const recItems=()=>recTab==="pruebas"?evidence:profiles,renderRecord=()=>renders++,presentItem=id=>presented.push(id),marcaRitmo=e=>events.push([e,gameTime.frame()]);
`+cut('let recordPhase="closed"',"function renderRecord(){")+cut("function closeRecord(done,present=false)","/* botones */")+`
const step=n=>gameTime.stepTicks(n);
openRecord("pruebas");assert.equal(recordPhase,"opening");assert.equal(paused,1);assert.equal(recordConfirm(),false);step(11);assert.equal(recordPhase,"opening");step(1);assert.equal(recordPhase,"open");
assert.equal(recordMove("pageNext"),true);assert.equal(REC.sel,8);assert.equal(recordPhase,"changing");assert.equal(recordMove("pagePrev"),false);assert.equal(recordConfirm(),false);step(15);assert.equal(recordPhase,"changing");step(1);assert.equal(recordPhase,"open");
recordMove("right");assert.equal(REC.sel,9);recordSelect(9);assert.equal(REC.view,"det");step(10);
recordChange(()=>{recTab="perfiles";REC.sel=recordIndex();REC.view="grid";});step(10);recordSelect(1);recordChange(()=>{recTab="pruebas";REC.sel=recordIndex();REC.view="grid";});step(10);assert.equal(REC.sel,9);
assert.equal(recordConfirm(),true);assert.equal(recordConfirm(),false);step(9);assert.equal(presented.length,0);step(1);assert.deepEqual(presented,["e9"]);assert.equal(cancelled,1);assert.equal(recordPhase,"closed");
mode="dialog";openRecord();step(12);assert.equal(recordCanPresent(),false);assert.equal(recordConfirm(),false);closeRecord();step(10);assert.equal(resumed,1);
mode="cross";openRecord();step(12);recordConfirm();X={};step(10);assert.deepEqual(presented,["e9"]);
openRecord();step(5);resetRecordHUD();step(100);assert.equal(recordPhase,"closed");assert.equal(gameTime.stats().pending,0);
openRecord();step(12);recordMove("pageNext");gameTime.pause();step(30);assert.equal(recordPhase,"changing");gameTime.pause(false);step(16);assert.equal(recordPhase,"open");resetRecordHUD();
assert.equal(F.recordNavigate(7,10,"right"),8);assert.equal(F.recordNavigate(9,10,"right"),0);assert.equal(F.recordNavigate(0,10,"pagePrev"),8);assert.equal(F.recordNavigate(5,10,"up"),1);assert.equal(F.recordNavigate(0,0,"right"),0);
return {open:12,page:16,change:10,close:10,oneShot:true,staleBlocked:true,paused:true};
`);console.log("PASS record lifecycle",run(assert,F));
