# Estudio de ablación — informe de resultados

**Evaluación:** el director creativo, a ciegas: notas globales editoriales de cada versión.
**Clave:** revelada después de recibir las notas.
**Carácter:** exploratorio. Hay un solo evaluador, cuatro pruebas y una generación por versión. Nada de esto es evidencia estadística definitiva.

## 1. Comprobaciones antes de mirar los números
- **Prompts intactos:** la huella sha256 de los 16 prompts y de cada componente coincide con la guardada al preparar.
- **Cada prompt trae lo que debía:**
  - C0: sin corpus ni aprendizajes.
  - C1: con el corpus.
  - C2: con el criterio y la biblioteca.
  - C3: con todo.
  - Se comprobó leyendo cada prompt.
- **Orden de lectura equilibrado (cuadrado latino):** cada configuración ocupó una vez cada posición, como muestra la tabla de la sección 2.
  - Posición A: C1, C3, C0, C2.
  - Posición B: C3, C1, C2, C0.
  - Posición C: C0, C2, C3, C1.
  - Posición D: C2, C0, C1, C3.
- **Nota media por posición:** A 7,88 · B 8,13 · C 8,10 · D 8,08.
  - La posición A puntúa algo más bajo.
  - Como cada configuración pasó una vez por cada posición, eso afecta a las cuatro por igual.
- **Incidente:** IV-D se generó dos veces porque el primer intento no devolvió texto. No hubo selección (ver `LEEME.md`).

## 2. Correspondencia revelada
| Prueba | A | B | C | D |
|---|---|---|---|---|
| I — Investigación | C1 | C3 | C0 | C2 |
| II — Contrainterrogatorio | C3 | C1 | C2 | C0 |
| III — Conversación cotidiana | C0 | C2 | C3 | C1 |
| IV — Escena emocional | C2 | C0 | C1 | C3 |

Recordatorio:
- **C0** = contexto común + resumen de la Skill v9.
- **C1** = C0 + extractos del corpus.
- **C2** = C0 + `criterio.md` + biblioteca de candidatos.
- **C3** = C0 + corpus + criterio + biblioteca.

## 3. Resultados por configuración
| | I | II | III | IV | **Promedio** | Primeros puestos | Posición media (1 = mejor) | Dif. con C0 |
|---|---|---|---|---|---|---|---|---|
| **C0** | 7,2 | 7,2 | 7,8 | 7,7 | **7,48** | 0 | 3,75 | — |
| **C1** | 7,7 | 7,6 | 7,7 | 8,2 | **7,80** | 0 | 3,00 | +0,33 |
| **C2** | 8,4 | 8,6 | 8,7 | 8,0 | **8,43** | 2 (II, III) | 1,75 | +0,95 |
| **C3** | 8,5 | 8,0 | 8,4 | 9,0 | **8,48** | 2 (I, IV) | 1,50 | +1,00 |

**Comparaciones pedidas:**

| | I | II | III | IV | Promedio |
|---|---|---|---|---|---|
| C2 − C1 | +0,7 | +1,0 | +1,0 | −0,2 | **+0,63** |
| C3 − C2 | +0,1 | −0,6 | −0,3 | +1,0 | **+0,05** |

**Lectura:**
- C2 supera a C1 en tres de cuatro pruebas.
- C3 y C2 quedan prácticamente empatados en promedio, pero no son iguales: cada uno gana dos pruebas, y por márgenes que llegan a un punto.

## 4. Efectos descriptivos
| | I | II | III | IV | **Global** |
|---|---|---|---|---|---|
| **Corpus** ((C1−C0) + (C3−C2)) / 2 | +0,30 | −0,10 | −0,20 | +0,75 | **+0,19** |
| **Aprendizajes** ((C2−C0) + (C3−C1)) / 2 | +1,00 | +0,90 | +0,80 | +0,55 | **+0,81** |
| **Interacción** C3 − C2 − C1 + C0 | −0,40 | −1,00 | −0,20 | +0,50 | **−0,28** |

