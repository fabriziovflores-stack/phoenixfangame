/* Muestra de testimonio, para probar la barra: no es parte de ningún caso. */
CASOS_HD.testimonio={
  titulo:"Probar un testimonio",
  personajes:{ juez:{nombre:"Juez", hoja:"juez", puesto:"juez", gesto:"reposo"},
    justo:{nombre:"Cross", hoja:"justo", puesto:"defensa", gesto:"normal"},
    magnum:{nombre:"Magnum", hoja:"mentor", puesto:"estrado", gesto:"normal"} },
  pruebas:{
    boleta:{nombre:"Boleta de la cafetería", img:"assets-hd/pruebas/boleta.svg", texto:"08:52. Un sobre de ají para empanada. A nombre de: Magnum."},
    plato:{nombre:"Plato vacío", img:"assets-hd/pruebas/plato.svg", texto:"Estaba en la mesa de la sala de espera. Quedan migas de masa."},
    servilleta:{nombre:"Servilleta", img:"assets-hd/pruebas/servilleta.svg?v=26", texto:"Dice «De Cross. ¡No tocar!», con lápiz azul. Estaba en el basurero."}
  },
  expediente:["servilleta","plato","boleta"],
  guion:[
    {quien:"juez", gesto:"pregunta", lugar:"tribunal", musica:"juicio", texto:"Testigo, ¿qué pasó con la empanada que había en la sala de espera?"},
    {testimonio:"La última empanada", quien:"magnum", musica:"moderato", musicaExamen:"allegro", declaraciones:[
      {gesto:"normal", texto:"Llegué temprano y me senté a esperar a mi alumno.", presionar:[
        {quien:"justo", gesto:"firme", texto:"¿Qué tan temprano?"},
        {quien:"magnum", gesto:"consejo", texto:"Temprano. O sea, después de ti."}]},
      {gesto:"pensativo", texto:"En la mesa había una empanada, sola, sin nadie cerca.", presionar:[
        {quien:"justo", gesto:"firme", texto:"¿Y la servilleta que decía «De Cross»?"},
        {quien:"magnum", gesto:"suspiro", texto:"Pensé que era un consejo."}]},
      {gesto:"relajado", texto:"Yo ni la miré. Esa mañana no compré ni comí nada.", contra:"boleta", presionar:[
        {quien:"justo", gesto:"firme", texto:"¿Nada de nada?"},
        {quien:"magnum", gesto:"consejo", texto:"Nada. Ni un sobrecito de ají."},
        {quien:"justo", gesto:"pensativo", texto:"(Qué cosa más específica de negar.)"}],
       contraLineas:[
        {quien:"justo", gesto:"protesto", texto:"Dice que esa mañana no compró nada. ¿Está seguro?"},
        {quien:"justo", gesto:"mesa", sfx:"deskslam", musica:"objecion", texto:"¡Entonces explíqueme esta boleta!"},
        {quien:"justo", gesto:"documento", texto:"«08:52. Un sobre de ají para empanada. A nombre de: Magnum»."},
        {quien:"magnum", gesto:"sorpresa", sfx:"shock", texto:"¡...!"},
        {quien:"justo", gesto:"firme", texto:"¿Quién compra ají para una empanada que ni siquiera miró?"},
        {quien:"magnum", gesto:"suspiro", texto:"...Estaba un poco seca."}]}
    ]},
    {quien:"magnum", gesto:"risa", musica:"juicio", texto:"Muy bien, muchacho. Eso es encontrar una contradicción."},
    {quien:"justo", gesto:"desesperacion", texto:"(Era mi almuerzo.)"}
  ]
};
