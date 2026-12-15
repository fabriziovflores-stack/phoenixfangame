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
