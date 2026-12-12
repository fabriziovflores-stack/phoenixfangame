# Fondos v2 — estilo de los fondos de Phoenix Wright (prompts listos para copiar)

Cómo eran (según la hoja de fondos que mandó el dueño): **pintados a mano con degradados suaves, sin líneas negras**, colores cálidos,
muchos detalles; la pieza se ve **en diagonal, desde un poco arriba, con gran angular** (se ven el piso y dos paredes, como un escenario),
con los muebles a media distancia y el centro libre. El personaje se dibuja **grande, delante de la pieza**: por eso nunca se ve más chico que los muebles.
Cada prompt mantiene a la vista los objetos que se examinan en ese lugar. Al recibir un fondo nuevo: achicarlo a 256×192, volver a marcar
los puntos de Examinar (`area`) y ajustar el tamaño de los personajes (`herramientas/cerca.py`).

## Qué falta (estado)
| Lugar | Archivo | Estado |
|---|---|---|
| Hospital | `hospital` | ✅ listo |
| Defensa y fiscalía (fondo y mesa) | `defensa`, `fiscalia` | ✅ listo (la fiscalía es la defensa en espejo) |
| Estrado (fondo y mueble) | `estrado` | ✅ listo |
| **Jueza** | `juez` | ⏳ falta |
| **Sala de espera** | `lobby` | ⏳ falta |
| **Oficina de Justo** | `oficina` | ⏳ falta |
| **Entrada de la casona** | `casona` | ⏳ falta |
| **Pieza de Tadeo** | `pieza` | ⏳ falta |
| **Casa de Aurelio** | `aurelio` | ⏳ falta |
| **Comisaría** | `comisaria` | ⏳ falta |
| **Oficina del hostal** | `oficinahostal` | ⏳ falta |
| **Oficina de Bárbara** | `mirador` | ⏳ falta |
| **Locutorio de la cárcel (fondo y mesón)** | `locutorio` | ⏳ falta |

## Hospital (Caso 2) — archivo `hospital`

```
Background art for a Japanese courtroom adventure game from the early 2000s (Game Boy Advance / Nintendo DS era). Hand-painted digital illustration with soft airbrushed shading and smooth color gradients, semi-realistic proportions, NO black outlines, no cel shading, no anime line art. Warm, slightly saturated colors, soft light with gentle glows from lamps and windows, lots of small believable details and clutter. 4:3 aspect ratio (1024x768). A simple Chilean public hospital room at dawn: white walls, a hospital bed with a blue blanket against one wall, a heart monitor on a stand beside it, a bedside table with flowers in a plastic cup, a big window showing the sea of Valparaíso at sunrise. Camera: an interior seen from slightly above eye level with a wide-angle lens, in two-point perspective, looking into a corner of the room at an angle (not straight at a flat wall), so the floor and two walls are visible and the room looks like a small stage. Furniture sits in the middle distance around the edges; the center of the floor is open and empty, because a character will be drawn large in the foreground, in front of the room. No people, no characters, no text, no letters, no logos, no watermark.
```

## Oficina de Justo (Caso 2) — archivo `oficina`

```
Background art for a Japanese courtroom adventure game from the early 2000s (Game Boy Advance / Nintendo DS era). Hand-painted digital illustration with soft airbrushed shading and smooth color gradients, semi-realistic proportions, NO black outlines, no cel shading, no anime line art. Warm, slightly saturated colors, soft light with gentle glows from lamps and windows, lots of small believable details and clutter. 4:3 aspect ratio (1024x768). A small, cluttered public defender's office in Valparaíso, Chile, at night: a wooden desk covered in case folders, an old desk phone and a mug, a tall bookshelf with law books, a window showing colorful hillside houses lit at night, a warm desk lamp. Camera: an interior seen from slightly above eye level with a wide-angle lens, in two-point perspective, looking into a corner of the room at an angle (not straight at a flat wall), so the floor and two walls are visible and the room looks like a small stage. Furniture sits in the middle distance around the edges; the center of the floor is open and empty, because a character will be drawn large in the foreground, in front of the room. No people, no characters, no text, no letters, no logos, no watermark.
```

## Entrada de la casona (Caso 2) — archivo `casona`

