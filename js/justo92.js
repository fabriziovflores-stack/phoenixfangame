/* Prueba: Justo nuevo (92 cuadros del dueño). Solo lo carga prueba-final.html.
   Con ?justo=viejo en la dirección vuelve el Justo de siempre. */
(function(){
  if(/(?:^|[?&])justo=viejo(?:&|$)/.test(location.search)) return;
  const img=new Image(); img.src="assets/justo92/ines.webp?v=1";
  JUICIO_ATLAS.ines=JUSTO92_ATLAS; CERCA_ATLAS.ines=JUSTO92_ATLAS;
  CHO["juicio/ines"]=img; CHO["cerca/ines"]=img;
  /* Las animaciones especiales del Justo anterior (apuntar, golpe, daño) se apagan en la prueba */
  Object.keys(ACTA).filter(k=>/^(drawJ|j)usto/.test(k)).forEach(k=>{ ACTA[k]=undefined; });
  const clip=ACTA.getClip; ACTA.getClip=(who,name)=>who==="ines"?undefined:clip(who,name);
})();
