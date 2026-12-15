/* Actual interruption controller, actual logical clock, simulated DOM. */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8"),engine=read("js/engine.js");
const cut=(a,b)=>{const i=engine.indexOf(a),j=engine.indexOf(b,i+1);if(i<0||j<0)throw Error(a);return engine.slice(i,j);};
const run=new Function("assert",`
const ACTA={};const globalThis={ACTA};
`+read("js/acta/frame-clock.js")+"\n"+read("js/acta/nds-script.js")+`
const nodes={};const $=id=>nodes[id]??(nodes[id]={style:{},dataset:{},classList:{remove(){},add(){}}});
let ritmoNDS=true,busy=false,CAJA_ESPERA=false,TRAS_BURBUJA=false,curTrack="interrogatorio",MUS_VUELVE=null,events=[],done=0;
const marcaRitmo=e=>events.push([e,gameTime.frame()]),resetCrossHUD=()=>{},bubbleSVG=k=>k,MUSICA_TENSA=[],music=k=>{curTrack=k;},vozJusto=()=>false,SFX={hold(){},objection(){}},flash=()=>{},shake=()=>{};
`+cut("let interruptionController=null","/* tras un") +cut("function subeCuadro(","/* letrero de lugar")+`
const step=n=>gameTime.stepTicks(n);
showBubble("momento",()=>done++,"ines",false,true);assert.equal($("bubble").style.display,"flex");assert.equal(busy,true);
step(56);assert.equal(done,0);assert.equal($("bubble").style.display,"flex");
gameTime.pause();step(20);assert.equal(done,0);gameTime.pause(false);step(1);
assert.equal(done,1);assert.equal($("bubble").style.display,"none");assert.equal(TRAS_BURBUJA,true);assert.equal(curTrack,"interrogatorio");
const start=gameTime.frame(),positions=[];ACTA.ndsScript.slideTextbox(gameTime,p=>positions.push(p),()=>done++);step(20);assert.equal(done,1);assert.equal(positions.at(-1),1);step(1);assert.equal(done,2);assert.deepEqual(positions,[81,...Array.from({length:21},(_,i)=>Math.max(0,81-4*(i+1)))]);
subeCuadro(()=>done++);step(20);assert.equal(done,2);step(1);assert.equal(done,3);assert.equal($("box").style.translate,"");
showBubble("objecion",()=>done++,"ines",false);step(60);assert.equal(done,3);assert.equal(curTrack,null);assert.equal(MUS_VUELVE,"interrogatorio");step(4);assert.equal(done,4);
showBubble("momento",()=>done+=100,"ines",false,true);step(30);cancelInterruption();step(100);assert.equal(done,4);
subeCuadro(()=>done+=100);step(10);cancelInterruption();step(100);assert.equal(done,4);assert.equal($("box").style.translate,"");assert.equal(gameTime.stats().pending,0);
const closing=[];ACTA.ndsScript.slideTextbox(gameTime,p=>closing.push(p),()=>done++,"out");step(21);assert.equal(done,5);assert.deepEqual(closing,[0,...Array.from({length:21},(_,i)=>Math.min(81,4*(i+1)))]);
const modes=[];for(const n of [2,3])ACTA.ndsScript.dispatch({opcode:0x1c,args:[n]},{textboxSlide:v=>modes.push(v)});assert.deepEqual(modes,[true,false]);
const startPresent=gameTime.frame();showBubble("objecion",()=>done++,"ines",false,false,true);
step(9);assert.equal(done,5);step(1);assert.ok(events.some(e=>e[0]==="interruption presentation-pulse"&&e[1]===startPresent+10));
step(45);assert.equal(done,5);step(1);assert.equal(done,6);assert.equal($("bubble").style.display,"none");
let penalties=0;ACTA.ndsScript.dispatch({opcode:0x2b,args:[]},{penalty:()=>penalties++});assert.equal(penalties,1);
return {pressure:57,slide:21,objection:64,presentation:56,cancelled:true};
`);console.log("PASS interruption and textbox lifecycle",run(assert));
