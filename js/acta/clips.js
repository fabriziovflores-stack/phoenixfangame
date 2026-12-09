/* Clips por personaje, usando los recursos que ya están en la rama de Claude.
   Se integran con los atlas de cerca, juicio y NDS.
   OJO: un clip llamado "idle:<emoción>" reemplaza al personaje mientras está quieto en esa emoción.
   Sus cuadros deben estar calzados con la cara de esa emoción (mismo tamaño y posición), si no, el personaje
   salta cada vez que deja de hablar. La corbata de Fallas (corbata1–8) viene de otra fila de su hoja, a otra
   escala, así que NO sirve como idle: queda registrada como "corbata" (solo a pedido) hasta tener una hoja
   de idle hecha a partir de su base.png. */
ACTA.registerClip("fallas","corbata",{
  frames:Array.from({length:8},(_,i)=>"corbata"+(i+1)),
  frameDuration:120,loop:true
});
// Para añadir una hoja exportada por Animation Studio (calzada con base.png):
// ACTA.registerClip("fallas","idle:normal",{frames:ACTA.sheetFrames("assets/personajes/fallas/idle-sheet.png",{columns:4,rows:2,count:8,frameDuration:120}),loop:true});
