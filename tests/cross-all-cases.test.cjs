/* Audit all authored ACTA cross-examinations using actual engine handlers. */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),F=require("../js/acta/nds-flow.js");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const engine=read("js/engine.js");
const cut=(a,b)=>{const i=engine.indexOf(a),j=engine.indexOf(b,i+a.length);if(i<0||j<0)throw Error(a);return engine.slice(i,j);};
const cases=[];
for(const id of ["caso1","caso2","caso3"]){let d;new Function("ACTA",read("casos/"+id+".js"))({registerCase:(...a)=>d=a.at(-1),registerClip(){},clone:x=>JSON.parse(JSON.stringify(x))});assert.ok(d);cases.push(d);}
const verify=new Function("assert","F","cases",`
let ritmoNDS=true,X=null,mode="cross",busy=false,G,EV_PEND,played,pending,completed,shown,FISCAL="fallas",FISCAL_PRESS=null,WRONG=[];
const ACTA={ndsFlow:F},SFX={ding(){},whoops(){},ok(){}};
const crossReady=()=>mode==="cross"&&!busy,play=(l,d)=>{played=l;pending=d;mode="dialog"},showStatement=()=>{shown++;mode="cross"},endEvidenceScene=()=>{},gameOver=()=>{mode="gameover"},conMusica=x=>x,sacudeTestigo=x=>x;
function finish(){const f=pending;pending=null;assert.equal(typeof f,"function");f();}
`+cut("function press(){","/* Mientras suena")+`\n`+cut("function presentItem(id){","/* Perder de una vez")+`
let stats={testimonies:0,statements:0,reveals:0,correct:0,partial:0,blocked:0,wrong:0};
for(const d of cases)for(const [ref,def] of Object.entries(d.CROSS)){
 stats.testimonies++;
 const ids=new Set(def.statements.map(s=>s.id));assert.equal(ids.size,def.statements.length);
 const set=(s,resueltas=[])=>{G={health:5};mode="cross";busy=false;completed=0;shown=0;pending=null;played=null;WRONG=d.WRONG||[[{text:"wrong"}]];if(!WRONG.length)WRONG=[[{text:"wrong"}]];const list=def.statements.filter(x=>!x.hidden||x.id===s.id);X={def,list,idx:list.indexOf(s),tag:"Contrainterrogatorio",resueltas:new Set(resueltas),done:()=>completed++};};
 for(const s of def.statements){
  stats.statements++;assert.ok(s.press.length,ref+"/"+s.id);
  for(const id of [].concat(s.adds||[],s.revela||[]))assert.ok(ids.has(id),"invalid reveal "+id);
  if(s.requiere)assert.ok(ids.has(s.requiere));
  set(s);const idx=X.idx,list=X.list.slice(),added=[].concat(s.adds||[]).filter(id=>!list.some(x=>x.id===id));
  press();assert.equal(played[0].bubble,"momento");finish();
  if(added.length){stats.reveals++;assert.equal(X.list[X.idx].id,added[0]);finish();}
  else if(!s.ends)assert.equal(X.idx,F.returnIndex(list,idx,s.pressReturn,true));
  assert.equal(mode,"cross");
  if(s.contra){
   const evidence=[].concat(s.contra)[0];set(s,s.requiere?[s.requiere]:[]);presentItem(evidence);finish();
   if(s.sigue){stats.partial++;assert.ok(X.resueltas.has(s.id));if((s.revela||[]).some(id=>!list.some(x=>x.id===id))&&pending)finish();assert.equal(mode,"cross");}
   else{stats.correct++;assert.equal(completed,1);assert.equal(X,null);}
   if(s.requiere){set(s);presentItem(evidence);finish();assert.equal(completed,0);assert.equal(mode,"cross");stats.blocked++;}
  }
  set(s);const before=X.idx;presentItem("__wrong_fixture__");finish();assert.equal(X.idx,before);assert.equal(mode,"cross");stats.wrong++;
 }
}
assert.deepEqual(stats,{testimonies:18,statements:68,reveals:5,correct:18,partial:5,blocked:5,wrong:68});
return stats;
`);console.log("PASS all authored cross-examinations",verify(assert,F,cases));
