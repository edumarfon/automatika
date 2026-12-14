# Automatika — Hoja de ruta

Estado de partida de la hoja de ruta: v0.13.8. Última revisión funcional: v0.13.10 (corrección visual de Karnaugh). Plataforma educativa para Automatización y Robótica Industrial. 38 laboratorios y recursos, agrupados en cuatro asignaturas.

## Objetivo

Comprender, calcular, simular y diseñar sistemas de automatización industrial desde el navegador. Mantener el acceso sin instalación, sin registro obligatorio y sin servidor de aplicaciones. La prioridad es la calidad didáctica, no la cantidad de herramientas.

## Fases

| Versión | Objetivo | Criterio de cierre |
|---|---|---|
| v0.13.x | Revisar los 38 laboratorios | Inventario completo, pruebas de referencia, incidencias registradas y revisión individual de contenidos. |
| v0.14 | Arquitectura modular | Catálogo, navegación, almacenamiento, motores y vistas separados; componentes compartidos; pruebas permanentes con Vitest y Playwright; integración continua. |
| v0.15 | Editores gráficos | Circuitos digitales, KOP, FBD y GRAFCET con motores correctos, edición, simulación y validación de conexiones. |
| v0.16 | Integración | Intercambio de expresiones, parámetros y proyectos; persistencia, importación y exportación. |
| v0.17 | Instalaciones virtuales | Modelo PLC común e instalaciones 2D con sensores y actuadores; comenzar por una célula sencilla. |
| v0.18 | Consolidación didáctica | Fundamentos, ejemplos, prácticas, ejercicios y referencias técnicas. |
| v0.19 | Validación con alumnado | Pruebas reales de uso, accesibilidad, móviles, corrección de incidencias y evaluación de utilidad. |
| v1.0 | Primera versión estable | Criterios de validación acordados y superados, documentación y limitaciones publicadas. |

No hay fechas comprometidas. La secuencia puede ajustarse según las incidencias; no se pospondrán fallos importantes solo para respetar una numeración.

## Prioridades inmediatas

1. Aritmética digital e instrucciones PLC: mejoras publicadas en v0.13.9; pendiente validación visual y revisión de semántica específica de CPU.
2. Circuitos secuenciales digitales: biestables, reloj, flancos y registros.
3. Señales analógicas: cuantificación, ADC/DAC y escalado.
4. Arquitectura del PLC, temporizadores, contadores y flancos.
5. Revisar KOP y FBD; registrar GRAFCET como incidencia prioritaria de rediseño.
6. Completar SSP y después Potencia, SENH y Documentación.

El estado individual se registra en [VALIDATION.md](VALIDATION.md).

## Decisiones técnicas

- HTML, CSS, JavaScript y SVG; mantener GitHub Pages.
- JavaScript modular progresivo, sin introducir frameworks ni backend de forma innecesaria.
- SVG para esquemas técnicos; valorar Canvas para instalaciones animadas.
- Evaluar KaTeX, Plotly, IndexedDB y TypeScript solo cuando resuelvan necesidades concretas. PWA/offline es una mejora futura, no una característica confirmada.
- Separar motor, representación, interacción y persistencia. No reescribir todo simultáneamente.
- Conservar rutas históricas, favoritos y formatos JSON o proporcionar migración explícita.

## Visión de instalaciones virtuales

Semáforo, cinta transportadora, clasificador, taladro, montacargas, depósito, estación de bombeo y paletizado. Un modelo de entradas/salidas común deberá permitir controlar las instalaciones desde diferentes lenguajes, sin confundir el simulador educativo con un PLC real ni un sistema de seguridad.

## Fuera de alcance inmediato

Nuevas asignaturas, registro de alumnos, publicidad, monetización, backend obligatorio o emulación completa de TIA Portal, Logisim y CADe SIMU.
