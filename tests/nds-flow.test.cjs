/* node tests/nds-flow.test.cjs [original-script.bin] */
const assert=require("node:assert/strict"),fs=require("node:fs"),crypto=require("node:crypto");
const F=require("../js/acta/nds-flow.js"),format=require("../js/acta/nds-script-format.js");
function fixture(sections,far=[]){
 const n=sections.length+far.length,header=4+n*4,offsets=[];let end=header;
 for(const s of sections){offsets.push(end);end+=s.length*2;}
 const b=new Uint8Array(end),v=new DataView(b.buffer);v.setUint32(0,n,true);
 offsets.forEach((o,i)=>v.setUint32(4+i*4,o,true));
 far.forEach(([section,offset],i)=>v.setUint32(4+(sections.length+i)*4,section*65536+offset,true));
 sections.forEach((s,i)=>s.forEach((w,j)=>v.setUint16(offsets[i]+2*j,w,true)));return format.parse(b);
}
function test(){
 const p=fixture([[0,8,129,130,13],[0,10,128,13],[0,15,131,1,21,13],[0,41,2,44,130,13],[0,54,5,13]],[[2,2]]);
 const graph=F.graph(p);assert.equal(graph.edges.length,6);assert.equal(graph.statements.length,1);
 let questioned=[],vm=F.createFlow(p,{questioning:n=>questioned.push(n)});
 const pump=()=>{for(let i=0;i<100&&vm.stats().status==="running";i++)vm.step();assert.notEqual(vm.stats().status,"running");return vm.stats();};
 vm.start();let x=pump();assert.equal(x.status,"choice");assert.equal(vm.resume("choose",2,x.ticket),false);
 x.options[1].section=99;assert.equal(vm.stats().options[1].section,2);assert.equal(vm.resume("choose",0,x.ticket),true);assert.equal(vm.resume("choose",1,x.ticket),false);
 x=pump();assert.equal(x.status,"page");assert.equal(x.section,1);assert.equal(vm.resume("advance",null,x.ticket),true);
 x=pump();assert.equal(x.status,"choice");assert.equal(vm.resume("choose",1,x.ticket),true);
 x=pump();assert.equal(x.status,"halt");assert.equal(x.section,2);assert.equal(x.press.flag,1);
 assert.equal(vm.resume("press",null,x.ticket),true);x=pump();assert.equal(x.status,"halt");assert.equal(x.section,2);assert.deepEqual(questioned,[2]);
 vm.start(4);x=pump();assert.equal(x.status,"halt");assert.equal(x.section,2);assert.equal(vm.resume("section",99,x.ticket),false);
 vm.cancel();assert.equal(vm.resume("press",null,x.ticket),false);
 const w=F.createFlow(fixture([[0,12,30,13]]));w.start();w.step();w.step();let z=w.stats();assert.equal(z.status,"wait");assert.equal(w.resume("elapsed",29,z.ticket),false);assert.equal(w.resume("elapsed",30,z.ticket),true);w.step();assert.equal(w.stats().status,"complete");
 const unknown=F.createFlow(fixture([[0,0x27,30,1,13]]));unknown.start();unknown.step();unknown.step();assert.equal(unknown.stats().status,"error");
 let current=true,picks=[];const route=F.input(["A","B"],()=>current,v=>picks.push(v));assert.equal(route.pick(-1),false);assert.equal(route.pick(1),true);assert.equal(route.pick(0),false);assert.deepEqual(picks,["B"]);
 const stale=F.input(["A"],()=>current,v=>picks.push(v));current=false;assert.equal(stale.pick(0),false);
 const owner={};let active=owner,calls=0;const cb=F.guarded(owner,()=>active,()=>calls++);assert.equal(cb(),true);assert.equal(cb(),false);const old=F.guarded(owner,()=>active,()=>calls++);active={};assert.equal(old(),false);assert.equal(calls,1);
 assert.equal(F.moveIndex(0,3,-1),null);assert.deepEqual(F.moveIndex(2,3,1),{index:0,wrapped:true});assert.deepEqual(F.moveIndex(1,3,-1),{index:0,wrapped:false});
 const list=[{id:"a"},{id:"b"},{id:"c"}];assert.equal(F.returnIndex(list,1),1);assert.equal(F.returnIndex(list,1,undefined,true),2);assert.equal(F.returnIndex(list,2,undefined,true),2);assert.equal(F.returnIndex(list,0,"same",true),0);assert.equal(F.returnIndex(list,2,"next"),0);assert.equal(F.returnIndex(list,1,{statement:"a"}),0);assert.throws(()=>F.returnIndex(list,0,{statement:"missing"}));
 console.log("PASS choice/retry, explicit press, far jump, wait, stale input, navigation and return targets");
}
test();
if(process.argv[2]){
 const b=fs.readFileSync(process.argv[2]);assert.equal(crypto.createHash("sha256").update(b).digest("hex"),"d5738bcaf798a1e5f7a00be9d19510753f8832589760c9eda09a25c83e67161c");
 const p=format.parse(b),g=F.graph(p),count=k=>g.edges.filter(e=>e.kind===k).length;
 assert.equal(count("choice"),22);assert.equal(count("page-jump"),14);assert.equal(count("jump"),22);assert.equal(count("far"),3);assert.equal(count("press"),20);
 const returns={next:0,same:0,far:0};for(const s of g.statements){const rows=p.sections[s.press].rows,j=rows.find(r=>r.op===44),f=rows.find(r=>r.op===54);
 if(j){assert.ok(rows.some(r=>r.op===41&&r.args[0]===2));const d=j.args[0]-128;if(d===s.section+1)returns.next++;else if(d===s.section)returns.same++;else throw Error("Otro destino");}
 else{assert.ok(f);returns.far++;}}
 assert.deepEqual(returns,{next:16,same:3,far:1});console.log("PASS original flow graph",returns);
 // Exercise actual control opcodes with the non-control effects deliberately stubbed.
 const newVm=()=>F.createFlow(p,{glyph(){},effect(){return true},questioning(){}});
 function drive(vm,stop){for(let i=0;i<100000;i++){const x=vm.stats();if(stop(x))return x;if(x.status==="running")vm.step();else if(x.status==="wait")assert.ok(vm.resume("elapsed",x.frames,x.ticket));else if(x.status==="page")assert.ok(vm.resume("advance",null,x.ticket));else throw Error("unexpected "+JSON.stringify(x));}throw Error("budget exhausted");}
 const counts={choice:0,press:0,pageJump:0,jump:0,far:0};
 for(const e of g.edges.filter(e=>e.kind==="choice")){const vm=newVm();vm.start(e.section);const x=drive(vm,x=>x.status==="choice");assert.ok(vm.resume("choose",e.option,x.ticket));const y=drive(vm,x=>x.section!==e.section);assert.equal(y.section,e.to.section);assert.equal(p.sections[y.section].rows[y.index].offset,e.to.offset);counts.choice++;}
 for(const s of g.statements){const vm=newVm();vm.start(s.section);let x=drive(vm,x=>x.status==="halt");assert.ok(vm.resume("press",null,x.ticket));assert.equal(vm.stats().section,s.press);const e=g.edges.find(e=>e.section===s.press&&["jump","far"].includes(e.kind));assert.ok(e);x=drive(vm,x=>x.section!==s.press);assert.equal(x.section,e.to.section);assert.equal(p.sections[x.section].rows[x.index].offset,e.to.offset);counts.press++;}
 for(const e of g.edges.filter(e=>e.kind==="page-jump")){const vm=newVm();vm.start(e.section);const x=drive(vm,x=>x.section!==e.section);assert.equal(x.section,e.to.section);counts.pageJump++;}
 for(const e of g.edges.filter(e=>["jump","far"].includes(e.kind))){const vm=newVm();vm.start(e.section);const x=drive(vm,x=>x.section!==e.section);assert.equal(x.section,e.to.section);assert.equal(p.sections[x.section].rows[x.index].offset,e.to.offset);counts[e.kind]++;}
 assert.deepEqual(counts,{choice:22,press:20,pageJump:14,jump:22,far:3});console.log("PASS original instruction control-only traces",counts);
 assert.deepEqual(g.groups,[{start:38,end:47},{start:63,end:68},{start:80,end:83}]);
 for(const group of g.groups)for(let s=group.start;s<=group.end;s++){
  let v=newVm();v.start(s);let x=drive(v,x=>x.status==="halt");assert.equal(v.resume("previous",null,x.ticket),s>group.start);if(s>group.start)assert.equal(v.stats().section,s-1);
  v=newVm();v.start(s);x=drive(v,x=>x.status==="halt");assert.ok(v.resume("next",null,x.ticket));assert.equal(v.stats().section,s+1);
 }
 console.log("PASS 40 navigation checks on original testimony statements");
}
