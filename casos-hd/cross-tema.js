/* Escena de prueba: apenas empieza, Cross protesta y entra su tema (musica:"objecion", ver CANCION en motor.js). Textos de relleno. */
CASOS_HD.cross={
  titulo:"Protesta de Cross",
  personajes:{ justo:{nombre:"Cross", hoja:"justo", puesto:"defensa", gesto:"normal"},
    rask:{nombre:"Raskolnikov", hoja:"raskolnikov", puesto:"fiscalia", gesto:"reposo"} },
  guion:[
    {escena:{quien:"rask", espera:250, corte:true}},
    {quien:"justo", gesto:"protesto", burbuja:"protesto", musica:"objecion", enPose:true, espera:1300, texto:"¡Este es el tema de Cross! (Texto de prueba)"},
    {quien:"rask", gesto:"desconcierto", texto:"Sigue sonando. (Texto de prueba)"},
    {quien:"justo", gesto:"firme", texto:"Quédese aquí para escucharlo entero. (Texto de prueba)"},
    {quien:"justo", gesto:"protesto", burbuja:"protesto", musica:null, enPose:true, espera:400, texto:"Ahora, como en el Caso 1: primero habla en silencio... (Texto de prueba)"},
    {quien:"justo", gesto:"mesa", sfx:"deskslam", musica:"objecion", texto:"¡...y entra después del golpe en la mesa! (Texto de prueba)"}
  ]
};
