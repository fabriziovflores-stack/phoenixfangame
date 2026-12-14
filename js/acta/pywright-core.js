/* JavaScript port of PyWright's World, update loop and blocking script concepts.
   Original PyWright (c) 2007 Saluk; modifications (c) 2012 Wojciech Zylinski.
   BSD-3-Clause; see docs/pywright-license.md. Browser-specific implementation. */
(function(root){
  "use strict";
  class World {
    constructor({request=cb=>requestAnimationFrame(cb),cancel=id=>cancelAnimationFrame(id),maxDelta=100}={}){
      this.all=new Map();this.request=request;this.cancel=cancel;this.maxDelta=maxDelta;this.raf=null;this.last=null;this.updating=false;this.tick=this.tick.bind(this);
    }
    update_order(){return [...this.all.values()].sort((a,b)=>a.pri-b.pri);}
    render_order(){return [...this.all.values()].sort((a,b)=>a.z-b.z);}
    add(key,update,pri=0,z=0){const o={key,update,pri,z,kill:false};this.remove(key);this.all.set(key,o);this.wake();return o;}
    remove(key){const o=this.all.get(key);if(o)o.kill=true;this.all.delete(key);if(!this.all.size&&!this.updating){if(this.raf!==null)this.cancel(this.raf);this.raf=null;this.last=null;}}
    clear(){for(const k of [...this.all.keys()])this.remove(k);}
    wake(){if(this.raf===null&&!this.updating&&this.all.size)this.raf=this.request(this.tick);}
    tick(now){
      this.raf=null;this.updating=true;const dt=this.last===null?0:Math.min(this.maxDelta,Math.max(0,now-this.last));this.last=now;
      try{for(const o of this.update_order())if(!o.kill&&this.all.get(o.key)===o)o.update(dt);}finally{this.updating=false;if(this.all.size)this.wake();else this.last=null;}
    }
  }
  // Commands yield by keeping their continuation. Each continuation is accepted only once.
  class Script {
    constructor({read,dispatch,finish=()=>{}}){this.read=read;this.dispatch=dispatch;this.finish=finish;this.alive=true;this.running=false;this.ready=false;this.waiting=false;}
    start(){if(this.alive&&!this.waiting){this.ready=true;this.pump();}return this;}
    cancel(){this.alive=false;this.ready=false;this.waiting=false;}
    pump(){
      if(this.running||!this.alive)return;this.running=true;
      try{while(this.alive&&this.ready){this.ready=false;const line=this.read();if(line===undefined){this.cancel();this.finish();break;}
        this.waiting=true;let used=false;const next=()=>{if(used||!this.alive)return;used=true;this.waiting=false;this.ready=true;this.pump();};this.dispatch(line,next);
      }}finally{this.running=false;}
    }
  }
  // A cached short sound behaves like mixer.Sound: restart unless a separate channel is requested.
  class SoundCache {
    constructor(make=()=>new Audio()){this.make=make;this.sounds=new Map();}
    prepare(url){if(!url)return null;if(!this.sounds.has(url)){const a=this.make();a.preload="auto";a.src=url;this.sounds.set(url,a);}return this.sounds.get(url);}
    play(url,{volume=1,muted=false,fallback=()=>{}}={}){
      if(muted)return null;const a=this.prepare(url);if(!a){fallback();return null;}
      if(a.pwStop)a.pwStop();let active=true;
      const cleanup=()=>{active=false;a.removeEventListener("error",fail);a.removeEventListener("ended",cleanup);};
      const fail=()=>{if(!active)return;cleanup();fallback();};
      const stop=()=>{cleanup();a.pause();};a.pwStop=stop;
      a.addEventListener("error",fail);a.addEventListener("ended",cleanup);a.muted=false;a.volume=volume;
      try{a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(fail);}catch(_){fail();}
      return {pause:()=>{if(active)stop();}};
    }
    stopAll(){for(const a of this.sounds.values())if(a.pwStop)a.pwStop();}
    forget(url){const a=this.sounds.get(url);if(a&&a.pwStop)a.pwStop();this.sounds.delete(url);}
  }
  root.PWJS={World,Script,SoundCache};
})(globalThis);
