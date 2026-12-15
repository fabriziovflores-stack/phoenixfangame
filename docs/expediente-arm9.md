# Expediente judicial — revisión ARM9 AGYX

Fuente: ROM europea aportada por el usuario. ARM9 SHA-256 97202bf6f8c5143a0e0b45b7818f85d7b3af85f9b0d8f163f308030f769a0e3c. Inspección local del desensamblado. No se distribuye la ROM, tablas comerciales, ni código desensamblado.

## Evidencia
- 0202E060–0202E098: apertura en contrainterrogatorio, respaldo del proceso y ocultación de elementos del HUD; 0202E0A4–0202E0D8: ruta de consulta ordinaria.
- 0203129C despacha por estado usando tabla 020B3804; 020312DC usa tabla 020B3814. 0203125C inicializa selección/lista; 02030D58 restaura proceso. El código tiene subprocesos distintos para consulta, presentación y retorno.
- 0207E87C–0207E8C8 limita los objetos de una página a ocho según la categoría activa; 0207F018–0207F054 calcula índice global como página*8+selección, con listas y cursores separados para pruebas/perfiles. La grilla visual 4x2 de ACTA se conserva; no se deduce su geometría de ese cálculo.
- 0207E8E4–0207EA50 procesa selección y acumulación de desplazamiento táctil; umbral observado de 8 unidades. La interpretación horizontal y escala web son adaptaciones ACTA.
- 0207E578–0207E6B0: rutina de cambio de página, incremento/decremento de 16 hasta +/-256 en el desplazamiento horizontal. 16 actualizaciones nominales para una pantalla; pasos de preparación y finalización no incluidos. 0207E6B4–0207E76C espera fin de transición y repone controles.
- 02030D6C y 02030FA8: ruta de confirmación y resolución ya documentada en presentacion-pruebas-arm9.md.
- Referencia comparativa GBA atasro2/pwaa1 src/court_record.c, CourtRecordInit/Main/Exit/ChangeRecord/DetailSubMenu: procesos separados y restauración de contexto. No se toma GBA como medición DS.

## ACTA
nds-flow.js: createRecordSession, recordNavigate, recordProfile. Fases closed/opening/open/changing/closing, scope de reloj, token de cancelación. Apertura 12, cambio de ficha/pestaña 10, cierre 10 mantienen los tiempos propios preexistentes; cambio de página 16 adopta contador ARM9. engine.js: snapshot del contexto (G, modo, X, pc y declaración), permiso de presentar fijado al abrir, captura de ID al confirmar, bloqueo de confirmación duplicada o de contexto obsoleto, retorno sin presentar reanuda texto. Selección recordada por ID y pestaña; perfiles ocultos conservan reglas de acceso. Navegación de teclado y swipe horizontal son adaptaciones web. CSS: dos paneles de página entrante/saliente, 16 pasos, copia inerte sin IDs duplicados, manteniendo colores y diseño propios. No se cambian guiones ni reglas de evidencia. El expediente HTML no es una emulación de todas las rutas de ARM9. No se ha medido la apertura/cierre, audio, detalle ampliado ni todos los subestados originales en emulador.
 
## Validación
tests/record-arm9.test.cjs: funciones reales extraídas del motor, reloj real y DOM simulado, 12/16/10/10 cuadros, bloqueo de acciones, conservación de selección, cancelación, pausa, retorno, presentación única y rechazo de contexto obsoleto. Pasó en ejecución aislada. tests/browser-clock.mjs añade laboratorio con inventario real del caso 2, navegación por páginas, perfiles, cerrar/reabrir y presentar autopsia. Prueba gráfica nueva pendiente de confirmación; ejecución anterior 49581587103 falló en navegación del minijuicio. Pages no comprobado. Checkpoint prueba-escenas.html?escena=expediente&ritmo=nds&v=arm9record1. El laboratorio carga todas las pruebas del caso 2 solo para prueba, sin guardado de partida.