```
Background art for a Japanese courtroom adventure game from the early 2000s (Game Boy Advance / Nintendo DS era). Hand-painted digital illustration with soft airbrushed shading and smooth color gradients, semi-realistic proportions, NO black outlines, no cel shading, no anime line art. Warm, slightly saturated colors, soft light with gentle glows from lamps and windows, lots of small believable details and clutter. 4:3 aspect ratio (1024x768). The entrance hall of an old wooden guesthouse in Cerro Concepción, Valparaíso: the front door open to a sunny cobblestone street, a small wooden reception counter with a bell and a vase of flowers, a coat rack, and a long dark hallway disappearing into shadow, crossed by yellow police tape. Camera: an interior seen from slightly above eye level with a wide-angle lens, in two-point perspective, looking into a corner of the room at an angle (not straight at a flat wall), so the floor and two walls are visible and the room looks like a small stage. Furniture sits in the middle distance around the edges; the center of the floor is open and empty, because a character will be drawn large in the foreground, in front of the room. No people, no characters, no text, no letters, no logos, no watermark.
```

## Pieza de Tadeo (Caso 2) — archivo `pieza`

```
Background art for a Japanese courtroom adventure game from the early 2000s (Game Boy Advance / Nintendo DS era). Hand-painted digital illustration with soft airbrushed shading and smooth color gradients, semi-realistic proportions, NO black outlines, no cel shading, no anime line art. Warm, slightly saturated colors, soft light with gentle glows from lamps and windows, lots of small believable details and clutter. 4:3 aspect ratio (1024x768). A small back bedroom in an old guesthouse, no windows, lit by a bare ceiling lamp: a single bed with messy sheets, a huge travel backpack on the floor, a nightstand with a teacup and a box of pills, a framed evacuation plan on the wall, the bedroom door slightly open. Camera: an interior seen from slightly above eye level with a wide-angle lens, in two-point perspective, looking into a corner of the room at an angle (not straight at a flat wall), so the floor and two walls are visible and the room looks like a small stage. Furniture sits in the middle distance around the edges; the center of the floor is open and empty, because a character will be drawn large in the foreground, in front of the room. No people, no characters, no text, no letters, no logos, no watermark.
```

## Casa de Aurelio (Caso 2) — archivo `aurelio`

```
Background art for a Japanese courtroom adventure game from the early 2000s (Game Boy Advance / Nintendo DS era). Hand-painted digital illustration with soft airbrushed shading and smooth color gradients, semi-realistic proportions, NO black outlines, no cel shading, no anime line art. Warm, slightly saturated colors, soft light with gentle glows from lamps and windows, lots of small believable details and clutter. 4:3 aspect ratio (1024x768). An old man's living room on the second floor: a big window looking down at a green wooden guesthouse across a cobblestone street, an old armchair facing the window, a small table with a teacup, a notebook and a pair of binoculars, faded wallpaper and family photos. Camera: an interior seen from slightly above eye level with a wide-angle lens, in two-point perspective, looking into a corner of the room at an angle (not straight at a flat wall), so the floor and two walls are visible and the room looks like a small stage. Furniture sits in the middle distance around the edges; the center of the floor is open and empty, because a character will be drawn large in the foreground, in front of the room. No people, no characters, no text, no letters, no logos, no watermark.
```

## Comisaría (Caso 2) — archivo `comisaria`

```
Background art for a Japanese courtroom adventure game from the early 2000s (Game Boy Advance / Nintendo DS era). Hand-painted digital illustration with soft airbrushed shading and smooth color gradients, semi-realistic proportions, NO black outlines, no cel shading, no anime line art. Warm, slightly saturated colors, soft light with gentle glows from lamps and windows, lots of small believable details and clutter. 4:3 aspect ratio (1024x768). An office inside a Chilean police station: a metal desk with stacks of files and an old computer, a cork board full of photos and notes, a gray filing cabinet, a Chilean flag on a pole, a window with half-closed blinds, cold fluorescent light. Camera: an interior seen from slightly above eye level with a wide-angle lens, in two-point perspective, looking into a corner of the room at an angle (not straight at a flat wall), so the floor and two walls are visible and the room looks like a small stage. Furniture sits in the middle distance around the edges; the center of the floor is open and empty, because a character will be drawn large in the foreground, in front of the room. No people, no characters, no text, no letters, no logos, no watermark.
```

## Oficina del hostal (Caso 2) — archivo `oficinahostal`

