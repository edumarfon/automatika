# Validación de Automatika

Base: v0.13.8, commit `37c6369dbc3d74d25af78764ba8a14512c851495`. Estado inicial consolidado de las revisiones registradas. Ningún laboratorio se declara estable únicamente por pruebas históricas de cálculo.

## Estados

- Pendiente: sin revisión individual suficiente.
- Analizado: diagnóstico técnico registrado; correcciones pendientes.
- Parcial: algunos apartados o aspectos mejorados.
- Mejorado: cambios funcionales publicados; aún requiere validación completa.
- Incidencia: problema conocido pendiente de corrección.
- Validado: se han superado los criterios aplicables de la versión actual, incluida revisión visual. No asignado todavía en este inventario.

## Inventario (38 recursos)

### Sistemas Secuenciales Programables

| Nº | Laboratorio | Estado | Pendiente / evidencia |
|---:|---|---|---|
| 1 | Sistemas de numeración y codificación | Parcial | Conversor mejorado; BCD, Gray y ASCII pendientes. |
| 2 | Memoria y direccionamiento Siemens S7 | Mejorado | 27 pruebas de modelo y 17 de DOM simulado históricas; apartados complementarios pendientes. |
| 3 | Funciones y circuitos lógicos | Mejorado | Funciones elementales y editor gráfico; revisar funciones combinadas, cableado y persistencia. |
| 4 | Simplificación de funciones lógicas | Mejorado | Notación corregida; v0.13.10: resaltado de celdas compartidas corregido; validación visual y matemática completa pendientes. |
| 5 | Circuitos combinacionales | Mejorado | Modelo y fórmulas probados en v0.13.8; diagramas y hojas de datos pendientes de validación integral. |
| 6 | Aritmética digital e instrucciones PLC | Mejorado | v0.13.9: 329266 pruebas de modelo; 24 diagramas ANSI generados; revisión visual pendiente. |
| 7 | Circuitos secuenciales digitales | Pendiente | Revisión individual y visual. |
| 8 | Señales analógicas y conversión digital | Pendiente | Revisión individual y visual. |
| 9 | Arquitectura y ejecución del PLC | Pendiente | Revisión individual y visual. |
| 10 | Temporizadores, contadores y flancos | Pendiente | Revisión individual y visual. |
| 11 | Laboratorio de programación KOP | Parcial | Redes limitadas; prueba de generación gráfica, no simulación completa. |
| 12 | Laboratorio de programación FBD | Parcial | Sin realimentación; SEL simplificado; arrastre pendiente de comprobar. |
| 13 | Laboratorio GRAFCET | Incidencia | Usuario informa funcionamiento deficiente. Motor de etapa activa única; rediseño requerido. |
| 14 | Guía GEMMA | Pendiente | Revisión individual y visual. |
| 15 | Comunicaciones industriales | Pendiente | Revisión individual y visual. |
| 16 | Formulario de electrónica digital y PLC | Pendiente | Revisión individual y visual. |
| 17 | Banco de ejercicios de electrónica digital y PLC | Pendiente | Revisión individual y visual. |

### Sistemas de Potencia

| Nº | Laboratorio | Estado | Pendiente / evidencia |
|---:|---|---|---|
| 18 | Números complejos y fasores | Pendiente | Revisión individual y visual. |
| 19 | Circuitos eléctricos RLC | Pendiente | Revisión individual y visual. |
| 20 | Potencias y sistemas trifásicos | Pendiente | Revisión individual y visual. |
| 21 | Instrumentación y análisis de señales | Pendiente | Revisión individual y visual. |
| 22 | Semiconductores de potencia | Pendiente | Revisión individual y visual. |
| 23 | Rectificadores CA/CC | Pendiente | Revisión individual y visual. |
| 24 | Convertidores CC/CC | Pendiente | Revisión individual y visual. |
| 25 | Modulación y accionamientos electrónicos | Pendiente | Revisión individual y visual. |
| 26 | Motor asíncrono trifásico | Pendiente | Revisión individual y visual. |
| 27 | Transformadores eléctricos | Pendiente | Revisión individual y visual. |
| 28 | Regulación automática | Parcial | Gráficas separadas en v0.13.7; cinco regresiones numéricas históricas. |
| 29 | Formulario de Sistemas de Potencia | Pendiente | Revisión individual y visual. |
| 30 | Banco de ejercicios de Sistemas de Potencia | Pendiente | Revisión individual y visual. |

### Sistemas Eléctricos, Neumáticos e Hidráulicos

| Nº | Laboratorio | Estado | Pendiente / evidencia |
|---:|---|---|---|
| 31 | Circuitos eléctricos y conductores | Pendiente | Revisión individual y visual. |
| 32 | Automatismos eléctricos cableados | Pendiente | Revisión individual y visual. |
| 33 | Neumática | Pendiente | Revisión individual y visual. |
| 34 | Hidráulica | Pendiente | Revisión individual y visual. |

