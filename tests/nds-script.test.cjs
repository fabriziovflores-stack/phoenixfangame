const fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const A={};const ctx=vm.createContext({ACTA:A,console,Uint8Array,DataView});for(const f of ["frame-clock.js","nds-script.js"])vm.runInContext(fs.readFileSync(path.join(__dirname,"../js/acta",f),"utf8"),ctx);
function check(A){
 const c=A.createFrameClock(),vm=A.ndsScript,events=[],results=[];let result;
 const ok=(x,s)=>{if(!x)throw Error(s);results.push(s);};
 const words=[0x1e,2,7,8,0x0c,70,0x1c,0,0x1e,2,9,8,0x0b,3],bytes=vm.encode(words);
 const decoded=vm.decode(bytes);
 ok(decoded.map(x=>x.offset).join()==="0,8,12,16,24","LE16 instruction widths");
 const handlers={person:p=>events.push(["person",p.talk,p.idle,c.frame()]),textbox:v=>events.push(["textbox",v,c.frame()]),speed:n=>events.push(["speed",n,c.frame()])};
 vm.run(c,bytes,handlers,r=>result=r);
 ok(JSON.stringify(events)==='[["person",7,8,0]]',"person executes before wait");
 c.stepTicks(69);ok(events.length===1,"wait blocks at tick 69");
 c.stepTicks(1);ok(JSON.stringify(events)==='[["person",7,8,0],["textbox",true,70],["person",9,8,70],["speed",3,70]]',"resume at tick 70 with correct command order");
 ok(result.status==="completed"&&result.speed===3,"speed state");
 let n=0;const gate=vm.slamGate(c,()=>n++);c.stepTicks(10);gate.cancel();c.stepTicks(100);ok(n===0&&!c.stats().pending,"cancelled gate leaves no callback");
 vm.slamGate(c,()=>n++);c.pause();c.stepTicks(100);ok(n===0,"gate freezes while paused");c.pause(false);c.stepTicks(70);ok(n===1,"gate resumes");
 for(const bad of [vm.encode([0x1e,2]),vm.encode([0x99]),new Uint8Array([0x0c])]){let caught=false;try{vm.decode(bad);}catch(e){caught=true;}ok(caught,"reject malformed or unknown input");}
 let p;vm.run(c,vm.encode([0x1e,0xa002,7,8]),{person:x=>p=x});ok(p.id===2&&p.flip&&p.placement===2,"packed person flags");
 return results;
}
console.log(check(A).map(s=>"PASS "+s).join("\n"));
