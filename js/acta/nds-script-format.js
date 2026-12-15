/* Read-only PWAA DS script inspector. Command widths based on PhoenixTools
   commands.c (blob 14d0e5a16b3ed4d740f63012a890910631395855), checked against
   the original Italian script-0.bin. Not an ARM9 emulator. */
(function(root){"use strict";
const widths=[0,0,0,1,0,2,2,0,2,3,1,1,1,0,1,2,1,0,3,1,0,0,0,1,1,2,4,1,1,1,3,0,1,0,2,2,0,1,1,2,1,1,3,0,1,0,0,2,1,2,2,5,1,2,1,2,1,1,3,2,1,1,1,0,0,0,1,1,1,0,1,2,2,0,1,1,0,2,1,7,1,2,1,0,2,2,2,1,0,1,1,2,3,1,1,3,4,3,0,0,1,2,3,0,0,2,1,3,1,1,1,1,3,3,0,0,2,4,2,2,1,0,1,2,0,0,0,0];
function parse(bytes){
 if(!(bytes instanceof Uint8Array)||bytes.length<8||bytes.length%2)throw Error("BIN inválido");
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),u16=p=>v.getUint16(p,true),u32=p=>v.getUint32(p,true);
 const n=u32(0),header=4+n*4;if(n<1||n>65535||header>=bytes.length||u32(4)!==header)throw Error("Cabecera no reconocida");
 const table=Array.from({length:n},(_,i)=>u32(4+4*i));
 // Split using referenced far-jump indices, not the numeric magnitude of entries.
 const refs=new Set();let p=header;
 while(p<bytes.length){
  const op=u16(p),argc=op>=128?0:widths[op],end=p+2*(1+argc);
  if(end>bytes.length)throw Error("Comando truncado");
  if([0x36,0x78,0x7a].includes(op))refs.add(u16(p+2));
  if(op===0x35&&(u16(p+2)&128))refs.add(u16(p+4));
  p=end;
 }
 const count=refs.size?Math.min(...refs):n;
 if(count<1||count>n||[...refs].some(i=>i<count||i>=n))throw Error("Índice de salto lejano inválido");
 const offsets=table.slice(0,count);
 if(offsets.some((o,i)=>o%2||o<header||o>=bytes.length||(i>0&&o<=offsets[i-1])))throw Error("Offsets de sección inválidos");
 const sections=[],hist={},speed={},wait={},shake={},cameraWait=[],slams=[];let glyphs=0,commands=0;
 for(let s=0;s<count;s++){
  const start=offsets[s],end=offsets[s+1]??bytes.length,rows=[],boundary=new Set();
  for(let p=start;p<end;){
   boundary.add(p);const op=u16(p);if(op>=128){rows.push({offset:p,glyph:op});glyphs++;p+=2;continue;}
   const argc=widths[op],next=p+2*(1+argc);if(next>end)throw Error("Comando cruza sección "+s);
   const args=Array.from({length:argc},(_,i)=>u16(p+2+2*i));rows.push({offset:p,op,args});hist[op]=(hist[op]||0)+1;commands++;
   const countArg=(obj,k)=>obj[k]=(obj[k]||0)+1;
   if(op===0x0b)countArg(speed,args[0]);if(op===0x0c)countArg(wait,args[0]);if(op===0x27)countArg(shake,args.join(","));
   p=next;
  }
  if(rows[0]?.op!==0||rows.at(-1)?.op!==13)throw Error("Límites de sección inesperados: "+s);
  for(let i=0;i<rows.length;i++){const a=rows[i],b=rows[i+1],c=rows[i+2];if(a.op===0x1a)cameraWait.push(b?.op===0x0c?b.args[0]:null);
   if(a.op===0x1e&&a.args.join()==="2,7,8"&&b?.op===0x0c&&b.args[0]===70&&c?.op===0x1c&&c.args[0]===0)slams.push({section:s,offset:a.offset});}
  sections.push({start,end,rows,boundary});
 }
 const far=table.slice(count).map((word,i)=>{const section=word>>>16,offset=word&65535,target=offsets[section]+offset;if(!sections[section]?.boundary.has(target))throw Error("Destino lejano inválido");return {index:count+i,section,offset,target};});
 for(let s=0;s<count;s++)for(const r of sections[s].rows){
  if([8,9,10,0x2c].includes(r.op)&&r.args.some(a=>a<128||a>=128+count))throw Error("Destino de sección inválido");
  if(r.op===0x35&&!(r.args[0]&128)&&!sections[s].boundary.has(offsets[s]+r.args[1]))throw Error("Destino local inválido");
 }
 const report={tableEntries:n,sections:count,far,commands,glyphs,distinctOpcodes:Object.keys(hist).length,hist,speed,wait,shake,cameraWait,slams};
 return {report,sections};
}
const inspect=bytes=>parse(bytes).report;
const api={inspect,parse};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.ACTANDSFormat=api;
})(globalThis);
