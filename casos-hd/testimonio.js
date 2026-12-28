/* Muestra de testimonio, para probar la barra: no es parte de ningún caso. */
CASOS_HD.testimonio={
  titulo:"Probar un testimonio",
  personajes:{ juez:{nombre:"Juez", hoja:"juez", puesto:"juez", gesto:"reposo"},
    justo:{nombre:"Justo", hoja:"justo", puesto:"defensa", gesto:"normal"},
    magnum:{nombre:"Magnum", hoja:"mentor", puesto:"estrado", gesto:"normal"} },
  guion:[
    {quien:"juez", gesto:"pregunta", lugar:"tribunal", texto:"Testigo, ¿qué pasó con la empanada que había en la sala de espera?"},
    {testimonio:"La última empanada", quien:"magnum", musica:"moderato", musicaExamen:"allegro", declaraciones:[
      {gesto:"normal", texto:"Llegué temprano y me senté a esperar a mi alumno.", presionar:[
        {quien:"justo", gesto:"firme", texto:"¿Qué tan temprano?"},
        {quien:"magnum", gesto:"consejo", texto:"Temprano. O sea, después de ti."}]},
      {gesto:"pensativo", texto:"En la mesa había una empanada, sola, sin nadie cerca.", presionar:[
        {quien:"justo", gesto:"firme", texto:"¿Y la servilleta que decía «De Justo»?"},
        {quien:"magnum", gesto:"suspiro", texto:"Pensé que era un consejo."}]},
      {gesto:"relajado", texto:"Yo ni la miré. Ni siquiera me gustan las de pino.", termina:true, presionar:[
        {quien:"justo", gesto:"pensativo", texto:"Si no la miró, ¿cómo sabe que era de pino?"},
        {quien:"magnum", gesto:"sorpresa", barrido:true, sfx:"shock", texto:"¡...!"}]}
    ]},
    {quien:"magnum", gesto:"risa", musica:"juicio", texto:"Muy bien, muchacho. Eso es presionar a un testigo."},
    {quien:"justo", gesto:"desesperacion", texto:"(Era mi almuerzo.)"}
  ]
};
