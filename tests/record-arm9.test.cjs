/* Actual record lifecycle + logical clock, mock DOM. */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),F=require("../js/acta/nds-flow.js");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8"),engine=read("js/engine.js");
const cut=(a,b)=>{const i=engine.indexOf(a),j=engine.indexOf(b,i+1);if(i<0||j<0)throw Error(a);return engine.slice(i,j);};
const run=new Function("assert","F",`
const ACTA={ndsFlow:F};const globalThis={ACTA};
`+read("js/acta/frame-clock.js")+`
const nodes={};const $=id=>nodes[id]??(nodes[id]={style:{},dataset:{},classList:{remove(){},add(){},toggle(){}},querySelectorAll:()=>[],querySelector:()=>({style:{}})});
let mode="cross",busy=false,evAcquire=false,pc=10,G={},X={},recTab="pruebas",REC={},paused=0,resumed=0,cancelled=0,presented=[],events=[],renders=0;
const hdSrc=x=>x;const SFX={ok(){},atras(){},hoja(){},ding(){}},typeText={pause:()=>paused++,resume:()=>resumed++},cancelarTexto=()=>cancelled++,crossReady=()=>true;
const EVIDENCE=Array.from({length:10},(_,i)=>({id:"e"+i})),PROFILES=[{id:"p0"},{id:"p1"}];
const recItems=()=>recTab==="pruebas"?EVIDENCE:PROFILES,renderRecord=()=>renders++,presentItem=id=>presented.push(id),marcaRitmo=e=>events.push([e,gameTime.frame()]);
`+cut('let recordPhase="closed"',"function renderRecord(){")+cut("function closeRecordInspection()","function miniFace(")+cut("function closeRecord(done,present=false)","/* botones */")+`
const step=n=>gameTime.stepTicks(n);
openRecord("pruebas");assert.equal(recordPhase,"opening");assert.equal(paused,1);assert.equal(recordConfirm(),false);step(11);assert.equal(recordPhase,"opening");step(1);assert.equal(recordPhase,"open");
assert.equal(recordMove("pageNext"),true);assert.equal(REC.sel,8);assert.equal(recordPhase,"changing");assert.equal(recordMove("pagePrev"),false);assert.equal(recordConfirm(),false);step(15);assert.equal(recordPhase,"changing");step(1);assert.equal(recordPhase,"open");
recordMove("right");assert.equal(REC.sel,9);recordSelect(9);assert.equal(REC.view,"det");step(16);assert.equal(recordPhase,"changing");step(1);
recordSwitch();step(17);assert.equal(recordPhase,"changing");step(1);assert.equal(recTab,"perfiles");recordSelect(1);recordSwitch();step(18);assert.equal(recTab,"pruebas");assert.equal(REC.sel,9);
assert.equal(recordConfirm(),true);assert.equal(recordConfirm(),false);step(9);assert.equal(presented.length,0);step(1);assert.deepEqual(presented,["e9"]);assert.equal(cancelled,1);assert.equal(recordPhase,"closed");
mode="dialog";openRecord();step(12);assert.equal(recordCanPresent(),false);assert.equal(recordConfirm(),false);closeRecord();step(10);assert.equal(resumed,1);
mode="cross";openRecord();step(12);recordConfirm();X={};step(10);assert.deepEqual(presented,["e9"]);
openRecord();step(5);resetRecordHUD();step(100);assert.equal(recordPhase,"closed");assert.equal(gameTime.stats().pending,0);
openRecord();step(12);recordMove("pageNext");gameTime.pause();step(30);assert.equal(recordPhase,"changing");gameTime.pause(false);step(16);assert.equal(recordPhase,"open");resetRecordHUD();
assert.equal(F.recordNavigate(7,10,"right"),8);assert.equal(F.recordNavigate(9,10,"right"),0);assert.equal(F.recordNavigate(0,10,"pagePrev"),8);assert.equal(F.recordNavigate(5,10,"up"),1);assert.equal(F.recordNavigate(0,0,"right"),0);
// A selected item removed during closing cannot be dispatched.
openRecord("pruebas");step(12);const selected=EVIDENCE[REC.sel];recordConfirm();EVIDENCE.splice(REC.sel,1);step(10);assert.deepEqual(presented,["e9"]);EVIDENCE.push(selected);
assert.equal(F.recordKey("Enter",true,"det",true),null);assert.equal(F.recordKey("p",true,"grid",true),null);assert.equal(F.recordKey("Enter",false,"grid",true),"detail");assert.equal(F.recordKey("p",false,"grid",true),"present");assert.equal(F.recordKey("p",false,"inspect",true),null);assert.equal(F.recordKey("Escape",false,"inspect",true),"inspectClose");
openRecord("pruebas");step(12);recordSelect(REC.sel);step(17);
assert.equal(verPrueba(["first","second"]),true);assert.equal(recordInspection.index,0);assert.equal(recordConfirm(),false);assert.equal(recordMove("right"),false);
assert.equal(recordInspectMove(1),true);assert.equal(recordInspection.index,1);assert.equal(recordInspectMove(-1),true);assert.equal(recordInspection.index,0);assert.equal(closeRecordInspection(),true);assert.equal(recordUsable(),true);
assert.equal(verPrueba(["first","second"]),true);recordInspectMove(1);assert.equal(recordInspectMove(1),true);assert.equal(recordInspection,null);assert.equal(recordUsable(),true);resetRecordHUD();
let commits=0;const owner={},ticket=F.recordTicket(owner,"pruebas","e0",()=>true,()=>commits++);assert.equal(ticket.confirm(),true);assert.equal(ticket.confirm(),false);assert.equal(commits,1);
const cancelledTicket=F.recordTicket(owner,"pruebas","e0",()=>true,()=>commits++);cancelledTicket.cancel();assert.equal(cancelledTicket.confirm(),false);
return {open:12,page:16,tab:18,detail:17,close:10,oneShot:true,staleBlocked:true,removedBlocked:true,repeatBlocked:true,paused:true};
`);console.log("PASS record lifecycle",run(assert,F));

