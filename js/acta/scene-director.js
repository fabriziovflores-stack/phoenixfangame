/* ACTA Engine — director declarativo sobre el reloj lógico. */
(function(A){"use strict";
function createSceneDirector(clock,actions={},onTrace=()=>{}){
 let active=null,serial=0;
 const own=(obj,k)=>Object.prototype.hasOwnProperty.call(obj,k);
 function number(n,k,integer=false){if(!Number.isFinite(n)||n<0||(integer&&!Number.isInteger(n)))throw Error("Valor inválido: "+k);}
 function validate(nodes,depth=0,parallel=false,count={n:0}){
  if(!Array.isArray(nodes)||depth>16)throw Error("Secuencia inválida");
  for(const n of nodes){
   if(++count.n>512||!n||typeof n!=="object")throw Error("Nodo inválido");
   switch(n.op){
    case "waitFrames":number(n.frames,"frames",true);break;
    case "waitMs":number(n.ms,"ms");break;
    case "waitEvent":if(typeof n.event!=="string"||!n.event)throw Error("Evento inválido");number(n.timeoutFrames??600,"timeoutFrames",true);break;
    case "parallel":if(!Array.isArray(n.branches)||!n.branches.length)throw Error("Paralelo vacío");for(const b of n.branches)validate(b,depth+1,true,count);break;
    case "sequence":validate(n.steps,depth+1,parallel,count);break;
    default:if(!own(actions,n.op)||typeof actions[n.op].run!=="function")throw Error("Acción desconocida: "+n.op);
     if(parallel&&!actions[n.op].parallel)throw Error("Acción exclusiva en paralelo: "+n.op);
     actions[n.op].validate?.(n);
   }
  }return nodes;
 }
 function trace(r,event,data={}){try{onTrace({id:r.id,frame:clock.frame(),event,...data});}catch(_){}}
 function settle(r,status,error){
  if(active!==r)return;active=null;r.live=false;clock.clearScope(r.scope);r.listeners.clear();
  for(const cleanup of [...r.cleanups].reverse())try{cleanup(status);}catch(e){console.error("ACTA director cleanup",e);}
  r.cleanups.clear();trace(r,status,error?{error:String(error)}:{});r.done({status,error,id:r.id});
 }
 function emit(name,data){
  const r=active;if(!r||typeof name!=="string")return false;
  const e={name,data,frame:clock.frame()};r.events.set(name,e);trace(r,"emit",{name});
  for(const f of [...r.listeners])if(r.live)f(e);return true;
 }
 function run(nodes,done=()=>{}){
  validate(nodes);if(active)throw Error("Ya hay una secuencia activa");
  const r={id:++serial,scope:Symbol("director"),live:true,done,cleanups:new Set(),events:new Map(),listeners:new Set()};active=r;
  const fail=e=>settle(r,"error",e instanceof Error?e:Error(String(e)));
  const ctx={live:()=>r.live,frame:()=>clock.frame(),emit:(n,d)=>r.live&&active===r&&emit(n,d),
   defer(fn){if(r.live)r.cleanups.add(fn);},
   afterFrames(n,fn){if(!r.live)return null;return clock.setTimeout(()=>{if(r.live)try{fn();}catch(e){fail(e);}},n*clock.step,r.scope);},
   cancelTimer:id=>clock.clearTimeout(id)};
  function list(steps,complete){let i=0;const next=()=>{if(!r.live)return;if(i===steps.length)return complete();node(steps[i++],next);};next();}
  function node(n,next){
   if(!r.live)return;let finished=false;
   const finish=error=>{if(finished||!r.live)return;finished=true;if(error)return fail(error);trace(r,"action end",{op:n.op});next();};
   trace(r,"action start",{op:n.op});
   try{
    if(n.op==="waitFrames"||n.op==="waitMs"){const ms=n.op==="waitFrames"?n.frames*clock.step:n.ms;if(ms===0)return finish();clock.setTimeout(finish,ms,r.scope);return;}
    if(n.op==="waitEvent"){
     if(r.events.has(n.event)&&!n.futureOnly){r.events.delete(n.event);return finish();}
     const listener=e=>{if(e.name!==n.event)return;r.listeners.delete(listener);r.events.delete(n.event);clock.clearTimeout(timer);finish();};
     r.listeners.add(listener);const timer=clock.setTimeout(()=>{r.listeners.delete(listener);finish(Error("Tiempo agotado: "+n.event));},(n.timeoutFrames??600)*clock.step,r.scope);return;
    }
    if(n.op==="sequence")return list(n.steps,finish);
    if(n.op==="parallel"){let left=n.branches.length;for(const b of n.branches){if(!r.live)break;list(b,()=>{if(--left===0)finish();});}return;}
    actions[n.op].run(n,ctx,finish);
   }catch(e){if(r.live)fail(e);else throw e;}
  }
  trace(r,"start");list(nodes,()=>settle(r,"completed"));
  return {id:r.id,cancel:()=>{if(active===r)settle(r,"cancelled");},running:()=>active===r};
 }
 return {run,validate,emit,cancel:()=>{if(active)settle(active,"cancelled");},stats:()=>active?{running:true,id:active.id,events:[...active.events.keys()]}:{running:false}};
}
A.createSceneDirector=createSceneDirector;
})(ACTA);