```
Background art for a Japanese courtroom adventure game from the early 2000s (Game Boy Advance / Nintendo DS era). Hand-painted digital illustration with soft airbrushed shading and smooth color gradients, semi-realistic proportions, NO black outlines, no cel shading, no anime line art. Warm, slightly saturated colors, soft light with gentle glows from lamps and windows, lots of small believable details and clutter. 4:3 aspect ratio (1024x768). A small administration office in a guesthouse: an old wooden desk with one drawer forced open and empty, an open ledger book and invoices on top, shelves full of binders, a small framed painting on the wall, a window with lace curtains. Camera: an interior seen from slightly above eye level with a wide-angle lens, in two-point perspective, looking into a corner of the room at an angle (not straight at a flat wall), so the floor and two walls are visible and the room looks like a small stage. Furniture sits in the middle distance around the edges; the center of the floor is open and empty, because a character will be drawn large in the foreground, in front of the room. No people, no characters, no text, no letters, no logos, no watermark.
```

## Oficina de Bárbara (Caso 2) — archivo `mirador`

```
Background art for a Japanese courtroom adventure game from the early 2000s (Game Boy Advance / Nintendo DS era). Hand-painted digital illustration with soft airbrushed shading and smooth color gradients, semi-realistic proportions, NO black outlines, no cel shading, no anime line art. Warm, slightly saturated colors, soft light with gentle glows from lamps and windows, lots of small believable details and clutter. 4:3 aspect ratio (1024x768). The top-floor executive office of a luxury hotel company in Valparaíso, Chile, late afternoon: a large polished dark wood desk with neat files and a closed laptop, a tall black leather chair, a glass wall with a panoramic view of the bay and the colorful hills, a glass case with an architectural model of a modern hotel tower. Cold elegant gray and gold palette, expensive and intimidating. Camera: an interior seen from slightly above eye level with a wide-angle lens, in two-point perspective, looking into a corner of the room at an angle (not straight at a flat wall), so the floor and two walls are visible and the room looks like a small stage. Furniture sits in the middle distance around the edges; the center of the floor is open and empty, because a character will be drawn large in the foreground, in front of the room. No people, no characters, no text, no letters, no logos, no watermark.
```

## Sala de espera del juzgado (Casos 1 y 2) — archivo `lobby`

```
Background art for a Japanese courtroom adventure game from the early 2000s (Game Boy Advance / Nintendo DS era). Hand-painted digital illustration with soft airbrushed shading and smooth color gradients, semi-realistic proportions, NO black outlines, no cel shading, no anime line art. Warm, slightly saturated colors, soft light with gentle glows from lamps and windows, lots of small believable details and clutter. 4:3 aspect ratio (1024x768). The waiting room outside a courtroom in an old Chilean courthouse in Valparaíso: pale blue walls with wooden wainscoting, a heavy wooden double door to the courtroom, a wooden bench, a potted plant, a tall window with a view of colorful hillside houses. Camera: an interior seen from slightly above eye level with a wide-angle lens, in two-point perspective, looking into a corner of the room at an angle (not straight at a flat wall), so the floor and two walls are visible and the room looks like a small stage. Furniture sits in the middle distance around the edges; the center of the floor is open and empty, because a character will be drawn large in the foreground, in front of the room. No people, no characters, no text, no letters, no logos, no watermark.
```

## Locutorio de la cárcel (Caso 2): fondo — archivo `locutorio`

```
Background art for a Japanese courtroom adventure game from the early 2000s (Game Boy Advance / Nintendo DS era). Hand-painted digital illustration with soft airbrushed shading and smooth color gradients, semi-realistic proportions, NO black outlines, no cel shading, no anime line art. Muted cold colors: pale green-gray concrete walls, cold fluorescent light from above. 4:3 aspect ratio (1024x768). The visitors' room of a Chilean prison, seen straight from the visitor's side: a thick glass partition fills the whole image from side to side, with a metal frame and a small round speaking grille in the center at 55% of the height; behind the glass, a bare concrete room with a single metal door with a small barred window, a plastic chair and a wall clock. Camera: eye level, facing the glass head-on, symmetrical. The center behind the glass stays open, because the prisoner will be drawn there, large, close to the glass. No people, no characters, no text, no letters, no logos, no watermark.
```

## Locutorio: mesón — mueble `locutorio`

