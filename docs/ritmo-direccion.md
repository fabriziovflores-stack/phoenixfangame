# Pulido de ritmo NDS — segunda iteración
Base b98d72a1e319943124c5297ef853f8fce2ce2dda. Perfil NDS por defecto en esta rama; ?ritmo=actual y botones A/B comparan la espera anterior. Los arreglos de estabilidad se comparten en ambos perfiles; versión anterior exacta en el commit base.

- Reinicio de velocidad en declaración/pregunta, finalización idempotente, cancelación de temporizadores de texto, boca independiente (100 ms, decisión artística no medida de ROM), pausas con boca cerrada. SFX.blip y su cadencia sin cambios.
- Clips secuenciales, sonido al pintar, espera máxima de 500 ms si falta recurso, texto espera fin de clip finito. No se alteran atlas ni sprites.
- Audio: precarga de ambos blips y espera hasta 1800 ms al inicio, caché de efectos por URL, respaldo en fallo. No se garantiza decodificación previa de todos los efectos HTMLAudio.
- Golpe: efecto al punto inferior nominal del CSS (120 ms, no medido en juego comercial); música diferida cancelable. Barrido opcional 30 ticks con CSS, no emulación.
- Veredicto: fin después del último impacto de letra.
- [p=N] pausa en fotogramas, [v=N] velocidad en fotogramas, [bgm=tema] música. Dieciocho frases dirigidas entre los cuatro testimonios, el inicio del juicio, la revelación final, el veredicto y el epílogo. Los valores se eligen a partir de patrones NDS, no timing literal. Palabras conservadas; el perfil anterior ignora marcas nuevas. La apertura, aprendizaje contextual y dirección línea por línea siguen pendientes. Se verifica que la pausa anteceda a la música si ambos comandos comparten posición.

Pruebas DOM/reloj simulados: tests/ritmo-nds.test.js, tests/ritmo-direccion.test.js. Sin partida completa ni salida audiovisual real verificada. No se garantiza que los restantes temporizadores de escena estén libres de carreras.
