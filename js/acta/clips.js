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
   Parpadeo V2: píxeles del párpado adaptados al sprite original. Respiración: desplazamiento de pecho,
   reducido a 1–2 px para no mover la cabeza ni cambiar el anclaje.
   El parche anterior de 24×10 sustituía demasiado del rostro; esta revisión conserva el contorno. */
(function(A){
 const hz=59.8261;
 // Párpados dibujados sobre coordenadas del sprite base, no un recorte rectangular
 // de otra ilustración. Mantener ceja, nariz, contorno y pelo del dibujo original.
 const half=[
  [42,96,"#a87860","#b88870","#c09880","#b88870"],
  [43,96,"#683830","#502820","#402020","#502820"],
  [43,100,"#381818","#481810","#683830"],
  [44,111,"#a87860","#482820"]
 ];
 const closed=[
  [42,96,"#e0b098","#e8b8a0","#e0b098","#d8a080","#c08870","#b08068","#a87860","#906050"],
  [43,95,"#785040","#482820","#482820","#583028","#906050","#d8a088","#d8a088","#b08068","#885040","#583028","#502820"],
  [44,96,"#e8b898","#d8a088","#785040","#503028","#482820","#583028","#785040","#a87060","#e0b098","#f0c0a0"],
  [45,99,"#e8b090","#e0a888","#e8b098","#e8b098","#f0c0a0","#f0c8a0"],
  [43,111,"#b88868","#a07060"],
  [44,111,"#785040","#482820","#301808"]
 ];
 function paintLid(t,f,x,y){
  const rows=f.idlePart===2?closed:half;
  t.save();t.globalCompositeOperation="source-atop";
  for(const [yy,xx,...colors] of rows)colors.forEach((color,i)=>{
    const px=x(xx+i),py=y(yy);t.fillStyle=color;
    t.fillRect(px,py,Math.max(1,x(xx+i+1)-px),Math.max(1,y(yy+1)-py));
  });
  t.restore();
 }
 const frame=(ticks,idlePart,breath=0)=>({key:"base",ticks,duration:ticks*1000/hz,idlePart,breath});
 const blink=[frame(4,1),frame(4,2),frame(4,3)];
 const frames=[frame(100,0),...blink,frame(100,0),frame(12,0,1),frame(20,0,2),frame(12,0,0),frame(21,0)];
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
