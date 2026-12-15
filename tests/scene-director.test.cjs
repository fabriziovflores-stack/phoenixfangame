const fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const A={};const ctx=vm.createContext({ACTA:A,console});for(const f of ["frame-clock.js","scene-director.js"])vm.runInContext(fs.readFileSync(path.join(__dirname,"../js/acta",f),"utf8"),ctx);
function test(A){
const results=[];const assert=(v,msg)=>{if(!v)throw Error(msg);results.push(msg)};
const c=A.createFrameClock(),log=[],a={mark:{parallel:true,run(n,ctx,done){log.push([n.value,c.frame()]);done();}},emit:{parallel:true,run(n,ctx,done){ctx.emit(n.name);done();}},exclusive:{run(n,ctx,done){ctx.defer(s=>log.push(s));ctx.afterFrames(20,done);}}};
const d=A.createSceneDirector(c,a);let status;
d.run([{op:"parallel",branches:[[{op:"waitFrames",frames:3},{op:"mark",value:"A"}],[{op:"waitFrames",frames:5},{op:"mark",value:"B"}]]},{op:"mark",value:"C"}],r=>status=r.status);
c.stepTicks(2);assert(log.length===0,"no early execution");c.stepTicks(3);assert(JSON.stringify(log)==='[["A",3],["B",5],["C",5]]'&&status==="completed","parallel join and exact frames");
d.run([{op:"emit",name:"impact"},{op:"waitEvent",event:"impact"},{op:"mark",value:"D"}]);assert(log.at(-1)[0]==="D","latched event");
d.run([{op:"waitEvent",event:"future",timeoutFrames:3}],r=>status=r.status);c.stepTicks(2);d.emit("future");assert(status==="completed","future event");
d.run([{op:"waitEvent",event:"missing",timeoutFrames:2}],r=>status=r.status);c.stepTicks(2);assert(status==="error"&&!d.stats().running,"event timeout");
d.run([{op:"exclusive"},{op:"mark",value:"never"}],r=>status=r.status);d.cancel();c.stepTicks(30);assert(status==="cancelled"&&log.at(-1)==="cancelled"&&!c.stats().pending,"cancel cleanup and no stale jobs");
let rejected=false;try{d.run([{op:"parallel",branches:[[{op:"exclusive"}]]}]);}catch(e){rejected=true;}assert(rejected,"reject parallel exclusive action");
d.run([{op:"waitFrames",frames:2}],r=>status=r.status);c.pause();c.stepTicks(5);assert(d.stats().running,"pause freezes sequence");c.pause(false);c.stepTicks(2);assert(status==="completed","resume");
d.run([{op:"waitFrames",frames:1}],r=>status=r.status);c.stepTicks(1);assert(status==="completed","reusable after cancellation");return results;
}
console.log(test(A).map(x=>"PASS "+x).join("\n"));
