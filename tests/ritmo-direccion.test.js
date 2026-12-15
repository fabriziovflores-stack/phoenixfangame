/* node tests/ritmo-direccion.test.js */
const fs=require("node:fs"),path=require("node:path");
const source=fs.readFileSync(path.join(__dirname,"../js/engine.js"),"utf8");
const cut=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)+1));
new Function(`
// Adaptador para las pruebas aisladas con reloj simulado preexistente.
const ACTA={};
${fs.readFileSync(path.join(__dirname,"../js/acta/nds-script.js"),"utf8")}
const gameTime={step:1000/59.8261,frame:()=>Math.round(now/(1000/59.8261)),clearScope:()=>{},now:()=>typeof now==="number"?now:Date.now(),setTimeout:(...a)=>setTimeout(...a),clearTimeout:(...a)=>clearTimeout(...a),setInterval:(...a)=>setInterval(...a),clearInterval:(...a)=>clearInterval(...a),requestAnimationFrame:(...a)=>requestAnimationFrame(...a),cancelAnimationFrame:(...a)=>cancelAnimationFrame(...a)};

let EV_PEND=null,evCues=[],now=0,id=0,typing=false,tTimer=null,talk=0,canTalk=true,seqOn=false,cur={mood:"normal"},done=0,cues=0,musicCalls=[];
let jobs=new Map();
const location={search:"?ritmo=nds"},performance={now:()=>now},Date={now:()=>now};
function schedule(fn,ms,repeat){jobs.set(++id,{fn,at:now+ms,ms,repeat});return id;}
const setTimeout=(f,m)=>schedule(f,m,false),setInterval=(f,m)=>schedule(f,m,true),clearTimeout=k=>jobs.delete(k),clearInterval=clearTimeout;
function tickTo(end){for(let guard=0;guard<20000;guard++){const next=[...jobs].sort((a,b)=>a[1].at-b[1].at)[0];if(!next||next[1].at>end){now=end;return;}const [k,j]=next;now=j.at;if(j.repeat)j.at+=j.ms;else jobs.delete(k);j.fn();}throw Error("timer loop");}
const el={innerHTML:"",style:{},classList:{add(){},remove(){}},appendChild(){}},$=()=>el,document={createElement:()=>({textContent:""})};
const partirFrase=(el,s)=>s.includes("|")?s.split("|"):null,esc=s=>s,renderSprite=()=>{},setSpeech=v=>{talk=+!!v;},shake=()=>{},flash=()=>{},anim=()=>{};
const evidenceCue=c=>evCues.push(c),muestraEvPend=()=>{EV_PEND=null;};
const SFX={blip(){cues++;},type(){cues++;}},music=(k)=>musicCalls.push(k),MUSIC_GAME={objecion:1},TRACKS={},TRACK_ALIAS={};
const assert=(x,m)=>{if(!x)throw Error(m);};
`+cut("const NDS_HZ=","let G={},")+cut("const CODE_RE=","/* Si una frase")+cut("function typeText(","function esc(")+`
assert(plainText("[v=4]A[p=15][bgm=objecion][ev=autopsia:left][evside=auto][ev=off]B")==="AB","markup hidden");
typeText.vel=35;typeText("AB[p=15][v=6]CD[bgm=objecion]E","",700,()=>done++);
tickTo(100);assert(typing&&!talk&&musicCalls.length===0,"pause closes mouth");
tickTo(1500);assert(done===1&&cues===3&&musicCalls.join()==="objecion"&&!talk,"sound and music");
typeText("AB|CD","",700,()=>done++);tickTo(2000);assert(!!typeText.pending,"pagination");typeText.pending();tickTo(2500);assert(done===2,"second page");
typeText("FREEZE","",700,()=>done+=10);typeText.pause();const frozen=cues;tickTo(2900);assert(cues===frozen,"record freezes writing");typeText.resume();tickTo(3400);assert(done===12,"record resumes writing");done-=10;
typeText("old","",700,()=>done+=100);const old=typeText.finish;typeText("new","",700,()=>done++);old();typeText.finish();typeText.finish();assert(done===3,"finish once");
typeText("AB[p=60][bgm=objecion]C","",700,()=>done++);tickTo(3500);assert(musicCalls.length===1,"music after pause, not before");typeText.finish();assert(done===4&&musicCalls.length===2,"skip persistent music");
typeText("A[ev=autopsia]B[p=30][ev=cinturon:left]C[ev=off]","",700,()=>{});const n=now;tickTo(n+100);assert(evCues.join()==="ev=autopsia","first cue before pause");typeText.finish();assert(evCues.join()==="ev=autopsia,ev=cinturon:left,ev=off","skip applies pending evidence cues in order");
`)();
new Function(`
// Adaptador para las pruebas aisladas con reloj simulado preexistente.
const gameTime={step:1000/59.8261,now:()=>typeof now==="number"?now:Date.now(),setTimeout:(...a)=>setTimeout(...a),clearTimeout:(...a)=>clearTimeout(...a),setInterval:(...a)=>setInterval(...a),clearInterval:(...a)=>clearInterval(...a),requestAnimationFrame:(...a)=>requestAnimationFrame(...a),cancelAnimationFrame:(...a)=>cancelAnimationFrame(...a)};

let now=0,fn=null,seqOn=false,seqUntil=0,seqTimer=null,painted=[],sounds=[],finished=0;
const Date={now:()=>now},setInterval=f=>{fn=f;return 1;},clearInterval=()=>{fn=null;};
const paintActaFrame=(w,f)=>{painted.push(f.key);return true;},SFX={hit(){sounds.push(painted.at(-1));}},renderSprite=()=>finished++;
const assert=(x,m)=>{if(!x)throw Error(m);};
`+cut("function stopSeq(","const ULTIMA_POSE=")+`
playActaClip("ines",{length:150,loops:1,frames:[{key:"a",duration:50},{key:"b",duration:50,sound:"hit"},{key:"c",duration:50}]});
now=220;fn();now=280;fn();now=340;fn();
assert(painted.join()==="a,b,c"&&sounds.join()==="b"&&finished===1&&!seqOn,"no skipped audio frame after stall");
`)();
console.log("OK: parser, inline frames and music, pause, skip, cancellation, pagination, sequential action frames.");
