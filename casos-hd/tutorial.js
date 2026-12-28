/* Tutorial: apertura del juicio. Borrador para que el dueño lo corrija a su gusto. */
CASOS_HD.tutorial={
  titulo:"Tutorial",
  personajes:{ juez:{nombre:"Juez", hoja:"juez", puesto:"juez", gesto:"reposo"},
    fiscal:{nombre:"Blunder", hoja:"fiscal-tutorial", puesto:"fiscalia", gesto:"reposo"},
    justo:{nombre:"Cross", hoja:"justo", puesto:"defensa", gesto:"normal"},
    magnum:{nombre:"Magnum", hoja:"mentor", puesto:"ayudante", gesto:"normal"} },
  guion:[
    {quien:"juez", gesto:"mazo", lugar:"tribunal", musica:"juicio", sfx:"mazo", texto:"Se abre la sesión."},
    {quien:"juez", gesto:"reposo", texto:"Tomen asiento, por favor. Y el que esté comiendo, que termine de masticar."},
    {quien:"juez", gesto:"derecha", texto:"¿La fiscalía está lista?"},
    {quien:"fiscal", gesto:"suficiencia", texto:"La fiscalía nació lista, su señoría."},
    {quien:"juez", gesto:"izquierda", texto:"¿Y la defensa?"},
    {quien:"justo", gesto:"pensativo", texto:"(...)"},
    {quien:"juez", gesto:"pregunta", texto:"Dije: ¿y la defensa?"},
    {quien:"justo", gesto:"nervios", texto:"¿Eh? ¡Ah! ¡S-sí! ¡La defensa está lista! Creo."},
    {quien:"juez", gesto:"pregunta", texto:"¿Cree? A usted no lo había visto nunca. Preséntese."},
    {quien:"justo", gesto:"firme", texto:"Me llamo Cross Hayes, su señoría. Soy abogado. Desde hace poquito."},

    {quien:"fiscal", gesto:"carcajada", texto:"¡Ja, ja, ja, ja!"},
    {quien:"fiscal", gesto:"indice", texto:"¿Cross? ¿Como el motocross? ¿Y dónde dejó la moto?"},
    {quien:"justo", gesto:"normal", texto:"(Ese chiste me lo hacen desde el colegio.)"},
    {quien:"fiscal", gesto:"brazos", texto:"Guarde sus papeles, joven. Yo no vine a enfrentarme a usted."},
    {quien:"fiscal", gesto:"seriedad", musica:"suspenso", seco:true, texto:"Vine por el hombre que tiene al lado."},
    {quien:"fiscal", gesto:"protesto", sfx:"dramapound", texto:"¡La leyenda de los tribunales! ¡Magnum!"},

    {quien:"magnum", gesto:"relajado", texto:"Buenos días."},
    {quien:"fiscal", gesto:"replica", texto:"¡Años esperando este momento! ¡Hoy, por fin, le voy a ganar!"},
    {quien:"magnum", gesto:"suspiro", texto:"Uf. Qué lástima, colega."},
    {quien:"magnum", gesto:"consejo", musica:null, seco:true, texto:"Hoy vengo de acompañante."},
    {quien:"fiscal", gesto:"sorpresa", sfx:"shock", texto:"¡¿De a-acompañante?!"},
    {quien:"justo", gesto:"impacto", barrido:true, sfx:"shock", texto:"¡¿De acompañante?!"},

    {quien:"justo", gesto:"nervios", musica:"moderato", texto:"Pero, Magnum... ¡el acompañante era yo!"},
    {quien:"justo", gesto:"negacion", texto:"¡Usted me dijo: «Mañana me acompañas al tribunal»!"},
    {quien:"magnum", gesto:"normal", texto:"Y me acompañaste. Si hasta llegamos juntos."},
    {quien:"justo", gesto:"desesperacion", texto:"(Traje dos lápices y un termo. No traje una defensa.)"},
    {quien:"juez", gesto:"incredulidad", texto:"A ver, que me perdí. Entonces, ¿quién defiende al acusado?"},
    {quien:"magnum", gesto:"protesto", sfx:"badum", texto:"Él."},
    {quien:"justo", gesto:"impacto", texto:"¡¿Y-yo?!"},
    {quien:"magnum", gesto:"risa", texto:"Tranquilo, muchacho. Yo te sujeto el termo."},

    {quien:"fiscal", gesto:"recuperacion", texto:"Ejem. Da lo mismo. Primero el alumno. Después, el maestro."},
    {quien:"juez", gesto:"veredicto", musica:"juicio", sfx:"mazo", texto:"Que conste en acta: el señor Hayes está a cargo de la defensa."},
    {quien:"justo", gesto:"desesperacion", texto:"(Que conste también que yo nunca dije que sí.)"}
  ]
};
