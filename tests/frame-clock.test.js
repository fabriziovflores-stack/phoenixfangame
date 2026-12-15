/* Ejecutar: node tests/frame-clock.test.js. Usa el reloj real y las funciones reales de engine.js. */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8"),root={ACTA:{}};
const A=new Function("globalThis","ACTA",read("js/acta/frame-clock.js")+"\nreturn globalThis.ACTA;")(root,root.ACTA);
new Function("ACTA",read("js/acta/nds-script.js"))(A);
const make=()=>A.createFrameClock();
{
 const c=make(),e=[];
 c.setTimeout(()=>{e.push(["impact",c.frame()]);c.setTimeout(()=>e.push(["nested",c.frame()]),0);},c.step*7);
 c.setTimeout(()=>e.push(["text",c.frame()]),c.step*70);
 c.setTimeout(()=>e.push(["letter",c.frame()]),c.step*73);
 c.stepTicks(73);assert.deepEqual(e,[["impact",7],["nested",8],["text",70],["letter",73]]);
}
{
 const c=make(),a=[];let id=c.setInterval(()=>a.push(c.frame()),25,"system");
 c.stepTicks(120);assert.equal(a.length,Math.floor(c.now()/25));c.clearInterval(id);c.stepTicks(30);assert.equal(a.length,80);
}
{
 const c=make(),a=[];let cancelled;
 c.setTimeout(()=>{a.push("first");c.clearTimeout(cancelled);c.clearScope("scene");},c.step);
 cancelled=c.setTimeout(()=>a.push("wrong"),c.step);
 c.setTimeout(()=>a.push("system"),c.step,"system");c.stepTicks();assert.deepEqual(a,["first","system"]);
}
{
 for(const hz of [30,60,120,144]){
  const c=make();c.advance(0);for(let i=1;i<=hz*10;i++)c.advance(i*1000/hz);
  assert.equal(c.frame(),598);assert.equal(c.stats().dropped,0);
 }
}
{
 const c=make();c.advance(0);c.advance(2000);assert.equal(c.frame(),5);assert.ok(c.stats().dropped>100);
 const prev=c.frame();c.pause();c.advance(50000);c.stepTicks(100);assert.equal(c.frame(),prev);
 c.pause(false);c.advance(60000);c.advance(60000+c.step);assert.equal(c.frame(),prev+1);
}
const engine=read("js/engine.js"),cut=(a,b)=>{const i=engine.indexOf(a),j=engine.indexOf(b,i+1);assert.ok(i>=0&&j>i);return engine.slice(i,j);};
{
 const c=make();const result=new Function("gameTime",`
 let seqTimer=null,seqOn=false,seqUntil=0,painted=[],sounds=[],ends=[];
 const paintActaFrame=(w,f)=>{painted.push([f.key,gameTime.frame()]);return true;},SFX={hit(){sounds.push(gameTime.frame());}},renderSprite=()=>ends.push(gameTime.frame());
 `+cut("function stopSeq(","const ULTIMA_POSE=")+`
 playActaClip("ines",{length:gameTime.step*28,loops:1,frames:[{key:"a",duration:gameTime.step*6},{key:"b",duration:gameTime.step*4,sound:"hit"},{key:"c",duration:gameTime.step*18}]});
 gameTime.stepTicks(28);return {painted,sounds,ends,seqOn};
 `)(c);
 assert.deepEqual(result,{painted:[["a",0],["b",6],["c",10]],sounds:[6],ends:[28],seqOn:false});
}
{
 const c=make();let a=[];function frame(){a.push(c.frame());if(a.length<30)c.requestAnimationFrame(frame);}
 c.requestAnimationFrame(frame);c.stepTicks(30);assert.deepEqual(a,Array.from({length:30},(_,i)=>i+1));
}
{
 const c=make();const result=new Function("gameTime","ACTA",`
 let typing=false,tTimer=null,canTalk=true,seqOn=false,cur=null,done=0;
 const location={search:""},el={style:{},innerHTML:"",classList:{add(){},remove(){}},appendChild(){}},$=()=>el,document={createElement:()=>({textContent:""})};
 const partirFrase=()=>null,esc=s=>s,renderSprite=()=>{},setSpeech=()=>{},shake=()=>{},flash=()=>{},anim=()=>{};
 let EV_PEND=null;const SFX={blip(){},type(){}},evidenceCue=()=>{},muestraEvPend=()=>{};
 `+cut("const NDS_HZ=","let G={},")+cut("const CODE_RE=","/* Si una frase")+cut("function typeText(","function esc(")+`
 typeText.vel=35;typeText("A".repeat(100),"",700,()=>done++);gameTime.stepTicks(209);const before=done;gameTime.stepTicks(1);return {before,done,frame:gameTime.frame()};
 `)(c,A);assert.deepEqual(result,{before:0,done:1,frame:210});
}
console.log("OK: reloj NDS real, orden, fase de intervalos, cancelación, 30/60/120/144 Hz, pausa, límites de recuperación, clips, texto sin deriva.");
