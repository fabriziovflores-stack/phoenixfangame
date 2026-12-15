/* node tests/nds-autonomous.test.js */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
new Function(read("js/acta/core.js")+"\n"+read("casos/caso1.js")+"\n"+read("js/nds-native/vm.js"))();
const V=ACTANDSVM,c=ACTA.cases.caso1,def=c.CROSS.t1,p=V.compile(def,c.CHARS,{},c.WRONG),program=V.parse(p.binary);
assert.equal(program.special,0);assert.equal(program.count,Object.keys(p.routes).length);
let pages=0,cues=0,end=0,sounds=0,colors=new Set(),txt="";
const h={clear(){},glyph(ch,color){txt+=ch;colors.add(color);},newline(){},talking(){},blip(){cues++;},name(){},person(){},background(){},music(){},sound(){sounds++;},shake(){},animation(){},evidence(){},box(){},page(){pages++;},end(){end++;}};
for(const [key,i] of Object.entries(p.routes)){
  assert.equal(V.inspectSection(program.sections[i]).unsupported,undefined);
  const vm=new V.VM(program,h);vm.start(i);let n=0;
  while(vm.state!=="end"&&n++<30000){if(vm.state==="page")vm.advance();else vm.step();}
  assert.equal(vm.state,"end",key);
}
assert.equal(end,program.count);assert.ok(pages>20&&cues>100&&sounds>0&&colors.has(1)&&colors.has(3));
assert.ok(txt.includes("La autopsia.")&&txt.includes("Con la placa"));
const b=V.pack([[11,3,0x8a,12,5,0x8b,2,13]]),vm=new V.VM(V.parse(b),h);vm.start();const before=txt.length;vm.step();vm.step();assert.equal(txt.length,before);vm.step();assert.equal(txt.length,before+1);vm.advance();assert.equal(vm.state,"page");vm.advance();vm.step();assert.equal(vm.state,"end");
console.log("OK: native section packing, verified opcode lengths, all T1 dialogue routes, frame countdown, pause, skip and page input.");
