/* Independent implementation of a documented PWAA DS command subset.
 * Reference: PhoenixTools scripting/commands.c, blob 14d0e5a16b3ed4d740f63012a890910631395855.
 * No executable or script data from Capcom is included. */
(function(A){"use strict";
const specs=Object.freeze({0x05:{name:"music",argc:2},0x06:{name:"sound",argc:2},0x0b:{name:"speed",argc:1},0x0e:{name:"name",argc:1},0x1a:{name:"swoosh",argc:4},0x1b:{name:"bg",argc:1},0x0c:{name:"wait",argc:1},0x1c:{name:"hidetextbox",argc:1},0x1e:{name:"person",argc:3}});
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
function run(clock,bytes,handlers={},done=()=>{}){
 const instructions=decode(bytes),scope=Symbol("nds-script"),state={pc:0,status:"running",speed:null,waitUntil:null};
 function settle(status,error){if(state.status!=="running")return;state.status=status;state.waitUntil=null;clock.clearScope(scope);done({...state,error});}
 function pump(){
  if(state.status!=="running")return;
  try{
   while(state.pc<instructions.length&&state.status==="running"){
    const i=instructions[state.pc++],a=i.args;
    handlers.trace?.(i,clock.frame());
    if(i.name==="wait"){if(a[0]===0)continue;state.waitUntil=clock.frame()+a[0];clock.setTimeout(()=>{state.waitUntil=null;pump();},a[0]*clock.step,scope);return;}
    if(i.name==="speed"){state.speed=a[0];handlers.speed?.(a[0]);continue;}
    if(i.name==="hidetextbox"){if(a[0]>1)throw Error("Valor hidetextbox no verificado");if(!handlers.textbox)throw Error("Falta adaptador textbox");handlers.textbox(a[0]===0);continue;}
    if(i.name==="person"){if(!handlers.person)throw Error("Falta adaptador person");handlers.person({id:a[0]&0x1fff,flip:!!(a[0]&0x2000),placement:a[0]>>>14,talk:a[1],idle:a[2]});continue;}
    const fn=handlers[i.name];if(typeof fn!=="function")throw Error("Falta adaptador "+i.name);
    if(i.name==="name")fn({id:a[0]>>>8,side:a[0]&15,raw:a[0]});
    else if(i.name==="bg")fn({id:a[0]&0x7fff,shift:!!(a[0]&0x8000)});
    else fn(...a);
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
A.ndsScript=Object.freeze({decode,encode,run,profile,slamGate});
})(ACTA);
