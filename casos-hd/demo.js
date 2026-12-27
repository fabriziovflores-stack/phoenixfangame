/* Demo: muestra los 18 gestos de Justo. Los casos de verdad los escribe el dueño. */
CASOS_HD.demo={
  titulo:"Demo de Justo",
  personajes:{ justo:{nombre:"Justo", hoja:"justo", voz:520, gesto:"normal"} },
  guion:[
    {quien:"justo", gesto:"normal",        texto:"Hola. Soy Justo, y este es el motor nuevo en pantalla ancha.", musica:"lobby"},
    {quien:"justo", gesto:"normal",        texto:"Cuando hablo se me mueve la boca; cuando callo, parpadeo de vez en cuando."},
    {quien:"justo", gesto:"pensativo",     texto:"(Gesto «pensativo»: mano en el mentón.)"},
    {quien:"justo", gesto:"confianza",     texto:"Gesto «confianza»: manos en la cintura."},
    {quien:"justo", gesto:"firme",         texto:"Gesto «firme»."},
    {quien:"justo", gesto:"documento",     texto:"Gesto «documento»: reviso un papel."},
    {quien:"justo", gesto:"taza",          texto:"Gesto «taza»: un café."},
    {quien:"justo", gesto:"nervios",       texto:"Gesto «nervios»: ¡n-no me miren así!"},
    {quien:"justo", gesto:"risa",          texto:"Gesto «risa»: ja, ja... perdón."},
    {quien:"justo", gesto:"negacion",      texto:"Gesto «negación»."},
    {quien:"justo", gesto:"inclinacion",   texto:"Gesto «inclinación»."},
    {quien:"justo", gesto:"mesa",          texto:"Gesto «mesa».", sfx:"deskslam"},
    {quien:"justo", gesto:"protesto",      texto:"Gesto «protesto»: ¡Protesto!", sfx:"justo-protesto-mix", musica:"persecucion", seco:true},
    {quien:"justo", gesto:"grito",         texto:"Gesto «grito»: ¡Eso no tiene sentido!"},
    {quien:"justo", gesto:"impacto",       texto:"Gesto «impacto»: ¡¿Q-qué?!", sfx:"shock"},
    {quien:"justo", gesto:"desesperacion", texto:"Gesto «desesperación»: no puede ser...", musica:"tristeza"},
    {quien:"justo", gesto:"salpicadura",   texto:"Gesto «salpicadura»: ¡¿Me tiraron café?!", sfx:"golpe"},
    {quien:"justo", gesto:"goteo",         texto:"Gesto «goteo»: ...está caliente."},
    {quien:"justo", gesto:"primer_plano",  texto:"Y por último, «primer plano». Fin de la demo."}
  ]
};
