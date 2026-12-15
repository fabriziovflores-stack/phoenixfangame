/* Test actual engine choice and cross methods with simulated UI and dialogue. */
const fs=require("node:fs"),path=require("node:path"),F=require("../js/acta/nds-flow.js");
const s=fs.readFileSync(path.join(__dirname,"../js/engine.js"),"utf8");
const cut=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);if(i<0||j<0)throw Error(a);return s.slice(i,j);};
const test=new Function("F",`
const ACTA={ndsFlow:F};let ritmoNDS=false,X=null,mode="idle",busy=false,pc=5,checkpoint=0,G={health:5},pending=null,shown=0,done=0,played=[];
const SFX={ok(){},whoops(){},ding(){}},FISCAL="fiscal",FISCAL_PRESS=null;
const $=()=>({classList:{remove(){}}}),musicaAuto=()=>{},music=()=>{},renderControls=()=>{},perder=()=>done++;
const say=(line,cb)=>cb(),play=(lines,cb)=>{played.push(lines);mode="dialog";pending=cb;};
function finish(){const cb=pending;pending=null;cb();}
const showStatement=()=>{mode="cross";shown++;},crossReady=()=>mode==="cross"&&!busy,advanceCrossText=()=>{},gameOver=()=>{mode="gameover";};
const assert=(x,m)=>{if(!x)throw Error(m);};const CMD={`+cut("  choice(st,done){","  present(st,done){")+`};
CMD.choice({who:"jueza",options:[{t:"bad",w:[]},{t:"good",ok:true}]},()=>done++);
const first=X;first.pick(0);assert(first.pick(1)===false&&played.length===1,"double pick blocked");finish();assert(X!==first&&mode==="choice","wrong option reopens choice");assert(first.pick(1)===false,"old choice cannot dispatch");X.pick(1);finish();assert(done===1,"correct option completes once");
`+cut("function move(d){","/* Mientras suena")+`
const a={id:"a",press:[{text:"a"}]},b={id:"b",press:[{text:"b"}]},c={id:"c",hidden:true,press:[{text:"c"}]};
const set=(statements,idx=0)=>{X={def:{statements,fiscal:false},list:statements.filter(s=>!s.hidden),idx,done:()=>done++};mode="cross";};
set([a,b,c]);move(-1);assert(X.idx===0,"no backwards wrap");move(1);assert(X.idx===1,"next");move(1);assert(X.idx===0&&X.loops===1,"loop");
press();finish();assert(X.idx===0,"legacy press returns same");
set([{...a,pressReturn:"next"},b]);press();finish();assert(X.idx===1,"explicit next");
set([a,{...b,pressReturn:{statement:"a"}}],1);press();finish();assert(X.idx===0,"explicit ID");
set([{...a,adds:"c"},b,c]);press();finish();assert(X.list.map(s=>s.id).join()==="a,c,b"&&X.idx===1,"hidden statement inserted");finish();assert(mode==="cross","new statement displayed");
ritmoNDS=true;set([a,b]);press();finish();assert(X.idx===1,"NDS default advances to next visible statement");
press();finish();assert(X.idx===1,"last statement stays unless explicit route");
set([{...a,pressReturn:"same"},b]);press();finish();assert(X.idx===0,"explicit same overrides NDS default");
set([{...a,adds:"c"},b,c]);press();finish();assert(X.list[X.idx].id==="c","hidden reveal priority");finish();
set([a,b]);press();const stale=pending;set([b,a]);const current=X,prev=shown;stale();assert(X===current&&shown===prev,"old press cannot change another testimony");
return {done,shown};
`);
console.log("PASS actual choice and cross handlers",test(F));
