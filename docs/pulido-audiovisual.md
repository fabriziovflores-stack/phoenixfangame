# Pulido audiovisual — primera pasada
Base: ae63fb7ee8dbca28988b5880318237da39bd0eec.

- Efectos y voces reutilizan recursos precargados; Web Audio cuando se puede decodificar, HTMLAudio persistente como respaldo para file://.
- Cortes detienen ambas pistas y notas sintetizadas pendientes. La música del golpe no queda en un temporizador obsoleto al avanzar.
- Texto y clips usan requestAnimationFrame y performance.now; se limita la recuperación de texto tras una pausa, se cancela la escritura anterior y la boca usa una cadencia temporal.
- Inicio espera recursos del caso hasta 2,5 s; la carga puede continuar si vence el plazo.
- Conserva las duraciones artísticas, sprites, resolución, casos y mecánicas. No se han medido tiempos reales contra NDS ni probado salida de audio/render en navegador. No se ha eliminado toda la temporización CSS/JS, ni se garantiza que los cuadros de un clip nunca se salten por retrasos.

Pruebas: node tests/acta.test.js y node tests/av-sync.test.js. La segunda usa mocks.
Usar prueba-final.html para comparar la primera objeción, un cambio rápido de música y el retorno al testimonio. Probar tanto file:// como servidor local HTTP (permite decodificación por fetch).
