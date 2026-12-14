/* ACTA CERO: browser implementation of the GS1/GBA script and animation model.
   Behavioral reference: pwaa1/src/script_main.c, script_commands.c, animation.c, main.c.
   No Capcom assets, ROM or C code included. 0x60+ are ACTA-specific extensions. */
(function(root){
"use strict";
const FRAME=1000/59.7275, ticks=ms=>Math.max(1,Math.round(ms/FRAME));
const OP={PAGE:0x02,COLOR:0x03,SPEED:0x0b,WAIT:0x0c,CONTROL:0x60,HOST:0x61,END:0x62};
class FrameClock {
  constructor(request=cb=>requestAnimationFrame(cb),cancel=id=>cancelAnimationFrame(id)){
    this.request=request;this.cancel=cancel;this.jobs=new Map();this.raf=null;this.last=null;this.credit=0;this.frame=0;this.updating=false;
    this.tick=this.tick.bind(this);
  }
  add(key,fn,priority=0){this.jobs.set(key,{fn,priority});this.wake();}
  remove(key){this.jobs.delete(key);if(!this.jobs.size&&!this.updating){if(this.raf!==null)this.cancel(this.raf);this.raf=null;this.last=null;this.credit=0;}}
  wake(){if(this.raf===null&&!this.updating&&this.jobs.size)this.raf=this.request(this.tick);}
  tick(now){
    this.raf=null;this.updating=true;
    this.credit+=this.last===null?FRAME:Math.min(FRAME*2,Math.max(0,now-this.last));this.last=now;
    try{if(this.credit>=FRAME-.00001){this.credit=Math.min(FRAME,Math.max(0,this.credit-FRAME));this.frame++;
      for(const [key,j] of [...this.jobs].sort((a,b)=>a[1].priority-b[1].priority))if(this.jobs.get(key)===j)j.fn();
    }}finally{this.updating=false;if(this.jobs.size)this.wake();else{this.last=null;this.credit=0;}}
  }
}
class ScriptContext {
  constructor(program,host,{cue=0,speed=3}={}){
    this.program=program;this.host=host;this.scriptPtr=0;this.currentToken=0;this.textDelayTimer=0;this.textSpeed=speed;
    this.waitTimer=0;this.soundCueSkip=cue===2?0:1;this.currentSoundCue=cue;this.textColor=0;this.textSkip=0;
    this.finished=false;this.blocked=false;this.waiting=false;
  }
  cancel(){this.finished=true;}
  complete(){if(this.finished)return;this.finished=true;this.host.finish?.();}
  skip(){if(!this.finished){this.textSkip=2;this.advance();}}
  advance(){
    if(this.finished||this.blocked)return;
    const words=this.program.words;
    for(let budget=0;budget<20000;budget++){
      if(this.scriptPtr>=words.length){this.complete();return;}
      const token=this.currentToken=words[this.scriptPtr];
      if(token<0x80){
        switch(token){
          case OP.SPEED:this.textSpeed=words[this.scriptPtr+1]===255?3:words[this.scriptPtr+1];this.scriptPtr+=2;break;
          case OP.COLOR:this.textColor=words[this.scriptPtr+1];this.scriptPtr+=2;break;
          case OP.WAIT:
            if(this.textSkip>1){this.waitTimer=0;this.waiting=false;this.scriptPtr+=2;break;}
            if(!this.waiting){this.waitTimer=words[this.scriptPtr+1];this.waiting=true;this.host.pause?.();return;}
            if(--this.waitTimer>0)return;this.waiting=false;this.waitTimer=0;this.scriptPtr+=2;break;
          case OP.CONTROL:this.host.control?.(this.program.data[words[this.scriptPtr+1]],this.textSkip>1);this.scriptPtr+=2;break;
          case OP.HOST:{
            const data=this.program.data[words[this.scriptPtr+1]];this.scriptPtr+=2;this.blocked=true;
            let used=false;this.host.dispatch(data,()=>{if(used||this.finished)return;used=true;this.blocked=false;});
            if(this.finished||this.blocked)return;break;
          }
          case OP.PAGE:case OP.END:this.scriptPtr++;this.complete();return;
          default:throw Error("Unsupported ACTA/GBA token: "+token);
        }
        if(this.finished)return;continue;
      }
      const instant=this.textSkip>1||this.textSpeed===0;
      if(!instant&&++this.textDelayTimer<this.textSpeed)return;
      this.textDelayTimer=0;this.scriptPtr++;
      const glyph=this.program.glyphs[token-0x80];this.host.glyph(glyph,this.textColor,instant);
      if(!instant&&!glyph.silent){
        if(this.soundCueSkip===0||this.textSpeed>4){if(this.currentSoundCue!==2)this.soundCueSkip=1;this.host.cue?.(this.currentSoundCue);}
        else this.soundCueSkip--;
      }
      if(!instant)return;
    }
    throw Error("Script instruction budget exceeded");
  }
}
function compileText(parsed,speed,delay,pause){
  const words=[OP.SPEED,speed],glyphs=[],data=[];let color=0;
  const emitWait=n=>{if(n>0)words.push(OP.WAIT,Math.min(65535,n));};
  const chars=parsed.filter(c=>!c.ctl);let i=0;
  for(const c of parsed){
    if(c.ctl){if(c.ctl==="p")emitWait(pause);else{words.push(OP.CONTROL,data.length);data.push(c.ctl);}continue;}
    const nextColor=c.cls?1:0;if(color!==nextColor){color=nextColor;words.push(OP.COLOR,color);}
    if(glyphs.length>=65408)throw Error("Page too long");
    words.push(0x80+glyphs.length);glyphs.push({ch:c.ch,silent:!c.ch.trim()});
    const d=delay(c.ch,chars[i+1]?.ch,chars[i-1]?.ch);i++;
    emitWait(Math.max(0,d-(i<chars.length?speed:0)));
  }
  words.push(OP.PAGE);return {words:Uint16Array.from(words),glyphs,data};
}
function compileSequence(lines,start=0){
  if(lines.length>65535)throw Error("Sequence too long");const words=[];
  for(let i=start;i<lines.length;i++)words.push(OP.HOST,i);words.push(OP.END);
  return {words:Uint16Array.from(words),data:lines,glyphs:[]};
}
class AnimationContext {
  constructor(clip,host){this.clip=clip;this.host=host;this.index=0;this.cycle=0;this.frameDurationCounter=0;this.painted=false;this.missing=0;this.finished=false;}
  complete(){if(this.finished)return;this.finished=true;this.host.finish?.();}
  advance(){
    if(this.finished)return;
    if(this.painted){if(++this.frameDurationCounter<ticks(this.clip.frames[this.index].duration))return;this.frameDurationCounter=0;this.painted=false;this.index++;}
    if(this.index>=this.clip.frames.length){this.index=0;if(++this.cycle>=this.clip.loops){this.complete();return;}}
    const f=this.clip.frames[this.index];if(!this.host.paint(f)){if(++this.missing>=30){this.host.missing?.(f);this.missing=0;this.index++;}return;}
    this.painted=true;this.missing=0;this.frameDurationCounter=0;this.host.enter?.(f);
  }
}
root.ACTAGBA={FRAME,ticks,OP,FrameClock,ScriptContext,compileText,compileSequence,AnimationContext};
})(globalThis);
