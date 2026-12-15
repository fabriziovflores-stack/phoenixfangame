/* Read-only audit of the AGYX ARM9 table. Prints aggregates, never raw rows. */
const fs=require("node:fs"),crypto=require("node:crypto");
const sha=b=>crypto.createHash("sha256").update(b).digest("hex");
function audit(rom){
 if(rom.subarray(12,16).toString("ascii")!=="AGYX")throw Error("Expected AGYX");
 const off=rom.readUInt32LE(0x20),base=rom.readUInt32LE(0x28),len=rom.readUInt32LE(0x2c);
 if(off+len>rom.length)throw Error("ARM9 range");
 const arm=rom.subarray(off,off+len);
 if(sha(arm)!=="97202bf6f8c5143a0e0b45b7818f85d7b3af85f9b0d8f163f308030f769a0e3c")throw Error("ARM9 revision mismatch");
 const addr=0x020b2f38,byPointer=new Map();let scenarioRows=0;
 for(let i=0;i<35;i++){
  const ptr=arm.readUInt32LE(addr-base+i*4),p=ptr-base;
  if(p<0||p+8>arm.length)throw Error("Table pointer");
  if(!byPointer.has(ptr)){
   let rows=[],terminated=false;
   for(let j=0;j<1024;j++){
    const pos=p+j*8;if(pos+8>arm.length)throw Error("Table bounds");
    const section=arm.readUInt16LE(pos);if(section===65535){terminated=true;break;}
    const item=arm.readUInt16LE(pos+2),target=arm.readUInt16LE(pos+4),flag=arm[pos+6],action=arm[pos+7];
    if(![0,255].includes(action)||!target)throw Error("Unexpected row");
    rows.push({section,item,target,flag,action});
   }
   if(!terminated)throw Error("Missing terminator");
   byPointer.set(ptr,rows);
  }
  scenarioRows+=byPointer.get(ptr).length;
 }
 const rows=[...byPointer.values()].flat();
 return {arm9:sha(arm),scenarioEntries:35,scenarioRows,uniqueTables:byPointer.size,uniqueTableRows:rows.length,requiredFlag:rows.filter(r=>r.flag!==255).length,slide:rows.filter(r=>r.action!==0).length,direct:rows.filter(r=>r.action===0).length};
}
if(require.main===module){if(!process.argv[2])throw Error("Usage: node tools/audit-pwaa-presentation.cjs original.nds");console.log(JSON.stringify(audit(fs.readFileSync(process.argv[2])),null,2));}
module.exports={audit};
