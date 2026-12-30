/* Personajes nuevos del dueño: policía, Vera March, Milo Hertz y la Oficial. Muestra todos sus gestos; la primera frase de Vera y la de Milo son de su guía. */
CASOS_HD.nuevos={
  titulo:"Personajes nuevos",
  personajes:{ policia:{nombre:"Policía", hoja:"policia", puesto:"estrado", gesto:"firme"},
    vera:{nombre:"Vera March", hoja:"vera", puesto:"estrado", gesto:"firme", fem:true},
    milo:{nombre:"Milo Hertz", hoja:"milo", puesto:"estrado", gesto:"firme"},
    oficial:{nombre:"La Oficial", hoja:"oficial", puesto:"estrado", gesto:"serenidad", fem:true} },
  guion:[
    /* Policía */
    {quien:"policia", gesto:"firme", musica:"moderato", lugar:"tribunal", texto:"Gesto «firme». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"policia", gesto:"saludo", texto:"Gesto «saludo». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"policia", gesto:"entusiasmo", texto:"Gesto «entusiasmo». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"policia", gesto:"cabizbajo", texto:"Gesto «cabizbajo». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"policia", gesto:"nervioso", texto:"Gesto «nervioso». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"policia", gesto:"suplica", texto:"Gesto «súplica». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"policia", gesto:"presumido", texto:"Gesto «presumido». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    /* Vera */
    {quien:"vera", gesto:"cuenta", texto:"Le doy diez segundos para reformular la pregunta. Ya gastó cuatro."},
    {quien:"vera", gesto:"firme", texto:"Gesto «firme». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"vera", gesto:"cuenta", texto:"Gesto «cuenta atrás». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"vera", gesto:"acusacion", texto:"Gesto «acusación». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"vera", gesto:"sorpresa", texto:"Gesto «sorpresa». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"vera", gesto:"contrarreloj", texto:"Gesto «a contrarreloj». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"vera", gesto:"frustracion", texto:"Gesto «frustración». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    /* Milo */
    {quien:"milo", gesto:"presumido", texto:"¿La voz? Sí, era la suya. ¿Quién apretó el botón? Eso no se oye."},
    {quien:"milo", gesto:"firme", texto:"Gesto «firme». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"milo", gesto:"alza", texto:"Gesto «levanta la mano». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"milo", gesto:"saludo", texto:"Gesto «saludo». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"milo", gesto:"entusiasmo", texto:"Gesto «entusiasmo». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"milo", gesto:"cabizbajo", texto:"Gesto «cabizbajo». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"milo", gesto:"nervioso", texto:"Gesto «nervioso». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"milo", gesto:"suplica", texto:"Gesto «súplica». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"milo", gesto:"presumido", texto:"Gesto «presumido». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    /* La Oficial (el quiebre pasa solo a la derrota: se saca la gorra) */
    {quien:"oficial", gesto:"serenidad", texto:"Gesto «serenidad». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"oficial", gesto:"burla", texto:"Gesto «burla». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"oficial", gesto:"saludo", texto:"Gesto «saludo». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"oficial", gesto:"carcajada", texto:"Gesto «carcajada». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"oficial", gesto:"sorpresa", texto:"Gesto «sorpresa». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"oficial", gesto:"acusacion", texto:"Gesto «acusación». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"oficial", gesto:"gorra", texto:"Gesto «gorra». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"oficial", gesto:"quiebre", texto:"Gesto «quiebre». Hablo un poco más, para que se vea bien cómo muevo la boca."},
    {quien:"oficial", gesto:"derrota", texto:"Gesto «derrota». Hablo un poco más, para que se vea bien cómo muevo la boca."}
  ]
};
