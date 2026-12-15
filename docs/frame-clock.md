# ACTA Engine 0.3 — reloj lógico NDS (primera fase experimental)

Base estable: f43189c2e6e8581f1dbf02143e682357efb043f0, rama acta-animacion-rom. Rama de trabajo: acta-engine-clock. No se han cambiado los tres guiones ni los sprites aprobados.

## Modelo de tiempo

- `js/acta/frame-clock.js`: un único reloj de 59,8261 Hz (16,715 ms/tick). requestAnimationFrame nativo alimenta un acumulador de tiempo; el motor recibe ticks discretos independientes de la frecuencia de refresco.
- Los plazos se ejecutan en el primer tick que alcanza el vencimiento. Empates por orden de registro. Una tarea creada en un callback no se ejecuta hasta un tick posterior.
- Los intervalos conservan su fase; los retrasos de red y la planificación de muestras de WebAudio permanecen en tiempo real. Los plazos de texto acumulan el objetivo ideal para evitar sumar un tick de redondeo en cada carácter.
- En una pausa prolongada del renderizador se procesan hasta cinco ticks por actualización; el exceso de tiempo real se descarta (no se saltan instrucciones). Al ocultar la pestaña se congela el reloj lógico; al volver se reinicia el acumulador.
- Los ámbitos `scene`, `system` y `audio` permiten limpiar callbacks de escena al reiniciar un caso sin detener el bucle permanente de sprites y fondo. También se invalida la cinemática pendiente.
- La cámara avanza exactamente 30 ticks desde su cuadro inicial; los títulos y el HUD avanzan un cuadro por tick. Los clips de Justo conservan sus duraciones aprobadas. Se mantiene el perfil de 70 frames tras el golpe y 3 por carácter sin velocidad explícita (referencia documentada en docs/ritmo-nds.md).
- Música: disparos desde el guion, fundidos y atenuación de pruebas usan el reloj lógico; reproducción y sintetizador usan sus relojes de audio. Las transiciones CSS aún conservan el reloj del navegador. El audio que ya está reproduciéndose puede seguir sonando con la pestaña oculta. No se promete sincronización de muestras o píxeles con exactitud de hardware.

## API

`gameTime.now()` devuelve milisegundos lógicos; `gameTime.frame()` devuelve el índice de tick; `gameTime.setTimeout`, `setInterval`, `requestAnimationFrame` y sus cancelaciones corresponden al mismo reloj. `gameTime.stats()` muestra tick, ms, tareas por ámbito, ticks de pared descartados y pausa. `ACTA.createFrameClock()` permite crear un reloj aislado para tests. `stepTicks(n)` sirve para avanzar un reloj aislado sin navegador.

## Validación

```sh
node tests/frame-clock.test.js
node tests/ritmo-nds.test.js
node tests/ritmo-direccion.test.js
node tests/camara-nds.test.js
node tests/cross-nds.test.js
node tests/hud-nds.test.js
node tests/music-cut.test.js
```

Se ejecutaron estas siete suites sobre el código de la rama experimental en un entorno JavaScript simulado, con DOM y reloj de pruebas. Resultado correcto. Se cubren el orden de callbacks, cancelación, pausas, refresco de 30/60/120/144 Hz, límite de recuperación de retrasos, clips con eventos sonoros, texto sin deriva, cámara, testimonio, expediente y cortes musicales. No se ha realizado un recorrido completo en navegador real ni medido audio/imagen de la ROM original.

## Prueba visual antes de fusionar

Desde un checkout de acta-engine-clock:
```sh
python3 -m http.server 8000
```
Abrir http://localhost:8000/prueba-escenas.html (11 situaciones del caso 1) o prueba-final.html (A/B de golpe, cámara y contrainterrogatorio). Verificar el gesto de Justo, golpe, daño, diálogo, pausa del expediente, cortes de música, cambios de cámara, reinicio y regreso desde una pestaña oculta. El laboratorio de sprites sigue siendo autónomo.

No cambiar la rama de GitHub Pages ni fusionar hasta aprobar estas pruebas visuales.
