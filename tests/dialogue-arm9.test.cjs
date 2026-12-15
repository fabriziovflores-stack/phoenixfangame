/* Actual typeText, actual logical clock, mock DOM. No commercial assets. */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8"),src=read("js/engine.js");
const cut=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);if(i<0||j<0)throw Error(a);return src.slice(i,j);};
const test=new Function("assert","search",`
const ACTA={};const globalThis={ACTA};
`+read("js/acta/frame-clock.js")+"\n"+read("js/acta/nds-script.js")+`
const location={search},nodes={text:{innerHTML:"",style:{},classList:{add(){},remove(){}},appendChild(){}},next:{classList:{add(){},remove(){}}}};
const $=k=>nodes[k],document={createElement:()=>({textContent:""})},partirFrase=(e,t)=>t.includes("|")?t.split("|"):null,esc=s=>s,renderSprite=()=>{},setSpeech=()=>{},shake=()=>{},flash=()=>{},anim=()=>{},evidenceCue=()=>{},muestraEvPend=()=>{};
let typing=false,tTimer=null,canTalk=true,cur=null,EV_PEND=null,done=0,sounds=[];
const SFX={blip:()=>sounds.push(gameTime.frame()),type:()=>sounds.push(gameTime.frame())};
`+cut("const NDS_HZ=","let G={},")+cut("const CODE_RE=","/* Si una frase")+cut("function typeText(","function esc(")+`
assert.equal(plainText("[blip=0][v=255]AB"),"AB");
const reset=()=>{cancelarTexto();sounds=[];done=0;typeText.vel=NDS_LETTER_MS;};
const step=n=>gameTime.stepTicks(n);
reset();const a=gameTime.frame();typeText("[v=0]AB[p=5]C[v=255]DEF","",700,()=>done++);
assert.equal(done,0);assert.deepEqual(sounds,[]);step(4);assert.deepEqual(sounds,[]);step(1);assert.deepEqual(sounds,[a+5]);step(9);assert.equal(done,1);assert.deepEqual(sounds,[a+5,a+11]);
reset();const b=gameTime.frame();typeText("[blip=0]A[v=5]B[blip=1]C","",700,()=>done++);step(13);assert.equal(done,1);assert.deepEqual(sounds,[b+8]);
reset();typeText("[v=0][blip=0]ABC|DEF","",700,()=>done++);assert.equal(done,0);assert.equal(typeof typeText.pending,"function");typeText.pending();assert.equal(done,1);assert.deepEqual(sounds,[]);
reset();typeText("A. [p=7]B","",700,()=>done++);step(18);assert.equal(done,0);step(1);assert.equal(done,dialogoLiteral?1:0);step(30);assert.equal(done,1);
reset();typeText("A[p=20][blip=0]B|C","",700,()=>done++);typeText.finish();assert.equal(typeof typeText.pending,"function");const prev=sounds.length;typeText.pending();step(3);assert.equal(done,1);assert.equal(sounds.length,prev);
reset();typeText("[v=0]"+"A".repeat(300),"",700,()=>done++);assert.equal(done,0);step(1);assert.equal(done,1);assert.deepEqual(sounds,[]);
return {literal:dialogoLiteral,passed:true};
`);
console.log("PASS ARM9 dialogue controls, voice cadence, zero-speed batching, pause and pagination",test(assert,"?dialogo=literal"),test(assert,""));
