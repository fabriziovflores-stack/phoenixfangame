# ACTA CERO — prompts de los gráficos que faltan

Cada pedido trae:
- **Adjuntar:** la imagen de referencia (en `arte-original/referencias/`) y las hojas originales que se nombran.
- **Formato:** tamaño y fondo. Si no se respeta, el dibujo no entra al juego tal cual.
- **Prompt:** en inglés, porque los generadores de imágenes lo siguen con más precisión. Se pega tal cual.
- **Revisar antes de mandármelo:** los errores típicos.
- **Guardar como:** el nombre con que me lo pasas.

Están ordenados por importancia. Los dos primeros salen al inicio de **todos** los juicios.

---

## Bloque de estilo (ya va incluido en cada prompt)

```
STYLE: hand-painted anime illustration in the look of a Japanese courtroom visual novel for
Nintendo DS, remastered in high resolution. Clean dark outlines of even weight, cel shading with
soft painted gradients, warm saturated colors, glossy highlights on wood and brass. Match the
attached reference images exactly in palette, line weight, lighting and level of detail.
No text, no letters, no logos, no watermark, no signature, no UI, no borders.
```

---

## 1. Fondo de la jueza (lo más urgente)

**Adjuntar:** `ref-01-fondo-jueza.png` + `arte-original/juzgado-v2/defensa-fondo.jpg` + `arte-original/juzgado-v2/estrado-fondo.jpg` + `arte-original/sala/00_vista_previa.png`.

**Son dos imágenes** (igual que la defensa, que tiene el fondo y la mesa por separado):
- **1a: el fondo**, sin mesa y sin personas.
- **1b: la mesa de la jueza**, sola, sobre fondo verde.

Así la jueza queda **entre** las dos: delante de la pared y detrás de la mesa.

**Formato:** 1448 × 1086 píxeles (4:3), las dos del mismo tamaño y con la misma cámara.

### Prompt 1a: el fondo
```
Background art for a courtroom adventure game: the JUDGE'S SEAT seen from the front, from the
point of view of someone standing in the middle of the courtroom looking up at the judge.
Image size 1448x1086 (4:3). Empty scene: NO people, NO judge, NO desk in the foreground.

SCENE: the back wall behind the judge's high bench. Centered: a tall arched alcove in polished
gold-yellow wood with a carved round emblem at the top showing balanced SCALES OF JUSTICE
(same arch and emblem as the far wall in the attached courtroom overview image). Inside the
arch, the top of a high-backed judge's chair in dark red leather with brass studs, visible
only from the top 40% down to the middle of the image (the rest will be hidden by the desk).
Left and right of the arch: cream-white plaster walls with rectangular gold-trimmed panels,
white marble pilasters with gold capitals, and gold-yellow wood wainscoting, exactly like the
attached defense and witness-stand backgrounds. Warm indoor light from above, soft glow on the
gold. Symmetrical composition, camera centered and level, slight low angle.

The lower 35% of the image will be covered by the judge's desk: keep it simple (wood wall
continuing down), no important details there.

STYLE: hand-painted anime illustration in the look of a Japanese courtroom visual novel for
Nintendo DS, remastered in high resolution. Clean dark outlines of even weight, cel shading with
soft painted gradients, warm saturated colors, glossy highlights on wood and brass. Match the
attached reference images exactly in palette, line weight, lighting and level of detail.
No text, no letters, no logos, no watermark, no signature, no UI, no borders.
```

