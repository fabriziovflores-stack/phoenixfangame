const assert=require("node:assert/strict"),fs=require("node:fs"),crypto=require("node:crypto");
const api=require("../js/acta/nds-script-format.js");
function fixture(words,table=[8]){
 const b=new Uint8Array(4+4*table.length+words.length*2),v=new DataView(b.buffer);
 v.setUint32(0,table.length,true);table.forEach((x,i)=>v.setUint32(4+4*i,x,true));words.forEach((x,i)=>v.setUint16(4+4*table.length+2*i,x,true));return b;
}
const a=api.inspect(fixture([0,0x1a,2,1,10,190,0x0c,30,0x0b,255,0x92,0x0d]));
assert.equal(a.sections,1);assert.deepEqual(a.cameraWait,[30]);assert.equal(a.speed[255],1);assert.equal(a.glyphs,1);
const b=api.inspect(fixture([0,0x36,1,0x0c,30,0x0d],[12,2]));
assert.equal(b.sections,1);assert.deepEqual(b.far,[{index:1,section:0,offset:2,target:14}]);
assert.throws(()=>api.inspect(fixture([0,0x36,1,0x0c,30,0x0d],[12,4]))); // target into operand
assert.throws(()=>api.inspect(fixture([0,0x1e,2,0x0d])));
assert.throws(()=>api.inspect(fixture([0,0x2c,129,0x0d])));
assert.throws(()=>api.inspect(fixture([0,0x0c,30])));
console.log("PASS synthetic header, raw glyphs, camera, speed sentinel, far target, malformed inputs");
if(process.argv[2]){
 const bytes=fs.readFileSync(process.argv[2]);assert.equal(crypto.createHash("sha256").update(bytes).digest("hex"),"d5738bcaf798a1e5f7a00be9d19510753f8832589760c9eda09a25c83e67161c");
 const r=api.inspect(bytes);assert.equal(r.tableEntries,116);assert.equal(r.sections,114);assert.equal(r.far.length,2);assert.equal(r.commands,7195);assert.equal(r.glyphs,36633);assert.equal(r.distinctOpcodes,55);assert.equal(r.slams.length,15);assert.equal(r.cameraWait.length,50);assert.ok(r.cameraWait.every(x=>x===30));
 console.log("PASS exact original script",JSON.stringify({sections:r.sections,far:r.far,commands:r.commands,glyphs:r.glyphs,distinctOpcodes:r.distinctOpcodes,slams:r.slams.length,camera:r.cameraWait.length}));
}
