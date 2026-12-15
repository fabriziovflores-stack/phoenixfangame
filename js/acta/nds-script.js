/* Independent implementation of a documented PWAA DS command subset.
 * Reference: PhoenixTools scripting/commands.c, blob 14d0e5a16b3ed4d740f63012a890910631395855.
 * No executable or script data from Capcom is included. */
(function(A){"use strict";
const specs=Object.freeze({"1":{"name":"newline","argc":0},"3":{"name":"textcolor","argc":1},"5":{"name":"music","argc":2},"6":{"name":"sound","argc":2},"11":{"name":"speed","argc":1},"12":{"name":"wait","argc":1},"14":{"name":"name","argc":1},"18":{"name":"screenFade","argc":3},"19":{"name":"showEvidence","argc":1},"20":{"name":"removeEvidence","argc":0},"23":{"name":"newEvidence","argc":1},"26":{"name":"swoosh","argc":4},"27":{"name":"bg","argc":1},"28":{"name":"hidetextbox","argc":1},"29":{"name":"shiftBackground","argc":1},"30":{"name":"person","argc":3},"31":{"name":"hidePerson","argc":0},"34":{"name":"fadeMusic","argc":2},"35":{"name":"pauseMusic","argc":2},"38":{"name":"hideRecord","argc":1},"39":{"name":"shake","argc":2},"43":{"name":"penalty","argc":0},"47":{"name":"animation","argc":2},"66":{"name":"voiceSfx","argc":1},"93":{"name":"centerText","argc":1}});
function decode(bytes,{offset=0,end=bytes.byteLength}={}){
 if(!(bytes instanceof Uint8Array)||!Number.isInteger(offset)||!Number.isInteger(end)||offset<0||end>bytes.length||end<offset||offset%2||end%2)throw Error("Rango LE16 inválido");
 const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),out=[];
 for(let p=offset;p<end;){
  const at=p,opcode=view.getUint16(p,true),spec=specs[opcode];p+=2;
  if(!spec)throw Error("Opcode no implementado 0x"+opcode.toString(16)+" @0x"+at.toString(16));
  if(p+spec.argc*2>end)throw Error("Instrucción truncada @0x"+at.toString(16));
  const args=[];for(let i=0;i<spec.argc;i++,p+=2)args.push(view.getUint16(p,true));
  out.push({opcode,name:spec.name,args,offset:at});
 }return out;
}
function encode(words){const bytes=new Uint8Array(words.length*2),v=new DataView(bytes.buffer);words.forEach((w,i)=>{if(!Number.isInteger(w)||w<0||w>65535)throw Error("Palabra inválida");v.setUint16(i*2,w,true);});return bytes;}
// AGYX ARM9 0x0202a71c and 0x02024790–0x02024964.
// Normal Western dialogue mode only. Alternate mode and skip flags are separate.
const textProfile=Object.freeze({
 speed(raw){if(!Number.isInteger(raw)||raw<0||raw>65535)throw Error("Velocidad inválida");const byte=raw&255;return byte===255?3:byte;},
 normalGlyphFrames(speed){if(!Number.isInteger(speed)||speed<0||speed>255)throw Error("Registro de velocidad inválido");return speed;},
 // ARM9 normal mode: one blip, then one glyph without blip at speed <5;
 // speed >=5 plays every eligible glyph. Silent mode still advances phase.
 voice(counter,frames,{blank=false,enabled=true}={}){
  if(frames===0||blank)return {counter,play:false};
  if(counter===0||frames>=5)return {counter:1,play:enabled};
  return {counter:counter-1,play:false};
 }
});
// Shared semantic dispatch. Raw effect operands are deliberately not translated
// into unverified DS renderer/audio behavior. Hosts must explicitly implement them.
function dispatch(row,handlers,state={}){
 const op=row.opcode??row.op,s=specs[op],a=row.args;
 if(!s||op===0x0c)return false;
 if(!Array.isArray(a)||a.length!==s.argc||a.some(n=>!Number.isInteger(n)||n<0||n>65535))throw Error("Argumentos inválidos");
 const call=(name,...args)=>{if(typeof handlers[name]!=="function")throw Error("Falta adaptador "+name);handlers[name](...args);};
 switch(op){
 case 0x0b:{// AGYX ARM9 0x0202a71c: byte register, 255 aliases to 3.
  state.speed=textProfile.speed(a[0]);handlers.speed?.(state.speed);break;}
 case 0x42:call("voiceSfx",a[0]!==0);break;
 case 0x1c:if(a[0]===2||a[0]===3){call("textboxSlide",a[0]===2);break;}if(a[0]>1)throw Error("Valor hidetextbox no verificado");call("textbox",a[0]===0);break;
 case 0x1e:call("person",{id:a[0]&0x1fff,flip:!!(a[0]&0x2000),placement:a[0]>>>14,talk:a[1],idle:a[2]});break;
 case 0x0e:call("name",{id:a[0]>>>8,side:a[0]&15,raw:a[0]});break;
 case 0x1b:call("bg",{id:a[0]&0x7fff,shift:!!(a[0]&0x8000)});break;
 default:call(s.name,...a);
 }return true;
}
function run(clock,bytes,handlers={},done=()=>{}){
 const instructions=decode(bytes),scope=Symbol("nds-script"),state={pc:0,status:"running",speed:null,waitUntil:null};
 function settle(status,error){if(state.status!=="running")return;state.status=status;state.waitUntil=null;clock.clearScope(scope);done({...state,error});}
 function pump(){
  if(state.status!=="running")return;
  try{
   while(state.pc<instructions.length&&state.status==="running"){
    const i=instructions[state.pc++],a=i.args;
    handlers.trace?.(i,clock.frame());if(state.status!=="running")return;
    if(i.name==="wait"){if(a[0]===0)continue;state.waitUntil=clock.frame()+a[0];clock.setTimeout(()=>{state.waitUntil=null;pump();},a[0]*clock.step,scope);return;}
    if(!dispatch(i,handlers,state))throw Error("Opcode sin ejecución: "+i.opcode);
   }
   settle("completed");
  }catch(e){if(state.status==="running")settle("error",e);else throw e;}
 }
 pump();return {cancel:()=>settle("cancelled"),stats:()=>({...state})};
}
// Reconstructed individual commands from docs/ritmo-nds.md, not a ROM byte dump.
// The two latter commands are separated from the first group in the original.
const profile=Object.freeze({person:2,slam:7,idle:8,talk:9,waitFrames:70,letterFrames:3,cameraFrames:30,
 source:Object.freeze({sha256:"d5738bcaf798a1e5f7a00be9d19510753f8832589760c9eda09a25c83e67161c",section:17,personOffset:0x6352,waitOffset:0x635a,textboxOffset:0x635e,speedOffset:0x636e,occurrences:15,tableEntries:116,sections:114,farTargets:2,cameraOccurrences:50})});
function slamGate(clock,done){return run(clock,encode([0x0c,profile.waitFrames,0x1c,0]),{textbox:visible=>{if(!visible)throw Error("Perfil inesperado");}},r=>{if(r.status==="completed")done();});}
// Clock driver for the section stepper; both linear and section programs use
// dispatch above. Input tickets are accepted only at actual input boundaries.
function createSectionRunner(clock,parsed,flowApi,host={},done=()=>{},opts={}){
 const scope=Symbol("nds-sections"),regs={speed:opts.initialSpeed??3};
 const maxBurst=opts.maxBurst??4096;if(!Number.isInteger(maxBurst)||maxBurst<1||maxBurst>65536)throw Error("Límite inválido");
 let live=false,started=false,pumping=false,delay=null,timer=null,due=null,terminal=null;
 const effects=host.instructions??{};
 const vm=flowApi.createFlow(parsed,{
  trace:r=>host.trace?.({...r,frame:clock.frame()}),
  glyph:n=>{if(typeof host.glyph!=="function"||typeof host.glyphFrames!=="function")throw Error("Falta política de glifos");
   const frames=host.glyphFrames(regs.speed);if(!Number.isInteger(frames)||frames<0||frames>65535)throw Error("Velocidad de glifo no resuelta: "+regs.speed);
   host.glyph(n);delay=frames;},
  clearPage:()=>{if(typeof host.clearPage!=="function")throw Error("Falta adaptador clearPage");host.clearPage();},
  questioning:n=>{if(typeof host.questioning!=="function")throw Error("Falta adaptador questioning");host.questioning(n);},
  effect:r=>dispatch(r,effects,regs)||(typeof host.effect==="function"&&host.effect(r)===true)
 });
 const stats=()=>({...vm.stats(),...(terminal?{status:terminal.status,error:terminal.error}:{}),speed:regs.speed,live,waitUntil:due});
 function finish(status,error){if(!live)return;live=false;clock.clearScope(scope);timer=null;due=null;terminal={status,error};if(status!=="complete")vm.cancel();done(stats());}
 function later(frames,cb){due=clock.frame()+frames;timer=clock.setTimeout(()=>{timer=null;due=null;if(live)cb();},frames*clock.step,scope);}
 function pump(){
  if(!live||pumping||timer!==null)return;pumping=true;let notify=null;
  try{
   for(let n=0;n<maxBurst&&live;n++){
    const s=vm.stats();
    if(s.status==="complete"||s.status==="error"){finish(s.status,s.error);return;}
    if(s.status==="wait"){
     if(s.frames===0){vm.resume("elapsed",0,s.ticket);continue;}
     later(s.frames,()=>{if(vm.resume("elapsed",s.frames,s.ticket))pump();else finish("error","Espera obsoleta");});return;
    }
    if(s.status!=="running"){notify=stats();break;}
    delay=null;vm.step();
    if(!live)return;
    if(delay>0){later(delay,pump);return;}
   }
   if(live&&timer===null&&!notify){const s=vm.stats();if(s.status==="complete"||s.status==="error")finish(s.status,s.error);else if(s.status!=="running"&&s.status!=="wait")notify=stats();else if(s.status==="wait")later(s.frames||1,()=>{if(vm.resume("elapsed",s.frames,s.ticket))pump();else finish("error","Espera obsoleta");});else finish("error","Presupuesto de instrucciones agotado");}
  }catch(e){if(live)finish("error",String(e));else throw e;}finally{pumping=false;}
  if(notify&&live)try{host.onInput?.(notify);}catch(e){if(live)finish("error",String(e));else throw e;}
 }
 return {start(section=0){if(started)throw Error("Intérprete de un solo uso");started=true;live=true;try{vm.start(section);}catch(e){finish("error",String(e));return;}pump();},
  resume(kind,value,ticket){if(!live||pumping||timer!==null||kind==="elapsed")return false;if(!vm.resume(kind,value,ticket))return false;pump();return true;},
  cancel(){finish("cancelled");},stats};
}
// AGYX 0202DFFC: pressure countdown 57; 0202DD10: scroll parameter 30.
// 0201C518/580: text layer offset starts at -81, advances 4 per update.
// Scripted objections retain ACTA's approved bubble duration until their
// independent animation/voice durations are verified.
const interruptionProfile=Object.freeze({pressFrames:57,cameraFrames:30,boxPixels:81,boxStep:4,boxFrames:21,objectionFrames:60,objectionGap:4,presentInitial:10,presentVoice:46,presentAfterCamera:20});
function createInterruption(clock,host={}){
 const scope=Symbol("interruption");let phase="idle",serial=0;
 const mark=p=>{phase=p;host.trace?.(p,clock.frame());};
 const clear=()=>{serial++;clock.clearScope(scope);};
 function cancel(){clear();if(phase!=="idle"){phase="idle";host.cancel?.();}}
 function start(kind,done,{pressure=false,presentation=false,legacy=false}={}){
  cancel();const token=serial,valid=()=>serial===token;
  mark("bubble");host.show?.(kind);
  if(!valid())return;
  const frames=pressure?interruptionProfile.pressFrames:presentation&&!legacy?interruptionProfile.presentInitial+interruptionProfile.presentVoice:interruptionProfile.objectionFrames;
  if(presentation&&!legacy)clock.setTimeout(()=>{if(valid()){mark("presentation-pulse");host.pulse?.();}},interruptionProfile.presentInitial*clock.step,scope);
  const hide=()=>{if(!valid())return;host.hide?.(kind);if(!valid())return;mark("bubble-hidden");
   const finish=()=>{if(!valid())return;mark("handoff");if(!valid())return;phase="idle";done();};
   const gap=pressure||presentation&&!legacy?0:interruptionProfile.objectionGap;
   if(gap)clock.setTimeout(finish,legacy?70:gap*clock.step,scope);else finish();
  };
  clock.setTimeout(hide,legacy?1000:frames*clock.step,scope);
 }
 return {start,cancel,stats:()=>({phase,serial})};
}
function slideTextbox(clock,paint,done,direction="in"){
 if(direction!=="in"&&direction!=="out")throw Error("Dirección de cuadro inválida");
 const scope=Symbol("textbox-slide");let live=true,tick=0;
 const cancel=()=>{if(!live)return;live=false;clock.clearScope(scope);};
 const update=()=>{if(!live)return;tick++;paint(direction==="in"?Math.max(0,interruptionProfile.boxPixels-tick*interruptionProfile.boxStep):Math.min(interruptionProfile.boxPixels,tick*interruptionProfile.boxStep));
  if(!live)return;if(tick>=interruptionProfile.boxFrames){cancel();done();}else clock.requestAnimationFrame(update,scope);
 };
 paint(direction==="in"?interruptionProfile.boxPixels:0);if(live)clock.requestAnimationFrame(update,scope);
 return {cancel,stats:()=>({live,tick})};
}
A.ndsScript=Object.freeze({decode,encode,run,dispatch,createSectionRunner,profile,textProfile,interruptionProfile,createInterruption,slideTextbox,slamGate,supported:Object.freeze(Object.keys(specs).map(Number))});
})(ACTA);