### Prompt 1b: la mesa
```
Foreground prop for a courtroom adventure game: the JUDGE'S HIGH DESK (bench) seen straight
from the front, same camera as a centered view of the judge's seat. Image size 1448x1086 (4:3).
Pure flat chroma-key green background (#00FF00) everywhere except the desk. No people.

The desk spans the full width of the image and occupies the lower part: its TOP EDGE is a
straight horizontal line at 66% of the image height (about 715 px from the top). Everything
below that line is desk, down to the bottom edge of the image.
Design: rich reddish-brown polished wood (same wood as the desk in the attached courtroom
overview), thick molded top rail with a warm highlight, raised rectangular panels with carved
borders, a carved gold-brass ornament centered on the front panel (a small scales-of-justice
crest), two slightly darker side sections. On the top surface, at the right, a small round
wooden sound block (for the gavel); nothing else on top.

STYLE: hand-painted anime illustration in the look of a Japanese courtroom visual novel for
Nintendo DS, remastered in high resolution. Clean dark outlines of even weight, cel shading with
soft painted gradients, warm saturated colors, glossy highlights on wood and brass. Match the
attached reference images exactly in palette, line weight, lighting and level of detail.
No text, no letters, no logos, no watermark, no signature, no UI, no borders, no shadow on the
green.
```

**Revisar:** que el borde de arriba de la mesa sea **recto y horizontal**, que no quede ninguna persona en el fondo y que el emblema sea una **balanza**, sin letras.
**Guardar como:** `jueza-fondo.png` y `jueza-mesa.png`.

---

## 2. El mazo (inicio de cada juicio)

**Adjuntar:** `ref-02-mazo.png` + `arte-original/sala/02_mesa_jueza.png` + la imagen 1b cuando la tengas.

**Formato:** hoja de **4 × 2 cuadros** (8 cuadros) sobre verde, 1774 × 887 píxeles. Cada cuadro mide lo mismo y la cámara no se mueve entre cuadros.

```
Animation sprite sheet for a courtroom game: CLOSE-UP of a judge's wooden GAVEL striking a round
sound block, three-quarter view from the front-left, the sound block always in the same place at
the lower center of every cell.
Sheet layout: one image 1774x887, 4 columns x 2 rows, 8 equal cells, read left to right, top to
bottom. Pure flat chroma-key green background (#00FF00), no shadows on the green, no grid lines,
no borders, no text.

OBJECTS (identical in all cells): the gavel has a dark reddish-brown polished wood head with two
brass rings, and a turned wooden handle. The sound block is round, same wood, with a brass rim.
The hand holding it belongs to an elderly woman judge: small wrinkled hand, black judge's robe
sleeve with a white lace cuff (as in the attached judge sprite). Only hand, sleeve, gavel and
block are visible.

FRAMES:
1: gavel resting on the block, hand relaxed.
2: gavel lifted a little.
3: gavel raised high, top of the cell, wrist bent back.
4: gavel swinging down, with motion lines.
5: IMPACT: gavel head on the block, small white impact star and a few dust specks.
6: tiny rebound, gavel 1 cm above the block.
7: gavel resting on the block again.
8: same as 7 (hold frame).

STYLE: hand-painted anime illustration in the look of a Japanese courtroom visual novel for
Nintendo DS, remastered in high resolution. Clean dark outlines, cel shading with soft painted
gradients, warm saturated colors, glossy highlights on wood and brass.
No text, no letters, no logos, no watermark.
```

**Revisar:** que el bloque esté en el **mismo lugar** en los 8 cuadros (si se mueve, la animación tiembla), y que la mano y la manga sean iguales en todos.
**Guardar como:** `mazo-hoja.png`.

---

## 3. Víctor Fallas: hoja de gestos (fiscal del Caso 1)

**Adjuntar:** `ref-03-fallas.png` + `arte-original/fallas-v2-a.webp` + `arte-original/fallas-v2-b.webp`.

**Formato:** dos hojas de **4 × 2** en pares (boca cerrada / boca abierta), 1447 × 1087, igual que sus hojas actuales.