```
Background art for a Japanese courtroom adventure game from the early 2000s (Game Boy Advance / Nintendo DS era). Hand-painted digital illustration with soft airbrushed shading and smooth color gradients, NO black outlines. 4:3 aspect ratio (1024x768). OBJECT: only the narrow counter under the glass partition of a prison visitors' room, seen from the front at eye level: a gray-green painted concrete ledge with a worn light top edge and the bottom of the metal window frame, spanning the FULL width of the image. Its top edge is a straight horizontal line at 82% of the image height and it continues down to the bottom edge. EVERYTHING ELSE in the image is a flat pure chroma-key green (#00FF00): no glass, no wall, no shadow on the green, no other objects. Clean sharp edges, no green tint on the counter.
```

# Juzgado (prompts precisos, según la hoja del juzgado de Phoenix que mandó el dueño)

Así era: **3D pre-renderizado** de fines de los 90 (brillante, liso, pocas texturas), madera **dorada** y **café rojizo**, paredes crema, columnas de mármol blanco, postes de bronce con cordón rojo. Defensa y fiscalía: una **pared dorada en diagonal** muy cerca (la de la defensa se aleja hacia la derecha; la de la fiscalía, al revés). Estrado: de frente, **puerta doble dorada** al centro con estandartes rojos. Jueza: de frente y desde abajo, medallón de la balanza, pilares dorados tallados, silla roja y la mesa pintada abajo. Las mesas son solo **el borde de arriba** (el quinto de abajo) sobre verde croma.

## Defensa: fondo — fondo `defensa`

```
STYLE: late-1990s / early-2000s pre-rendered 3D CGI background for a Nintendo DS courtroom adventure game. Simple clean low-poly 3D render with smooth shading, glossy specular highlights and soft gradients, very few textures, NOT photorealistic, NOT a painting, NO outlines, NO anime line art. PALETTE: saturated golden-yellow wood (#E0B020) with darker gold shading, terracotta reddish-brown polished wood (#B85A30), creamy white walls and ceiling (#F2EBDD), white marble columns, brass posts with silver ball tops and red velvet ropes. Bright, warm, even light. FORMAT: 4:3 (1024x768). Empty room: no people, no characters, no text, no letters, no logos, no watermark. SCENE: the background seen behind the defense attorney, close to the camera. CAMERA: eye level, looking to the right along a wall, strong perspective: the wall is near and large at the LEFT edge and recedes toward a vanishing point at the RIGHT edge, about 45% from the top. LAYOUT: from 15% to 100% of the height, a tall golden-yellow wooden wall with big recessed rectangular panels, its top edge is a thick dark-brown wooden ledge that slopes down from the upper left to the middle right. Above the wall (top 15%): creamy white back wall, a white marble column capital near the top left, golden ceiling beams. In the lower left foreground, in front of the wall: two brass posts with silver ball tops joined by a sagging red velvet rope. The right third of the image shows the far part of the room softly, golden walls and white columns in the distance. The center and lower center stay plain wall, because a lawyer and his desk will be drawn there.
```

## Defensa: mesa — mueble `defensa` (✅ ya está: se usa la que generó el dueño, solo el borde; este prompt queda de referencia)

```
STYLE: late-1990s / early-2000s pre-rendered 3D CGI background for a Nintendo DS courtroom adventure game. Simple clean low-poly 3D render with smooth shading, glossy specular highlights and soft gradients, very few textures, NOT photorealistic, NOT a painting, NO outlines, NO anime line art. PALETTE: saturated golden-yellow wood (#E0B020) with darker gold shading, terracotta reddish-brown polished wood (#B85A30), creamy white walls and ceiling (#F2EBDD), white marble columns, brass posts with silver ball tops and red velvet ropes. Bright, warm, even light. FORMAT: 4:3 (1024x768). Empty room: no people, no characters, no text, no letters, no logos, no watermark. OBJECT: ONLY the near end of a long, simple courtroom desk, seen in perspective from the lawyer's side. It is a plain thick slab of terracotta reddish-brown polished wood (#B85A30): a glossy flat top surface with a soft highlight, a slightly darker rounded front edge, and below it a dark shadowed front face with NO carved panels, NO legs, NO drawers, NO decorations. PERSPECTIVE: the desk recedes diagonally into the distance toward the RIGHT, toward a vanishing point at the right edge about 45% from the top of the image, matching a wall that recedes the same way. Its top edge starts at 74% of the image height at the LEFT edge and rises gently to 68% of the height where the desk ends, at 85% of the width, with a clean squared corner. It is thick and near at the left (the visible front face fills the image down to the bottom edge) and gets thinner toward the right. The desk only covers the bottom quarter of the image on the left and less on the right. EVERYTHING ELSE in the image is a flat pure chroma-key green (#00FF00): no floor, no wall, no other objects, no shadow on the green. The edges of the desk are sharp and clean, with no green tint, no glow and no reflections of the green on the wood.
```

