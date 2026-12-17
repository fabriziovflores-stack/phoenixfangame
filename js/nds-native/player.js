/* Browser host for the standalone NDS script VM. No engine.js or ROM. */
(function(){
"use strict";
const $=id=>document.getElementById(id),canvas=$("screen"),ctx=canvas.getContext("2d"),c=ACTA.cases.caso1,cross=c.CROSS.t1,A=NDS_ASSETS,V=ACTANDSVM;
const compiled=V.compile(cross,c.CHARS,A,c.WRONG),program=V.parse(compiled.binary),res=compiled.resources;
const images=new Map(),sounds=new Map();let bg=null,portrait=null,person=null,name="",page=[],row=0,talk=false,frame=0,shake=0,amp=0,bubble=null,fx=0,evidence=null,box=true,musicEl=null,musicId=0,blip=null,blipF=null,ac=null,gain=null,muted=false,ready=false,vm,clock,mode="cross",index=0,visible=cross.statements.filter(s=>!s.hidden),onEnd=null,wrongUsed=false,health=5,hold=false;
const item=id=>c.EVX[id]||c.EVIDENCE.find(x=>x.id===id),record=["autopsia","cinturon","escena","fotochayo"].filter(id=>item(id));
function img(src){if(!src)return null;if(!images.has(src)){const i=new Image();i.src=src;images.set(src,i);}return images.get(src);}
function draw(i,...a){if(i?.complete&&i.naturalWidth)ctx.drawImage(i,...a);}
function portraitKeys(w,m){const a=JUICIO_ATLAS[w]||{};const alias=w==="fallas"?{cuff:"g_gemelo",smug:"v2altivo",disdain:"v2altivo",sweat:"v2nervioso",serious:"v2serio",shock:"v2shock",angry:"v2furioso"}:w==="tito"?{smile:"happy",down:"sad"}:w==="ines"?{panic:"shock",normal:"base"}:{};const k=alias[m]||m;const idle=a[k]?k:"base";return {idle,talk:a[idle+"Talk"]?idle+"Talk":idle==="base"&&a.talk?"talk":idle};}
function paintPortrait(p,open){if(!p?.who)return;const {who,m}=p,keys=portraitKeys(who,m),k=open?keys.talk:keys.idle,r=JUICIO_ATLAS[who]?.[k];if(r){ctx.save();if(who==="fallas"){ctx.translate(256,0);ctx.scale(-1,1);}draw(img("assets/juicio/"+who+".webp?v=22"),r[0],r[1],r[2],r[3],r[4],r[5],r[2],r[3]);ctx.restore();}else draw(img(A.ART[who]?.[k]||A.ART[who]?.base),0,0,256,192);}
function drawText(){
  if(!box)return;
  ctx.fillStyle="rgba(15,20,29,.80)";ctx.fillRect(0,128,256,64);ctx.strokeStyle="#c0c8d2";ctx.strokeRect(.5,128.5,255,63);
  if(name){ctx.font="bold 9px sans-serif";let w=ctx.measureText(name).width+12;ctx.fillStyle="#334b79";ctx.fillRect(0,116,w,12);ctx.strokeStyle="#b0c3df";ctx.strokeRect(.5,116.5,w-1,11);ctx.fillStyle="white";ctx.fillText(name,5,125);}
  ctx.font="10px monospace";ctx.textBaseline="alphabetic";
  for(let r=0;r<page.length;r++){const l=page[r];let x=l.center?Math.max(6,(256-l.items.length*6)/2):7;for(const ch of l.items){ctx.fillStyle=["#ffffff","#ff786b","#87caff","#a6f090"][ch.color]||"#ffffff";ctx.fillText(ch.ch,x,143+14*r);x+=6;}}
  if(vm?.state==="page"||vm?.state==="end"){ctx.fillStyle="#fff";if(Math.floor(frame/18)%2===0){ctx.beginPath();ctx.moveTo(244,179);ctx.lineTo(252,183);ctx.lineTo(244,187);ctx.fill();}}
}
function render(){ctx.fillStyle="#000";ctx.fillRect(0,0,256,192);ctx.save();if(shake){ctx.translate((Math.random()-.5)*amp*2,(Math.random()-.5)*amp*2);}
  draw(img(A.BGIMG[bg]),0,0,256,192);
  paintPortrait(portrait,talk&&Math.floor(frame/6)%2===0);
  draw(img(A.DESKIMG[bg]),0,0,256,192);
  if(evidence){ctx.fillStyle="#e9e5d7";ctx.fillRect(198,6,51,51);ctx.strokeStyle="#583b28";ctx.strokeRect(198,6,51,51);draw(img(c.EVIMG[evidence]),201,9,45,45);}
  drawText();
  if(bubble){ctx.fillStyle="#fff";ctx.strokeStyle="#161616";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(12,64);ctx.lineTo(35,43);ctx.lineTo(50,53);ctx.lineTo(78,33);ctx.lineTo(98,50);ctx.lineTo(140,30);ctx.lineTo(156,50);ctx.lineTo(198,39);ctx.lineTo(213,61);ctx.lineTo(247,65);ctx.lineTo(233,100);ctx.lineTo(247,120);ctx.lineTo(207,116);ctx.lineTo(185,141);ctx.lineTo(152,122);ctx.lineTo(110,145);ctx.lineTo(88,123);ctx.lineTo(51,133);ctx.lineTo(38,110);ctx.lineTo(10,112);ctx.closePath();ctx.fill();ctx.stroke();ctx.textAlign="center";ctx.font="italic bold 24px sans-serif";ctx.fillStyle="#d32524";ctx.strokeStyle="#211415";ctx.lineWidth=1;const label=bubble==="momento"?"¡UN MOMENTO!":"¡PROTESTO!";ctx.font=bubble==="momento"?"italic bold 20px sans-serif":"italic bold 24px sans-serif";ctx.strokeText(label,128,94);ctx.fillText(label,128,94);ctx.textAlign="left";}
  ctx.restore();if(fx>0){ctx.fillStyle="rgba(255,255,255,"+Math.min(.8,fx/12)+")";ctx.fillRect(0,0,256,192);}
}
async function loadAudio(url){try{const r=await fetch(url);if(!r.ok)return null;return await ac.decodeAudioData(await r.arrayBuffer());}catch(_){return null;}}
function playBuffer(buf,vol=.75){if(muted||!ac)return;if(buf){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf;g.gain.value=vol;s.connect(g);g.connect(gain);s.start();}else{const o=ac.createOscillator(),g=ac.createGain();o.type="square";o.frequency.value=800;g.gain.setValueAtTime(.035,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.035);o.connect(g);g.connect(gain);o.start();o.stop(ac.currentTime+.04);}}
function track(id){if(id===musicId)return;musicId=id;if(musicEl){musicEl.pause();musicEl=null;}const src=A.MUSIC_GAME[res.music[id]];if(src){musicEl=new Audio(src);musicEl.loop=true;musicEl.volume=.45;musicEl.muted=muted;musicEl.play().catch(()=>{$("status").textContent="Pulsa sonido para reactivar la música.";});}}
function sound(key){const buf=sounds.get(key);if(buf)playBuffer(buf,1);else if(key)playBuffer(null);}
function append(ch,color,center){if(!page[row])page[row]={center,items:[]};page[row].items.push({ch,color});}
const host={clear(){page=[];row=0;},glyph:append,newline(){row++;},talking(v){talk=v;},blip(){const female=["jueza","chayo"].includes(person);playBuffer(female?(blipF||blip):blip,.62);},name(n){person=res.names[n];name=c.CHARS[person]?.name||"";},person(n,t,i){portrait=res.portraits[i]||null;},background(n){bg=res.backgrounds[n];},music:track,sound(n){sound(res.sounds[n]);},shake(n,a){shake=n;amp=[1,3,7][a]||3;},animation(n,on){const k=res.animations[n];if(k==="objecion"||k==="momento"){bubble=on?k:null;return;}if(on){if(k==="slam"||k==="hit"){sound(k);shake=18;amp=3;}if(k==="flash"||k==="hit")fx=10;}},evidence(n){evidence=res.evidence[n];},box(v){box=v;},page(){controls();},end(){const f=onEnd;onEnd=null;if(f)f();else controls();}};
function startRoute(key,end){onEnd=end||null;vm.start(compiled.routes[key]);controls();}
function crossStart(i=index){mode="cross";index=Math.max(0,Math.min(i,visible.length-1));box=true;bubble=null;if(!res.music.includes(cross.music))res.music.push(cross.music);track(res.music.indexOf(cross.music));startRoute("statement:"+visible[index].id);controls();}
function btn(text,fn,disabled=false){const b=document.createElement("button");b.textContent=text;b.onclick=fn;b.disabled=disabled;$("controls").appendChild(b);}
function current(){return visible[index];}
function controls(){
  $("controls").replaceChildren();$("title").textContent=mode==="cross"?cross.title:mode==="done"?"Contradicción resuelta":"Caída final";
  $("meter").textContent="!".repeat(health);$("counter").textContent=mode==="cross"?(index+1)+" / "+visible.length:"";
  if(!ready)return;
  if(mode==="done"){btn("Volver al testimonio",()=>{visible=cross.statements.filter(s=>!s.hidden);health=5;wrongUsed=false;crossStart(0);});return;}
  if(mode==="cross"&&vm.state==="end"){btn("◀",()=>crossStart(index-1),index===0);btn("Presionar",press);btn("Presentar",openRecord);btn("▶",()=>crossStart((index+1)%visible.length));}
  else btn(vm.state==="page"?"▶ Continuar":"▶ Completar texto",()=>{vm.advance();controls();});
}
function respond(key,end){mode="dialog";startRoute(key,end);}
function press(){const s=current();respond("press:"+s.id,()=>{if(s.adds){for(const id of [].concat(s.adds)){if(!visible.some(x=>x.id===id)){const found=cross.statements.find(x=>x.id===id);if(found)visible.splice(index+1,0,found);}}crossStart(index+1);}else crossStart();});}
function openRecord(){$("record").hidden=false;$("record").replaceChildren();for(const id of record){const b=document.createElement("button"),im=document.createElement("img");im.src=c.EVIMG[id];b.append(im,document.createTextNode(item(id).name));b.title=item(id).desc||"";b.onclick=()=>{const d=$("detail");d.hidden=false;d.replaceChildren();const text=document.createElement("p");text.textContent=item(id).name+": "+item(id).desc;const p=document.createElement("button");p.textContent="¡Presentar!";p.onclick=()=>{d.hidden=true;$("record").hidden=true;present(id);};d.append(text,p);};$("record").appendChild(b);}const cancel=document.createElement("button");cancel.textContent="Volver";cancel.onclick=()=>{$("record").hidden=true;$("detail").hidden=true;};$("record").appendChild(cancel);}
function present(id){const s=current();if([].concat(s.contra||[]).includes(id)){respond("correct:"+s.id,()=>{mode="done";track(0);controls();});}else if(s.early?.ids.includes(id)){respond("early:"+s.id,()=>crossStart());}else{if(wrongUsed)health=Math.max(1,health-1);wrongUsed=true;respond("wrong",()=>crossStart());}}
async function start(){
  $("start").disabled=true;$("status").textContent="Preparando recursos de ACTA...";
  try{ac=new (window.AudioContext||window.webkitAudioContext)();gain=ac.createGain();gain.connect(ac.destination);await ac.resume();}catch(_){ac=null;}
  const preload=new Set([...res.backgrounds.filter(Boolean).flatMap(p=>[A.BGIMG[p],A.DESKIMG[p]]),...res.portraits.filter(p=>p?.who).map(p=>"assets/juicio/"+p.who+".webp?v=22"),...record.map(id=>c.EVIMG[id])].filter(Boolean));
  const imagesReady=Promise.all([...preload].map(src=>{const i=img(src);return i.decode?i.decode().catch(()=>{}):Promise.resolve();}));
  if(ac){await Promise.all([imagesReady,loadAudio(A.BLIP_FILE).then(v=>blip=v),loadAudio(A.BLIP_F_FILE).then(v=>blipF=v),...res.sounds.filter(Boolean).concat(["slam","hit"]).map(async k=>{if(A.SFX_FILES[k])sounds.set(k,await loadAudio(A.SFX_FILES[k]));})]);}else await imagesReady;
  ready=true;$("start").hidden=true;$("status").textContent=program.count+" secciones NDS · "+compiled.binary.length+" bytes · sin ROM";
  vm=new V.VM(program,host);clock=new V.Clock(()=>{frame++;if(shake>0)shake--;if(fx>0)fx--;try{vm.step();}catch(e){clock.stop();$("status").textContent=e.message;}},render);crossStart(0);clock.start();
}
$("start").onclick=start;$("mute").onclick=()=>{muted=!muted;if(musicEl)musicEl.muted=muted;if(ac&&ac.state==="suspended")ac.resume();$("mute").textContent=muted?"🔇":"🔊";};
$("export").onclick=()=>{const u=URL.createObjectURL(new Blob([compiled.binary],{type:"application/octet-stream"})),a=document.createElement("a");a.href=u;a.download="acta-t1.bin";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
canvas.onclick=()=>{if(ready&&mode!=="done"&&vm.state!=="end"){vm.advance();controls();}};
document.addEventListener("keydown",e=>{if(e.code==="Space"&&ready){e.preventDefault();if(vm.state!=="end"){vm.advance();controls();}}});
$("status").textContent=program.count+" secciones listas. Pulsa iniciar.";
})();
