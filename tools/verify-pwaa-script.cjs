/* Verify the previous analysis against the user's exact original script locally. */
const fs=require("node:fs"),crypto=require("node:crypto"),assert=require("node:assert/strict");
const file=process.argv[2];if(!file)throw Error("Uso: node tools/verify-pwaa-script.cjs script-0.bin");
const data=fs.readFileSync(file),hash=crypto.createHash("sha256").update(data).digest("hex");
assert.equal(data.length,104598);assert.equal(hash,"d5738bcaf798a1e5f7a00be9d19510753f8832589760c9eda09a25c83e67161c","Archivo original distinto");
const checks=[[0x6352,[0x1e,2,7,8]],[0x635a,[0x0c,70]],[0x635e,[0x1c,0]],[0x636e,[0x0b,3]]];
for(const [offset,words] of checks){const actual=words.map((_,i)=>data.readUInt16LE(offset+2*i));assert.deepEqual(actual,words,"Diferencia en 0x"+offset.toString(16));}
const pattern=Buffer.concat(checks.slice(0,3).map(([_,words])=>{const b=Buffer.alloc(words.length*2);words.forEach((w,i)=>b.writeUInt16LE(w,i*2));return b;}));
let hits=[];for(let p=0;p+pattern.length<=data.length;p+=2)if(data.subarray(p,p+pattern.length).equals(pattern))hits.push("0x"+p.toString(16));
console.log(JSON.stringify({sha256:hash,offsetsVerified:checks.map(([o])=>"0x"+o.toString(16)),alignedRawOccurrences:hits.length,offsets:hits,note:"Raw pattern hits are not a full disassembly."},null,2));
