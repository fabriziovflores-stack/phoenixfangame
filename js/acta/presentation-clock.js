/* ACTA 0.3 — CSS sampled by the logical game clock, not document.timeline. */
(function(A,root){"use strict";
 const clock=A.gameClock, doc=root.document;
 if(!doc)return;
 const tracked=new Map();let managed=0,failed=0,enabled=typeof root.Element?.prototype.getAnimations==="function";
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
  for(const a of tracked.keys())if(!present.has(a))tracked.delete(a);
  for(const a of animations){
   const target=a.effect?.target;
   if(!target||target.closest?.("#title"))continue;
   try{
    let state=tracked.get(a);
    if(!state){
     a.pause();a.currentTime=0;state={birth:now,last:0};tracked.set(a,state);managed++;
     timing.mark("CSS start",{name:a.animationName||a.transitionProperty||"animation",target:target.id||target.tagName});
    }
    const end=a.effect.getComputedTiming().endTime;
    const t=Math.max(0,Math.min(end,now-state.birth));
    if(a.playState==="running")a.pause();
    if(t!==state.last){a.currentTime=t;state.last=t;}
   }catch(e){failed++;tracked.delete(a);try{a.play();}catch(_){} }
  }
 }
 A.presentationClock={sync,stats:()=>({enabled,active:tracked.size,managed,failed})};
 clock.onTick(sync);
 clock.onRender(()=>{sync();timing.present();});
})(ACTA,globalThis);