### Hoja G
```
Character sprite sheet for a 2D courtroom adventure game, Nintendo DS visual-novel style.
Use the attached sheets as the ONLY reference for the character: a prosecutor in his fifties,
balding on top with brown hair swept back in sharp spikes at the sides and back, thin
rectangular rimless glasses, sharp nose, arrogant chin held high, brown suit, white shirt,
mustard-gold tie, gold prosecutor's badge on the left lapel, small white pocket square.
Keep his exact face, hair, glasses, suit colors, line weight and shading. Do not redesign him.

FRAMING: chest-up, body turned 3/4 toward the RIGHT, always facing right. Same size and same
position as in the attached sheets: the head is the same size and at the same height in every
cell. Hands and gestures stay at chest height or higher; the bottom 15% of each cell will be
hidden behind a desk.

LAYOUT: one image 1447x1087, 4 columns x 2 rows, 8 equal cells. Cells come in PAIRS: cell 1 =
mouth closed, cell 2 = exactly the same drawing with the mouth open (talking); same for 3/4,
5/6, 7/8. Inside each pair everything is identical except the mouth.
Pure flat chroma-key green background (#00FF00), no shadows, no text, no borders, no grid lines.

GESTURES:
1-2: POINTING — right arm fully extended to the right, straight elbow, index finger pointing,
     arm rising slightly so the fingertip is at eye level, head upright and pulled back with a
     clear gap between his chin and the arm, cold superior glare.
3-4: STOP — right palm raised toward the right at shoulder height, fingers together, as if
     saying "Enough!", eyebrows raised with contempt.
5-6: CUFFLINK — eyes half closed, smug, adjusting the gold cufflink of his left sleeve with his
     right hand in front of his chest.
7-8: TIE — tightening the knot of his mustard tie with one hand, chin up, confident smirk.

STYLE: hand-painted anime illustration, clean dark outlines, cel shading with soft gradients.
No extra characters, no speech bubbles, no watermark.
```

### Hoja H (cambia solo el bloque `GESTURES`)
```
GESTURES:
1-2: WAGGING FINGER — right index finger raised next to his face, wagging "no, no, no",
     condescending smile.
3-4: GLASSES GLINT — pushing his glasses up the nose with the middle finger, the lenses flash
     white and hide his eyes.
5-6: DESK SLAM — both hands slammed flat on an invisible desk in front of him (hands at the
     bottom 20% of the cell, still visible), leaning forward, furious, teeth showing.
7-8: HIT BY AN OBJECTION — recoiling backward, glasses crooked, arms half raised, sweat drops,
     shocked face, hair spikes standing up.
```

**Revisar:** que la cara siga siendo la suya (calvicie, lentes delgados, nariz) y que los pares sean idénticos salvo la boca.
**Guardar como:** `fallas-v2-g.png` y `fallas-v2-h.png`.

---

## 4. Quiebre de Telmo (Caso 3)

**Adjuntar:** `ref-04-telmo-quiebre.png` + `arte-original/caso3/telmo-v2.png` + `arte-original/tito-quiebre.png` (solo como ejemplo de formato).

**Formato:** hoja de **4 × 4** (16 cuadros), 1254 × 1254, sobre verde. Es una animación: la cámara y el tamaño no cambian.

**La idea:** Telmo es director de teatro y dice sus acotaciones en voz alta. Su derrumbe es **su última función**: se cae como un actor trágico, la bufanda morada sale volando y deja ver la **mancha rosada** de la cápsula (betarraga y menta) en el pecho.