## Fiscalía: fondo — fondo `fiscalia`

```
STYLE: late-1990s / early-2000s pre-rendered 3D CGI background for a Nintendo DS courtroom adventure game. Simple clean low-poly 3D render with smooth shading, glossy specular highlights and soft gradients, very few textures, NOT photorealistic, NOT a painting, NO outlines, NO anime line art. PALETTE: saturated golden-yellow wood (#E0B020) with darker gold shading, terracotta reddish-brown polished wood (#B85A30), creamy white walls and ceiling (#F2EBDD), white marble columns, brass posts with silver ball tops and red velvet ropes. Bright, warm, even light. FORMAT: 4:3 (1024x768). Empty room: no people, no characters, no text, no letters, no logos, no watermark. SCENE: the background seen behind the prosecutor, close to the camera; the exact mirror image of the defense side. CAMERA: eye level, looking to the left along a wall, strong perspective: the wall is near and large at the RIGHT edge and recedes toward a vanishing point at the LEFT edge, about 45% from the top. LAYOUT: from 15% to 100% of the height, a tall golden-yellow wooden wall with big recessed rectangular panels, its top edge is a thick dark-brown wooden ledge that slopes down from the upper right to the middle left. Above the wall (top 15%): creamy white back wall, a white marble column capital near the top right, golden ceiling beams. In the lower right foreground, in front of the wall: two brass posts with silver ball tops joined by a sagging red velvet rope. The left third of the image shows the far part of the room softly. The center and lower center stay plain wall, because a prosecutor and his desk will be drawn there.
```

## Fiscalía: mesa — mueble `fiscalia` (no hace falta: se usa la de defensa en espejo)

```
STYLE: late-1990s / early-2000s pre-rendered 3D CGI background for a Nintendo DS courtroom adventure game. Simple clean low-poly 3D render with smooth shading, glossy specular highlights and soft gradients, very few textures, NOT photorealistic, NOT a painting, NO outlines, NO anime line art. PALETTE: saturated golden-yellow wood (#E0B020) with darker gold shading, terracotta reddish-brown polished wood (#B85A30), creamy white walls and ceiling (#F2EBDD), white marble columns, brass posts with silver ball tops and red velvet ropes. Bright, warm, even light. FORMAT: 4:3 (1024x768). Empty room: no people, no characters, no text, no letters, no logos, no watermark. OBJECT: only the top part of a long courtroom desk, seen from the front and slightly from above. A thick terracotta reddish-brown polished wooden desktop with a lighter glossy top surface and a darker front face with one horizontal molding. POSITION: it starts at 20% of the width with a clean slanted end and continues to the RIGHT edge of the image; its top surface is at 78% of the image height and it continues down to the bottom edge (it occupies only the bottom 22% of the image). EVERYTHING ELSE in the image is a flat pure chroma-key green (#00FF00): no floor, no wall, no shadow on the green, no other objects.
```

## Estrado: fondo — fondo `estrado`

```
STYLE: late-1990s / early-2000s pre-rendered 3D CGI background for a Nintendo DS courtroom adventure game. Simple clean low-poly 3D render with smooth shading, glossy specular highlights and soft gradients, very few textures, NOT photorealistic, NOT a painting, NO outlines, NO anime line art. PALETTE: saturated golden-yellow wood (#E0B020) with darker gold shading, terracotta reddish-brown polished wood (#B85A30), creamy white walls and ceiling (#F2EBDD), white marble columns, brass posts with silver ball tops and red velvet ropes. Bright, warm, even light. FORMAT: 4:3 (1024x768). Empty room: no people, no characters, no text, no letters, no logos, no watermark. SCENE: the background seen behind the witness, straight from the front, symmetrical. CAMERA: eye level, facing a wall head-on, no diagonal perspective. LAYOUT: in the exact center, a tall golden-yellow wooden double door made of two vertical leaves with recessed panels, 25% of the image wide, from 25% of the height down to the bottom edge. It is framed on both sides by tall golden pilasters with carved golden capitals; from each pilaster hangs a dark red cloth banner on a short pole, hanging diagonally outward. Next to each pilaster, a gray carved stone corbel. Above the door: a creamy white beam and a golden cornice. To the left and right of the door, the wall is creamy white with soft shading, receding slightly. The lower center in front of the door stays open, because the witness will be drawn there.
```

