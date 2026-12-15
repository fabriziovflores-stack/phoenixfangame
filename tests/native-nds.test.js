/* node tests/native-nds.test.js — synthetic fixtures, no commercial ROM */
const assert=require("node:assert/strict");
require("../native-nds/nds-tools.js");
const api=globalThis.ACTANDS;
const put16=(a,o,v)=>new DataView(a.buffer).setUint16(o,v,true),put32=(a,o,v)=>new DataView(a.buffer).setUint32(o,v,true);
const put=(a,o,s)=>a.set(Array.from(s,c=>c.charCodeAt(0)),o);
for(const kind of [0x10,0x11]){
  for(const a of [Uint8Array.from([1,2,3,4,5,1,2,3,4,5]),Uint8Array.from({length:1000},(_,i)=>i%7),Uint8Array.from({length:70000},()=>65),Uint8Array.from({length:513},(_,i)=>(i*37+i*i)%256)]){
    assert.deepEqual(api.decompress(api.compress(a,kind)),a);
  }
  const text="JUSTO VALDIVIA",replacement="ACTA CERO     ",words=api.encode(text);
  const raw=new Uint8Array(8+words.length*2+2);put32(raw,0,1);put32(raw,4,8);words.forEach((v,i)=>put16(raw,8+2*i,v));put16(raw,raw.length-2,2);
  const packed=api.compress(raw,kind),rom=new Uint8Array(0x2000);put(rom,0,"TEST ROM");put(rom,12,"AGYX");
  put32(rom,0x40,0x200);put32(rom,0x44,0x40);put32(rom,0x48,0x240);put32(rom,0x4c,8);
  put32(rom,0x200,8);put16(rom,0x204,0);put16(rom,0x206,1);
  const name="mes_all.bin";rom[0x208]=name.length;put(rom,0x209,name);
  put32(rom,0x240,0x400);put32(rom,0x244,0x600);put32(rom,0x400,1);put32(rom,0x404,12);put32(rom,0x408,256);rom.set(packed,0x40c);
  const before=rom.slice(),info=api.inspect(rom);assert.equal(info.archives[0].path,name);
  const script=api.scriptData(rom,info,0,0);assert.deepEqual(api.findText(script.data,script.start,text),[8]);
  assert.equal(api.candidates(script.data,script.start)[0].text,text);
  const p=api.patch(rom,0,0,8,text,replacement);
  assert.deepEqual(rom,before);assert.deepEqual(api.findText(api.scriptData(p.rom,api.inspect(p.rom),0,0).data,8,replacement),[8]);
  assert.deepEqual(p.rom.slice(0,0x40c),before.slice(0,0x40c));assert.deepEqual(p.rom.slice(0x50c),before.slice(0x50c));
  assert.throws(()=>api.patch(rom,0,0,8,text,"x"));assert.throws(()=>api.patch(rom,0,0,10,text,replacement));
}
console.log("OK: LZ10/LZ11 roundtrips, NitroFS, mes_all, text encoding, patch isolation, original unchanged and invalid offsets rejected.");

/* Force expansion for both compression formats, including a sibling script. */
for(const kind of [0x10,0x11])for(const padding of [false,true]){
  const originalText="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",newText="ABCDEFGHIJKLMNOPQRSTUVWXYZ012345";
  const raw=new Uint8Array(8+originalText.length*2+2);put32(raw,0,1);put32(raw,4,8);
  api.encode(originalText).forEach((v,i)=>put16(raw,8+2*i,v));put16(raw,raw.length-2,2);
  const packed=api.compress(raw,kind),sibling=api.compress(Uint8Array.from([1,2,3,4,5,6,7,8]),kind);
  const rom=new Uint8Array(padding?0x10000:0x2000);
  put(rom,0,"TEST ROM");put(rom,12,"AGYX");put32(rom,0x40,0x200);put32(rom,0x44,0x40);put32(rom,0x48,0x240);put32(rom,0x4c,16);
  put32(rom,0x200,8);put16(rom,0x204,0);put16(rom,0x206,1);
  let pos=0x208;for(const name of ["mes_all.bin","other.bin"]){rom[pos++]=name.length;put(rom,pos,name);pos+=name.length;}
  const start=0x400,end=start+20+packed.length+sibling.length;put32(rom,0x240,start);put32(rom,0x244,end);
  put32(rom,0x248,0x800);put32(rom,0x24c,0x810);rom.fill(0x77,0x800,0x810);
  put32(rom,start,2);put32(rom,start+4,20);put32(rom,start+8,packed.length);put32(rom,start+12,20+packed.length);put32(rom,start+16,sibling.length);
  rom.set(packed,start+20);rom.set(sibling,start+20+packed.length);
  put32(rom,0x80,0x1000);if(padding)rom.fill(255,0x1000);
  const before=rom.slice(),p=api.patch(rom,0,0,8,originalText,newText),info=api.inspect(p.rom);
  assert.deepEqual(rom,before);assert.equal(p.archiveGrowth>0,true);
  const f=info.archives[0],a=p.rom.subarray(f.start,f.end),e=api.archive(a);
  assert.equal(f.start,padding?0x1000:0x2000);
  assert.deepEqual(a.slice(e[1].offset,e[1].offset+e[1].size),sibling);
  assert.deepEqual(p.rom.slice(0x800,0x810),before.slice(0x800,0x810));
  assert.deepEqual(p.rom.slice(0x400,end),before.slice(0x400,end));
  assert.deepEqual(api.findText(api.scriptData(p.rom,info,0,0).data,8,newText),[8]);
  const header=p.rom.subarray(0,0x15e);let crc=0xffff;for(const b of header){crc^=b;for(let bit=0;bit<8;bit++)crc=(crc&1)?(crc>>>1)^0xa001:crc>>>1;}
  assert.equal(new DataView(p.rom.buffer).getUint16(0x15e,true),crc);
  assert.equal(padding?p.rom.length===rom.length:p.rom.length>rom.length,true);
}
console.log("OK: forced archive expansion, FAT relocation, padding reuse, header CRC, unaffected scripts and files.");