### Documentación Técnica

| Nº | Laboratorio | Estado | Pendiente / evidencia |
|---:|---|---|---|
| 35 | Interpretación de planos | Pendiente | Revisión individual y visual. |
| 36 | Mediciones y presupuestos | Pendiente | Revisión individual y visual. |
| 37 | Documentación de señales | Pendiente | Revisión individual y visual. |
| 38 | Biblioteca de simbología industrial | Pendiente | Revisión individual y visual. |

## Revisión 06 — Aritmética digital e instrucciones PLC

Código inspeccionado: `tools-v08.js` (dgAdderModel, dgAdder, dgCompare), `tools-v09.js` (plMath, plCompare) y `tools-extra.js` (calcTool, readFields).

### Pruebas ejecutadas

| Prueba | Resultado | Alcance |
|---|---:|---|
| Suma/resta con acarreo o préstamo | 263184/263184 | Exhaustiva en 1, 4 y 8 bits, dos operaciones y dos entradas de acarreo/préstamo. Resultado modular y flag final contrastados. |
| Comparadores | 131584/131584 | Exhaustiva en 4 y 8 bits, con y sin signo; resultados interpretados y relación contrastados. 16 bits no exhaustivo. |
| Ventanas y comparación | 5/5 | IN=44,45,50,55,56; referencia 50, intervalo inclusivo 45–55. |
| Instrucciones PLC | 9 casos diagnósticos | Seis limitaciones reproducidas; tres rechazos correctos (overflow INT, DIV por cero y SQRT negativo). |

Se ejecutaron las funciones reales con adaptadores de presentación simulados, no en un navegador. Las pruebas no están aún integradas en CI.

### Incidencias y propuestas

| ID | Prioridad | Reproducción / diagnóstico | Acción propuesta |
|---|---|---|---|
| ARI-01 | Alta | INT ADD 1,5 + 1,5 devuelve 3 y ENO=1. | Validar tipo y rango de cada operando antes de operar. |
| ARI-02 | Alta | INT SUB 32768 − 1 devuelve 32767 y ENO=1. | Rechazar operandos INT fuera de rango aunque el resultado quepa. |
| ARI-03 | Alta | INT DIV 7,5 / 2 devuelve 3 y ENO=1. | Rechazar entradas fraccionarias en aritmética entera. |
| ARI-04 | Alta | REAL_TO_INT usa Math.round: 2,5→3 y −1,5→−1. | Separar conversión, ROUND y TRUNC; ROUND de Siemens usa empate al par (2,5→2 y −1,5→−2). |
| ARI-05 | Alta | REAL SUB 16777217 − 16777216 devuelve 1. Ambos operandos serían 16777216 en float32. | Cuantificar operandos REAL antes de operar y el resultado después. Explicar pérdida de precisión. |
| ARI-06 | Media | Sumador no muestra overflow con signo; solo carry/borrow y truncamiento. | Mostrar resultado matemático, palabra, interpretación signed/unsigned, C/B y V. |
| ARI-07 | Media | Sumador solo 1/4/8 bits; comparador 4/8/16. | Ampliar a 16/32 bits cuando sea útil, con precisión exacta y agrupación por bytes. |
| ARI-08 | Media | Fórmula de resta utiliza ¬; ventana puede solapar etiquetas en límites próximos. | Barras de negación y diseño gráfico con separación de etiquetas. |
| ARI-09 | Media | ENO es un indicador genérico de validez, sin entrada EN. | Incorporar EN/ENO con semántica didáctica explícita y contrastar cada instrucción. |

La prueba de los dos empates de redondeo corresponde a dos casos de las nueve pruebas de diagnóstico. La herramienta original advierte que su redondeo JavaScript no reproduce ROUND de Siemens; se registra como limitación, no como fallo oculto.

