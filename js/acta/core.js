/* ACTA Engine 0.2 — registro compatible con el juego actual. Código propio. */
(function(root){
"use strict";
const cases=Object.create(null), clips=new Map();
const clone=v=>JSON.parse(JSON.stringify(v));
function registerCase(id,data){
  if(!/^caso[0-9]+$/.test(id)||cases[id]||!data||!data.titulo||!data.CHARS||!Array.isArray(data.SCRIPT)||!Array.isArray(data.EVIDENCE))throw Error("Paquete de caso inválido: "+id);
  cases[id]=data;return data;
}
function registerClip(who,name,spec){
  if(typeof who!=="string"||!who||typeof name!=="string"||!name)throw Error("Clip sin nombre");
  const clip=root.ACTA.normalizeClip(spec);
  clips.set(who+"/"+name,clip);return clip;
}
root.ACTA={version:"0.2.0",cases,clone,registerCase,registerClip,getClip:(who,name)=>clips.get(who+"/"+name)};
})(globalThis);
