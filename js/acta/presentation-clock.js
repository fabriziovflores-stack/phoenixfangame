/* ACTA 0.3 — CSS sampled by the logical game clock, not document.timeline. */
(function(A,root){"use strict";
 const clock=A.gameClock, doc=root.document;
 if(!doc)return;
 const tracked=new Map();let managed=0,failed=0,transitions=0,completed=0,enabled=typeof root.Element?.prototype.getAnimations==="function";
 const round=x=>Math.round(x*1000)/1000;
 const trace=[];let seq=0,pending=[];
 const timing=A.avTrace={enabled:false,
  start(){trace.length=0;pending=[];this.enabled=true;},stop(){this.enabled=false;pending=[];},
  mark(event,data={}){if(!this.enabled)return null;const r={id:++seq,event,tick:clock.frame(),logicalMs:round(clock.now()),wallMs:round(root.performance.now()),...data};trace.push(r);if(trace.length>4000)trace.shift();return r;},
  visual(event,data={}){const r=this.mark(event,data);if(r)pending.push(r.id);return r;},
  present(){if(!this.enabled||!pending.length)return;const ids=pending;pending=[];this.mark("render boundary",{ids});},
  read(){return trace.map(x=>({...x}));}
 };
 function sync(){
  if(!enabled)return;
  const ds=doc.getElementById("ds");if(!ds)return;
  const now=clock.now();let animations;
  try{animations=ds.getAnimations({subtree:true});}catch(e){enabled=false;failed++;return;}
  const present=new Set(animations);
  for(const [a,state] of tracked)if(!present.has(a)){if(!state.done)timing.mark("CSS removed",{name:state.name,kind:state.kind});tracked.delete(a);}
  for(const a of animations){
   const target=a.effect?.target;
   const element=target?.element||target;
   if(!element||element.closest?.("#title"))continue;
   try{
    let state=tracked.get(a);
    if(!state){
     const kind=typeof a.transitionProperty==="string"?"transition":"animation";
     const name=a.transitionProperty||a.animationName||"animation";
     a.pause();a.currentTime=0;state={birth:now,last:0,kind,name,done:false};tracked.set(a,state);managed++;if(kind==="transition")transitions++;
     timing.mark("CSS start",{name,kind,target:element.id||element.tagName,pseudo:a.effect?.pseudoElement||null});
    }
    const end=a.effect.getComputedTiming().endTime;
    const elapsed=Math.max(0,now-state.birth);
    // Decimal CSS durations round the NDS frame time to tenths of a millisecond.
    const t=Number.isFinite(end)&&elapsed>=end-.05?end:Math.min(end,elapsed);
    if(a.playState==="running")a.pause();
    if(t!==state.last){a.currentTime=t;state.last=t;}
    if(Number.isFinite(end)&&t>=end&&!state.done){state.done=true;completed++;timing.mark("CSS complete",{name:state.name,kind:state.kind,durationMs:round(now-state.birth)});}
   }catch(e){failed++;tracked.delete(a);timing.mark("CSS failure",{message:String(e),name:a.transitionProperty||a.animationName||"animation"});try{a.play();}catch(_){} }
  }
 }
 A.presentationClock={sync,stats:()=>({enabled,active:tracked.size,managed,transitions,completed,failed})};
 clock.onTick(sync);
 clock.onRender(()=>{sync();timing.present();});
})(ACTA,globalThis);
