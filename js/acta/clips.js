/* Clips por personaje, usando los recursos que ya están en la rama de Claude.
   Se integran con los atlas de cerca, juicio y NDS. */
ACTA.registerClip("fallas","idle:normal",{
  frames:Array.from({length:8},(_,i)=>"corbata"+(i+1)),
  frameDuration:120,loop:true
});
// Para añadir una hoja exportada por Animation Studio:
// ACTA.registerClip("fallas","idle:normal",{frames:ACTA.sheetFrames("assets/personajes/fallas/idle-sheet.png",{columns:4,rows:2,count:8,frameDuration:120}),loop:true});


/* Gesto de Fallas: mano al nudo, pausa y vuelta a la pose de reposo.
   Provisional: los dibujos originales no incluyen fases intermedias del brazo.
   Se mantiene separado de la oscilación de la corbata (idle:normal). */
ACTA.registerClip("fallas","action:ajustarCorbata",{
  frames:[
    {key:"base",duration:100},
    {key:"tie",duration:480},
    {key:"base",duration:140}
  ],
  loops:1
});