## Estrado: mueble — mueble `estrado`

```
STYLE: late-1990s / early-2000s pre-rendered 3D CGI background for a Nintendo DS courtroom adventure game. Simple clean low-poly 3D render with smooth shading, glossy specular highlights and soft gradients, very few textures, NOT photorealistic, NOT a painting, NO outlines, NO anime line art. PALETTE: saturated golden-yellow wood (#E0B020) with darker gold shading, terracotta reddish-brown polished wood (#B85A30), creamy white walls and ceiling (#F2EBDD), white marble columns, brass posts with silver ball tops and red velvet ropes. Bright, warm, even light. FORMAT: 4:3 (1024x768). Empty room: no people, no characters, no text, no letters, no logos, no watermark. OBJECT: only the top rim of a round wooden witness stand, seen from the front at eye level: a short curved cylinder of terracotta reddish-brown polished wood with a lighter glossy top edge and soft vertical shading. POSITION: centered horizontally, 70% of the image width; its top edge is at 82% of the image height and it continues down to the bottom edge (it occupies only the bottom 18% of the image). EVERYTHING ELSE in the image is a flat pure chroma-key green (#00FF00): no floor, no wall, no shadow on the green, no other objects.
```

## Jueza: fondo — fondo `juez` (⏳ el que falta del juzgado)

```
STYLE: late-1990s / early-2000s pre-rendered 3D CGI background for a Nintendo DS courtroom adventure game. Simple clean low-poly 3D render with smooth shading, glossy specular highlights and soft gradients, very few textures, NOT photorealistic, NOT a painting, NO outlines, NO anime line art. PALETTE: saturated golden-yellow wood (#E0B020) with darker gold shading, terracotta reddish-brown polished wood (#B85A30), creamy white walls and ceiling (#F2EBDD), white marble columns, brass posts with silver ball tops and red velvet ropes. Bright, warm, even light. FORMAT: 4:3 (1024x768). Empty room: no people, no characters, no text, no letters, no logos, no watermark. SCENE: the judge's bench, straight from the front and symmetrical, seen slightly from below as if from the courtroom floor. LAYOUT, top to bottom: at the top center, cut by the top edge, a large round silver-white medallion with the scales of justice, inside a golden arch. Below it, a monumental golden-yellow structure: two thick golden pillars, at 30% and 70% of the width, covered with carved golden floral relief panels. Between the pillars, in the center, a darker recess with a tall high-backed judge's chair upholstered in orange-red, with a dark carved wooden emblem on its back; the chair is empty. At the far left and far right edges, white marble columns in front of a creamy white wall. BOTTOM 33% of the image: the massive front of the judge's bench, terracotta reddish-brown polished wood with two thick horizontal moldings, spanning the full width; its top edge is a straight horizontal line at 67% of the height. The judge will be drawn seated behind this bench, so the area just above the bench edge, in the center, must stay clear (only the chair).
```

## Vista general (opcional) — fondo `sala`

```
STYLE: late-1990s / early-2000s pre-rendered 3D CGI background for a Nintendo DS courtroom adventure game. Simple clean low-poly 3D render with smooth shading, glossy specular highlights and soft gradients, very few textures, NOT photorealistic, NOT a painting, NO outlines, NO anime line art. PALETTE: saturated golden-yellow wood (#E0B020) with darker gold shading, terracotta reddish-brown polished wood (#B85A30), creamy white walls and ceiling (#F2EBDD), white marble columns, brass posts with silver ball tops and red velvet ropes. Bright, warm, even light. FORMAT: 4:3 (1024x768). Empty room: no people, no characters, no text, no letters, no logos, no watermark. SCENE: overview of the whole courtroom from the central aisle, symmetrical one-point perspective, camera at standing eye level. LAYOUT: far center, raised on a platform, the judge's bench in terracotta reddish-brown wood under a golden arch with a round silver medallion of the scales of justice; behind it, a creamy white wall with tall windows and a white vaulted ceiling. In the center middle ground, the round reddish-brown witness stand. To the left, the defense desk; to the right, the prosecution desk, both facing the center. Along both sides, low golden-yellow wooden walls of the public gallery, and in the foreground on both sides, rows of brass posts with silver ball tops and sagging red velvet ropes. White and pale gray marble floor tiles in the center aisle.
```


