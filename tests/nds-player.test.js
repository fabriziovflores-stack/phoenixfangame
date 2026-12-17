/* node tests/nds-player.test.js — browser host simulated, real case/resources */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
(async()=>{
let now=0,queue=[],draws=0,tracks=[];
const raf=f=>{queue.push(f);return queue.length;};
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.textContent="";this.hidden=false;this.disabled=false;}
 append(...nodes){this.children.push(...nodes);}
 appendChild(n){this.children.push(n);return n;}
 replaceChildren(...nodes){this.children=nodes;}
 getContext(){return new Proxy({}, {get(t,k){if(k==="measureText")return s=>({width:s.length*6});if(k==="drawImage")return ()=>draws++;return ()=>{};},set(){return true;}});}
}
const els=new Map(),document={getElementById(id){if(!els.has(id))els.set(id,new Element(id));return els.get(id);},createElement:t=>new Element(t),createTextNode:s=>s,addEventListener(){}};
class Image{constructor(){this.complete=true;this.naturalWidth=1024;}decode(){return Promise.resolve();}}
class Audio{constructor(src){this.src=src;}play(){tracks.push(this.src);return Promise.resolve();}pause(){}}
class AudioContext {constructor(){this.destination={};this.state="running";this.currentTime=0;}createGain(){return {connect(){},gain:{value:1,setValueAtTime(){},exponentialRampToValueAtTime(){}}};}resume(){return Promise.resolve();}decodeAudioData(){return Promise.resolve({});}createBufferSource(){return {connect(){},start(){}};}createOscillator(){return {frequency:{},connect(){},start(){},stop(){}};}}
const window={AudioContext};
const fetch=async()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(8)});
const sources=["js/acta/core.js","casos/caso1.js","assets/juicio/atlas.js","js/nds-native/resources.js","js/nds-native/vm.js","js/nds-native/player.js"];
new Function("document","Image","Audio","window","fetch","requestAnimationFrame",sources.map(read).join("\n"))(document,Image,Audio,window,fetch,raf);
const $=document.getElementById.bind(document),buttons=()=>$("controls").children,find=s=>buttons().find(b=>b.textContent===s),click=s=>{const b=find(s);assert.ok(b,s);b.onclick();},tick=()=>{now+=17;const batch=queue;queue=[];batch.forEach(f=>f(now));};
const waitFor=(s)=>{for(let i=0;i<5000&&!find(s);i++)tick();assert.ok(find(s),s);};
const fast=()=>{for(let i=0;i<1000;i++){if(find("Presionar")||find("Volver al testimonio"))return;if(find("▶ Completar texto"))click("▶ Completar texto");else if(find("▶ Continuar"))click("▶ Continuar");tick();}throw Error("Unable to finish route");};
await $("start").onclick();fast();assert.equal($("counter").textContent,"1 / 5");
click("▶");fast();click("▶");fast();assert.equal($("counter").textContent,"3 / 5");
click("Presionar");fast();assert.equal($("counter").textContent,"4 / 6");
click("Presentar");const e=$("record").children.find(b=>b.children.some(x=>typeof x==="string"&&x.includes("autopsia")));assert.ok(e);e.onclick();const p=$("detail").children.find(b=>b.textContent==="¡Presentar!");p.onclick();fast();assert.ok(find("Volver al testimonio"));assert.ok(draws>0);assert.ok(tracks.some(t=>t.includes("objecion")));
console.log("OK: T1 cross navigation, pressure, hidden statement, evidence, success, render and music commands (simulated browser host).");
})().catch(e=>{console.error(e);process.exitCode=1;});