```
Breakdown animation sprite sheet for a 2D courtroom adventure game, Nintendo DS visual-novel
style. Use the attached character sheet as the ONLY reference for the character: TELMO, a
theatre director, 60 years old, very tall and thin, wild swept-back silver-white hair, white
goatee, red-framed glasses, long dark burgundy-black coat, and a long PURPLE SCARF wrapped
around his neck. Keep his exact face, hair, glasses, clothes and colors.

FRAMING: waist-up, facing RIGHT, same size and same position in every cell (head at the same
height unless the frame says he falls). The bottom 15% of each cell will be hidden behind a
witness stand.
LAYOUT: one image 1254x1254, 4 columns x 4 rows, 16 equal cells, read left to right, top to
bottom. Pure flat chroma-key green background (#00FF00), no shadows, no text, no borders.

THE STORY OF THE 16 FRAMES (his "last performance"):
1: standing tall, arms crossed, defiant theatrical smile.
2: smile freezes; a single drop of sweat.
3: he grips the purple scarf with both hands, pulling it tighter around his neck.
4: the scarf slips: on his white shirt, over the chest, a large PINK-RED STAIN becomes visible.
5: he looks down at the stain, eyes wide, glasses sliding down his nose.
6: he throws his head back and raises one arm to the sky like a tragic hero, mouth open.
7: same pose, his voice breaks: eyes shut tight, tears at the corners.
8: he rips the scarf off his neck with one hand.
9: the scarf flies away to the left, fluttering, out of his hand.
10: both hands over his face, fingers spread, shoulders shaking.
11: he staggers backward, body tilting to the left, coat flaring.
12: he falls backward out of view: only his raised hand and the top of his hair remain visible
    at the bottom of the cell.
13: he slowly rises again, hair messy, glasses crooked.
14: a deep, slow theatrical BOW toward the right, one hand on his chest (his final bow).
15: still bowing, head low, eyes hidden by hair.
16: final defeated pose: head down, arms hanging, glasses in one hand, scarf gone, the pink
    stain clearly visible on his chest.

STYLE: hand-painted anime illustration, clean dark outlines, cel shading with soft gradients,
warm saturated colors. No extra characters, no speech bubbles, no watermark.
```

**Revisar:** que la mancha sea **rosada-roja**, en el pecho y visible desde el cuadro 4; que en el 16 no tenga la bufanda; y que entre cuadros no cambie de tamaño.
**Guardar como:** `telmo-quiebre.png`.

---

## 5. Fausto Galán (Caso 3, la víctima)

**Adjuntar:** `ref-05-fausto.png` + `arte-original/cine-caso3/03_Danza_de_Romio.png` + `arte-original/caso3/rosa-v2.png` (formato).

**Formato:** **4 × 2** en pares, 1254 × 627 (o 1447 × 1087 como las de Fallas), sobre verde.

**Para qué sirve:** su ficha en el expediente y las escenas en que se le oye gritar. Hoy no tiene dibujo.

```
Character sprite sheet for a 2D courtroom adventure game, Nintendo DS visual-novel style.
CHARACTER: FAUSTO GALÁN, 38, a famous TV soap-opera actor and owner of an old theatre.
Very handsome in an arrogant way, 1.88 m, strong jaw, thick dark wavy hair styled back, perfect
eyebrows, a small scar-free movie-star face, confident sneer. He wears his stage costume for the
role of Romío: a dark navy-blue doublet with silver embroidery, white ruffled collar and cuffs,
and a dark cape over one shoulder (as in the attached stage illustration). In some frames he
holds a white theatre mask.

FRAMING: waist-up, body turned 3/4 toward the RIGHT, always facing right. Same size and same
position in every cell; the bottom 15% of each cell will be hidden behind a desk.
LAYOUT: 4 columns x 2 rows, 8 equal cells, PAIRS: cell 1 mouth closed, cell 2 the same drawing
with mouth open; same for 3/4, 5/6, 7/8. Inside each pair everything is identical except the
mouth. Pure flat chroma-key green background (#00FF00), no shadows, no text, no borders.

EMOTIONS:
1-2: STAR — chin up, one eyebrow raised, superior smile.
3-4: SHOUTING "IT'S OVER!" — furious, veins on the temple, pointing down with one finger.
5-6: CHARMING — winking smile for the audience, one hand on his chest.
7-8: WITH THE MASK — holding the white theatre mask next to his face, cold serious look.

STYLE: hand-painted anime illustration, clean dark outlines, cel shading with soft gradients.
No extra characters, no speech bubbles, no watermark.
```

**Guardar como:** `fausto.png`.

---

## 6. Cinemática de apertura del Caso 2 (hoy es texto sobre negro)

**Adjuntar:** `ref-06-cine-caso2.png` + `arte-original/cine-caso1/1-afuera.jpg` + `arte-original/cine-caso1/2-pasillo.jpg` (estilo) + las hojas de Malva y de Ricky.

