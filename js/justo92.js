/* Prueba: Justo nuevo (92 cuadros del dueño). Solo lo carga prueba-final.html.
   Con ?justo=viejo en la dirección vuelve el Justo de siempre.
   Cada cuadro también se puede pedir por su número: mood:"n63" = dibujo 63. */
(function(){
  if(/(?:^|[?&])justo=viejo(?:&|$)/.test(location.search)) return;
  const img=new Image(); img.src="assets/justo92/ines.webp?v=2";
  JUICIO_ATLAS.ines=JUSTO92_ATLAS; CERCA_ATLAS.ines=JUSTO92_ATLAS;
  CHO["juicio/ines"]=img; CHO["cerca/ines"]=img;
  Object.keys(JUSTO92_ATLAS).forEach(k=>{ if(!ART.ines[k]) ART.ines[k]=ART.ines.base; });
  /* Parpadeo: tercer dibujo de cada emoción que lo trae */
  const M=AMAP.ines, par=(a,b,c)=>c?[a,b,c]:[a,b];
  M.normal=par("base","talk","n1");
  ["think","think2"].forEach(k=>M[k]=par(k==="think"?"cruzado":"think",k==="think"?"cruzadoTalk":"thinkTalk","n6"));
  M.smug=par("smug","smugTalk","n8");
  /* Gestos nuevos: pose:"cafe" | "cabeza" | "manchado" | "calma" | "risa" | "puno" | "primerplano" | "brazos" */
  Object.assign(M,{"pose:cafe":["n16","n16"],"pose:cabeza":["n63","n64"],"pose:manchado":["n89","n90"],
    "pose:calma":["n36","n37"],"pose:risa":["n62","n85"],"pose:puno":["n59","n95"],
    "pose:primerplano":["n46","n81","n51"],"pose:brazos":["n58","n102"]});
  /* Las animaciones del Justo anterior se apagan; quedan solo las del nuevo */
  Object.keys(ACTA).filter(k=>/^(drawJ|j)usto/.test(k)).forEach(k=>{ ACTA[k]=undefined; });
  const f=(n,ms)=>({key:"n"+n,duration:ms}), nuevos=new Map();
  const reg=(name,frames,loops=1)=>nuevos.set(name,ACTA.normalizeClip({frames,loops}));
  reg("action:hit",[f(29,120),f(30,120),f(29,260)]);                                  // golpeado
  reg("action:sorbo",[f(16,200),f(17,160),f(18,700),f(17,160),f(16,200)]);             // anim:"sorbo" = toma café
  reg("action:cafetirado",[67,68,69,70,71,72,73,74,75,76,77,78,79,80].map(n=>f(n,70)).concat([f(89,200),f(90,200),f(91,200),f(92,200),f(93,200),f(94,300)])); // anim:"cafetirado"
  reg("action:cabeza",[f(63,180),f(64,180),f(65,180),f(66,500)]);                      // anim:"cabeza" = se agarra la cabeza
  const clip=ACTA.getClip; ACTA.getClip=(who,name)=>who==="ines"?nuevos.get(name):clip(who,name);
})();
