/* node tests/pywright-core.test.js */
const fs=require("node:fs"),path=require("node:path");
const src=fs.readFileSync(path.join(__dirname,"../js/acta/pywright-core.js"),"utf8");
new Function(src+`
const assert=(x,m)=>{if(!x)throw Error(m);};
let cb,id=0,order=[];
const w=new PWJS.World({request:f=>{cb=f;return ++id;},cancel:()=>{cb=null;}});
w.add("text",()=>{order.push("text");w.remove("text");},20);
w.add("action",()=>{order.push("action");w.remove("action");},10);
cb(16);assert(order.join()==="action,text"&&!w.all.size,"update order");
let i=0,seen=[],resume,done=0;
const flow=new PWJS.Script({read:()=>["music","text","next"][i++],dispatch:(line,next)=>{seen.push(line);if(line==="text")resume=next;else next();},finish:()=>done++}).start();
assert(seen.join()==="music,text","block");resume();resume();assert(seen.join()==="music,text,next"&&done===1,"resume once");
let j=0;const f=new PWJS.Script({read:()=>++j,dispatch:(l,n)=>resume=n}).start();f.cancel();resume();assert(j===1,"cancel");
let created=0;class MockAudio{constructor(){created++;}addEventListener(){}removeEventListener(){}play(){this.paused=false;return Promise.resolve();}pause(){this.paused=true;}}
const cache=new PWJS.SoundCache(()=>new MockAudio());const a=cache.prepare("x");cache.play("x");cache.play("x");assert(created===1&&!a.paused,"cache");cache.stopAll();assert(a.paused,"stop");
`)();
console.log("OK: orden de actualización, guion bloqueante, continuación única, cancelación y caché.");
