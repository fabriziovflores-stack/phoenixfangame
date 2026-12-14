/* Native ACTA host for the WrightScript test page. */
(function(){
"use strict";
let current=null,action=null,active=false,timerId=0;
const world=ACTA.pywrightTiming.world,cache=ACTA.pywright.SoundCache;
const basePress=press,basePresent=presentItem,baseRenderRecord=renderRecord,baseParse=parseText,basePlain=plainText;
const pauseTag=/\[p=(\d+)\]/g;
plainText=function(t){return basePlain(t.replace(pauseTag,""));};
parseText=function(t){
  const out=[];let end=0,m;pauseTag.lastIndex=0;
  // Preserve red markup state across variable pauses by letting the existing parser see a placeholder.
  const values=[];const replaced=t.replace(pauseTag,(_,ms)=>{values.push(ms);return "\uE000";});
  for(const c of baseParse(replaced))out.push(c.ch==="\uE000"?{ctl:"p="+values.shift()}:c);
  return out;
};
function delay(ms,fn){
  if(ms<=0){fn();return;}const key="ws-delay-"+(++timerId);let elapsed=0;
  world.add(key,dt=>{elapsed+=dt;if(elapsed>=ms){world.remove(key);if(active)fn();}},5);
}
function stopText(){world.remove("text");typeText.pending=null;typeText.finish=()=>{};typing=false;waiting=null;setTalk(0);}
function stop(){active=false;action=null;current?.cancel();current=null;world.clear();stopSeq();stopText();X=null;}
const format=s=>s.replace(/\{PWPAUSE:(\d+)\}/g,(_,n)=>"[p="+Math.round(Number(n)*1000/60)+"]");
function poseFor(w,e){
  if(AMAP[w]?.["pose:"+e])return {mood:"normal",pose:e};
  return {mood:e||"normal"};
}
function fail(e){stop();music(null,true);mode="idle";busy=false;renderControls();$("name").textContent="WrightScript";$("text").textContent=e.message||String(e);const b=document.createElement("button");b.textContent="Volver";b.onclick=()=>location.reload();$("controls").appendChild(b);}
const host={
  error:fail,
  character(w,e){if(!CHARS[w])throw Error("Personaje no registrado: "+w);const p=poseFor(w,e);setScene(CHARS[w].pos,w,p.mood,p.pose,true);},
  background(pos){if(!BGIMG[pos]&&!["negro","rayos","sala"].includes(pos))throw Error("Fondo no registrado: "+pos);setScene(pos,null);},
  text(l,next){action=null;stopText();say({who:l.actor,...poseFor(l.actor,l.emotion),text:format(l.text)},next);},
  music(track){if(track&&!(MUSIC_GAME[track]||TRACKS[track]||TRACK_ALIAS[track]||LOCALMUS[track]))throw Error("Música no registrada: "+track);music(track,true);},
  sound(name,after,volume){if(typeof SFX[name]!=="function"&&!SFX_FILES[name])throw Error("Efecto no registrado: "+name);delay(after,()=>{const url=SFX_FILES[name];if(url)cache.play(url,{volume,muted,fallback:()=>SFX[name]?.()});else SFX[name]();});},
  pause(ms,next){busy=true;delay(ms,()=>{busy=false;next();});},
  effect(kind,ms,nowait,next){if(kind==="shake")shake(1,ms);else flash();if(nowait)next();else this.pause(ms,next);},
  evidence(id,add){if(add){if(!EVX[id])throw Error("Prueba no registrada: "+id);if(!EVIDENCE.some(e=>e.id===id))EVIDENCE.push(EVX[id]);}else{const i=EVIDENCE.findIndex(e=>e.id===id);if(i>=0)EVIDENCE.splice(i,1);}},
  cross(spec,callback){stopText();action={kind:"cross",callback};X={ws:true,def:{who:spec.actor,statements:spec.list},list:spec.list.map(s=>({...s,...poseFor(spec.actor,spec.emotion),text:format(s.text)})),idx:spec.idx,tag:"Contrainterrogatorio"};showStatement();},
  present(noback,callback){stopText();action={kind:"present",callback,noback};X={ws:true,prompt:{tab:"pruebas",prompt:"Presenta una prueba"}};mode="present";renderControls();openRecord("pruebas",X.prompt.prompt);},
  finish(){stop();music(null,true);mode="idle";busy=false;renderControls();$("name").textContent="WrightScript";$("text").textContent="Fin de la demostración.";const b=document.createElement("button");b.textContent="Volver a jugar";b.onclick=()=>location.reload();$("controls").appendChild(b);}
};
press=function(){if(!active||action?.kind!=="cross"||!X?.ws)return basePress();if(busy)return;const id=X.list[X.idx].id,cb=action.callback;stopText();action=null;X=null;mode="idle";renderControls();cb("press",id);};
presentItem=function(id){if(!active||!action||!X?.ws)return basePresent(id);if(busy)return;const a=action,st=X.list?.[X.idx]?.id;closeRecord();stopText();action=null;X=null;mode="idle";renderControls();if(a.kind==="cross")a.callback("present",st,id);else a.callback(id);};
renderRecord=function(){baseRenderRecord();if(active&&action?.kind==="present"&&!action.noback&&REC.view==="grid"){const b=document.createElement("button");b.textContent="Volver";b.onclick=()=>{const cb=action.callback;closeRecord();action=null;X=null;mode="idle";cb(null);};$("mbox").appendChild(b);}};
$("startBtn").onclick=function(){
  try{const program=WrightScript.parse(WS_DEMO);selectCase("caso1");saveGame=()=>true;initAudio();unlockMusic();if(AC?.state==="suspended")AC.resume().catch(()=>{});$("title").style.display="none";active=true;current=WrightScript.run(program,host);}catch(e){fail(e);}
};
$("contBtn").style.display="none";$("casoSel").style.display="none";$("saveBtn").style.display="none";$("startBtn").textContent="▶ Probar WrightScript";
$("casoSub").textContent="DEMOSTRACIÓN · WRIGHTSCRIPT";$("casoIntro").textContent="Presiona a Don Tito para revelar una declaración y presenta la autopsia. Guion escrito en WrightScript, no en JavaScript.";
})();
