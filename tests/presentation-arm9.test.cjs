/* Actual engine handlers + authored evidence alternatives, simulated UI. */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),F=require("../js/acta/nds-flow.js");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8"),engine=read("js/engine.js");
const cut=(a,b)=>{const i=engine.indexOf(a),j=engine.indexOf(b,i+a.length);if(i<0||j<0)throw Error(a);return engine.slice(i,j);};
const cases=[];
for(const id of ["caso1","caso2","caso3"]){let d;new Function("ACTA",read("casos/"+id+".js"))({registerCase:(...a)=>d=a.at(-1),registerClip(){},clone:x=>JSON.parse(JSON.stringify(x))});cases.push(d);}
const verify=new Function("assert","F","cases",`
let ritmoNDS=true,X,mode,busy=false,G,EV_PEND,WRONG,played,pending,complete,trace,damage=0;
const ACTA={ndsFlow:F},SFX={ding(){},whoops(){},damage(){damage++;}},flash=()=>{},shake=()=>{},drawHealth=()=>{};
const marcaRitmo=e=>trace.push(e),crossReady=()=>mode==="cross"&&!busy,endEvidenceScene=()=>{},showStatement=()=>{mode="cross"},gameOver=()=>{mode="gameover"},conMusica=x=>x,sacudeTestigo=x=>x;
const play=(lines,cb)=>{played=lines;pending=cb;mode="dialog"};
`+cut("function takeDamage(){","/* ejecutor del guion */")+cut("function presentItem(id){","/* Perder de una vez")+`
const counts={alternatives:0,blocked:0,partial:0,correct:0,early:0,trap:0,wrong:0,tutorial:0};
function set(def,s,flags=[],used=false,health=5){
 G={health,tutErr:used};mode="cross";complete=0;pending=null;played=null;trace=[];damage=0;
 const list=def.statements.filter(x=>!x.hidden||x===s);
 X={def,list,idx:list.indexOf(s),resueltas:new Set(flags),done:()=>complete++};
}
function finish(){const cb=pending;pending=null;for(const l of played||[])if(l.damage)takeDamage();cb();}
for(const d of cases)for(const def of Object.values(d.CROSS)){
 WRONG=d.WRONG||cases[0].WRONG;
 for(const r of F.presentationRoutes(def)){
  const s=r.source;set(def,s,r.requires?[r.requires]:[],true);
  const expected=r.kind;assert.equal(F.resolvePresentation(X,r.evidence,true).kind,expected);
  presentItem(r.evidence);assert.equal(trace[0],"presentation "+expected);assert.ok(played);
  if(played[0]?.bubble)assert.equal(played[0].ndsPresent,true);
  finish();if(expected==="correct"){assert.equal(complete,1);assert.equal(X,null);}else{if(pending)finish();assert.equal(mode,"cross");}
  counts[expected]++;counts.alternatives++;
  if(r.requires){set(def,s,[],true);presentItem(r.evidence);assert.equal(trace[0],"presentation blocked");finish();assert.equal(G.health,5);counts.blocked++;}
 }
 for(const s of def.statements){set(def,s,[],true);const idx=X.idx;presentItem("__wrong_fixture__");assert.equal(trace[0],"presentation wrong");assert.equal(G.health,5);finish();assert.equal(G.health,4);assert.equal(X.idx,idx);assert.equal(mode,"cross");counts.wrong++;}
 if(def.firstWrong){set(def,def.statements[0]);presentItem("__wrong_fixture__");assert.equal(trace[0],"presentation tutorial");finish();assert.equal(G.health,5);assert.equal(G.tutErr,1);counts.tutorial++;}
}
const def=cases[0].CROSS.t1;set(def,def.statements[0],[],true,1);WRONG=cases[0].WRONG;presentItem("__wrong_fixture__");finish();assert.equal(G.health,0);assert.equal(mode,"gameover");
assert.equal(counts.wrong,68);assert.ok(counts.alternatives>=23);assert.ok(counts.tutorial>0);return counts;
`);console.log("PASS all evidence routes",verify(assert,F,cases));
