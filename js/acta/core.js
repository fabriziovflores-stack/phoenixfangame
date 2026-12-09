/* ACTA Engine 0.1 — registro de casos y guardado versionado. */
(function(root){
"use strict";
const cases=new Map(),animations=new Map();
class SaveStore{
  constructor(storage,id,version){this.storage=storage;this.version=version;this.key="acta:"+id+":v"+version;}
  read(){try{const v=JSON.parse(this.storage.getItem(this.key)||"null");return v&&v.version===this.version?v:null;}catch(e){return null;}}
  write(s){try{this.storage.setItem(this.key,JSON.stringify({...s,version:this.version}));return true;}catch(e){return false;}}
  clear(){try{this.storage.removeItem(this.key);}catch(e){}}
}
root.ACTA={version:"0.1.0",clone:v=>JSON.parse(JSON.stringify(v)),SaveStore,
  registerCase(c){if(!c||!/^[a-z0-9-]+$/.test(c.id)||!Array.isArray(c.script)||!Array.isArray(c.evidence)||!Array.isArray(c.profiles)||!c.characters||!c.crosses)throw Error("Caso inválido");if(cases.has(c.id))throw Error("Caso duplicado");cases.set(c.id,c);},
  listCases:()=>Array.from(cases.values()),
  registerAnimations(who,clips){if(!who||!clips||typeof clips!=="object")throw Error("Clips inválidos");animations.set(who,clips);},
  getAnimations:who=>animations.get(who)
};
})(globalThis);
