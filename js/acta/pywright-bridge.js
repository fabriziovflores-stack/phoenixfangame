/* ACTA CERO: adaptador del intérprete portado a los casos declarativos existentes. */
(function(){
  "use strict";
  const flows=new Set(), sound=new PWJS.SoundCache();
  const launch=(read,dispatch,done)=>{
    let flow;flow=new PWJS.Script({read,dispatch,finish:()=>{flows.delete(flow);if(done)done();}});
    flows.add(flow);flow.start();return flow;
  };
  function cancelFlows(){for(const f of flows)f.cancel();flows.clear();}
  // Los mismos comandos de ACTA, ahora ejecutados por Script, sin recursión ni dobles callbacks.
  play=function(lines,done){
    let index=0;return launch(()=>lines[index++],(line,next)=>say(line,next),done);
  };
  run=function(){
    cancelFlows();
    launch(()=>{
      if(G.health<=0){gameOver();return undefined;}
      savePc=pc;if(pc>0)saveGame(false);return SCRIPT[pc++];
    },(line,next)=>{if(line.cmd)CMD[line.cmd](line,next);else say(line,next);});
  };
  const originalReset=resetGame;
  resetGame=function(){
    cancelFlows();ACTA.pywrightTiming.world.clear();clearTimeout(tTimer);stopSeq();
    typing=false;typeText.pending=null;typeText.finish=()=>{};waiting=null;setTalk(0);sound.stopAll();
    return originalReset();
  };
  // No cambiar ni reemplazar SFX.blip: se mantiene el código de voz ya existente.
  if(typeof SFX_FILES!=="undefined")Object.values(SFX_FILES).forEach(url=>sound.prepare(url));
  if(typeof SFX_SLOTS!=="undefined")for(const [key,fx] of SFX_SLOTS){
    if(!fx||typeof SFX[fx]!=="function")continue;
    const original=SFX[fx];
    SFX[fx]=function(...args){
      const url=LOCALMUS[key]||(typeof SFX_FILES!=="undefined"&&SFX_FILES[fx]);
      if(!url)return original.apply(this,args);
      SFX.ultimo=sound.play(url,{volume:.9,muted,fallback:()=>original.apply(this,args)});
    };
  }
  vozJusto=function(kind){
    const file=typeof SFX_FILES!=="undefined"&&SFX_FILES[kind==="momento"?"justoHold":(kind==="tomaya"||kind==="mire")?"justoTake":"justoObj"];
    if(!file||muted)return !!file;
    sound.play(file,{volume:1,muted,fallback:()=>kind==="momento"?SFX.hold():SFX.objection()});return true;
  };
  const oldMusSet=musSet;
  musSet=function(key,value){if(LOCALMUS[key])sound.forget(LOCALMUS[key]);oldMusSet(key,value);if(key.startsWith("sfx_")&&LOCALMUS[key])sound.prepare(LOCALMUS[key]);};
  const muteClick=$("muteBtn").onclick;
  $("muteBtn").onclick=function(){muteClick.call(this);if(muted)sound.stopAll();};
  // Las partidas del modo experimental se mantienen aparte.
  const oldSelect=selectCase;
  function isolateSave(){SAVEKEY="pywright_"+SAVEKEY;$("contBtn").style.display=loadSave()?"":"none";}
  selectCase=function(id){oldSelect(id);isolateSave();};
  isolateSave();
  ACTA.pywright={world:ACTA.pywrightTiming.world,SoundCache:sound,flows};
})();
