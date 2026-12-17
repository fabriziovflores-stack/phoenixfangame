# «Caída final» v10.1 — Recursos audiovisuales necesarios

## Estrictamente necesarios que todavía no existen: **ninguno**
El guion v10 (y su revisión v10.1, que no pide nada nuevo) se escribió solo con lo que ya está en el juego:
- **Dibujos:** caras y poses del `AMAP` de `js/engine.js`; quiebre de Don Tito `q1`…`q16`; entrada del rayo de Chispita.
- **Cinemáticas:** las diez imágenes de `assets/cine/caso1/` y sus tiras (`chorro`, `charco`, `taza`).
- **Pruebas:** autopsia, escena, plano, cinturón (con reverso), fotos de Chayo, martillo y credencial.
- **Música:** corte, espera, investigación, interrogatorio, allegro, tristeza, suspenso, persecución, variación, verdad, victoria.
- **Sonidos:** foto, campana, clank, público, murmullo, hit, slam, badum, drama, mazo.

Lo que cambió es el **orden** de las imágenes: el prólogo usa `afuera`, `pasillo`, `cara1`–`cara3` y `bota`, y guarda `toro`, `cafe`, `golpe` y `suelo` para la reconstrucción.

## Para comprobar en el motor (no son recursos nuevos)
| Qué | Por qué |
|---|---|
| Línea de `cine` con `who:"toro"` | El prólogo pone la voz del Toro sobre sus caras. Hoy `who` en `cine` solo se usa con Justo. Si muestra el nombre «El Toro» sobre la imagen, funciona como se pensó |
| Cuadros de 110 a 120 caracteres | Comprobar que caben en tres renglones con la letra Igiari |
| `Chayo (pose:camara)` | Hoy cae en la cara `happy` (no hay dibujo de cámara). Funciona, pero se ve sonriente en «Agacha la cabeza» |

## Mejoras opcionales (no necesarias), por orden de impacto
1. **Cara `confused` de Don Tito.** Hoy se usa `think`. Sirve en la variante 2 de la prueba equivocada; es menor.
2. **Imágenes de la pelea Chispita contra el Plateado.** Pendiente desde antes; hoy es texto sobre negro. Daría vida al único momento de gloria de Chispita antes del crimen.
3. **Ilustración del martillo bajo el faldón** (hallazgo del receso). Hoy lo cuenta la jueza. Una imagen fija le daría el peso que merece, sin cambiar el guion.
4. **Pose de Chayo con la cámara levantada.** La pide el guion actual (`camara`, `foto`) y no existe; con ella, los «¡Clic!» del gimnasio se verían.
5. **Sonido de mordisco o de papel** para las sopaipillas: no hace falta.

Ninguna de estas mejoras cambia el guion: si se hacen, basta reemplazar la cara o la línea correspondiente.