**Formato:** cada toma es una imagen suelta de **1448 × 1086 (4:3)**, sin texto. Mismo estilo de tus cinemáticas del Caso 1: noche, luz dura, mostrar sin contar.

**Ojo: no revelar al culpable.** Malva no se ve en la cinemática; solo el reflejo de las tacitas, y apenas. Usa este encabezado en todas las tomas y cambia solo la línea `SHOT`:

```
Cinematic illustration for the opening of a mystery game, 1448x1086 (4:3), night, Valparaíso
(Chile) hillside neighborhood with old colorful houses, steep streets and staircases.
STYLE: hand-painted anime illustration in the look of a Japanese courtroom visual novel for
Nintendo DS, remastered in high resolution; dramatic night lighting, deep blues and warm lamp
oranges, clean dark outlines, cel shading. Match the attached cinematic images in style.
No text, no letters, no logos, no watermark, no UI, no borders.
SHOT: ...
```

| Toma | Guardar como | `SHOT:` |
|---|---|---|
| A | `c2-01-cerro.png` | `Wide establishing shot of Cerro Concepción at 23:41: a large old two-story wooden mansion (casona) painted faded yellow, one lit window, fog, a steep street with a streetlamp, the sea and harbor lights far below.` |
| B | `c2-02-umbral.png` | `From inside the dark entrance hall, looking at the open front door: a man's silhouette stands in the doorway, backlit by the streetlamp, holding a cross-shaped tire iron (lug wrench) low in one hand. We cannot see his face. On the right wall, an antique coat stand with a tall mirror.` |
| C | `c2-03-armado.png` | `Inside the hall, close on an old man (Leonel, 70s, grey hair, cardigan) from behind, his arm raised holding a .38 revolver pointed at the doorway; we only see his back, shoulder and hand.` |
| D | `c2-04-disparos.png` | `Two muzzle flashes at the same instant: one at the front door area, one from the dark corridor behind the old man. White-orange light freezes the hall. Splinters fly from the door frame.` |
| E | `c2-05-espejo.png` | `Extreme close-up of the coat-stand mirror: in its dark reflection, a brief flash of light, and in the reflection, blurred, a fragment of fabric with a printed pattern of small white teacups. Nothing else recognizable.` |
| F | `c2-06-camioneta.png` | `A red pickup truck speeding down a narrow steep cobblestone street at night, headlights blazing, motion blur, sparks of rain.` |
| G | `c2-07-luces.png` | `Point of view of a pedestrian blinded by two huge headlights coming straight at the camera on Templeman street; a camera strap and a hand raised to block the light at the edge of the frame.` |

**Revisar:** que nadie tenga la cara visible en B, C y E, y que la llave de cruz se vea en B (es pista).

---

## 7. Caso 1: la pelea y la noche (hoy es texto sobre negro)

**Adjuntar:** `ref-07-cine-caso1.png` + tus cinemáticas del Caso 1 + las hojas de Chispita, el Plateado y Don Tito + `arte-original/pruebas-caso1/fotochayo-2.png`.

**Formato:** 1448 × 1086 cada una, sin texto. Encabezado común:

```
Cinematic illustration for a mystery game, 1448x1086 (4:3). Location: a small neighborhood
gym in Chile used for a night of amateur lucha libre: corrugated metal walls, a Chilean flag,
warm hanging lights, plastic chairs, a blue ring with red corner pads and white ropes, a crowd
of working-class families. Characters must match the attached character sheets exactly.
STYLE: hand-painted anime illustration in the look of a Japanese courtroom visual novel for
Nintendo DS, remastered in high resolution; warm dramatic lighting, clean dark outlines, cel
shading. Match the attached cinematic images in style.
No text, no letters, no logos, no watermark, no UI, no borders.
SHOT: ...
```