**Qué dicen estos números:**
1. **Los aprendizajes son el componente con más efecto, y el más estable.**
   - Suben la nota en las cuatro pruebas, entre +0,55 y +1,00.
   - En todas las pruebas, el primer lugar fue una configuración con aprendizajes (C2 o C3).
   - C0 quedó última en tres de cuatro.
2. **El corpus tiene un efecto pequeño y que cambia de signo según el encargo.**
   - Ayuda en la escena emocional (+0,75) y algo en la investigación (+0,30).
   - Resta un poco en el contrainterrogatorio (−0,10) y en la conversación cotidiana (−0,20).
   - Una causa probable en el contrainterrogatorio: el corpus no trae las respuestas a cada presión. Justo en ese tipo de escena aporta poco material útil.
3. **Interacción negativa en tres pruebas:** cuando ya están los aprendizajes, agregar el corpus casi no suma, y en el juicio resta (C3 8,0 frente a C2 8,6). La excepción es la escena emocional, donde C3 obtuvo la mejor nota del estudio (9,0).
4. **Los diez fragmentos positivos los escribieron configuraciones con aprendizajes:**
   - C2 escribió seis: I-D, los dos de II-C y los tres de III-B.
   - C3 escribió cuatro: I-B y los tres de IV-D.

## 5. Límites (no confundir con evidencia definitiva)
- **Muestra muy chica:** un solo evaluador, cuatro pruebas, una generación por versión. Una diferencia de 0,5 o menos puede ser ruido. Un modelo genera distinto cada vez, y una sola muestra por casilla no mide esa variación.
- **Criterio y biblioteca se probaron juntos.** No se puede decir cuál de los dos ayuda, o si son ambos.
- **Los aprendizajes salen del gusto del mismo evaluador.** Miden cuánto se acerca la escena al criterio del director, que es justamente lo que ACTA CERO busca. No miden una calidad universal.
- **Señal a favor:** los aprendizajes se escribieron sobre «Caída final» y funcionaron en cuatro premisas nuevas. Eso sugiere que se transfieren, y no que solo memorizan ese caso.
- **El corpus de cada prueba era distinto.** Su efecto mezcla «tener corpus» con «qué tan bueno era ese extracto».

## 6. Propuesta para TAKUMI Narrative Engine v10
La decisión definitiva es del director creativo. Lo que sigue es una recomendación fundamentada en este estudio y en el control histórico.

1. **Conservar la base (C0)** tal como está: el contexto común y el resumen de la Skill v9. Todas las configuraciones la tienen.
2. **Conservar las observaciones del director** (`criterio.md`): es el componente con más efecto. Antes de incorporarlas, conviene:
   - Separar lo que vale para cualquier escena de lo propio de «Caída final». Por ejemplo, el café y la taza roja son de ese caso; «variar los recursos entre escenas seguidas» vale para todas.
   - Juntar defectos repetidos y quitar notas y fechas.
   - Mantenerlas como observaciones, no como reglas fijas.
3. **Conservar una biblioteca de ejemplos, pero solo con fragmentos que el director apruebe.**
   - Cada uno con su contexto y su función en una línea.
   - Rotular su caso de origen y no reutilizarlos tal cual.
   - Hoy todos siguen siendo candidatos: la v10 no debería tener ejemplos hasta que el director los apruebe.
4. **El corpus, solo como consulta opcional, no cargado por defecto:**
   - Recomendado para escenas emocionales y de cierre, donde mostró el mayor efecto.
   - Opcional para investigaciones.
   - No recomendado en su forma actual para contrainterrogatorios: le faltan las respuestas a las presiones.
   - Además pesa mucho en el prompt para lo poco que suma cuando ya están los aprendizajes.
5. **No incorporar:**
   - Fórmulas sacadas de un solo fragmento.
   - Cifras de este estudio presentadas como prueba.
   - El corpus como lectura obligatoria.

**Pendiente (no se hizo, según lo pedido):** sin nuevas generaciones, sin nuevos ejercicios, sin construir la v10 y sin tocar ACTA CERO.
