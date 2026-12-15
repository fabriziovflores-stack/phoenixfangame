# ACTA Engine — Director de escenas

El director ejecuta secuencias declarativas sobre el reloj lógico de 59,8261 Hz. No sustituye al renderizador, al sistema de audio ni al intérprete de diálogo existente. El mazo de la jueza (`cmd:"gavel"`) es la primera migración real y conserva el guion y las duraciones anteriores.

## Uso en los casos

Añadir al SCRIPT un comando `sequence`:

```js
{cmd:"sequence",steps:[
  {op:"scene",pos:"defensa",who:"justo"},
  {op:"parallel",branches:[
    [{op:"sound",name:"realize"}],
    [{op:"flash"}],
    [{op:"shake",strength:1,ms:400}]
  ]},
  {op:"waitFrames",frames:24},
  {op:"dialogue",line:{
    who:"justo",pos:"defensa",bubble:"protesto",
    anim:"slam",text:"¡La prueba demuestra lo contrario!"
  }}
]}
```

Usar el tipo de burbuja válido del caso. La acción dialogue delega al sistema original, incluyendo los tiempos especiales de objeción, golpe y escritura. El identificador justo es un alias de ines. El diálogo mantiene la interacción original: espera al jugador salvo que la línea tenga auto.

## Operaciones

- waitFrames (frames entero), waitMs (ms).
- sequence (steps) y parallel (branches: listas de pasos). El paralelo termina cuando terminan todas sus ramas; no admite acciones exclusivas de escena.
- waitEvent (event, timeoutFrames=600, futureOnly opcional). Consume el último evento previamente registrado del mismo nombre, salvo futureOnly. Los eventos del motor se entregan al final del tick; impacto, golpe, primer carácter, cuadro visible y camara fin son nombres existentes. No es una cola de múltiples eventos del mismo nombre.
- scene / camera (pos, who opcional, mood, pose). camera usa el barrido existente y su fallback.
- animate (name, who opcional) inicia la acción del motor; waitAnimation espera los clips activos, no las animaciones CSS de fallback. Para estas últimas usar una espera explícita. El golpe de Justo ya dispara sonido y temblor: no duplicarlos.
- objection (kind, who), dialogue (line), evidence (id, side).
- sound (name), music (track, cut), flash (red), shake (strength, ms): disparan efectos, no esperan a que termine el audio. No escribir simultáneamente el mismo canal visual desde ramas paralelas.
- gavelOpen es la acción interna que muestra el mazo y garantiza su retirada al cerrar la secuencia.

## Cancelación y observabilidad

Solo una secuencia activa. resetGame cancela antes de limpiar los temporizadores de escena. El director elimina sus propios temporizadores y escuchas; las acciones que delegan al motor limpian los trabajos de escena al cancelar. El sonido ya emitido no se puede deshacer. Un error en un comando narrativo se registra, muestra aviso y retorna al guion; no se considera éxito.

En consola: `ACTA.sceneDirector.stats()` y `ACTA.avTrace.start()` / `ACTA.avTrace.read()`. Los eventos del director incluyen directorId y directorFrame.

## Pruebas

```sh
node tests/scene-director.test.cjs
node tests/scene-director-engine.test.cjs
```

Pruebas unitarias con el reloj real, más pruebas del adaptador extraído del engine.js con DOM y SFX simulados. No certifican la representación gráfica ni el audio físico del juego completo.
