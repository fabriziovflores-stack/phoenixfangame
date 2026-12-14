/* node tests/gba-dialog.test.js */
const fs=require("node:fs"),path=require("node:path");
const source=fs.readFileSync(path.join(__dirname,"../js/engine.js"),"utf8");
const timing=source.slice(source.indexOf("const GBA_FRAME_MS="),source.indexOf("function resetGame()"));
const parser=source.slice(source.indexOf("const CODE_RE="),source.indexOf("/* Si una frase"));
const textbox=source.slice(source.indexOf("function typeText("),source.indexOf("function esc(s)"));
new Function(`
let now=0,id=0,talk=0,blips=0,done=0,cur=null,canTalk=true;
const performance={now:()=>now},frames=new Map(),requestAnimationFrame=f=>{frames.set(++id,f);return id;},cancelAnimationFrame=k=>frames.delete(k),clearTimeout=()=>{};
const tick=ms=>{now+=ms;const batch=[...frames.values()];frames.clear();batch.forEach(f=>f(now));};
const el={innerHTML:"",style:{},classList:{add(){},remove(){}},appendChild(){}},$=()=>el,document={createElement:()=>({textContent:""})};
const partirFrase=()=>null,esc=t=>t,renderSprite=()=>{},setTalk=v=>talk=v;
const SFX={blip(){blips++;},type(){blips++;}};
const assert=(v,m)=>{if(!v)throw Error(m);};
`+timing+parser+textbox+`
typeText.vel=T.letra;assert(GBA_TEXT_FRAMES(T.letra)===3,"three frames");
typeText("abcdef","",700,()=>done++);assert(blips===1,"first blip");
tick(GBA_FRAME_MS);tick(GBA_FRAME_MS);assert(blips===1&&typing,"three frame delay");
for(let i=0;i<40&&typing;i++)tick(GBA_FRAME_MS+.001);
assert(done===1&&blips===3&&!talk,"normal cadence");
typeText.vel=6*GBA_FRAME_MS;blips=0;typeText("abc","",700,()=>done++);
for(let i=0;i<60&&typing;i++)tick(GBA_FRAME_MS+.001);
assert(blips===3&&done===2,"slow voice every glyph");
typeText.vel=T.letra;typeText("old","",700,()=>done+=100);const old=typeText.finish;typeText("new","",700,()=>done++);old();typeText.finish();typeText.finish();assert(done===3&&!typing,"cancel previous and finish once");
typeText("a[p]b","",700,()=>done++);for(let i=0;i<6;i++)tick(GBA_FRAME_MS+.001);assert(typing&&!talk,"close mouth during pause");for(let i=0;i<80&&typing;i++)tick(GBA_FRAME_MS+.001);assert(done===4,"pause returns");
`)();
console.log("OK: GBA frame timing, blip cadence, pause and cancellation.");
