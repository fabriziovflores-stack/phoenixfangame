/* Muestra de todo lo que hace el motor en un juicio (testimonio, declaración oculta, presentar, señalar, primer plano, veredicto): no es parte de ningún caso. */
CASOS_HD.testimonio={
  titulo:"Probar el motor",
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
    {testimonio:"La última empanada", quien:"magnum", musica:"moderato", musicaExamen:"allegro",
      pista:[{quien:"justo", gesto:"pensativo", texto:"(Dice que [r]no compró nada[/r]. ¿Y si reviso el expediente?)"}], declaraciones:[
      {gesto:"normal", texto:"Llegué temprano y me senté a esperar a mi alumno.", presionar:[
        {quien:"justo", gesto:"firme", texto:"¿Qué tan temprano?"},
        {quien:"magnum", gesto:"consejo", texto:"Temprano. O sea, después de ti."}]},
      {gesto:"pensativo", texto:"En la mesa había una empanada, sola, sin nadie cerca.", presionar:[
        {quien:"justo", gesto:"firme", texto:"¿Y la servilleta que decía «De Cross»?"},
        {quien:"magnum", gesto:"suspiro", texto:"Pensé que era un consejo.[p] Y además tenía hambre.[p=700] ¡Digo...!", revela:"hambre"}]},
      {oculta:"hambre", gesto:"suspiro", texto:"Hambre tenía, sí. Pero me la aguanté como un caballero.", presionar:[
        {quien:"justo", gesto:"firme", texto:"¿Y cuánto aguanta un caballero?"},
        {quien:"magnum", gesto:"risa", texto:"¡Jo, jo! Hasta las nueve, más o menos."}]},
      {gesto:"relajado", texto:"Yo ni la miré. Esa mañana no compré ni comí nada.", contra:"boleta", presionar:[
        {quien:"justo", gesto:"firme", texto:"¿Nada de nada?"},
        {quien:"magnum", gesto:"consejo", texto:"Nada. Ni un sobrecito de ají."},
        {quien:"justo", gesto:"pensativo", texto:"(Qué cosa más específica de negar.)"}],
       contraLineas:[
        {quien:"justo", gesto:"protesto", texto:"Dice que esa mañana no compró nada. ¿Está seguro?"},
        {quien:"justo", gesto:"mesa", sfx:"deskslam", musica:"objecion", texto:"¡Entonces explíqueme esta boleta!"},
        {quien:"justo", gesto:"documento", texto:"«08:52. Un sobre de ají para empanada. A nombre de: Magnum»."},
        {quien:"magnum", gesto:"sorpresa", sfx:"shock", texto:"¡...!"},
        {reacciones:[["juez","sorpresa"]], ms:900},
        {quien:"justo", gesto:"firme", texto:"¿Quién compra ají para una empanada que ni siquiera miró?"},
        {quien:"magnum", gesto:"suspiro", texto:"...Estaba un poco seca."}]}
    ]},
    {quien:"juez", gesto:"pregunta", musica:"juicio", texto:"Comprar ají no es un delito. ¿Qué prueba muestra que la empanada ya no existe?", presentar:"plato", lineas:[
      {quien:"justo", gesto:"protesto", texto:"¡Este plato! Lo encontré en la mesa, vacío."},
      {quien:"magnum", gesto:"consejo", texto:"Un plato vacío, muchacho.[p] [m=risa]¡Igual que cuando sale de la fábrica!"}]},
    {quien:"juez", gesto:"pensativo", texto:"Es cierto. Muéstrenos dónde se ve que tuvo una empanada.",
      senalar:{img:"assets-hd/pruebas/plato.svg", area:[30,48,42,24], ayuda:"Toca la parte del plato que lo demuestra"},
      lineas:[{quien:"justo", gesto:"protesto", texto:"¡Aquí! ¡Quedaron migas!"},
        {quien:"justo", gesto:"firme", primerPlano:true, sfx:"badum", texto:"Usted se comió mi empanada."},
        {quien:"magnum", gesto:"sorpresa", primerPlano:true, sfx:"shock", texto:"¡¿Q-qué?![s]"}],
      error:[{quien:"juez", gesto:"incredulidad", dano:true, texto:"Ahí solo veo plato, señor Hayes."}]},
    {quien:"juez", gesto:"mazo", sfx:"mazo", texto:"Este tribunal ya tiene su veredicto."},
    {veredicto:"CULPABLE", musica:null},
    {quien:"magnum", gesto:"risa", musica:"juicio", texto:"Muy bien, muchacho. Eso es encontrar una contradicción."},
    {quien:"justo", gesto:"desesperacion", texto:"(Era mi almuerzo.)"}
  ]
};
