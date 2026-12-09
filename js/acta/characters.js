/* Registrar clips cuando existan los recursos. Los sprites actuales funcionan sin cambios.
ACTA.registerAnimations("fallas",{
  normal:{
    idle:{frames:ACTA.sheetFrames("assets/personajes/fallas/idle.png",{columns:4,rows:2,width:256,height:192,frameDuration:120}),loop:true},
    talk:{frames:["assets/personajes/fallas/base.png","assets/personajes/fallas/talk.png"],frameDuration:90,loop:true},
    blink:{frames:["assets/personajes/fallas/blink.png"],frameDuration:140}
  },
  actions:{slam:{frames:ACTA.sheetFrames("assets/personajes/fallas/slam.png",{columns:4,rows:2,width:256,height:192,sounds:[null,null,"slam"]})}}
});
*/
