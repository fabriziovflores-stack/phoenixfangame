/* node tests/gba-core.test.js — deterministic port/host integration */
const fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const engine=read("js/engine.js"),core=read("js/acta/gba-core.js");
const section=(a,b)=>engine.slice(engine.indexOf(a),engine.indexOf(b,engine.indexOf(a)+1));
const state=section("let G={},","function resetGame()");
const parser=section("const CODE_RE=","/* Si una frase");
const textbox=section("function typeText(","function esc(s)");
const animation=section("let seqTimer=null","const ULTIMA_POSE=");
new Function(`
let now=0,id=0,talk=0,blips=0,done=0,cur={mood:"normal",pose:""},canTalk=true,frames=[],sounds=[];
const performance={now:()=>now},q=new Map(),requestAnimationFrame=f=>{q.set(++id,f);return id;},cancelAnimationFrame=k=>q.delete(k),clearTimeout=()=>{},clearInterval=()=>{};
const tick=()=>{now+=ACTAGBA.FRAME+.001;const batch=[...q.values()];q.clear();batch.forEach(f=>f(now));};
const until=fn=>{for(let i=0;i<600&&!fn();i++)tick();if(!fn())throw Error("timeout");};
const el={innerHTML:"",style:{},classList:{add(){},remove(){}},children:[],appendChild(x){this.children.push(x);}},$=()=>el,document={createElement:()=>({textContent:""})};
const partirFrase=(el,t)=>t.includes("|page|")?t.split("|page|"):null,esc=t=>t,renderSprite=()=>{},setTalk=v=>talk=v;
const SFX={blip(){blips++;},type(){blips++;},hit(){sounds.push(frames.at(-1));}};
const T={letra:50,pausa:450,coma:100,punto:180,suspensivos:450},ACTA={};
const paintActaFrame=(w,f)=>{frames.push(f.key);return true;};
const assert=(v,m)=>{if(!v)throw Error(m);};
`+core+state+parser+textbox+animation+`
typeText.vel=T.letra;typeText("AB[p][m=shock]CD","",700,()=>done++);until(()=>done===1);
assert(blips===2&&!talk&&cur.mood==="shock","text, cue, pause, mood");
typeText("One|page|Two","",700,()=>done++);until(()=>!!typeText.pending);typeText.pending();until(()=>done===2);
typeText("old","",700,()=>done+=100);const old=typeText.finish;typeText("new","",700,()=>done++);old();typeText.finish();typeText.finish();assert(done===3,"cancel and skip");
playActaClip("ines",{frames:[{key:"a",duration:50},{key:"b",duration:50,sound:"hit"},{key:"c",duration:50}],loops:1});typeText("after","",700,()=>done++);
until(()=>done===4);assert(frames.join()==="a,b,c"&&sounds.join()==="b"&&!seqOn,"frame order");
let seen=[],resume;launchGbaSequence(["music","text","next"],0,(l,n)=>{seen.push(l);if(l==="text")resume=n;else n();},()=>done++);
until(()=>!!resume);assert(seen.join()==="music,text","block");resume();resume();until(()=>done===5);assert(seen.join()==="music,text,next","next once");
launchGbaSequence(["wait","bad"],0,(l,n)=>{seen.push(l);resume=n;},null,"case");tick();cancelGbaFlows();resume();tick();assert(seen.at(-1)==="wait","cancel case");
`)();
console.log("OK: native parser, text VM, pagination, blips, pause, animation, blocking sequence, cancellation.");
