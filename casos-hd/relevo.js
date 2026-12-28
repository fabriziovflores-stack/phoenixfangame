/* Escena suelta (idea del dueño): Cross acorralado; Magnum protesta, ya resolvió el caso, pero le deja el paso a Cross.
   Todavía sin crimen: no se dice cuál es, para poder ponerla en el juicio que el dueño escriba. */
CASOS_HD.relevo={
  titulo:"Magnum protesta",
  personajes:CASOS_HD.tutorial.personajes,
  guion:[
    {quien:"fiscal", gesto:"brazos", lugar:"tribunal", musica:"suspenso", texto:"¿Y bien, señor Hayes? ¿Tiene otra explicación?"},
    {quien:"justo", gesto:"nervios", texto:"Y-yo... Es que..."},
    {quien:"fiscal", gesto:"indice", texto:"¿Otro sospechoso? ¿Otra prueba? ¿Algo?"},
    {quien:"justo", gesto:"desesperacion", texto:"(Nada. Ya lo dije todo. No me queda nada.)"},
    {quien:"fiscal", gesto:"carcajada", texto:"¡Ja, ja, ja! ¡Ni siquiera alcancé a despeinarme!"},
    {quien:"juez", gesto:"preocupacion", texto:"Señor Hayes, si la defensa no tiene nada más que decir..."},
    {quien:"justo", gesto:"negacion", texto:"(Mi cliente es inocente. Yo lo sé. ¡Pero no sé cómo demostrarlo!)"},
    {quien:"juez", gesto:"deliberacion", musica:null, texto:"Muy bien. Este tribunal está listo para dar su veredicto."},
    {quien:"justo", gesto:"desesperacion", texto:"(Perdóneme, Magnum. No pude.)"},
    {quien:"juez", gesto:"veredicto", texto:"Declaro al acusado..."},

    {quien:"magnum", gesto:"protesto", burbuja:"protesto", enPose:true, espera:900, texto:"Todavía no, su señoría."},
    {quien:"juez", gesto:"sorpresa", texto:"¡¿Señor Magnum?!"},
    {quien:"fiscal", gesto:"sorpresa", sfx:"shock", texto:"¡...!"},
    {quien:"fiscal", gesto:"suficiencia", texto:"Por fin. La leyenda se levanta."},
    {quien:"magnum", gesto:"relajado", texto:"No, no. Yo sigo de acompañante."},
    {quien:"juez", gesto:"incredulidad", texto:"Entonces, ¿se puede saber por qué protesta?"},
    {quien:"magnum", gesto:"consejo", texto:"Porque aquí no hay nada perdido."},
    {quien:"magnum", gesto:"determinacion", sfx:"badum", texto:"Este caso ya lo resolví. Hace rato."},
    {quien:"fiscal", gesto:"retroceso", sfx:"shock", texto:"¡¿Q-qué?!"},
    {quien:"justo", gesto:"impacto", barrido:true, texto:"¡¿Y por qué no lo dice?!"},

    {quien:"magnum", gesto:"normal", texto:"Porque no es mi caso, muchacho."},
    {quien:"magnum", gesto:"consejo", musica:"verdad", texto:"Es tuyo."},
    {quien:"justo", gesto:"nervios", texto:"Pero yo no sé la respuesta..."},
    {quien:"magnum", gesto:"relajado", texto:"Viste lo mismo que yo. Ni más ni menos."},
    {quien:"magnum", gesto:"consejo", texto:"Solo te falta mirarlo de nuevo."},
    {quien:"justo", gesto:"pensativo", texto:"(Lo mismo que él...)"},
    {quien:"justo", gesto:"pensativo", texto:"(Entonces la respuesta ya pasó por delante de mí.)"},
    {quien:"juez", gesto:"pregunta", texto:"Señor Hayes, ¿la defensa desea continuar?"},
    {quien:"justo", gesto:"mesa", sfx:"deskslam", musica:"persecucion", texto:"¡Sí, su señoría!"},
    {quien:"justo", gesto:"firme", texto:"¡La defensa todavía no termina!"}
  ]
};
