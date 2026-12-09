/* Control de tiempo independiente del renderizador. Referencia conceptual: PyWright. */
(function(root){
"use strict";
function normalizeClip(spec){
  if(!spec||!Array.isArray(spec.frames)||!spec.frames.length)throw Error("Clip vacío");
  const frames=spec.frames.map(f=>{
    const d=typeof f==="string"?{key:f}:{...f};d.duration=d.duration??spec.frameDuration??100;
    if(!d.key&&!d.src)throw Error("Fotograma sin recurso");
    if(!Number.isFinite(d.duration)||d.duration<=0)throw Error("Duración inválida");
    if(d.src&&(!Array.isArray(d.rect)||d.rect.length!==4||!d.rect.every(Number.isFinite)||d.rect[0]<0||d.rect[1]<0||d.rect[2]<=0||d.rect[3]<=0))throw Error("Recorte inválido");
    return d;
  });
  const length=frames.reduce((n,f)=>n+f.duration,0);
  const loops=spec.loop?Infinity:spec.loops??1;
  if(loops!==Infinity&&(!Number.isInteger(loops)||loops<1))throw Error("Bucles inválidos");
  return {frames,length,loops,hold:!!spec.hold};
}
function sheetFrames(src,{columns,rows,count=columns*rows,width=256,height=192,frameDuration=100,durations=[],sounds=[]}){
  if(![columns,rows,count,width,height].every(v=>Number.isInteger(v)&&v>0)||count>columns*rows)throw Error("Cuadrícula inválida");
  return Array.from({length:count},(_,i)=>({src,rect:[i%columns*width,Math.floor(i/columns)*height,width,height],duration:durations[i]??frameDuration,sound:sounds[i]}));
}
function sample(clip,elapsed){
  const t=Math.max(0,Number.isFinite(elapsed)?elapsed:0), end=t>=clip.length*clip.loops;
  let offset=end?clip.length:t%clip.length;
  let index=0;while(index<clip.frames.length-1&&offset>=clip.frames[index].duration){offset-=clip.frames[index++].duration;}
  return {frame:clip.frames[index],index,cycle:end?clip.loops-1:Math.floor(t/clip.length),ended:end};
}
Object.assign(root.ACTA,{normalizeClip,sheetFrames,sample});
})(globalThis);
