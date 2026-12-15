/* Clips por personaje, usando los recursos que ya están en la rama de Claude.
   Se integran con los atlas de cerca, juicio y NDS.
   OJO: un clip llamado "idle:<emoción>" reemplaza al personaje mientras está quieto en esa emoción.
   Sus cuadros deben estar calzados con la cara de esa emoción (mismo tamaño y posición), si no, el personaje
   salta cada vez que deja de hablar. La corbata de Fallas (corbata1–8) viene de otra fila de su hoja, a otra
   escala, así que NO sirve como idle: queda registrada como "corbata" (solo a pedido) hasta tener una hoja
   de idle hecha a partir de su base.png. */
// (La corbata al viento de Fallas se borró junto con sus dibujos antiguos: hoy solo usa las hojas fallas-v2-a/b.)
// Para añadir una hoja exportada por Animation Studio (calzada con base.png):
// ACTA.registerClip("fallas","idle:normal",{frames:ACTA.sheetFrames("assets/personajes/fallas/idle-sheet.png",{columns:4,rows:2,count:8,frameDuration:120}),loop:true});

/* Justo: capas extraídas de la hoja idle del dueño, diciembre 2026.
   Mantener el cuerpo y la boca originales, incluso en los atlas de juicio y cerca.
   Parpadeo V3: tres grados de cierre sobre el sprite original. Respiración: desplazamiento de pecho,
   reducido a 1–2 px para no mover la cabeza ni cambiar el anclaje.
   El parche anterior de 24×10 sustituía demasiado del rostro; esta revisión conserva el contorno. */
(function(A){
 const hz=59.8261;
 // V3: tres grados de cierre, comprobados sobre los píxeles de base.png.
 // Los párpados ocupan exclusivamente la región del ojo. Sin tocar la ceja (y<=41),
 // la nariz/contorno facial (x>=115), la mandíbula ni el cuerpo.
 const eyeColors={s:"#f8c8a8",a:"#e8b098",b:"#d8a088",c:"#b88068",d:"#906050",e:"#683830",l:"#482820",k:"#281810"};
 const lidMasks=[
  [],
  [[42,96,"bbaac"],[43,96,"dell"],[43,100,"e"],[44,111,"d"]],
  [[42,96,"baaaabc"],[43,95,"ceeddcba"],[44,96,"acellled"],[45,100,"bca"],[43,111,"b"],[44,111,"el"]],
  [[42,95,"cbaaabc"],[43,95,"ebaaabbbdee"],[44,96,"dleeellcaa"],[45,99,"bddeaab"],[43,111,"bc"],[44,111,"el"]]
 ];
 function paintLid(t,f,x,y){
  const rows=lidMasks[f.idlePart]||lidMasks[0];
  t.save();t.globalCompositeOperation="source-atop";
  for(const [yy,xx,colors] of rows)Array.from(colors).forEach((color,i)=>{
    const px=x(xx+i),py=y(yy);t.fillStyle=eyeColors[color];
    t.fillRect(px,py,Math.max(1,x(xx+i+1)-px),Math.max(1,y(yy+1)-py));
  });
  t.restore();
 }
 const frame=(ticks,idlePart,breath=0)=>({key:"base",ticks,duration:ticks*1000/hz,idlePart,breath});
 const blink=[frame(2,1),frame(2,2),frame(3,3),frame(2,2),frame(2,1)];
 const frames=[frame(100,0),...blink,frame(100,0),frame(12,0,1),frame(20,0,2),frame(12,0,0),frame(22,0)];
 A.registerClip("ines","idle:normal",{frames,loop:true});
 A.justoIdleFrames=frames;
 A.justoBlinkFrames=[frame(4,0),...blink,frame(4,0)];
 let tmp=null;
 A.preloadJustoIdle=function(){return null;};
 A.paintJustoIdle=function(c,im,f,view=""){
  if(!tmp){tmp=document.createElement("canvas");tmp.width=256;tmp.height=192;}
  const t=tmp.getContext("2d");
  const [bx,by,s]=view==="juicio"?[25,12,170/130]:view==="cerca"?[10,23,169/130]:[28,11,1];
  const x=v=>Math.round(bx+(v-28)*s),y=v=>Math.round(by+(v-11)*s);
  t.clearRect(0,0,256,192);t.drawImage(im,0,0,256,192);
  if(f.idlePart>0)paintLid(t,f,x,y);
  if(!f.breath){c.drawImage(tmp,0,0);return;}
  // Ancla fija de cuello y cintura. Solo la banda del torso se deforma.
  const a=y(73),b=y(102),d=Math.min(192,y(140)),shift=Math.min(b-a-1,Math.round(f.breath*s)),mid=b-shift;
  c.save();c.imageSmoothingEnabled=false;
  c.drawImage(tmp,0,0,256,a,0,0,256,a);
  c.drawImage(tmp,0,a,256,b-a,0,a,256,mid-a);
  c.drawImage(tmp,0,b,256,d-b,0,mid,256,d-mid);
  if(d<192)c.drawImage(tmp,0,d,256,192-d,0,d,256,192-d);
  c.restore();
 };
 A.preloadJustoIdle();
})(ACTA);
