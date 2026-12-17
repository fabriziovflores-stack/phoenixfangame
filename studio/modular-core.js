/* ACTA Modular Studio — modelo y exportación, sin dependencias. */
(function(root){
"use strict";
const W=256,H=192,MAX_FRAMES=128,MAX_PARTS=128,MAX_LAYERS=40;
const clone=v=>JSON.parse(JSON.stringify(v));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const safe=(v,fallback)=>String(v??"").trim().replace(/[^a-zA-Z0-9_-]/g,"")||fallback;
const slotDefaults={
 body:{x:128,y:187,px:.5,py:1,order:0},
 arms:{x:128,y:126,px:.5,py:.5,order:10},
 tie:{x:128,y:108,px:.5,py:0,order:20},
 nose:{x:128,y:65,px:.5,py:.5,order:30},
 eyes:{x:128,y:52,px:.5,py:.5,order:40},
 mouth:{x:128,y:79,px:.5,py:.5,order:50},
 moustache:{x:128,y:73,px:.5,py:.5,order:60},
 glasses:{x:128,y:53,px:.5,py:.5,order:70},
 accessory:{x:128,y:65,px:.5,py:.5,order:80}
};
function defaults(slot){return slotDefaults[slot]||slotDefaults.accessory;}
function newProject(){return {version:1,who:"fallas",name:"modular-sheet",parts:[],layers:[],frames:[]};}
function id(prefix){return prefix+"_"+Math.random().toString(36).slice(2,11)+Date.now().toString(36);}
function newPart({name,slot,width,height,src}){
 const d=defaults(slot);
 return {id:id("p"),name:String(name||"Pieza"),slot,width,height,src,px:d.px,py:d.py};
}
function newLayer(part,scale){
 const d=defaults(part.slot);
 return {id:id("l"),name:part.slot,part:part.id,slot:part.slot,x:d.x,y:d.y,scale,angle:0,opacity:1,visible:true,locked:false};
}
function insertLayer(layers,layer){
 if(layers.length>=MAX_LAYERS)throw Error("Máximo de "+MAX_LAYERS+" capas.");
 const order=defaults(layer.slot).order,at=layers.findIndex(l=>defaults(l.slot).order>order);
 layers.splice(at<0?layers.length:at,0,layer);return layer;
}
function swap(layer,part){if(layer.slot!==part.slot)throw Error("La pieza pertenece a otra categoría.");layer.part=part.id;return layer;}
function geometry(layer,part){const s=layer.scale/100;return {x:layer.x,y:layer.y,w:part.width*s,h:part.height*s,ox:-part.px*part.width*s,oy:-part.py*part.height*s,angle:layer.angle*Math.PI/180};}
function saveFrame(project,kind,mood,duration,index=-1){
 const key=kind+":"+safe(mood,"normal");
 if(!/^(idle|talk|blink|action):/.test(key))throw Error("Tipo de animación inválido.");
 if(!project.layers.some(l=>l.visible))throw Error("Añade una capa visible.");
 if(index<0&&project.frames.length>=MAX_FRAMES)throw Error("Máximo de "+MAX_FRAMES+" cuadros.");
 const f={clip:key,duration:clamp(Math.round(Number(duration)||120),20,5000),layers:clone(project.layers)};
 if(index>=0&&index<project.frames.length)project.frames[index]=f;else project.frames.push(f);
 return f;
}
function exportSpec(project){
 const columns=Math.min(8,project.frames.length||1),rows=Math.ceil(project.frames.length/columns),who=safe(project.who,"personaje"),name=safe(project.name,"modular-sheet"),src="assets/personajes/"+who+"/"+name+".png",clips={};
 project.frames.forEach((f,i)=>{
  const clip=clips[f.clip]??(clips[f.clip]={frames:[],loop:/^(idle|talk):/.test(f.clip)});
  clip.frames.push({src,rect:[i%columns*W,Math.floor(i/columns)*H,W,H],duration:f.duration});
 });
 return {who,name,columns,rows,src,clips};
}
function registration(spec){return Object.entries(spec.clips).map(([name,clip])=>"ACTA.registerClip("+JSON.stringify(spec.who)+", "+JSON.stringify(name)+", "+JSON.stringify(clip,null,2)+");").join("\n\n");}
function validate(project){
 if(!project||project.version!==1||!Array.isArray(project.parts)||!Array.isArray(project.layers)||!Array.isArray(project.frames)||project.parts.length>MAX_PARTS||project.layers.length>MAX_LAYERS||project.frames.length>MAX_FRAMES)throw Error("Proyecto modular inválido.");
 const parts=new Map();
 for(const p of project.parts){
  if(!p||typeof p.id!=="string"||parts.has(p.id)||typeof p.name!=="string"||typeof p.slot!=="string"||!Number.isInteger(p.width)||!Number.isInteger(p.height)||p.width<1||p.height<1||p.width>4096||p.height>4096||!Number.isFinite(p.px)||!Number.isFinite(p.py)||p.px<0||p.px>1||p.py<0||p.py>1||typeof p.src!=="string"||!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(p.src))throw Error("Pieza inválida.");
  parts.set(p.id,p);
 }
 function layers(ls){
  const ids=new Set();
  if(!Array.isArray(ls)||ls.length>MAX_LAYERS)throw Error("Capas inválidas.");
  for(const l of ls){
   if(!l||typeof l.id!=="string"||ids.has(l.id)||!parts.has(l.part)||l.slot!==parts.get(l.part).slot||typeof l.name!=="string"||![l.x,l.y,l.scale,l.angle,l.opacity].every(Number.isFinite)||l.scale<1||l.scale>1000||l.opacity<0||l.opacity>1||Math.abs(l.x)>4096||Math.abs(l.y)>4096||Math.abs(l.angle)>3600||typeof l.visible!=="boolean"||typeof l.locked!=="boolean")throw Error("Transformación inválida.");
   ids.add(l.id);
  }
 }
 layers(project.layers);
 for(const f of project.frames){if(!f||! /^(idle|talk|blink|action):[a-zA-Z0-9_-]+$/.test(f.clip)||!Number.isInteger(f.duration)||f.duration<20||f.duration>5000)throw Error("Cuadro inválido.");layers(f.layers);}
 return project;
}
root.ACTAModular={W,H,MAX_FRAMES,MAX_PARTS,MAX_LAYERS,clone,clamp,safe,defaults,newProject,newPart,newLayer,insertLayer,swap,geometry,saveFrame,exportSpec,registration,validate};
})(globalThis);
