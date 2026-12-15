/* Exact delta of the user's uploaded script-0.bin, without publishing the commercial script. */
(function(root){
"use strict";
const EXPECTED="d5738bcaf798a1e5f7a00be9d19510753f8832589760c9eda09a25c83e67161c";
const RESULT="9518b9572953a228bcf9b8f7f8b88bd5ad9b0e68e1c5edd76c51029593188a40";
const before="e distrettuale",after=" de Valparaíso",offset=1530;
const hash=async data=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",data)),b=>b.toString(16).padStart(2,"0")).join("");
async function apply(rom,info,api=root.ACTANDS,digest=hash){
  if(!info.supported)throw Error("Edición de PWAA no admitida.");
  for(const f of info.archives){
    let entries;try{entries=api.archive(rom.subarray(f.start,f.end));}catch(_){continue;}
    for(const e of entries){
      const i=f.start+e.offset;
      if(e.size<4||![16,17].includes(rom[i])||(rom[i+1]|rom[i+2]<<8|rom[i+3]<<16)!==104598)continue;
      let s;try{s=api.scriptData(rom,info,f.id,e.i);}catch(_){continue;}
      if(await digest(s.data)!==EXPECTED)continue;
      const p=api.patch(rom,f.id,e.i,offset,before,after);
      const updated=api.scriptData(p.rom,api.inspect(p.rom),f.id,e.i);
      if(await digest(updated.data)!==RESULT)throw Error("La copia no coincide con el guion modificado verificado.");
      return {...p,fileId:f.id,index:e.i};
    }
  }
  throw Error("No se encontró exactamente el guion italiano que enviaste. Carga la misma ROM de origen.");
}
root.ACTAPreset={apply};
})(globalThis);
