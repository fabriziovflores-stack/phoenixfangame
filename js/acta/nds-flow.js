/* Independent section control model. NDS script observations + corroborating GBA
   reference; host effects and exact ARM9 input/timing remain separate. */
(function(root){"use strict";
const choiceOps=new Set([8,9]),jumpOps=new Set([10,44]);
function graph(parsed){
 const {sections,report}=parsed;
 const far=new Map(report.far.map(x=>[x.index,{section:x.section,offset:x.target}]));
 const target=n=>{const section=n-128;if(!Number.isInteger(n)||!sections[section])throw Error("Sección inválida "+n);return {section,offset:sections[section].start};};
 const edges=[],statements=[];
 for(let section=0;section<sections.length;section++){
  const rows=sections[section].rows;
  for(const r of rows){
   const add=(kind,to,extra={})=>edges.push({section,at:r.offset,kind,to,...extra});
   if(choiceOps.has(r.op))r.args.forEach((a,i)=>add("choice",target(a),{option:i}));
   else if(jumpOps.has(r.op))add(r.op===10?"page-jump":"jump",target(r.args[0]));
   else if(r.op===54){const to=far.get(r.args[0]);if(!to)throw Error("Salto lejano inválido");add("far",to);}
   else if(r.op===15){
    const to=target(r.args[0]);add("press",to,{flag:r.args[1]});
    const halt=rows.find(x=>x.offset>r.offset&&x.op===21);
    if(!halt)throw Error("Declaración sin halt");
    statements.push({section,press:to.section,flag:r.args[1],at:r.offset,halt:halt.offset});
   }
  }
 }
 const groups=[];for(const s of statements){const last=groups.at(-1);if(last&&s.section===last.end+1)last.end=s.section;else groups.push({start:s.section,end:s.section});}
 return {edges,statements,groups,target,far};
}
// One-shot player action tied to a scene identity. Used in the ACTA UI as well.
function input(routes,isCurrent,dispatch){
 if(!Array.isArray(routes)||!routes.length||typeof isCurrent!=="function"||typeof dispatch!=="function")throw Error("Entrada inválida");
 const list=routes.slice();let open=true;
 return {pick(i){if(!open||!isCurrent()||!Number.isInteger(i)||i<0||i>=list.length)return false;open=false;dispatch(list[i],i);return true;},
  cancel(){open=false;},pending:()=>open&&isCurrent()};
}
function moveIndex(index,length,delta){
 if(!Number.isInteger(index)||!Number.isInteger(length)||length<1||index<0||index>=length||![1,-1].includes(delta))return null;
 if(delta===-1&&index===0)return null;
 return {index:(index+delta+length)%length,wrapped:delta===1&&index===length-1};
}
function returnIndex(list,index,rule,preferNext=false){
 if(!Array.isArray(list)||!Number.isInteger(index)||index<0||index>=list.length)throw Error("Declaración inválida");
 if(rule===undefined)return preferNext&&index+1<list.length?index+1:index;
 if(rule==="same")return index;
 if(rule==="next")return moveIndex(index,list.length,1).index;
 if(rule&&typeof rule.statement==="string"){const target=list.findIndex(s=>s.id===rule.statement);if(target>=0)return target;}
 throw Error("Destino de presión inválido");
}
// Independent ACTA evidence resolver. Mirrors the original's ordered lookup
// (section, item, required flag) without importing commercial table entries.
// ACTA's authored tutorial and partial contradictions remain explicit routes.
function presentationRoutes(def){
 if(!def||!Array.isArray(def.statements))throw Error("Testimonio inválido");
 const rows=[];
 for(const s of def.statements){
  for(const id of [].concat(s.contra||[]))rows.push({statement:s.id,evidence:id,requires:s.requiere||null,kind:s.sigue?"partial":"correct",source:s});
  for(const id of [].concat(s.early?.ids||[]))rows.push({statement:s.id,evidence:id,kind:"early",source:s});
  for(const id of [].concat(s.trampa?.ids||[]))rows.push({statement:s.id,evidence:id,kind:"trap",source:s});
 }
 return rows;
}
function resolvePresentation(cross,id,tutorialUsed){
 const statement=cross?.list?.[cross.idx];if(!statement)throw Error("Declaración activa inválida");
 const row=presentationRoutes(cross.def).find(r=>r.statement===statement.id&&r.evidence===id);
 if(!row)return {kind:cross.def.firstWrong&&!tutorialUsed?"tutorial":"wrong",statement};
 if(row.requires&&!cross.resueltas?.has(row.requires))return {kind:"blocked",statement};
 if(row.kind==="partial"&&cross.resueltas?.has(statement.id))return {kind:"resolved",statement};
 return {kind:row.kind,statement};
}
// ACTA record controller: process ownership, single input during transitions,
 // separate grid/detail navigation. The 16-tick page slide is backed by ARM9;
 // the 12/10/10 ticks retain ACTA's visual
 // design; they are NOT asserted to be the complete original DS transition.
const recordProfile=Object.freeze({pageSize:8,columns:4,openFrames:12,changeFrames:10,pageFrames:16,closeFrames:10});
function createRecordSession(clock,phaseChanged=()=>{}){
 const scope=Symbol("court-record");let phase="closed",serial=0,owner=null;
 const set=p=>{phase=p;phaseChanged(p);};
 function reset(){serial++;clock.clearScope(scope);owner=null;set("closed");}
 function transition(from,via,to,frames,prepare,finish){
  if(phase!==from)return false;
  const token=++serial;set(via);
  try{prepare?.();}catch(e){reset();throw e;}
  if(token!==serial)return false;
  clock.setTimeout(()=>{if(token!==serial)return;if(to==="closed")owner=null;set(to);finish?.();},frames*clock.step,scope);
  return true;
 }
 return {
  open(context,prepare,finish){if(phase!=="closed")return false;owner=context;return transition("closed","opening","open",recordProfile.openFrames,prepare,finish);},
  change(prepare,finish,page=false){return transition("open","changing","open",page?recordProfile.pageFrames:recordProfile.changeFrames,prepare,finish);},
  close(prepare,finish){return transition("open","closing","closed",recordProfile.closeFrames,prepare,finish);},
  reset,stats:()=>({phase,serial,owner})
 };
}
function recordNavigate(index,count,action,detail=false){
 if(!Number.isInteger(count)||count<1)return 0;
 index=Math.max(0,Math.min(count-1,index));const per=recordProfile.pageSize,cols=recordProfile.columns;
 if(action==="pageNext"||action==="pagePrev"){
  const d=action==="pageNext"?1:-1;
  if(detail)return (index+d+count)%count;
  const pages=Math.ceil(count/per);return ((Math.floor(index/per)+d+pages)%pages)*per;
 }
 if(action==="left"||action==="right")return (index+(action==="right"?1:-1)+count)%count;
 if(action==="up"||action==="down")return Math.max(0,Math.min(count-1,index+(action==="down"?cols:-cols)));
 return index;
}
// Evidence confirmation is an explicit one-shot action, bound to the
// snapshot at selection time. The caller validates live inventory and scene.
function recordTicket(owner,category,id,valid,commit){
 if(!owner||!["pruebas","perfiles"].includes(category)||typeof id!=="string"||!id||typeof valid!=="function"||typeof commit!=="function")throw Error("Presentación inválida");
 let used=false;
 return {category,id,confirm(){if(used)return false;used=true;if(!valid(owner,category,id))return false;commit(id);return true;},cancel(){used=true;}};
}
function recordKey(key,repeat,view,canPresent){
 if(!["grid","det","inspect"].includes(view))return null;
 if(repeat&&!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(key))return null;
 if(view==="inspect"){
  if(key==="Escape")return "inspectClose";
  if(key==="ArrowLeft")return "inspectPrevious";
  if(key==="ArrowRight"||key==="Enter"||key===" ")return "inspectNext";
  return null;
 }
 if(key==="Escape")return view==="det"?"back":"close";
 if(key==="Tab")return "tab";
 if(/^Arrow(Left|Right|Up|Down)$/.test(key))return key.slice(5).toLowerCase();
 if(key==="Enter"||key===" ")return view==="grid"?"detail":canPresent?"present":null;
 if(key==="p"||key==="P")return canPresent?"present":null;
 return null;
}
function guarded(owner,current,fn){
 let used=false;return (...args)=>{if(used||current()!==owner)return false;used=true;fn(...args);return true;};
}
// Experimental stepper: no commercial glyph decoding, no guessed unknown effects.
// A section-end commits the pending section; player and testimony halts are explicit.
function createFlow(parsed,host={}){
 const g=graph(parsed),sections=parsed.sections;
 let state={status:"idle"},pending=null,press=null,ticket=0;
 const snapshot=()=>({...state,...(state.options?{options:state.options.map(x=>({...x}))}:{}),pending:pending&&{...pending},press:press&&{flag:press.flag,target:{...press.target}},ticket});
 function enter(to){
  const index=sections[to.section]?.rows.findIndex(r=>r.offset===to.offset);
  if(index==null||index<0)throw Error("Destino fuera de instrucción");
  state={status:"running",section:to.section,index};pending=null;press=null;ticket++;
 }
 const ordinary=s=>g.target(128+s);
 function nextSection(){const to=pending??(state.section+1<sections.length?ordinary(state.section+1):null);if(to)enter(to);else{state.status="complete";ticket++;}}
 function step(){
  if(state.status!=="running")return false;
  const r=sections[state.section].rows[state.index++];
  try{
   if(!r)throw Error("Fin sin delimitador");
   host.trace?.({section:state.section,offset:r.offset,op:r.op});if(state.status!=="running")return false;
   if(r.glyph!==undefined){if(typeof host.glyph!=="function")throw Error("Falta adaptador glifo");host.glyph(r.glyph);return true;}
   const a=r.args;
   switch(r.op){
    case 0:break;
    case 13:nextSection();break;
    case 8:case 9:pending=null;state.status="choice";state.options=a.map(g.target);ticket++;break;
    case 10:pending=g.target(a[0]);state.status="page";ticket++;break;
    case 2:case 45:state.status="page";ticket++;break;
    case 46: // ARM9 0x020293e0 clears the page and yields without input.
     if(typeof host.clearPage!=="function")throw Error("Falta adaptador clearPage");
     host.clearPage();state.status="wait";state.frames=1;ticket++;break;
    case 44:pending=g.target(a[0]);break;
    case 54:pending=g.far.get(a[0]);if(!pending)throw Error("Salto lejano desconocido");break;
    case 15:press={target:g.target(a[0]),flag:a[1]};break;
    case 21:state.status="halt";ticket++;break;
    case 41:if(!host.questioning)throw Error("Falta adaptador questioning");host.questioning(a[0]);break;
    case 12:state.status="wait";state.frames=a[0];ticket++;break;
    default:if(typeof host.effect!=="function"||host.effect(r)!==true)throw Error("Opcode sin adaptador: "+r.op.toString(16));
   }
   return true;
  }catch(e){state.status="error";state.error=String(e);ticket++;return false;}
 }
 function resume(kind,value,token){
  if(token!==ticket)return false;
  if(state.status==="choice"&&kind==="choose"){
   if(!Number.isInteger(value)||!state.options[value])return false;
   pending=state.options[value];delete state.options;
  }else if(state.status==="page"&&kind==="advance"){}
  else if(state.status==="wait"&&kind==="elapsed"){if(!Number.isInteger(value)||value<state.frames)return false;delete state.frames;}
  else if(state.status==="halt"){
   if(kind==="press"&&press){enter(press.target);return true;}
   // Provisional navigation supported by the contiguous NDS testimony blocks
   // and the GBA questioning handler: next uses the declared/sequential destination.
   const group=press&&g.groups.find(g=>state.section>=g.start&&state.section<=g.end);
   if(kind==="next"&&group){const to=pending??(sections[state.section+1]?ordinary(state.section+1):null);if(!to)return false;enter(to);return true;}
   if(kind==="previous"&&group&&state.section>group.start){enter(ordinary(state.section-1));return true;}
   if(kind==="section"&&Number.isInteger(value)&&sections[value]){enter(ordinary(value));return true;}
   return false;
  }else return false;
  state.status="running";ticket++;return true;
 }
 return {start(s=0){enter(ordinary(s));},step,resume,stats:snapshot,cancel(){state.status="cancelled";pending=null;press=null;ticket++;}};
}
const api=Object.freeze({graph,input,moveIndex,returnIndex,presentationRoutes,resolvePresentation,recordProfile,createRecordSession,recordNavigate,recordTicket,recordKey,guarded,createFlow});
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.ACTA.ndsFlow=api;
})(globalThis);
