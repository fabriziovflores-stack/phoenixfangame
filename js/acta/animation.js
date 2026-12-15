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
/* Relojes independientes del texto. Tiempos de diseño propios, no mediciones del juego comercial.
   Un par de boca usa seis cuadros equivalentes por fase; un clip de habla usa su propia duración. */
function createSpriteClock(random=Math.random){
  let speaking=false,speechStart=0,idleStart=0,nextBlink=Infinity,blinkStart=0,blinkEnd=0,blocked=false;
  const delay=()=>2400+Math.floor(random()*2600);
  function reset(now){speaking=false;speechStart=idleStart=now;nextBlink=now+delay();blinkStart=blinkEnd=0;blocked=false;}
  function speak(active,now){
    active=!!active;if(active===speaking)return;
    speaking=active;blinkStart=blinkEnd=0;nextBlink=now+delay();
    if(active)speechStart=now;else idleStart=now;
  }
  function tick(now,{blinkDuration=0,suspended=false}={}){
    if(suspended){if(!blocked){blinkStart=blinkEnd=0;blocked=true;}return {kind:"idle",elapsed:0,mouth:0,blink:0};}
    if(blocked){blocked=false;nextBlink=now+delay();if(speaking)speechStart=now;else idleStart=now;}
    if(speaking){const elapsed=Math.max(0,now-speechStart);return {kind:"talk",elapsed,mouth:Math.floor(elapsed/100)%2===0?1:0,blink:0};}
    if(!blinkDuration){blinkStart=blinkEnd=0;if(now>=nextBlink)nextBlink=now+delay();}
    else if(blinkEnd&&now>=blinkEnd){blinkStart=blinkEnd=0;nextBlink=now+delay();}
    else if(!blinkEnd&&now>=nextBlink){blinkStart=now;blinkEnd=now+blinkDuration;}
    if(blinkEnd>now)return {kind:"blink",elapsed:now-blinkStart,mouth:0,blink:1};
    return {kind:"idle",elapsed:Math.max(0,now-idleStart),mouth:0,blink:0};
  }
  return {reset,speak,tick};
}
Object.assign(root.ACTA,{normalizeClip,sheetFrames,sample,createSpriteClock});
})(globalThis);
