/* ACTA Engine 0.3 — reloj lógico NDS. Código propio. */
(function(root){"use strict";
const HZ=59.8261,EPS=1e-6;
function createFrameClock({hz=HZ,maxSteps=5,onError=e=>{throw e}}={}){
 if(!Number.isFinite(hz)||hz<=0||!Number.isInteger(maxSteps)||maxSteps<1)throw Error("Reloj inválido");
 const step=1000/hz,jobs=new Map(),tickListeners=new Set(),renderListeners=new Set();let tick=0,acc=0,last=null,serial=0,paused=false,dropped=0,inside=false;
 const now=()=>tick*step;
 function add(fn,ms,repeat,scope,raf=false){
  if(typeof fn!=="function")throw TypeError("Callback inválido");
  const period=Math.max(0,Number.isFinite(+ms)?+ms:0),id=++serial;
  jobs.set(id,{id,fn,scope,repeat,period:Math.max(period,EPS),raf,at:now()+period,earliest:tick+1});return id;
 }
 function cancel(id){jobs.delete(id);}
 function clearScope(scope){for(const [id,j] of jobs)if(j.scope===scope)jobs.delete(id);}
 function one(){
  tick++;
  const time=now(),due=[...jobs.values()].filter(j=>j.earliest<=tick&&j.at<=time+EPS).sort((a,b)=>a.at-b.at||a.id-b.id);
  for(const j of due){
   if(jobs.get(j.id)!==j)continue;
   if(j.repeat){const n=Math.max(1,Math.floor((time-j.at+EPS)/j.period)+1);j.at+=n*j.period;j.earliest=tick+1;}
   else jobs.delete(j.id);
   try{if(j.raf)j.fn(time);else j.fn();}catch(e){onError(e);}
  }
  for(const fn of tickListeners)try{fn(time);}catch(e){onError(e);}
 }
 function stepTicks(n=1){if(!Number.isInteger(n)||n<0||inside)throw Error("Paso inválido");if(paused)return 0;inside=true;try{for(let i=0;i<n;i++)one();}finally{inside=false;}return n;}
 function advance(stamp){
  if(!Number.isFinite(stamp))return 0;if(paused){last=null;return 0;}
  if(last===null){last=stamp;return 0;}if(stamp<last)return 0;
  acc+=stamp-last;last=stamp;let due=Math.floor((acc+EPS)/step);
  if(due>maxSteps){const omit=due-maxSteps;dropped+=omit;acc-=omit*step;due=maxSteps;}
  acc=Math.max(0,acc-due*step);return stepTicks(due);
 }
 function pause(value=true){paused=!!value;last=null;acc=0;}
 return {hz,step,now,frame:()=>tick,advance,stepTicks,pause,clearScope,
  onTick(fn){tickListeners.add(fn);return ()=>tickListeners.delete(fn);},onRender(fn){renderListeners.add(fn);return ()=>renderListeners.delete(fn);},render(){for(const fn of renderListeners)try{fn(now());}catch(e){onError(e);}},
  setTimeout:(f,ms,scope="scene")=>add(f,ms,false,scope),setInterval:(f,ms,scope="scene")=>add(f,ms,true,scope),
  clearTimeout:cancel,clearInterval:cancel,requestAnimationFrame:(f,scope="scene")=>add(f,step,false,scope,true),cancelAnimationFrame:cancel,
  stats:()=>({tick,ms:now(),pending:jobs.size,dropped,paused,scopes:[...jobs.values()].reduce((o,j)=>(o[j.scope]=(o[j.scope]||0)+1,o),{})})};
}
root.ACTA.createFrameClock=createFrameClock;
root.ACTA.gameClock=createFrameClock({onError:e=>console.error("ACTA clock:",e)});
if(typeof root.requestAnimationFrame==="function"&&root.document){
 const clock=root.ACTA.gameClock;
 function frame(stamp){try{clock.advance(stamp);clock.render();}finally{root.requestAnimationFrame(frame);}}
 const visibility=()=>clock.pause(root.document.hidden);
 root.document.addEventListener("visibilitychange",visibility);visibility();root.requestAnimationFrame(frame);
}
})(globalThis);
const gameTime=ACTA.gameClock;
