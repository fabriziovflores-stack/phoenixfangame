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


## 0.3.2 — presentación CSS y comprobación en Chromium (15-XII-2026)

`js/acta/presentation-clock.js` usa Web Animations API para pausar y muestrear animaciones CSS y transiciones dentro de #ds (excepto la portada), en cada tick lógico. Conserva los keyframes y los tiempos originales; no se depende de animationend para retirar la clase de entrada del diálogo. Navegadores sin API compatible conservan el comportamiento nativo y el diagnóstico lo indica. El reloj nativo sigue alimentando el acumulador; el sonido no se acelera ni ralentiza para seguirlo.

`ACTA.avTrace` registra tick, milisegundos lógicos y tiempo monotónico del navegador; incluye eventos visuales, límite de render (antes de pintar), solicitudes de audio, evento HTMLMediaElement playing y estimación de salida de WebAudio cuando está disponible. No equivale a medición de fotones o sonido físico. Abrir «Diagnóstico audiovisual» en prueba-escenas.html para consultar y exportar JSON.

Validación real: commit 32e7bac77574abe74381896d3f02c09c56179f0e, GitHub Actions https://github.com/fabriziovflores-stack/phoenixfangame/actions/runs/49551971968 (success). Siete suites de Node y tres situaciones de Chromium con los recursos originales, sin excepciones JS, 404 de recursos ni fallos del controlador CSS. Capturas y trazas: https://github.com/fabriziovflores-stack/phoenixfangame/actions/runs/49551971968/artifacts/16885792068.

| Medición | Resultado |
|---|---|
| Barrido de cámara en las tres escenas | 30 ticks |
| Inicio del golpe → primer carácter (placa) | 70 ticks |
| Impacto en mesa → solicitud deskslam | mismo tick (159) |
| Solicitud deskslam → evento playing | 1,2 ms |
| Impacto de daño → solicitud shock | mismo tick (85) |
| Solicitud shock → evento playing | 1,0 ms |
| Solicitud Protesto → evento playing | 30,9 y 30,5 ms |
| CSS administradas en las tres pruebas | 5 + 6 + 4; 0 errores |
| Ticks de pared descartados | 1 por ejecución |

La primera ejecución de CI falló por incompatibilidad entre Playwright 1.51.1 y Ubuntu 26.04; se corrigió fijando Ubuntu 24.04. La segunda terminó correctamente. Se revisaron las tres capturas del juego. La voz del Protesto tiene un retraso de inicio de alrededor de dos ticks nominales: no modificar el audio aprobado basándose únicamente en estas dos muestras. Falta un recorrido completo de los tres casos, comprobación manual en Safari/móvil y medición audiovisual física. Las pruebas de Chromium cubren muestras de escenas, no su totalidad. La rama publicada acta-animacion-rom se mantiene intacta.
