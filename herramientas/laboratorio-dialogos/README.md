# ACTA CERO — Laboratorio de diálogos v1

No es una Skill nueva ni un modelo entrenado. Es un conjunto ejecutable para adquirir datos de preferencia humana y evaluar la escritura. Mantén la Skill v9 intacta. No toca el motor ni los archivos del juego. Los 8 referentes proceden de los TXT aportados por el usuario; las observaciones son editoriales, no declaraciones de Takumi. Las transcripciones inglesas reflejan también su localización y no contienen el ritmo audiovisual original completo.

## 1. Entrenamiento mediante ejercicios (calibración en contexto)

Abre `ejercicios/01.md` hasta `08.md`. Para cada uno, en Claude, ejecuta primero solo la fase A, guarda su respuesta; después muestra la referencia correspondiente y realiza B; por último ejecuta C. No abras la referencia antes de A. No evalúes por coincidencia literal: evalúa dinámica y transferencia. El usuario escoge, corrige y aprueba los resultados. Registra sus observaciones en `preferencias/criterio.md` solo con aprobación expresa, no con autocalificaciones del modelo. Puedes usar la Skill v9 en C. 

## 2. Comparación A/B de transferencia

`prueba/` contiene ocho encargos nuevos no canónicos. Ninguno tiene respuesta ideal incluida. Úsalos como una primera prueba de diagnóstico. El corredor compara el mismo contexto común y SKILL.md v9 en ambas condiciones. Solo una añade el referente de la categoría, las preferencias y hasta ocho pares aprobados recientes. No es una comparación de la Skill v9 completa: no carga sus referencias transitivas, para impedir lecturas desiguales. El modelo debe ser el mismo, preferiblemente especificado por identificador exacto disponible en tu cuenta. No entrenes con estas tareas antes de evaluarlas; si las corriges y añades al corpus, pasan a ser material de desarrollo y necesitas nuevos encargos inéditos para evaluar la siguiente ronda.

### Ejecución manual (sin dependencias de Claude CLI)

Desde esta carpeta con Python 3.10+:

```
python lab.py run --id 01 --run ronda1 --model sonnet --manual
```

Genera `resultados/ronda1/01/prompt-A.txt` y `prompt-B.txt`. Pega cada uno en una conversación nueva con el mismo modelo, sin Skill adicional ni archivos adicionales. Guarda las respuestas completas como `A.md` y `B.md` en esa carpeta. Idealmente otra persona prepara los prompts y el director lee solo las respuestas. Si conoces qué prompt corresponde a cada condición, la evaluación ya no es verdaderamente ciega. No consultes `clave-privada.json` antes de elegir.

### Ejecución automática opcional

Con Claude Code autenticado y actualizado (modo `--restricted` según CLI oficial), el mismo comando sin `--manual` ejecuta dos consultas aisladas. Sustituye `sonnet` por el modelo elegido; es solo un ejemplo de alias, no una identificación exacta de versión. Cada prueba consume dos consultas de tu plan o facturación; ejecuta una primero. No se usan herramientas de edición ni MCP. El script no se probó contra la cuenta real; si hay problemas de compatibilidad usa `--manual`. Documentación: https://code.claude.com/docs/en/cli-reference.

## 3. Evaluación humana (sin números ficticios)

Lee ambas escenas a velocidad de juego, una caja a la vez. Primero comprueba hechos, continuidad y resultados del encargo: si hay un fallo grave, no apruebes. Luego elige A, B o empate preguntándote: ¿reconozco a quien habla sin ver el nombre? ¿Cada intervención responde a la anterior? ¿El humor nace de la situación? ¿Quiero pulsar continuar? ¿El cambio de tono llega en el momento correcto? ¿Las pausas y animaciones tienen función? No premies longitud, cantidad de exclamaciones ni semejanza literal con diálogos de Capcom. Anota al menos un momento concreto y la razón de tu preferencia. Si ninguna convence, deja constancia pero no apruebes nada.

```
python lab.py review --id 01 --run ronda1 --pick B --reason "Describe aquí el momento concreto y por qué funciona"
```

Solo si la escena elegida es suficientemente buena y el contraste útil, añade `--accept`. Si has corregido tú la escena, guarda el texto en un archivo y añade `--revision ruta.md --accept`; confirma que la revisión es tu versión definitiva. `--reject` registra un fallo crítico y bloquea exportación. El programa revela la condición solo después de registrar el juicio. El comando `python lab.py report --run ronda1` cuenta preferencias. Repite con los otros IDs. No interpretes ocho resultados como prueba estadística.

## 4. Retroalimentación persistente y futura personalización

`preferencias/aprobadas.jsonl` guarda prompt, chosen, rejected, motivo y metadatos. La próxima condición calibrada lee hasta los últimos ocho pares aprobados. Si luego quieres realizar SFT (ajuste supervisado) o entrenamiento por preferencias (p. ej., DPO) con un modelo compatible, estos registros son materia prima; no son todavía un dataset suficiente, ni están en el formato de un proveedor específico. Usa únicamente material que tengas derecho a emplear para ese propósito; los referentes comerciales son de estudio privado y no se exportan directamente al archivo de preferencias. Verifica que las respuestas sean originales antes de aprobar. No confundir preferencias del usuario con un ajuste de pesos: este laboratorio solo cambia el contexto. Para un modelo propio, valida licencias y separa entrenamiento, desarrollo y evaluación antes de ajustar pesos. El programa no crea ni llama un servicio de fine-tuning.

Los 8 ejercicios y los 8 encargos son un piloto: primero busca mejorar 2–3 escenas, luego aumenta la variedad, con nuevas situaciones no vistas y versiones aprobadas por una persona. No cambies el motor ni la historia para mejorar una puntuación.

## Después del laboratorio: TAKUMI Narrative Engine v10
Lo aprendido aquí quedó consolidado en la skill v10 (capa `editorial/`, copia exacta de C2 en `laboratorio/c2-exacto/`, ablación en `laboratorio/ablacion/`). El laboratorio sigue igual y se entrega también como ZIP aparte. Las preferencias siguen siendo del director: la skill no las convierte en reglas.
