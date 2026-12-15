/* Read-only structural audit; original ROM stays on the user's machine. */
const fs=require('node:fs'),crypto=require('node:crypto');
const {parse}=require('../js/acta/nds-script-format.js');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const inc=(o,k,n=1)=>o[k]=(o[k]||0)+n;
function rootFile(rom,name){
 const fnt=rom.readUInt32LE(0x40),fat=rom.readUInt32LE(0x48);let p=fnt+rom.readUInt32LE(fnt),id=rom.readUInt16LE(fnt+4);
 while(rom[p]){const n=rom[p++],s=rom.subarray(p,p+(n&127)).toString('ascii');p+=n&127;if(n&128){p+=2;continue;}if(s===name){const a=rom.readUInt32LE(fat+id*8),b=rom.readUInt32LE(fat+id*8+4);if(a>=b||b>rom.length)throw Error('FAT');return rom.subarray(a,b);}id++;}
 throw Error('Missing '+name);
}
function lz10(b){
 if(b[0]!==16)throw Error('LZ10');const n=b.readUInt32LE(0)>>>8,o=Buffer.alloc(n);let p=4,q=0;
 while(q<n){if(p>=b.length)throw Error('Truncated LZ10');const f=b[p++];for(let i=0;i<8&&q<n;i++){
  if(f&(128>>i)){if(p+2>b.length)throw Error('Truncated pair');const a=b[p++],z=b[p++],dist=((a&15)<<8|z)+1,len=(a>>4)+3;if(dist>q||q+len>n)throw Error('LZ10 range');for(let j=0;j<len;j++){o[q]=o[q-dist];q++;}}
  else{if(p>=b.length)throw Error('Truncated literal');o[q++]=b[p++];}
 }}return o;
}
function audit(p){
 const ops=p.sections.map(s=>s.rows.filter(r=>r.op!==undefined)),starts=[],resumes=[],press=[],fades={},routes={};let pressWithoutHalt=0;
 for(let section=0;section<ops.length;section++){const rows=ops[section];for(let i=0;i<rows.length;i++){
  const r=rows[i];if(r.op===15){if(rows.some(x=>x.op===21))press.push({section,target:r.args[0]-128,flag:r.args[1]});else pressWithoutHalt++;}
  if(r.op===41&&r.args[0]===1)starts.push(section);
  if(r.op===41&&r.args[0]===2){resumes.push(section);const prior=rows.slice(0,i),inn=prior.findLastIndex(x=>x.op===18&&x.args[0]>>>8===1),out=prior.slice(0,inn).findLastIndex(x=>x.op===18&&x.args[0]>>>8===2);if(inn<0||out<0)inc(fades,'other');else{
    const waitAt=k=>prior[k+1]?.op===12?prior[k+1].args[0]:null;
    inc(fades,JSON.stringify([prior[out].args,waitAt(out),prior[inn].args,waitAt(inn)]));
  }}
 }}
 const set=new Set(press.map(x=>x.section)),conditional=new Set([8,9,42,53,120,122]);
 for(const q of press){const r=ops[q.target];let kind;if(!r)kind='invalid';else{const jumps=r.filter(x=>x.op===44),far=r.filter(x=>x.op===54),resume=r.some(x=>x.op===41&&x.args[0]===2);
  if(r.some(x=>conditional.has(x.op)))kind='conditional_or_choice';else if(resume&&jumps.length===1&&!far.length){const d=jumps[0].args[0]-128;kind=d===q.section+1&&set.has(d)?'next_statement':d===q.section?'same_statement':set.has(d)?'other_statement':'other_section';}else if(far.length===1&&!jumps.length)kind='far_jump';else if(!resume)kind='continuation_no_resume';else kind='multiple_or_other';
 }inc(routes,kind);}
 return {sections:ops.length,starts,resumes,press,uniqueStatementSections:set.size,pressWithoutHalt,fades,routes};
}
function run(rom){
 if(rom.subarray(12,16).toString('ascii')!=='AGYX')throw Error('Expected European AGYX ROM');const mes=rootFile(rom,'mes_all.bin'),count=mes.readUInt32LE(0);if(count!==111)throw Error('Unexpected archive');const all=[];
 for(let i=0;i<count;i++){const off=mes.readUInt32LE(4+i*8),size=mes.readUInt32LE(8+i*8);if(off<4+count*8||off+size>mes.length)throw Error('Archive bounds');all.push(audit(parse(lz10(mes.subarray(off,off+size)))));}
 const totals={},fades={},routes={},blocks=[],differences=[];
 for(let i=0;i<count;i+=3){const a=all[i];for(let j=1;j<3;j++){const b=all[i+j];if(JSON.stringify(a)!==JSON.stringify(b))differences.push([i,i+j]);}
  for(const [k,v] of Object.entries({sections:a.sections,starts:a.starts.length,resumes:a.resumes.length,pressureInstructions:a.press.length,uniqueStatementSections:a.uniqueStatementSections,pressWithoutHalt:a.pressWithoutHalt,flag1:a.press.filter(x=>x.flag===1).length,crossBlocks:Number(a.starts.length>0)}))inc(totals,k,v);
  for(const [k,v] of Object.entries(a.fades))inc(fades,k,v);for(const [k,v] of Object.entries(a.routes))inc(routes,k,v);
  if(a.starts.length)blocks.push({block:i/3,starts:a.starts.length,pressureInstructions:a.press.length,resumes:a.resumes.length,routes:a.routes});
 }
 const arm9=rom.subarray(rom.readUInt32LE(0x20),rom.readUInt32LE(0x20)+rom.readUInt32LE(0x2c));return {rom:sha(rom),arm9:sha(arm9),mes:sha(mes),archiveEntries:count,distinctBlocks:count/3,languageDifferences:differences,totals,fades,routes,blocks};
}
if(require.main===module){if(!process.argv[2])throw Error('Usage: node audit-pwaa-cross.cjs original.nds');console.log(JSON.stringify(run(fs.readFileSync(process.argv[2])),null,2));}module.exports={run,audit};
