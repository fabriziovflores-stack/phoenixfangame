# Interrupciones y cuadro de diálogo — investigación ARM9

Fuente: ROM europea AGYX recuperada del archivo del usuario. SHA-256 ROM 09a1156aea4e79d6a3f8ba4f717bdb224708500a869a76e8ce01cb89a840c4bd; ARM9 97202bf6f8c5143a0e0b45b7818f85d7b3af85f9b0d8f163f308030f769a0e3c. Inspección local del desensamblado y auditoría de scripts. No se incorpora código comercial ni ROM.

## Hallazgos verificables
- 0202DFB4–0202E05C: presión, animación 1, sonido 71, flash, contador 57, ocultación del cuadro y botones.
- 0202DC94 comprueba cero antes de decrementar; 0202DD38 decrementa. El modelo ACTA usa 57 ticks, pero según fase de despacho el cambio puede suceder una actualización más tarde en el original.
- 0202DD10 prepara barrido 30; 0202DD44 espera indicador de finalización. 0202DD54 comprueba flag +5A del contexto: cero invoca 0201C450 modo 3 (deslizamiento); distinto de cero muestra directamente. 0202DD90 carga destino registrado.
- Auditoría por sección: 306 secciones, 263 flag 0 y 43 flag 1. No confundir con recuento de instrucciones que incluye múltiples presiones por sección.
- 0201C450/0201C518 y 0201C580: apertura desde offset 431 (-81 módulo 512); incrementos 4 con máscara 511 y clamp a cero. Cierre por decrementos en 0201C624, clamp 431. 21 actualizaciones en ambos sentidos.
- Opcode 1C handler 02029C64: 0/1 directo; 2/3 ramas de apertura/cierre con deslizamiento (02029E08/02029E50). Otros modos siguen pendientes. Adaptador textboxSlide expresa intención, no reproduce aún todas las condiciones internas.
- Estado vecino 5 (0202DA34): contador 46, barrido 30, contador 20, indicador +5F para mostrar/deslizar. No se ha verificado toda la cadena desde selección de prueba, así que no se aplica todavía este patrón a todas las objeciones.

## Integración independiente ACTA
Interruption controller: burbuja, ocultación y entrega al flujo de diálogo, con cancelación por scope del reloj. Cámara y cuadro reutilizan sus controladores existentes. Presión 57 + barrido 30 + apertura 21 (108 ticks nominales) o directa (87 ticks nominales), sin contar esperas de carga de recursos ni otras animaciones. Se elimina la espera heredada de 450 ms propia del golpe tras la presión normal. Se conserva golpe de Justo de 70 frames, fundidos y retornos ya aprobados. Para Protesto y otras burbujas no verificadas se conserva el ritmo ACTA de 60+4 ticks, aproximación del anterior 1000+70 ms; comparación anterior conserva esos milisegundos. No se afirma identidad de duración de voz/animación original.
El cuadro se desplaza en unidades relativas a resolución 256. ACTA decide iniciar texto al terminar el slide; queda por medir si la escritura original puede solaparse en todas las rutas. Apertura por defecto en presiones existentes; pressBox direct es opción por declaración y prueba, no asignación automática de flags originales a guiones nuevos. Se mantienen intactos los tres casos (68 primeras líneas de presión de Justo auditadas). Cierre disponible en controlador/intérprete, no se aplica a la ocultación inmediata de presión.
Checkpoints: unmomento-normal, cuadro=slide/direct, protesto, ritmo=nds. Cache arm9interruption1.
## Verificación
Suite interruption-arm9: controlador real y reloj real con DOM simulado, 57 ticks, pausa, 21 pasos exactos de entrada/salida, cancelación sin temporizadores pendientes, modos 1C 2/3 y conservación del ritmo de objeción. Cinco suites de ritmo, reloj, dirección, diálogo e interrupción pasaron en ejecución aislada. No equivale a prueba integral Chromium/emulador. El fallo previo de navegación del minijuicio sigue sin confirmación de resolución. Despliegue Pages no verificado de manera independiente.