| Toma | Guardar como | `SHOT:` |
|---|---|---|
| A | `c1-campana.png` | `Close-up of an old brass boxing-style bell on a small wooden table by the ring, an old man's hand striking it with a small brass hammer; sound waves drawn as lines. (Used for every "¡DING!")` |
| B | `c1-publico.png` | `Wide shot of the packed gym from the back rows, everyone cheering toward the lit ring, arms up. (Used for "Un rato antes...")` |
| C | `c1-tijera.png` | `Inside the ring: CHISPITA (as in his sheet) in mid-air doing a flying scissors kick, legs wrapped around the neck of EL PLATEADO (silver mask and cape, as in his sheet). The crowd going wild behind.` |
| D | `c1-cae.png` | `El Plateado slamming flat on his back on the canvas, dust bursting from the mat, Chispita landing on one knee with a fist raised.` |
| E | `c1-animador.png` | `22:20: the ring announcer seen from behind, holding a microphone, looking nervously toward a dark corridor at the back of the gym; the ring is empty under the lights.` |
| F | `c1-2225.png` | `22:25: at the end of the dark corridor, the open door of a locker room spills light; Chispita, in his wrestling outfit, stands in the doorway holding up a large golden championship belt in panic. No body visible.` |
| G | `c1-clank.png` | `"CLANK!": close-up of Don Tito (as in his sheet) hitting the brass bell with a big steel adjustable wrench instead of a hammer; a wrong, sharp spark at the point of contact.` |
| H | `c1-carabineros.png` | `22:40: two Chilean police officers in green uniforms (Carabineros) handcuffing Chispita beside the ring; the crowd stepping back, nobody near him.` |

**Revisar:** en G tiene que ser una **llave inglesa**, no el martillo (es pista: el martillo ya no estaba). En F **no** se ve al Toro.

---

## 8. Pruebas del Caso 2

**Adjuntar:** `ref-08-pruebas-caso2.png` + tus pruebas del Caso 1 (`arte-original/pruebas-caso1/martillo.png`, `cinturon.png`) como estilo.

**Formato:** **1254 × 1254**, cuadrado, objeto centrado sobre fondo **liso oscuro** (gris azulado), como tu martillo. Encabezado común:

```
Evidence item illustration for a courtroom adventure game, 1254x1254 square, the object
centered and large, filling about 75% of the image, on a plain dark grey-blue background with
a soft vignette. Three-quarter top view, clear silhouette, nothing else in the image.
STYLE: hand-painted anime illustration matching the attached evidence images exactly
(same lighting, outlines and shading). No text unless stated, no logos, no watermark.
OBJECT: ...
```

| Prueba | Guardar como | `OBJECT:` |
|---|---|---|
| Revólver .38 | `revolver.png` | `An old .38 revolver, blued steel worn silver at the edges, dark wooden grip, cylinder swung slightly open showing five cartridges and ONE empty chamber clearly visible.` |
| Llave de cruz | `llavecruz.png` | `A cross-shaped four-way tire iron (lug wrench), heavy steel, rusty with orange-brown rust, a few dry leaves and soil from a flowerpot stuck on one arm.` |
| Pistola 9 mm | `pistola.png` | `A black 9 mm semi-automatic pistol, matte, slightly scratched, lying at an angle.` |
| Libro de cuentas | `libro.png` | `An old hardcover ledger lying open: lined pages with handwritten columns of dates and amounts in blue ink, neat feminine handwriting. Keep the handwriting illegible scribbles EXCEPT leave two empty highlighted lines in the middle of the right page (we will write the text in the game).` |
| Lapicera de oro | `lapicera.png` | `An expensive gold fountain pen with its cap off, engraved fine lines, a small black clip, lying on a dark wooden desk surface.` |

**Escenas de prueba (formato cinemática, 1448 × 1086):**

| Escena | Guardar como | Descripción para `SHOT:` |
|---|---|---|
| Malva tapando a Tadeo | `c2-frazada.png` | `Night, a small guest room: a young woman (MALVA, as in her sheet, apron with a small white teacup pattern) gently covering a sleeping young man (TADEO, as in his sheet, hoodie) with a thick wool blanket, a cup of tea steaming on the bedside table. Warm lamp light. Tender, quiet.` |
| Espejo con destello | `c2-espejo-detalle.png` | `The antique coat stand with a tall oval mirror, facing an open front door; in the mirror, the reflection of the corridor behind. A small white glint on the glass.` |

