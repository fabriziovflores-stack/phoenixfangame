/* ACTA CERO: local NDS ROM test utility. No ROMs, BIOS or Capcom code included.
   File layout reference: PhoenixTools extract-mes_all-bin.c and charsets.c. */
(function(root) {
"use strict";
const fail=m=>{throw new Error(m);};
const check=(v,m)=>{if(!v)fail(m);};
const dv=a=>new DataView(a.buffer,a.byteOffset,a.byteLength);
const u16=(a,o)=>dv(a).getUint16(o,true),u32=(a,o)=>dv(a).getUint32(o,true);
const put16=(a,o,v)=>dv(a).setUint16(o,v,true),put32=(a,o,v)=>dv(a).setUint32(o,v,true);
const range=(a,o,n)=>Number.isSafeInteger(o)&&Number.isSafeInteger(n)&&o>=0&&n>=0&&o+n<=a.length;
const ascii=a=>String.fromCharCode(...a);
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
function inspect(rom){
  check(rom instanceof Uint8Array&&rom.length>=512,"Cabecera NDS incompleta.");
  const code=ascii(rom.subarray(12,16)),title=ascii(rom.subarray(0,12)).replace(/\0/g,"").trim();
  const fnt=u32(rom,0x40),fntSize=u32(rom,0x44),fat=u32(rom,0x48),fatSize=u32(rom,0x4c);
  check(fnt>=512&&fat>=512&&fntSize>=8&&fatSize>=8&&fatSize%8===0&&range(rom,fnt,fntSize)&&range(rom,fat,fatSize),"NitroFS inválido.");
  const numDirs=u16(rom,fnt+6),files=[],seen=new Set(),ids=new Set();
  check(numDirs>0&&numDirs<=4096&&8*numDirs<=fntSize,"Tabla de directorios inválida.");
  function dir(id,prefix,depth){
    check(depth<64&&id>=0xf000&&id-0xf000<numDirs&&!seen.has(id),"Directorio inválido o cíclico.");seen.add(id);
    const d=fnt+(id-0xf000)*8;let off=u32(rom,d),fileId=u16(rom,d+4);
    check(off>=numDirs*8&&off<fntSize,"Offset FNT inválido.");
    while(off<fntSize){
      const tag=rom[fnt+off++];if(!tag)return;
      const n=tag&127;check(n>0&&off+n<=fntSize,"Nombre FNT inválido.");
      const name=ascii(rom.subarray(fnt+off,fnt+off+n));off+=n;
      check(!/[\/\\\x00]/.test(name)&&name!=="."&&name!=="..","Nombre inválido.");
      const path=prefix+name;
      if(tag&128){check(off+2<=fntSize,"Subdirectorio truncado.");const sub=u16(rom,fnt+off);off+=2;dir(sub,path+"/",depth+1);}
      else{check(!ids.has(fileId)&&fileId<fatSize/8,"ID FAT inválido.");ids.add(fileId);
        const start=u32(rom,fat+fileId*8),end=u32(rom,fat+fileId*8+4);
        check(end>=start&&range(rom,start,end-start),"Archivo FAT inválido.");
        files.push({id:fileId++,path,start,end,size:end-start});}
    }
    fail("Directorio sin terminador.");
  }
  dir(0xf000,"",0);
  return {title,code,files,revision:rom[0x1e],supported:["AGYE","AGYP","AGYX"].includes(code),archives:files.filter(f=>/^mes_all(?:[_a-z0-9-]*)\.bin$/i.test(f.path.split("/").at(-1)))};
}
function decompress(src){
  check(src.length>=4,"Script truncado.");const kind=src[0];
  check(kind===0x10||kind===0x11,"Compresión distinta de LZ10/LZ11; no se modifica.");
  const size=src[1]|src[2]<<8|src[3]<<16;check(size>0&&size<=0x400000,"Tamaño de script no admitido.");
  const out=new Uint8Array(size);let p=4,q=0;
  const read=()=>{check(p<src.length,"Flujo LZ truncado.");return src[p++];};
  while(q<size){const flags=read();for(let bit=7;bit>=0&&q<size;bit--){
    if(!(flags&(1<<bit))){out[q++]=read();continue;}
    const a=read(),b=read(),mode=a>>4;let len,dist;
    if(kind===0x10){len=mode+3;dist=((a&15)<<8|b)+1;}
    else if(mode===0){const c=read();len=((a&15)<<4|b>>4)+17;dist=((b&15)<<8|c)+1;}
    else if(mode===1){const c=read(),d=read();len=((a&15)<<12|b<<4|c>>4)+273;dist=((c&15)<<8|d)+1;}
    else{len=mode+1;dist=((a&15)<<8|b)+1;}
    check(dist<=q&&q+len<=size,"Referencia LZ inválida.");
    for(let i=0;i<len;i++){out[q]=out[q-dist];q++;}
  }}
  return out;
}
function compress(data,kind){
  check((kind===0x10||kind===0x11)&&data.length>0&&data.length<=0x400000,"Compresión no admitida.");
  const bytes=[kind,data.length&255,data.length>>8&255,data.length>>16&255],dict=new Map();
  const key=i=>i+2<data.length?(data[i]<<16|data[i+1]<<8|data[i+2]):-1;
  function remember(i){const k=key(i);if(k<0)return;const a=dict.get(k)||[];a.push(i);while(a.length>64)a.shift();dict.set(k,a);}
  let i=0;
  while(i<data.length){const flagAt=bytes.length;bytes.push(0);
    for(let bit=7;bit>=0&&i<data.length;bit--){
      let best=0,dist=0;const list=dict.get(key(i))||[],max=Math.min(kind===0x10?18:65808,data.length-i);
      for(let j=list.length-1;j>=0;j--){const pos=list[j],d=i-pos;if(d>4096)break;let n=0;while(n<max&&data[i+n]===data[i+n-d])n++;if(n>best){best=n;dist=d;}if(n===max)break;}
      if(best>=3){const d=dist-1;bytes[flagAt]|=1<<bit;
        if(kind===0x10)bytes.push((best-3)<<4|d>>8,d&255);
        else if(best<=16)bytes.push((best-1)<<4|d>>8,d&255);
        else if(best<=272){const n=best-17;bytes.push(n>>4,(n&15)<<4|d>>8,d&255);}
        else{const n=best-273;bytes.push(0x10|n>>12,n>>4&255,(n&15)<<4|d>>8,d&255);}
        for(let n=0;n<best;n++)remember(i+n);i+=best;
      }else{bytes.push(data[i]);remember(i++);}
    }
  }
  while(bytes.length%4)bytes.push(0);return Uint8Array.from(bytes);
}
function archive(bytes){
  check(bytes.length>=12,"Archivo mes_all incompleto.");
  const count=u32(bytes,0);check(count>0&&count<=4096&&4+count*8<=bytes.length,"Tabla mes_all inválida.");
  const entries=Array.from({length:count},(_,i)=>{const offset=u32(bytes,4+i*8),size=u32(bytes,8+i*8);check(size>0&&offset>=4+count*8&&range(bytes,offset,size),"Entrada mes_all inválida: "+i);return {i,offset,size};});
  const sorted=[...entries].sort((a,b)=>a.offset-b.offset);
  for(let i=1;i<sorted.length;i++)check(sorted[i-1].offset+sorted[i-1].size<=sorted[i].offset,"Scripts solapados; no se modifica.");
  return entries;
}
const glyphs=new Map();
function register(start,s){Array.from(s).forEach((c,i)=>glyphs.set(c,start+i));}
register(0x80,"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!?");
register(0xc0,"ÉÀÈÙÂÊÎÔÛËÏÜÇŒéàèùâêîôûëïüçœ°€;áäåæ﹚öøßÿÄÅÆ﹙ÖØìòÌÒíñóúÁÍÑÓÚ¿¡");
glyphs.set(".",0x161);glyphs.set("(",0x165);glyphs.set(")",0x166);glyphs.set(":",0x16d);glyphs.set(",",0x16f);glyphs.set("'",0x173);glyphs.set(" ",0x17f);glyphs.set("-",0x150);glyphs.set('"',0x151);glyphs.set("…",0x116);
const reverse=new Map([...glyphs].map(([k,v])=>[v,k]));
function encode(s){return Array.from(s).map(c=>{check(glyphs.has(c),"Glifo no admitido: "+c);return glyphs.get(c);});}
function scriptData(rom,info,fileId,index){
  check(info.supported,"Solo se modifica PWAA occidental AGYE/AGYP/AGYX.");
  const f=info.archives.find(x=>x.id===fileId);check(f,"Archivo no identificado.");
  const a=rom.subarray(f.start,f.end),entry=archive(a)[index];check(entry,"Script no encontrado.");
  const packed=a.subarray(entry.offset,entry.offset+entry.size),data=decompress(packed);
  check(data.length>=8&&data.length%2===0,"Script binario inválido.");
  const count=u32(data,0),start=u32(data,4);check(count>0&&count<65536&&4+count*4<=start&&start<data.length&&start%2===0,"Cabecera de secciones no reconocida.");
  return {f,entry,packed,data,start};
}
function findText(data,start,text){
  const words=encode(text);check(words.length>=4,"Usa al menos cuatro glifos consecutivos.");
  const matches=[];for(let i=start;i+words.length*2<=data.length;i+=2){if(words.every((w,j)=>u16(data,i+j*2)===w))matches.push(i);}
  return matches;
}
function candidates(data,start){
  const list=[];let text="",offset=start;
  for(let i=start;i+1<data.length;i+=2){const c=reverse.get(u16(data,i));if(c!==undefined){if(!text)offset=i;text+=c;}else{if(text.length>=4)list.push({offset,text});text="";}}
  if(text.length>=4)list.push({offset,text});return list;
}
// NitroFS growth: retain every other script and file, relocate only mes_all.
const align=(n,a)=>Math.ceil(n/a)*a;
function crc16(bytes){
  let crc=0xffff;for(const b of bytes){crc^=b;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xa001:0);}
  return crc;
}
function relocateArchive(rom,f,entry,result){
  check(rom[0x12]===0,"Solo se amplían cartuchos NDS originales, no DSi.");
  const old=rom.subarray(f.start,f.end),entries=archive(old);
  const delta=align(result.length-entry.size,4);
  check(delta>0,"Ampliación inválida.");
  const rebuilt=new Uint8Array(old.length+delta);
  rebuilt.set(old.subarray(0,entry.offset));
  rebuilt.set(result,entry.offset);
  rebuilt.set(old.subarray(entry.offset+entry.size),entry.offset+entry.size+delta);
  put32(rebuilt,8+entry.i*8,result.length);
  for(const e of entries)if(e.offset>entry.offset)put32(rebuilt,4+e.i*8,e.offset+delta);
  const newEntries=archive(rebuilt);
  for(const e of entries)if(e.i!==entry.i){
    const n=newEntries[e.i];
    check(same(old.subarray(e.offset,e.offset+e.size),rebuilt.subarray(n.offset,n.offset+n.size)),"Otro guion fue alterado.");
  }
  const fat=u32(rom,0x48),fatSize=u32(rom,0x4c),declared=u32(rom,0x80);
  let lastUsed=Math.max(512,u32(rom,0x40)+u32(rom,0x44),fat+fatSize);
  for(let i=0;i<fatSize;i+=8){
    const s=u32(rom,fat+i),e=u32(rom,fat+i+4);check(e>=s&&e<=rom.length,"Entrada FAT fuera de ROM.");lastUsed=Math.max(lastUsed,e);
  }
  for(const o of [0x20,0x30,0x50,0x58]){
    const start=u32(rom,o),len=u32(rom,o+(o===0x20||o===0x30?12:4));
    check(!len||range(rom,start,len),"Bloque ejecutable o tabla fuera de ROM.");lastUsed=Math.max(lastUsed,start+len);
  }
  // Reuse padding only when the declared used length covers all known files and
  // the whole trailing region is FF. Otherwise append after the physical file.
  let start=align(rom.length,512);
  if(declared>=lastUsed&&declared<=rom.length){
    const candidate=align(declared,512);
    if(candidate+rebuilt.length<=rom.length&&rom.subarray(declared).every(b=>b===255))start=candidate;
  }
  const end=start+rebuilt.length,used=Math.max(declared,lastUsed,end);
  check(used<=256*1024*1024,"ROM modificada supera el límite de 256 MiB.");
  let capacity=rom[0x14];check(capacity<=11,"Capacidad NDS no reconocida.");
  while(2**(17+capacity)<used)capacity++;
  // Preserve existing file length when using padding; produce aligned trimmed ROM otherwise.
  const length=Math.max(rom.length,align(end,512));
  const out=new Uint8Array(length);out.fill(255);out.set(rom);out.set(rebuilt,start);
  put32(out,fat+8*f.id,start);put32(out,fat+8*f.id+4,end);
  out[0x14]=capacity;put32(out,0x80,used);put16(out,0x15e,crc16(out.subarray(0,0x15e)));
  check(u16(out,0x15e)===crc16(out.subarray(0,0x15e)),"CRC de cabecera inválido.");
  // No old executables, overlays or file contents rewritten.
  return {out,absolute:start+entry.offset,archiveOffset:start,archiveGrowth:delta};
}
function patch(rom,fileId,index,offset,before,after){
  const info=inspect(rom),{f,entry,packed,data,start}=scriptData(rom,info,fileId,index);
  const a=encode(before),b=encode(after);
  check(a.length>=4&&a.length===b.length,"El reemplazo debe tener exactamente los mismos glifos (mín. 4).");
  check(offset%2===0&&offset>=start&&range(data,offset,a.length*2)&&a.every((v,j)=>u16(data,offset+j*2)===v),"Los bytes no coinciden con el original.");
  const changed=data.slice();b.forEach((v,j)=>put16(changed,offset+j*2,v));
  const result=compress(changed,packed[0]);
  check(same(decompress(result),changed),"Fallo de verificación LZ.");
  let out,absolute,archiveGrowth=0;
  if(result.length<=entry.size){
    out=rom.slice();absolute=f.start+entry.offset;
    out.fill(0,absolute,absolute+entry.size);out.set(result,absolute);
    check(same(out.subarray(0,absolute),rom.subarray(0,absolute))&&same(out.subarray(absolute+entry.size),rom.subarray(absolute+entry.size)),"Se alteraron bytes fuera del script.");
  }else{
    const grown=relocateArchive(rom,f,entry,result);({out,absolute,archiveGrowth}=grown);
  }
  const verify=scriptData(out,inspect(out),fileId,index);
  check(same(verify.data,changed),"No se pudo volver a leer el script parcheado.");
  return {rom:out,oldSize:entry.size,newSize:result.length,offset:absolute,archiveGrowth};
}
root.ACTANDS={inspect,archive,decompress,compress,encode,scriptData,findText,candidates,patch};
})(globalThis);