// If provided locally, verify every shipped instruction against the user's
// AGYX source. No emulator, ROM download or ROM file in the repository.
const A=F.recordARM9;
if(process.env.AGYX_NDS){
 const rom=fs.readFileSync(process.env.AGYX_NDS),src=read("js/acta/nds-flow.js");
 assert.equal(rom.toString("ascii",12,16),"AGYX");
 const arm=rom.readUInt32LE(32),end=arm+rom.readUInt32LE(44);
 assert.equal(require("node:crypto").createHash("sha256").update(rom.subarray(arm,end)).digest("hex"),src.match(/ARM9 SHA-256 (\w+)/)[1]);
 let words=0;
 for(const [,start,hex] of src.matchAll(/block\((\d+),`([\da-f\s]+)`\);/g)){
  hex.trim().split(/\s+/).forEach((w,i)=>{assert.equal(rom.readUInt32LE(+start+4*i),parseInt(w,16));words++;});
 }
 assert.ok(words>900);
 A.cells.flat().forEach((n,i)=>assert.equal(n,rom.readUInt16LE(arm+0x020aea28-rom.readUInt32LE(40)+2*i)));
 console.log("AGYX source matched",words,"instructions and 8 touch rectangles");
}
assert.equal(A.navigate(3,8,"right"),0);
assert.equal(A.navigate(3,12,"right"),8);
assert.equal(A.navigate(7,16,"right"),12);
assert.equal(A.navigate(4,16,"left"),15);
assert.equal(A.navigate(2,6,"down"),2);
assert.equal(A.navigate(4,6,"down"),0);
assert.equal(A.navigate(1,6,"up"),5);
assert.equal(A.navigate(3,8,"right",true),4);
for(const profiles of [false,true]){
 for(let n=2;n<=40;n++)for(let i=0;i<n;i++){
  assert.equal(A.selection(i,profiles),i);
  for(const dir of ["left","right","down","up","pagePrev","pageNext"]){
   const j=A.navigate(i,n,dir,false,profiles);
   assert.ok(j>=0&&j<n);
   const d=dir==="left"||dir==="pagePrev"?-1:dir==="right"||dir==="pageNext"?1:0;
   assert.equal(A.navigate(i,n,dir,true,profiles),(i+n+d)%n);
  }
 }
 for(const dx of [-9,-8,0,8,9])assert.equal(A.navigate(3,10,"drag",true,profiles,dx),3-(Math.abs(dx)>8?Math.sign(dx):0));
 const flip=A.motion("tab",0,false,profiles);assert.equal(flip.length,18);assert.equal(flip.at(-1).profiles,!profiles);
}
for(const kind of ["page","sheet"])for(const back of [true,false]){
 const frames=A.motion(kind,0,back);assert.equal(frames.length,16);
 frames.forEach(({incoming,outgoing},i)=>{assert.equal(incoming,(back?-1:1)*(240-16*i)||0);assert.equal(Math.abs(outgoing-incoming),256);});
}
assert.equal(A.motion("acquire").length,45);
for(let i=0;i<8;i++){
 const f=A.motion("detail",i);assert.equal(f.length,17);assert.deepEqual([f.at(-1).x,f.at(-1).y],[19,38]);
}
console.log("PASS AGYX grid, profiles, sheets, gestures and motion");

// Drive both original draw procedures without a browser or a GPU.
require("../js/acta/record-display.js");
const {commands}=globalThis.ActaRecordDisplay;
if(process.env.AGYX_NDS){
 const rom=fs.readFileSync(process.env.AGYX_NDS),src=read("js/acta/record-display.js");
 let blocks=0,bytes=0;
 for(const [,offset,b64] of src.matchAll(/load\((\d+),'([^']+)'\);/g)){
  const chunk=Buffer.from(b64,"base64");assert.deepEqual(chunk,rom.subarray(+offset,+offset+chunk.length));
  blocks++;bytes+=chunk.length;
 }
 assert.equal(blocks,8);console.log("AGYX draw code and data verified",bytes,"bytes");
}
for(const profiles of [false,true]){
 const grid=commands({count:8,slot:6,profiles});
 const icons=grid.filter(([id])=>id>=50&&id<66);
 assert.equal(icons.length,8);
 assert.deepEqual(icons.map(o=>o.slice(1,5)),A.cells.map(([x,y])=>[x+2,y+2,40,40]));
 assert.deepEqual(grid.find(o=>o[0]===35).slice(1,3),[130,110]);
 const det=commands({count:8,detail:true,profiles});
 assert.deepEqual(det.find(o=>o[0]===(profiles?70:66)).slice(1,5),[21,40,64,64]);
 assert.deepEqual(det.find(o=>o[0]===(profiles?73:69)).slice(1,5),[0,113,256,48]);
 for(const phase of ["open","close","tab","sheet","page","detail","back"]){
  for(const sample of A.motion(phase,3,false,profiles)){
   const trace=commands({phase,sample,count:12,otherCount:3,detail:phase==="sheet",page:1,slot:3,profiles});
   assert.ok(trace.length>0&&trace.every(op=>op.every(Number.isFinite)));
  }
 }
}
console.log("PASS AGYX original display routines");