**Revisar:** en el revólver se tiene que ver **una recámara vacía**, y en el libro dejar **dos renglones en blanco** (los escribo yo, para que se lean bien en el juego).

---

## 9. Pruebas del Caso 3

**Adjuntar:** `ref-09-pruebas-caso3.png` + `arte-original/pruebas-caso1/fotochayo-1.png` (estilo de foto de Chayo) + las hojas de Estrella, Telmo y Pío.

### Fotos de Chayo (formato foto: 1448 × 1086)
Encabezado común:
```
Photograph taken with a digital camera from the 12th row of an old theatre audience, shown as
an illustration: 1448x1086 (4:3), slight motion blur, stage lighting, a little fog on the floor.
STYLE: hand-painted anime illustration matching the attached photo illustration exactly.
Do NOT draw any time stamp or text (the game adds it). No logos, no watermark.
SHOT: ...
```

| Foto | Guardar como | `SHOT:` |
|---|---|---|
| Foto 1 (22:41:03) | `fotos3-1.png` | `On a candle-lit stage with a stone tomb (sepulcher) and low fog: TUYETA (Estrella, long dark hair with a white streak, white lace dress) half-sitting on the tomb plunges a dagger into the chest of ROMÍO (masked, navy-blue doublet with silver embroidery, cape); at the point of impact a RED stain bursts on his chest. Romío's face is hidden by a white mask.` |
| Foto 2 (22:41:23) | `fotos3-2.png` | `Same stage seconds later, curtain rising: Romío lying on his back on the floor at the foot of the tomb, arms open, mask on; Tuyeta still lying on top of the tomb, eyes closed. Dim blue light.` |
| Foto del flash (22:03) | `flash.png` | `Indoor flash photo in a backstage green room (dark green walls, velvet armchairs, mirrors with bulbs): in the foreground ESTRELLA (as in the sheet) winks at the camera, harsh flash light on the face. In the background, through an OPEN DOOR, a corridor: a man in a navy-blue Romío costume seen FROM BEHIND going down a narrow staircase, and right behind him a very long arm and the hanging end of a PURPLE scarf entering the frame. The figures in the corridor are small, darker, slightly blurred.` |

### Objetos (formato prueba: 1254 × 1254, fondo oscuro liso, el mismo encabezado del punto 8)

| Prueba | Guardar como | `OBJECT:` |
|---|---|---|
| Daga de 1986 | `daga86.png` | `A theatrical dagger made of real steel, identical in shape to the stage dagger in the attached illustration: ornate brass cross-guard and pommel, flat fixed blade about 3 cm wide, slightly aged; dried dark blood on the blade. Beside it, a small cardboard museum tag tied with string (blank, no text).` |
| Hoja del 12 | `hoja12.png` | `A single page torn out of a small old spiral notebook, ragged torn edge on the left, coffee stain, written in tiny cramped pencil handwriting in short lines. Keep the handwriting as illegible scribbles; leave a blank band at the top for the date (the game writes the text).` |
| Grabadora | `grabadora.png` | `A small modern handheld digital voice recorder, black, a green LCD screen (blank, no numbers), red record button, a sticker of a camera on the back, a lanyard.` |

**Revisar:** en la foto del flash, **el brazo largo y la bufanda morada** tienen que verse, pero sin la cara de nadie en el pasillo. En la foto 1, que la mancha sea **roja y reventando**: es la cápsula.

---

## Cómo me los pasas

Mándamelos con el nombre de «Guardar como». Yo los recorto, los calzo al tamaño de los demás y los meto al juego. Si alguno sale con texto, letras o marcas, pide de nuevo con:
```
Remove all text, letters and numbers. Keep everything else identical.
```
