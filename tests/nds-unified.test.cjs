/* Exercise the shared runtime with the real ACTA frame clock. */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),crypto=require("node:crypto");
const F=require("../js/acta/nds-flow.js"),format=require("../js/acta/nds-script-format.js");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const A=new Function("const ACTA={};const globalThis={ACTA};"+read("js/acta/frame-clock.js")+"\n"+read("js/acta/nds-script.js")+";return ACTA;")();
function fixture(sections){
 const header=4+sections.length*4,n=header+sections.reduce((a,s)=>a+s.length*2,0),b=new Uint8Array(n),v=new DataView(b.buffer);v.setUint32(0,sections.length,true);let p=header;
 sections.forEach((s,i)=>{v.setUint32(4+i*4,p,true);s.forEach(w=>{v.setUint16(p,w,true);p+=2;});});return format.parse(b);
}
function test(){
 const c=A.createFrameClock(),events=[],notices=[];let result;
 const p=fixture([[0,0x0b,3,0x91,0x92,0x0c,4,0x08,129,130,0x0d],[0,0x06,4,1,0x0d],[0,0x1c,0,0x0d]]);
 const host={glyph:n=>events.push(["glyph",n,c.frame()]),glyphFrames:n=>n===0?undefined:n,instructions:{sound:(...a)=>events.push(["sound",...a,c.frame()]),textbox:v=>events.push(["box",v,c.frame()])},onInput:x=>notices.push(x)};
 const v=A.ndsScript.createSectionRunner(c,p,F,host,r=>result=r);
 v.start();assert.deepEqual(events,[["glyph",145,0]]);assert.equal(v.resume("elapsed",100,v.stats().ticket),false);
 c.stepTicks(2);assert.equal(events.length,1);c.pause();c.stepTicks(20);assert.equal(events.length,1);c.pause(false);c.stepTicks(1);assert.deepEqual(events.at(-1),["glyph",146,3]);
 c.stepTicks(6);assert.equal(notices.length,0);c.stepTicks(1);assert.equal(notices.length,1);let s=notices[0];assert.equal(s.status,"choice");
 assert.equal(v.resume("choose",5,s.ticket),false);assert.equal(v.resume("choose",1,s.ticket),true);assert.equal(v.resume("choose",0,s.ticket),false);
 assert.equal(result.status,"complete");assert.deepEqual(events.at(-1),["box",true,10]);assert.equal(c.stats().pending,0);
 const w=A.ndsScript.createSectionRunner(c,fixture([[0,0x0c,30,13]]),F,{},r=>result=r);w.start();c.stepTicks(2);w.cancel();c.stepTicks(50);assert.equal(result.status,"cancelled");assert.equal(c.stats().pending,0);
 const alias=A.ndsScript.createSectionRunner(c,fixture([[0,0x0b,255,0x92,13]]),F,host,r=>result=r);alias.start();assert.equal(alias.stats().speed,3);c.stepTicks(3);assert.equal(result.status,"complete");
 const bad=A.ndsScript.createSectionRunner(c,fixture([[0,0x0b,0,0x92,13]]),F,host,r=>result=r);bad.start();assert.equal(result.status,"error");assert.ok(result.error.includes("0"));
 const missing=A.ndsScript.createSectionRunner(c,fixture([[0,0x27,30,1,13]]),F,{},r=>result=r);missing.start();assert.equal(result.status,"error");assert.ok(result.error.includes("shake"));
 const cycle=A.ndsScript.createSectionRunner(c,fixture([[0,0x2c,128,13]]),F,{},r=>result=r,{maxBurst:16});cycle.start();assert.equal(result.status,"error");assert.ok(result.error.includes("Presupuesto"));
 const exact=A.ndsScript.createSectionRunner(c,fixture([[0,13]]),F,{},r=>result=r,{maxBurst:2});exact.start();assert.equal(result.status,"complete");
 let traceCancel,effectCalls=0;traceCancel=A.ndsScript.createSectionRunner(c,fixture([[0,0x0c,1,0x06,1,0,13]]),F,{trace:r=>{if(r.op===6)traceCancel.cancel();},instructions:{sound(){effectCalls++;}}},r=>result=r);traceCancel.start();c.stepTicks(1);assert.equal(result.status,"cancelled");assert.equal(effectCalls,0);assert.equal(c.stats().pending,0);
 const pages=[],page=A.ndsScript.createSectionRunner(c,fixture([[0,0x2e,0x92,13]]),F,{glyph:n=>pages.push(n),glyphFrames:n=>n,clearPage:()=>pages.push("clear")},r=>result=r);
 page.start();assert.deepEqual(pages,["clear"]);assert.equal(page.stats().status,"wait");assert.equal(page.resume("advance",null,page.stats().ticket),false);
 c.stepTicks(1);assert.deepEqual(pages,["clear",146]);c.stepTicks(3);assert.equal(result.status,"complete");
 const zero=[],instant=A.ndsScript.createSectionRunner(c,fixture([[0,0x0b,0,0x91,0x92,13]]),F,{glyph:n=>zero.push(n),glyphFrames:A.ndsScript.textProfile.normalGlyphFrames},r=>result=r);
 instant.start();assert.deepEqual(zero,[145,146]);assert.equal(result.status,"complete");
 const raw=[],regs={};const handlers={showEvidence:x=>raw.push(x),shake:(...a)=>raw.push(a),centerText:x=>raw.push(x),newline:()=>raw.push("line"),voiceSfx:x=>raw.push(x)};
 for(const r of [{op:0x13,args:[0x101]},{op:0x27,args:[30,2]},{op:0x5d,args:[1]},{op:1,args:[]},{op:0x42,args:[0]},{op:0x42,args:[1]}])assert.ok(A.ndsScript.dispatch(r,handlers,regs));
 assert.deepEqual(raw,[257,[30,2],1,"line",false,true]);assert.equal(A.ndsScript.dispatch({op:0x74,args:[1,2]},handlers,regs),false);
 console.log("PASS shared dispatch, glyph cadence, exact wait, pause, choice ticket, cancellation, ARM9 speed alias, unresolved glyph policy, missing adapter, loop guard");
}
test();
if(process.argv[2]){
 const b=fs.readFileSync(process.argv[2]);assert.equal(crypto.createHash("sha256").update(b).digest("hex"),A.ndsScript.profile.source.sha256);
 const p=format.parse(b),control=[0,2,8,9,10,13,15,21,41,44,45,46,54],supported=new Set([...control,...A.ndsScript.supported]);let known=0,all=0;const unresolved={};
 for(const s of p.sections)for(const r of s.rows){if(r.op===undefined)continue;all++;if(supported.has(r.op))known++;else unresolved[r.op]=(unresolved[r.op]||0)+1;}
 assert.equal(known,7040);assert.equal(all,7195);assert.equal(Object.keys(unresolved).length,18);console.log("PASS original opcode coverage",JSON.stringify({known,all,unresolved}));
}
