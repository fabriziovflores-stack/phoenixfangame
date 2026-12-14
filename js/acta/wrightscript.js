/* WrightScript subset for ACTA CERO. Based on documented PyWright commands.
   See docs/pywright-license.md. No eval, Python or remote resource execution. */
(function(root){
"use strict";
const err=(line,msg)=>new Error("WrightScript, línea "+line+": "+msg);
const ident=/^[\w.-]+$/;
const commands=new Set(["text","char","emo","bg","mus","sfx","pause","shake","flash","set","setflag","delflag","flag","label","goto","resume","cross","statement","endcross","clearcross","addev","delev","present"]);
function parse(source){
  const code=[],labels=new Map();
  String(source).replace(/^\uFEFF/,"").split(/\r?\n/).forEach((raw,i)=>{
    const s=raw.trim(),line=i+1;if(!s||s.startsWith("#")||s.startsWith("//"))return;
    let op,arg;
    if(s.startsWith('"')){if(!s.endsWith('"')||s.length<2)throw err(line,"falta cerrar las comillas");op="text";arg=s.slice(1,-1);}
    else {const m=/^(\S+)(?:\s+(.*))?$/.exec(s);op=m[1];arg=m[2]||"";if(op==="textbox")op="text";}
    if(!commands.has(op))throw err(line,"comando no implementado: "+op);
    if(op==="label"){if(!arg||labels.has(arg))throw err(line,"etiqueta vacía o duplicada: "+arg);labels.set(arg,code.length);}
    code.push({op,arg,line});
  });
  const crosses=new Map();
  for(let i=0;i<code.length;i++){
    const c=code[i];if(c.op==="statement"||c.op==="endcross")throw err(c.line,"fuera de cross");
    if(c.op!=="cross")continue;
    const a=c.arg.split(/\s+/).filter(Boolean),tag=a.find(x=>!x.includes("=")),fail=a.find(x=>x.startsWith("fail="))?.slice(5)||"none";
    if(tag){if(labels.has(tag))throw err(c.line,"etiqueta de cross duplicada");labels.set(tag,i);}
    let j=i+1,statements=[];
    while(j<code.length&&code[j].op!=="endcross"){
      const st=code[j],t=code[j+1];if(st.op!=="statement"||t?.op!=="text")throw err(st.line,"se requiere statement seguido de una línea de texto");
      const match=/^(.*?)(?:\s+test=([\w.-]+))?$/.exec(st.arg),id=match[1].trim();
      if(!id||statements.some(x=>x.id===id))throw err(st.line,"declaración vacía o duplicada");
      statements.push({id,test:match[2],text:t.arg});j+=2;
    }
    if(j===code.length||!statements.length)throw err(c.line,"cross sin endcross o sin declaraciones");
    crosses.set(i,{tag,fail,statements,end:j+1});i=j;
  }
  return {code,labels,crosses};
}
const markup=(s,line)=>{
  // Compatibilidad con las marcas documentadas de esta adaptación.
  const out=s.replace(/\{n\}/g,"\n").replace(/\{p(?:\s*(\d+))?\}/g,(_,ticks)=>"{PWPAUSE:"+(ticks||27)+"}").replace(/\{s\}/g,"[s]").replace(/\{f\}/g,"[f]");
  if(/\{(?!PWPAUSE:\d+\})[^}]+\}/.test(out))throw err(line,"marca de texto no implementada");
  return out;
};
function run(program,host,{maxSteps=10000}={}){
  let ip=0,steps=0,cross=null,resumeAt=null,actor=null,emotion="normal",flow;
  const vars=Object.create(null),has=k=>Object.prototype.hasOwnProperty.call(vars,k),truth=k=>has(k)&&!["","false","0"].includes(String(vars[k]).toLowerCase());
  const subst=s=>s.replace(/\$([\w.-]+)/g,(_,k)=>String(vars[k]??""));
  const jump=(label,c)=>{if(!program.labels.has(label))throw err(c.line,"etiqueta inexistente: "+label);ip=program.labels.get(label);};
  const handle=(c,fn)=>{try{fn();}catch(e){flow?.cancel();host.error(e);}};
  function crossUI(next,c,start=0){
    const list=cross.spec.statements.filter(st=>!st.test||truth(st.test)).map(st=>({...st,text:markup(subst(st.text),c.line)}));
    if(!list.length)throw err(c.line,"no hay declaraciones visibles");
    const idx=Math.min(start,list.length-1);
    host.cross({actor:cross.actor,emotion:cross.emotion,list,idx,tag:cross.spec.tag},(action,id,evidence)=>handle(c,()=>{
      if(!flow.alive)return;
      const k=action==="press"?"press "+id:evidence+" "+id;
      const found=program.labels.has(k);const label=found?k:cross.spec.fail;
      const original=cross.spec.statements.findIndex(st=>st.id===id);
      cross.resumeId=cross.spec.statements[original+1]?.id||cross.spec.statements[0].id;
      if(!found&&action==="press"){cross.resumeId=id;return crossUI(next,c,list.findIndex(st=>st.id===id));}
      jump(label,c);next();
    }));
  }
  flow=new PWJS.Script({
    read:()=>{if(++steps>maxSteps)throw Error("WrightScript: límite de instrucciones (posible bucle)");return program.code[ip++];},
    finish:()=>host.finish(),
    dispatch:(c,next)=>handle(c,()=>{
      const arg=subst(c.arg),a=arg.split(/\s+/).filter(Boolean),op=c.op,need=()=>{if(!a.length)throw err(c.line,"falta argumento");};
      switch(op){
        case "label":return next();
        case "set":{need();if(!ident.test(a[0]))throw err(c.line,"variable inválida");vars[a[0]]=a.slice(1).join(" ");return next();}
        case "setflag":need();vars[a[0]]="true";return next();
        case "delflag":need();delete vars[a[0]];return next();
        case "flag":{
          need();const fail=a.at(-1)?.startsWith("fail=")?a.pop().slice(5):null;
          let dest=a.pop();if(dest!=="?"&&dest.endsWith("?")){a.push(dest.slice(0,-1));dest="?";}
          if(!a.length||a.length%2===0||a.some((v,i)=>i%2?!(v==="AND"||v==="OR"):!ident.test(v)))throw err(c.line,"expresión flag inválida");
          // AND tiene precedencia sobre OR, como en PyWright.
          let ok=false,group=has(a[0]);for(let i=1;i<a.length;i+=2){if(a[i]==="AND")group=group&&has(a[i+1]);else{ok=ok||group;group=has(a[i+1]);}}ok=ok||group;
          if(ok&&dest!=="?")jump(dest,c);else if(!ok&&fail)jump(fail,c);else if(!ok&&dest==="?")ip++;return next();}
        case "goto":{need();const fail=a.find(x=>x.startsWith("fail="))?.slice(5),dest=a.filter(x=>!x.startsWith("fail=")).join(" ");resumeAt=ip;jump(program.labels.has(dest)?dest:fail||dest,c);return next();}
        case "char":need();actor=a[0];emotion=a.find(x=>x.startsWith("e="))?.slice(2).replace(/\((?:blink|talk)\)$/,"")||"normal";host.character(actor,emotion);return next();
        case "emo":need();emotion=a[0];host.character(actor,emotion);return next();
        case "bg":need();host.background(a[0]);actor=null;return next();
        case "text":return host.text({actor,emotion,text:markup(arg,c.line)},next);
        case "mus":host.music(arg||null);return next();
        case "sfx":{need();const after=Number(a.find(x=>x.startsWith("after="))?.slice(6)||0),volume=Number(a.find(x=>x.startsWith("volume="))?.slice(7)||100);if(!Number.isFinite(after)||after<0||!Number.isFinite(volume)||volume<0||volume>100)throw err(c.line,"sfx inválido");host.sound(a[0],after*1000/60,volume/100);return next();}
        case "pause":{const n=Number(a[0]||60);if(!Number.isFinite(n)||n<0)throw err(c.line,"pausa inválida");return host.pause(n*1000/60,next);}
        case "shake":case "flash":{const n=Number(a[0]||24);if(!Number.isFinite(n)||n<0)throw err(c.line,"duración inválida");return host.effect(op,n*1000/60,a.includes("nowait"),next);}
        case "addev":case "delev":need();host.evidence(a[0],op==="addev");return next();
        case "present":return host.present(a.includes("noback"),id=>handle(c,()=>{if(id===null)return next();jump(program.labels.has(id)?id:a.find(x=>x.startsWith("fail="))?.slice(5)||"none",c);next();}));
        case "cross":{const spec=program.crosses.get(ip-1);if(!actor)throw err(c.line,"cross requiere char");cross={spec,actor,emotion,resumeInstruction:ip-1,resumeId:null};ip=spec.end;return crossUI(next,c);}
        case "resume":if(cross){const list=cross.spec.statements.filter(st=>!st.test||truth(st.test));const n=list.findIndex(st=>st.id===cross.resumeId);return crossUI(next,c,Math.max(0,n));}if(resumeAt===null)throw err(c.line,"resume sin goto");ip=resumeAt;return next();
        case "clearcross":cross=null;return next();
        default:throw err(c.line,"comando fuera de contexto");
      }
    })
  });
  try{flow.start();}catch(e){flow.cancel();host.error(e);}
  return {cancel:()=>flow.cancel(),vars,flow};
}
root.WrightScript={parse,run,markup};
})(globalThis);
