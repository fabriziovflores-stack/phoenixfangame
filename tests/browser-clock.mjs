// node tests/browser-clock.mjs — Chromium real, servidor local, recursos originales.
import {chromium} from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const base=process.env.ACTA_URL||"http://127.0.0.1:8000",out="clock-browser-results";
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
const results=[];
try{
 for(const [scene,events] of [
  ["placa",["burbuja visible","impacto","primer carácter"]],
  ["aniversario",["burbuja visible","primer carácter"]],
  ["estatura",["impacto daño"]]
 ]){
  const page=await browser.newPage({viewport:{width:1000,height:960}});
  const errors=[],missing=[];page.on("pageerror",e=>errors.push(e.message));
  page.on("response",r=>{if(r.status()>=400&&r.url().startsWith(base+"/assets/"))missing.push({url:r.url(),status:r.status()});});
  try{
   await page.goto(base+"/prueba-escenas.html?escena="+scene,{waitUntil:"load"});
   await page.waitForFunction(()=>!!window.ACTA?.presentationClock?.stats().enabled);
   assert.equal(await page.locator("#scenePick").inputValue(),scene);
   await page.locator("#scenePlay").click();
   await page.waitForFunction(()=>document.getElementById("title").style.display==="none",{},{timeout:20000});
   for(let i=0;i<12;i++){
    if(await page.evaluate(names=>names.every(n=>ACTA.avTrace.read().some(e=>e.event===n)),events))break;
    await page.waitForFunction(()=>!busy&&mode==="dialog"&&(typing||typeof waiting==="function"||typeText.pending),{},{timeout:25000});
    await page.evaluate(()=>{if(typing)typeText.finish();else if(typeText.pending)typeText.pending();else advance();});
    await page.waitForTimeout(350);
   }
   await page.waitForFunction(names=>names.every(n=>ACTA.avTrace.read().some(e=>e.event===n)),events,{timeout:15000});
   await page.waitForTimeout(250);
   const data=await page.evaluate(()=>({trace:ACTA.avTrace.read(),clock:ACTA.gameClock.stats(),css:ACTA.presentationClock.stats(),audio:AC?{state:AC.state,baseLatency:AC.baseLatency,outputLatency:AC.outputLatency}:null}));
   await page.screenshot({path:out+"/"+scene+".png",fullPage:true});
   await fs.writeFile(out+"/"+scene+".json",JSON.stringify({...data,errors,missing},null,2));
   assert.equal(errors.length,0,errors.join("; "));
   assert.equal(data.css.failed,0);
   assert.ok(data.css.managed>0,"CSS not controlled");
   assert.ok(data.trace.some(e=>e.event==="render boundary"),"no browser render boundary");
   assert.ok(data.trace.some(e=>e.event==="media playing"||e.event==="audio scheduled"),"no audio confirmation");
   assert.ok(data.trace.some(e=>e.event==="sprite frame"),"no rendered action frame");
   const samples=data.trace.filter(e=>e.event==="media playing").map(e=>({file:e.url,delayMs:Math.round(e.delayMs),tick:e.tick}));
   if(scene==="placa"){
    const g=data.trace.find(e=>e.event==="golpe"),t=data.trace.find(e=>e.event==="primer carácter");
    assert.ok(g&&t&&t.tick-g.tick>=70,"premature text");
    const hit=data.trace.find(e=>e.event==="impacto");
    assert.ok(hit,"missing impact");
    const media=data.trace.find(e=>e.event==="media request"&&e.url.includes("deskslam"));
    assert.ok(media&&media.tick===hit.tick,"desk impact and sound not same logical tick");
   }
   results.push({scene,ok:true,css:data.css,samples,errors,missing});
  }catch(e){
   await page.screenshot({path:out+"/"+scene+"-failure.png",fullPage:true}).catch(()=>{});
   results.push({scene,ok:false,error:String(e),errors,missing});
  }finally{await page.close();}
 }
 // Full mini trial: actual browser controls, real case, wrong and correct choices,
 // pressure, hidden statement, tutorial warning, penalty and successful contradiction.
 {
  const page=await browser.newPage({viewport:{width:1000,height:960}}),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  const wait=(fn,arg)=>page.waitForFunction(fn,arg,{timeout:25000});
  async function until(predicate,limit=100){
   for(let i=0;i<limit;i++){
    await wait(()=>!busy&&recordPhase==="closed"&&!evAcquire&&(mode==="dialog"||mode==="choice"||mode==="cross"||mode==="gameover"||!playingScene));
    if(await page.evaluate(predicate))return;
    const m=await page.evaluate(()=>mode);
    if(m!=="dialog")throw Error("Unexpected mode "+m);
    // The HUD is rebuilt while a line enters; dispatch the current real UI button atomically.
    await page.evaluate(()=>{if(mode==="dialog"&&!busy&&recordPhase==="closed"&&!evAcquire)document.querySelector("#controls button.adv")?.click();});
    await page.waitForTimeout(80);
   }
   throw Error("Dialogue limit");
  }
  async function ready(){
   for(let i=0;i<30;i++){
    await wait(()=>mode==="cross"&&!busy&&recordPhase==="closed");
    if(await page.evaluate(()=>crossReady()))return;
    if(await page.evaluate(()=>crossPhase==="writing")){await page.evaluate(()=>{if(crossPhase==="writing"&&!busy)document.getElementById("crossAdvance")?.click();});await page.waitForTimeout(80);}
    else await wait(()=>crossReady()||crossPhase==="writing");
   }
   throw Error("Statement not ready");
  }
  async function present(id){
   await page.locator("#controls button").filter({hasText:"Presentar"}).click();
   await wait(()=>recordPhase==="open");
   const index=await page.evaluate(id=>EVIDENCE.findIndex(e=>e.id===id),id);
   assert.ok(index>=0);
   for(let i=0;i<20;i++){
    if(await page.locator('#mbox .rcell[data-i="'+index+'"]').count())break;
    await page.locator('#mbox .rarrow[data-d="1"]').click();await wait(()=>recordPhase==="open");
   }
   await page.locator('#mbox .rcell[data-i="'+index+'"]').click();await wait(()=>recordPhase==="open");
   await page.locator("#mact").click();
   await wait(()=>recordPhase==="closed");
  }
  try{
   await page.goto(base+"/prueba-escenas.html?escena=minijuicio",{waitUntil:"load"});
   assert.equal(await page.locator("#scenePick").inputValue(),"minijuicio");
   await page.locator("#scenePlay").click();
   await wait(()=>playingScene);
   await until(()=>mode==="choice");
   await page.locator("#controls button.opt").nth(0).click();
   await until(()=>mode==="choice");
   await page.locator("#controls button.opt").nth(2).click();
   await until(()=>mode==="cross");
   await ready();
   // First invalid presentation is free; second costs credibility.
   const health=await page.evaluate(()=>G.health);
   await present("autopsia");await until(()=>mode==="cross");await ready();
   assert.equal(await page.evaluate(()=>G.health),health);
   await present("autopsia");await until(()=>mode==="cross");await ready();
   assert.equal(await page.evaluate(()=>G.health),health-1);
   // Navigate to the third statement and press to reveal c2.
   for(let i=0;i<2;i++){await page.locator("#controls button.nav.next").click();await ready();}
   assert.equal(await page.evaluate(()=>X.list[X.idx].id),"c");
   await page.locator("#controls button.hold").click();await until(()=>mode==="cross");await ready();
   assert.equal(await page.evaluate(()=>X.list[X.idx].id),"c2");
   const fades=await page.evaluate(()=>ACTA.avTrace.read().filter(e=>e.event.startsWith("cross fade")));
   const last=fades.slice(-5);assert.deepEqual(last.map(e=>e.event),["cross fade out","cross fade black","cross fade swap","cross fade in start","cross fade in complete"]);assert.equal(last[1].tick-last[0].tick,16);assert.equal(last[2].tick-last[1].tick,7);assert.equal(last[4].tick-last[3].tick,16);
   const readyEvents=await page.evaluate(()=>ACTA.avTrace.read().filter(e=>e.event==="cross return ready"));assert.equal(readyEvents.at(-1).tick-last[4].tick,15);
   await page.screenshot({path:out+"/minijuicio-cross.png",fullPage:true});
   await present("autopsia");
   await until(()=>!playingScene,180);
   assert.match(await page.locator("#sceneStatus").textContent(),/Minijuicio completado/);
   assert.equal(await page.evaluate(()=>SCRIPT===CASOS.caso1.SCRIPT),true);
   const data=await page.evaluate(()=>({strikes:ACTA.avTrace.read().filter(e=>e.event==="nds instruction"&&e.opcode===6).length,finished:!playingScene}));
   assert.equal(data.strikes,6);assert.equal(errors.length,0,errors.join("; "));
   results.push({scene:"minijuicio",ok:true,...data,errors});
  }catch(e){await page.screenshot({path:out+"/minijuicio-failure.png",fullPage:true}).catch(()=>{});results.push({scene:"minijuicio",ok:false,error:String(e),errors});}finally{await page.close();}
 }
 // Evidence checkpoints run the real handler with actual browser assets.
 for(const [scene,route,loss] of [["protesto","correct",null],["prueba-incorrecta","wrong",1],["prueba-tutorial","tutorial",0]]){
  const page=await browser.newPage({viewport:{width:1000,height:960}}),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  try{
   await page.goto(base+"/prueba-escenas.html?escena="+scene+"&ritmo=nds",{waitUntil:"load"});
   await page.locator("#scenePlay").click();
   await page.waitForFunction(r=>ACTA.avTrace.read().some(e=>e.event==="presentation "+r),route,{timeout:25000});
   if(route!=="tutorial"){
    await page.waitForFunction(()=>ACTA.avTrace.read().some(e=>e.event==="primer carácter"),{},{timeout:25000});
    const trace=await page.evaluate(()=>ACTA.avTrace.read());
    const tick=e=>trace.find(x=>x.event===e)?.tick;
    assert.equal(tick("interruption presentation-pulse")-tick("interruption bubble"),10);
    assert.equal(tick("interruption handoff")-tick("interruption bubble"),56);
   }
   if(loss!==null){
    for(let i=0;i<100;i++){
     if(await page.evaluate(()=>mode==="cross"))break;
     await page.waitForFunction(()=>!busy&&(mode==="dialog"||mode==="cross"),{},{timeout:25000});
     await page.evaluate(()=>{if(mode==="dialog"&&!busy){if(typing)typeText.finish();else if(typeText.pending)typeText.pending();else advance();}});
     await page.waitForTimeout(80);
    }
    await page.waitForFunction(()=>mode==="cross",{},{timeout:25000});
    const state=await page.evaluate(()=>({id:X.list[X.idx].id,health:G.health,max:MAXH,penalties:ACTA.avTrace.read().filter(e=>e.event==="presentation penalty").length}));
    assert.equal(state.id,"a");assert.equal(state.health,state.max-loss);assert.equal(state.penalties,loss);
   }
   assert.equal(errors.length,0,errors.join("; "));
   await page.screenshot({path:out+"/"+scene+"-arm9.png",fullPage:true});
   results.push({scene:scene+"-arm9",ok:true,errors});
  }catch(e){results.push({scene:scene+"-arm9",ok:false,error:String(e),errors});}finally{await page.close();}
 }
 // Record laboratory: actual DOM and real case-two inventory.
 {
  const page=await browser.newPage({viewport:{width:1000,height:960}}),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  const ready=()=>page.waitForFunction(()=>recordPhase==="open",{},{timeout:20000});
  try{
   await page.goto(base+"/prueba-escenas.html?escena=expediente",{waitUntil:"load"});
   await page.locator("#scenePlay").click();await ready();
   assert.ok(await page.evaluate(()=>EVIDENCE.length>8));
   const art=await page.evaluate(async()=>{
    await document.fonts.ready;
    const box=$("mbox"),cell=box.querySelector(".rcell.sel"),button=$("mact");
    const bg=getComputedStyle(box).backgroundImage,buttonBg=getComputedStyle(button).backgroundImage;
    const imageLoaded=async css=>{const src=css.match(/^url\(["']?(.*?)["']?\)$/)?.[1];if(!src)return false;const im=new Image();im.src=src;try{await im.decode();return im.naturalWidth>0;}catch{return false;}};
    return {grid:box.dataset.recordView,bg,buttonBg,gridLoaded:await imageLoaded(bg),buttonLoaded:await imageLoaded(buttonBg),font:getComputedStyle(button).fontFamily,slots:box.querySelectorAll(".rcell").length,cursor:getComputedStyle(cell,"::after").backgroundImage,ratio:box.clientWidth/box.clientHeight};
   });
   assert.equal(art.grid,"grid");assert.equal(art.slots,8);assert.ok(art.gridLoaded&&art.buttonLoaded);assert.match(art.bg,/fondo-inventario\.png/);assert.match(art.buttonBg,/boton-presentar-normal\.png/);assert.match(art.font,/Igiari/);assert.match(art.cursor,/cursor-0[0-7]\.png/);assert.ok(Math.abs(art.ratio-4/3)<.02);
   await page.screenshot({path:out+"/expediente-inventario.png",fullPage:true});
   await page.locator('#mbox .rarrow[data-d="1"]').click();await ready();
   assert.equal(await page.evaluate(()=>REC.sel),8);
   assert.equal(await page.locator(".recordGhost").count(),0);
   const trace=await page.evaluate(()=>ACTA.avTrace.read().filter(e=>e.event.startsWith("record ")));
   const change=trace.findIndex(e=>e.event==="record changing");assert.equal(trace[change+1].tick-trace[change].tick,16);
   await page.locator('#mbox .tabs button[data-t="perfiles"]').click();await ready();
   await page.locator('#mbox .rcell[data-i="1"]').click();
   await page.locator('#mbox .tabs button[data-t="pruebas"]').click();await ready();
   assert.equal(await page.evaluate(()=>REC.sel),8);
   await page.locator("#mclose").click();await page.waitForFunction(()=>recordPhase==="closed",{},{timeout:20000});
   assert.equal(await page.evaluate(()=>X.list[X.idx].id),"c");
   await page.locator("#recBtn").click();await ready();assert.equal(await page.evaluate(()=>REC.sel),8);
   // Hold Enter across the opening of a detail; a repeated key must not present.
   await page.keyboard.down("Enter");await ready();await page.keyboard.down("Enter");await page.keyboard.up("Enter");
   assert.equal(await page.evaluate(()=>REC.view),"det");assert.equal(await page.evaluate(()=>recordPhase),"open");
   assert.match(await page.evaluate(()=>getComputedStyle($("mbox")).backgroundImage),/fondo-ficha\.png/);
   await page.screenshot({path:out+"/expediente-ficha.png",fullPage:true});
   assert.equal(await page.evaluate(()=>ACTA.avTrace.read().filter(e=>e.event==="record confirm").length),0);
   await page.keyboard.press("Escape");await ready();
   // Inspect a real image without altering selection or triggering presentation.
   const detailIndex=await page.evaluate(()=>EVIDENCE.findIndex(x=>x.ver));assert.ok(detailIndex>=0);
   await page.evaluate(i=>recordSelect(i),detailIndex);await ready();
   if(await page.evaluate(()=>REC.view==="grid")){await page.locator('#mbox .rcell[data-i="'+detailIndex+'"]').click();await ready();}
   await page.locator("#mver").click();await page.waitForFunction(()=>!!recordInspection);
   await page.keyboard.press("p");assert.equal(await page.evaluate(()=>recordPhase),"open");
   await page.keyboard.press("Escape");assert.equal(await page.evaluate(()=>recordInspection),null);
   await page.keyboard.press("Escape");await ready();
   const autoIndex=await page.evaluate(()=>EVIDENCE.findIndex(x=>x.id==="autopsia"));
   for(let n=0;n<10&&await page.evaluate(i=>Math.floor(REC.sel/8)!==Math.floor(i/8),autoIndex);n++){
    await page.locator('#mbox .rarrow[data-d="1"]').click();await ready();
   }
   const i=await page.evaluate(()=>EVIDENCE.findIndex(x=>x.id==="autopsia"));assert.ok(i>=0&&i<8);
   await page.locator('#mbox .rcell[data-i="'+i+'"]').click();await ready();
   await page.locator("#mact").click();await page.waitForFunction(()=>ACTA.avTrace.read().some(e=>e.event==="presentation correct"),{},{timeout:25000});
   assert.equal(await page.evaluate(()=>ACTA.avTrace.read().filter(e=>e.event==="record confirm").length),1);
   assert.equal(errors.length,0,errors.join("; "));results.push({scene:"record-arm9",ok:true,errors});
  }catch(e){await page.screenshot({path:out+"/record-failure.png",fullPage:true}).catch(()=>{});results.push({scene:"record-arm9",ok:false,error:String(e),errors});}finally{await page.close();}
 }
 // Playable opening scene: use the real case script and player-facing selector.
 {
  const page=await browser.newPage({viewport:{width:1000,height:960}}),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  try{
   await page.goto(base+"/prueba-escenas.html?escena=mazo",{waitUntil:"load"});
   assert.equal(await page.locator("#scenePick").inputValue(),"mazo");
   await page.locator("#scenePlay").click();
   await page.waitForFunction(()=>ACTA.avTrace.read().some(e=>e.event==="nds instruction"&&e.opcode===6),{},{timeout:20000});
   await page.waitForFunction(()=>document.getElementById("text").textContent.includes("Se abre la audiencia"),{},{timeout:20000});
   const data=await page.evaluate(()=>({strikes:ACTA.avTrace.read().filter(e=>e.event==="nds instruction"&&e.opcode===6).length,text:document.getElementById("text").textContent}));
   assert.equal(data.strikes,3);assert.equal(errors.length,0,errors.join("; "));
   await page.screenshot({path:out+"/mazo-playable.png",fullPage:true});
   results.push({scene:"mazo-playable",ok:true,...data,errors});
  }catch(e){results.push({scene:"mazo-playable",ok:false,error:String(e),errors});}finally{await page.close();}
 }
 // Actual browser DOM + real logical clock; deterministic manual ticks,
 // not a measurement of physical audio or LCD timing.
 {
  const page=await browser.newPage({viewport:{width:1000,height:960}}),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  try{
   await page.goto(base+"/prueba-escenas.html?escena=placa",{waitUntil:"load"});
   await page.locator("#scenePlay").click();
   await page.waitForFunction(()=>document.getElementById("title").style.display==="none",{},{timeout:20000});
   const data=await page.evaluate(()=>{
    resetGame();ACTA.avTrace.start();const clock=ACTA.gameClock;clock.pause(false);
    let complete=0;const start=clock.frame();runDirectedScene(gavelSequence(),()=>complete++);
    const opened=$("gavel").style.display==="flex"&&busy;
    clock.stepTicks(77);const held=$("gavel").style.display==="flex"&&complete===0;
    clock.stepTicks(1);const closed=$("gavel").style.display==="none"&&complete===1&&!busy;
    const strikes=ACTA.avTrace.read().filter(e=>e.event==="nds instruction"&&e.opcode===6).map(e=>e.tick-start);
    runDirectedScene(gavelSequence(),()=>complete++);clock.stepTicks(14);sceneDirector.cancel();clock.stepTicks(80);
    return {opened,held,closed,strikes,complete,cancelled:$("gavel").style.display==="none"&&!busy};
   });
   assert.deepEqual(data,{opened:true,held:true,closed:true,strikes:[14,32,50],complete:1,cancelled:true});
   assert.equal(errors.length,0,errors.join("; "));
   await fs.writeFile(out+"/nds-gavel.json",JSON.stringify(data,null,2));results.push({scene:"nds-gavel",ok:true,...data,errors});
  }catch(e){results.push({scene:"nds-gavel",ok:false,error:String(e),errors});}finally{await page.close();}
 }
}finally{await browser.close();await fs.writeFile(out+"/summary.json",JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));}
if(results.some(r=>!r.ok))process.exitCode=1;
