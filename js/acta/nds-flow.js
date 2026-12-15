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
const api=Object.freeze({graph,input,moveIndex,returnIndex,presentationRoutes,resolvePresentation,guarded,createFlow});
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.ACTA.ndsFlow=api;
})(globalThis);
