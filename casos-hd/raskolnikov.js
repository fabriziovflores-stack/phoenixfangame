/* Escena de prueba: Raskolnikov protesta, todo queda en silencio y entra su tema (ver TEMA en motor.js). Los textos son de relleno: el guion lo escribe el dueño. */
CASOS_HD.raskolnikov={
  titulo:"Protesta de Raskolnikov",
  personajes:{ justo:{nombre:"Cross", hoja:"justo", puesto:"defensa", gesto:"normal"},
    rask:{nombre:"Raskolnikov", hoja:"raskolnikov", puesto:"fiscalia", gesto:"reposo"},
    juez:{nombre:"Juez", hoja:"juez", puesto:"juez", gesto:"reposo"} },
  guion:[
    {quien:"justo", gesto:"firme", lugar:"tribunal", musica:"persecucion", texto:"Esto es una prueba. Ahora suena la música de la defensa."},
    {quien:"justo", gesto:"mesa", sfx:"deskslam", texto:"¡Y Cross cree que ya ganó!"},
    {quien:"rask", gesto:"acusacion", burbuja:"protesto", texto:"Señor Hayes. (Texto de prueba)"},
    {quien:"rask", gesto:"soberbia", texto:"Aquí Raskolnikov sigue hablando con su tema de fondo. (Texto de prueba)"},
    {quien:"justo", gesto:"nervios", texto:"El tema sigue aunque hable otro. (Texto de prueba)"},
    {quien:"juez", gesto:"sorpresa", texto:"Quédese aquí si quiere escucharlo entero. (Texto de prueba)"},
    {quien:"justo", gesto:"firme", musica:"moderato", texto:"Ahora, el «¡Un momento!». La música no se corta."},
    {quien:"rask", gesto:"interrupcion", burbuja:"un-momento", enPose:true, espera:400, texto:"Eso no quedó claro. (Texto de prueba)"},
    {quien:"justo", gesto:"firme", musica:"objecion", texto:"Otra canción. Ahora protesta de nuevo, para probarlo otra vez."},
    {quien:"rask", gesto:"interrupcion", burbuja:"protesto", texto:"Ahora con el gesto «interrupción». (Texto de prueba)"},
    {quien:"rask", gesto:"risa", texto:"Fin de la prueba."}
  ]
};
