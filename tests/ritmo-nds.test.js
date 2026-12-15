/* node tests/ritmo-nds.test.js — actual say(), simulated clock and DOM */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const src=fs.readFileSync(path.join(__dirname,"../js/engine.js"),"utf8");
const slice=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)+1));
const cfg=slice("const NDS_HZ=","let G={},");
const say=slice("function say(","/* Barrido rápido");
const run=new Function("reference","hasBubble",`
// Adaptador para las pruebas aisladas con reloj simulado preexistente.
const ACTA={};
${fs.readFileSync(path.join(__dirname,"../js/acta/nds-script.js"),"utf8")}
const gameTime={step:1000/59.8261,frame:()=>Math.round(now/(1000/59.8261)),clearScope:()=>{},now:()=>typeof now==="number"?now:Date.now(),setTimeout:(...a)=>setTimeout(...a),clearTimeout:(...a)=>clearTimeout(...a),setInterval:(...a)=>setInterval(...a),clearInterval:(...a)=>clearInterval(...a),requestAnimationFrame:(...a)=>requestAnimationFrame(...a),cancelAnimationFrame:(...a)=>cancelAnimationFrame(...a)};

let now=0,events=[],jobs=[],order=0;
const location={search:reference?"?ritmo=nds":"?ritmo=actual"},performance={now:()=>now},setTimeout=(f,ms)=>jobs.push({f,t:now+ms,order:order++});
const el={style:{},classList:{toggle(){},remove(){},contains(){return false;},add(){}}},$=()=>el;
let EV_PEND=null;const evidenceBoundary=()=>{};let G={pos:"defensa",notes:{},flags:{},met:{}},X=null,cur={who:"ines"},TRAS_BURBUJA=false,CAJA_ESPERA=false,MUS_TRAS_GOLPE=null,seqUntil=0,mode="",waiting=null,busy=false,canTalk=false,blipWho=null;
const PAN_MS=260,PAN_POS={defensa:0,estrado:1,fiscalia:2},CHARS={ines:{name:"Justo",pos:"defensa",voice:700}},vistos=new Set(["ines"]),REACT={},EVIDENCE=[],EVX={},PROFILES=[],CMD={},SFX={};
const Date={now:()=>now};let seqOn=false,tTimer=null;const clearTimeout=()=>{},clearInterval=()=>{},setSpeech=()=>{};let typing=false;
const setScene=()=>{},sueltaMusica=()=>{},music=()=>{},musicaAuto=()=>{},tickEv=()=>{},muestraEvPend=()=>{},showEvBox=()=>{},renderControls=()=>{},subeCuadro=()=>{},plainText=s=>s;
function typeText(){events.push(["text",now]);}function anim(n){events.push(["slam",now]);}
function showBubble(k,n){setTimeout(n,1070);}
`+cfg+say+`
ritmoTrace=[];say({who:"ines",anim:"slam",...(hasBubble?{bubble:"objecion"}:{}),text:"Prueba"},()=>{});
while(jobs.length){jobs.sort((a,b)=>a.t-b.t||a.order-b.order);const j=jobs.shift();now=j.t;j.f();}
const a=events.find(x=>x[0]==="slam")[1],b=events.find(x=>x[0]==="text")[1];
return {delay:b-a,vel:typeText.vel,trace:ritmoTrace};
`);
for(const bubble of [false,true]){
 const a=run(false,bubble),b=run(true,bubble);
 assert.equal(a.delay,bubble?720:250);assert.ok(Math.abs(b.delay-70*1000/59.8261)<.00001);
 assert.equal(a.vel,35);assert.ok(Math.abs(b.vel-3*1000/59.8261)<.00001);
 assert.ok(b.trace.some(x=>x.evento==="cuadro visible"));
}
console.log("OK: original unchanged, NDS reference after slam with and without bubble.");