Referencia: [STEP 7 V21, ROUND (S7-1200/S7-1500)](https://docs.tia.siemens.cloud/r/en-us/v21/scl-s7-1200-s7-1500-s7-1200-g2/conversion-operations-s7-1200-s7-1500-s7-1200-g2/round-round-numerical-value-s7-1200-s7-1500-s7-1200-g2). Contrastar el resto de instrucciones antes de implementar una simulación específica de Siemens.

### Próximo rediseño

Mantener cuatro apartados dentro del mismo laboratorio: sumadores/restadores, comparadores digitales, instrucciones matemáticas PLC, comparaciones y ventanas. No duplicar el laboratorio de memoria. Incorporar puertas ANSI de semisumador/sumador completo, propagación del acarreo por bits, comparación con signo y sin signo, bloques de instrucciones con tipos, ejemplos de límite y ejercicios. Conservar rutas y los contenidos válidos.

## Revisión 06 — Implementación v0.13.9

- Laboratorio de aritmética digital: patrones interactivos de 1, 4, 8, 16 y 32 bits, interpretación con/sin signo, C/B, V, Z y N, propagación seleccionable, equivalencias ANSI por etapas (conexiones mediante nombres de señal), ejercicios.
- Comparadores: interpretación simultánea y primer bit diferente; comparador elemental ANSI.
- Instrucciones PLC: 19 operaciones/conversiones; tipos SINT, USINT, INT, UINT, DINT, UDINT y REAL; validación previa, BigInt para cálculos enteros exactos, float32 en operandos y resultado, redondeo al par, EN/ENO didáctico, bloque estilo FBD y ejemplos SCL.
- Ventanas: valores y deslizador, límites inclusivos, cuatro aplicaciones, alarma con histéresis y ejercicios.
- 329266 comprobaciones automáticas del modelo y 24 de generación ANSI superadas. Prueba reproducible: `node tests/arithmetic.test.cjs`. No es una emulación exacta de STEP 7: OUT/ENO en error se simplifican, las conversiones fuera de rango se rechazan y no se cubre toda la matriz de tipos. Pendiente navegador real.

ARI-01–07: abordadas mediante validación, redondeo, precisión, indicadores y anchuras ampliadas. ARI-08: notación y etiquetas separadas, pendiente inspección visual. ARI-09: EN/ENO incorporado con semántica didáctica; no equiparar a la gestión de errores de una CPU real. Referencias STEP 7: [ROUND](https://docs.tia.siemens.cloud/r/en-us/v21/fbd-s7-1200-s7-1500-s7-1200-g2/conversion-operations-s7-1200-s7-1500-s7-1200-g2/round-round-numerical-value-s7-1200-s7-1500-s7-1200-g2), [CONVERT](https://docs.tia.siemens.cloud/r/en-us/v21/scl-s7-1200-s7-1500-s7-1200-g2/conversion-operations-s7-1200-s7-1500-s7-1200-g2/convert-convert-value-s7-1200-s7-1500-s7-1200-g2), [funciones matemáticas](https://docs.tia.siemens.cloud/r/en-us/v20/lad-s7-1200-s7-1500/math-functions-s7-1200-s7-1500). No se ha contrastado la matriz exhaustiva de tipos ni todos los estados de error por CPU.

## Corrección v0.13.10 — selección de grupos de Karnaugh

- Corregido el resaltado de grupos compartidos del mapa de Karnaugh: al aislar un grupo, todas sus celdas (incluidas las X) usan el borde, fondo y valor del color seleccionado y muestran únicamente su identificador. Las demás celdas quedan atenuadas. «Todas» conserva las etiquetas de todas las pertenencias.
- Motor de minimización, minitérminos, tabla y expresión sin cambios. 638 comprobaciones de selección con DOM simulado superadas; prueba reproducible en `node tests/karnaugh-selection.test.cjs`. Pendiente comprobación visual en navegador real.

## Criterios para cerrar una revisión

- [ ] Objetivo didáctico y alcance bien definidos; sin duplicidades innecesarias.
- [ ] Fórmulas, unidades, simbología y referencias técnicas comprobadas.
- [ ] Casos nominales, límites, errores, signos, precisión y desbordamientos cuando correspondan.
- [ ] Pruebas de regresión reproducibles; no confundir número de comprobaciones con cobertura completa.
- [ ] Diagrama sin solapamientos, etiquetas legibles y colores coherentes.
- [ ] Interacción real: controles, teclado, arrastre, zoom, navegación, reinicio y persistencia aplicables.
- [ ] Tema claro/oscuro y móvil; sin desbordamientos horizontales no previstos.
- [ ] Rutas anteriores, favoritos y proyectos conservados o migrados.
- [ ] Sin errores de consola; temporizadores y escuchadores liberados al navegar.
- [ ] Limitaciones declaradas y prueba manual didáctica.
- [ ] Commit, despliegue y versión registrada.

## Incidencias transversales

GRAFCET: prioridad alta; reproducir problemas visuales y funcionales, separar modelo de ejecución de vista y diseñar múltiples etapas activas con divergencias/convergencias. KOP y FBD: no presentar sus límites actuales como emulación completa de TIA Portal. Editor digital: pendiente guardado y edición manual de rutas. RLC: parámetros no compartidos entre vistas. Validación visual real pendiente tras las últimas actualizaciones.

## Próxima infraestructura

Vitest, Playwright y comprobaciones en GitHub Actions. A fecha de este inventario no se han instalado ni ejecutado como parte del repositorio. Incorporar pruebas progresivamente y mantener registro de evidencias.