---

## Figuritas para la vista general del juzgado (sala)

Figuras chicas de cuerpo entero, como las que se ven desde el público. En el juego se dibujan muy chicas
(30 a 45 píxeles de alto), así que lo importante es la silueta y los colores, no la cara.
Pedir **una figura por imagen** (salen más parejas). Todas con la misma frase de estilo al inicio.

**Estilo (va al inicio de cada prompt):**
```
Small full-body character sprite for the courtroom overview of a 2000s Nintendo DS courtroom adventure game, anime style, clean dark outline, flat cel shading, simple readable silhouette and strong colors (it will be shown only 40 pixels tall). Seen from the back at three-quarter view, as if the viewer sits in the public gallery behind him. Single character, centered, full body from head to shoes, standing on nothing, solid pure chroma green background (#00FF00), no shadow on the background, no text, no border, no desk, no furniture.
```

**Justo (defensa, a la izquierda, mira hacia el centro/derecha):**
```
CHARACTER: Justo, a 26-year-old Chilean public defender. Spiky reddish-brown hair, white long-sleeved shirt, navy double-breasted vest with gold buttons, dark red tie, dark gray trousers, brown shoes. Seen from behind at three-quarter view, body turned to the RIGHT toward the judge, both hands resting forward as if on a desk in front of him, confident posture. We see the back of his spiky hair and a bit of his right cheek.
```

**Chayo (junto a Justo, un poco más atrás y a su izquierda):**
```
CHARACTER: Rosario "Chayo", a 24-year-old Chilean law intern. Long wavy brown hair down her back, dark red beret, pink-framed glasses (barely visible from behind), burgundy blazer, black skirt, black tights, brown shoes, brown leather camera strap across her back. Seen from behind at three-quarter view, body turned to the RIGHT toward the judge, hands holding a small notebook against her chest, standing slightly leaning forward, attentive. Slightly shorter than a grown man.
```

**Penna (fiscalía, a la derecha, mira hacia el centro/izquierda):**
```
CHARACTER: Máximo Penna, a 55-year-old Chilean prosecutor. Slicked-back light brown hair, thick brown mustache (visible from the side), burgundy three-piece suit, gold pocket-watch chain, black shoes. Seen from behind at three-quarter view, body turned to the LEFT toward the judge, upright stern posture, one hand behind his back, the other resting forward as if on a desk.
```

**Tomás (acusado, Caso 1, en el estrado, de espaldas):**
```
CHARACTER: Tomás, a 19-year-old Chilean muralist. Messy black curly hair, tan skin, yellow paint-splattered hoodie with the hood down, black jeans, worn sneakers. Seen from directly behind, facing the judge, shoulders hunched and head slightly down, nervous, hands holding the edge of a stand in front of him.
```

**Tadeo (acusado, Caso 2, en el estrado, de espaldas):**
```
CHARACTER: Tadeo, a 23-year-old backpacker from southern Chile. Lean, gray knitted wool beanie, patched green waterproof jacket over a black hoodie (hood down), dark cargo pants, hiking boots. Seen from directly behind, facing the judge, tired posture, hands at his sides.
```

**Si se quieren todos juntos en una sola hoja** (después se recortan):
```
[frase de estilo] Character lineup sheet: five separate small full-body characters in a row with wide green space between them, all at the same scale, all seen from behind as from the public gallery: (1) Justo, turned right [descripción]; (2) Chayo, turned right [descripción]; (3) Penna, turned left [descripción]; (4) Tomás from directly behind [descripción]; (5) Tadeo from directly behind [descripción].
```

Notas:
- Que **no traigan mesa**: el juego ya pone las mesas y el estrado delante (capa `delante` de la sala).
- Justo y Chayo miran a la derecha, Penna a la izquierda: si sale al revés, se voltea al procesar.
- Para que no se vean «mochos», mejor cuerpo entero aunque la mesa tape las piernas.
