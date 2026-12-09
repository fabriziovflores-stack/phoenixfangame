/* Controlador de clips original, inspirado conceptualmente en PyWright. */
(function(root){
"use strict";
function normalizeClip(s){
  if(!s||!Array.isArray(s.frames)||!s.frames.length)throw Error("Clip vacío");
  const frames=s.frames.map(f=>{const d=typeof f==="string"?{src:f}:{...f};d.duration=d.duration??s.frameDuration??100;
    if(!d.src||!Number.isFinite(d.duration)||d.duration<=0)throw Error("Fotograma inválido");
    if(d.rect&&(!Array.isArray(d.rect)||d.rect.length!==4||!d.rect.every(Number.isFinite)||d.rect[0]<0||d.rect[1]<0||d.rect[2]<=0||d.rect[3]<=0))throw Error("Rectángulo inválido");return d;});
  const loops=s.loop?Infinity:s.loops??1;if(loops!==Infinity&&(!Number.isInteger(loops)||loops<1))throw Error("Bucles inválidos");
  return {frames,loops,hold:!!s.hold};
}
function sheetFrames(src,{columns,rows,count=columns*rows,width,height,frameDuration=100,durations=[],sounds=[]}){
  if(![columns,rows,count,width,height].every(n=>Number.isInteger(n)&&n>0)||count>columns*rows)throw Error("Cuadrícula inválida");
  return Array.from({length:count},(_,i)=>({src,rect:[i%columns*width,Math.floor(i/columns)*height,width,height],duration:durations[i]??frameDuration,sound:sounds[i]}));
}
class AnimationPlayer{
  constructor(onFrame=()=>{},onEnd=()=>{}){this.onFrame=onFrame;this.onEnd=onEnd;this.stop();}
  stop(){this.clip=null;this.name=null;this.finished=false;}
  play(name,spec,{restart=false}={}){if(!restart&&this.name===name&&this.clip)return false;this.clip=normalizeClip(spec);this.name=name;this.index=this.elapsed=this.cycle=0;this.finished=false;this.onFrame(this.clip.frames[0],0,name);return true;}
  advance(ms){if(!this.clip||this.finished||!Number.isFinite(ms)||ms<=0)return;this.elapsed+=ms;
    while(this.clip&&!this.finished&&this.elapsed>=this.clip.frames[this.index].duration){
      this.elapsed-=this.clip.frames[this.index].duration;this.index++;
      if(this.index===this.clip.frames.length){if(++this.cycle>=this.clip.loops){this.index--;this.finished=true;this.onEnd(this.name,this.clip.hold);return;}this.index=0;}
      this.onFrame(this.clip.frames[this.index],this.index,this.name);
    }
  }
}
Object.assign(root.ACTA,{AnimationPlayer,sheetFrames,normalizeClip});
})(globalThis);
