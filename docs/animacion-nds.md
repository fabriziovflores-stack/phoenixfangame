# Animación de personajes — revisión 1
Base: rama de cámara aprobada (01fa3876849541e3749895354b045d958f6bb5bd). Sin modificar arte, casos, CSS, HUD, cámara ni lógica de secuencias.
- Un reloj de sprites de 25 ms separa habla, reposo y parpadeo. Las parejas de boca cambian a 100 ms; los clips de habla recorren todos sus fotogramas según su duración propia, sin alternar con idle a mitad de clip.
- Las pausas de texto y expediente cierran la boca; se recupera el habla al reanudar. Para clips personalizados se sostiene el primer cuadro cerrado durante una pausa.
- Parpadeos variables (2,4–5 s), 140 ms para dibujos individuales, solo con recurso compatible y en silencio. Un cambio de personaje/emoción/pose no hereda el parpadeo. No se inventan ojos ni se reutilizan expresiones diferentes.
- El reposo de una pose idéntica conserva su reloj entre líneas; acciones y transiciones mantienen prioridad. Respuestas tardías de carga no pueden sobrescribir un cuadro más reciente.
- No se crean hojas nuevas ni se afirma que estas duraciones sean exactas de Nintendo DS. Para añadir reposo animado y parpadeo de Justo, Penna y otros se necesitan cuadros alineados y registrados en clips.js. Hoy la mayoría de expresiones tienen solo parejas de boca.
- Validar: node tests/acta.test.js, node tests/sprite-clock.test.js, node tests/camara-nds.test.js. Prueba visual pendiente en navegador real.
