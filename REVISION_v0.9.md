# ARI Lab v0.9 · Guía de revisión y consolidación

Esta versión cierra la fase inicial de ampliación del catálogo. Conservar el ZIP v0.8 como copia de seguridad. Antes de continuar ampliando, revisar las herramientas individualmente.

## Comprobaciones generales
- [ ] Abrir la portada y confirmar las 85 herramientas (43 SSP, 30 SP, 5 DT, 7 SENH).
- [ ] Abrir las asignaturas, buscador, biblioteca, favoritos e historial.
- [ ] Abrir un enlace directo de versiones anteriores y recargar la página.
- [ ] Comprobar escritorio y móvil; revisar legibilidad de gráficas, tablas, símbolos y controles táctiles.
- [ ] Comprobar persistencia de favoritos y proyectos tras cerrar y abrir el navegador.
- [ ] Confirmar funcionamiento sin conexión una vez descargados todos los archivos.

## Casos mínimos v0.9
| Herramienta | Prueba manual | Resultado esperado |
|---|---|---|
| KOP avanzado | Restaurar ejemplo; I0=1, ciclo; I0=0, ciclo; I1=1, ciclo. | Q0=1, Q0=1, Q0=0. |
| TON | Ejemplo KOP, marcha activa; I2=1 durante cinco ciclos; luego I2=0. | Q1=1 al quinto ciclo y Q1=0 al siguiente. |
| CTU | Seleccionar CTU, contacto A=I0, B=1, unión serie, sin rama, PV=2, destino Q2; alternar I0=1/0/1 con ciclos. | CV=2, Q2=1. Reiniciar estado devuelve CV=0. |
| GRAFCET | Ejemplo; I0=1 y evaluar; I1=1 y evaluar; I2=1 y evaluar. | E0→E1→E2→E0. |
| FBD | Restaurar ejemplo; activar I0 e I1 y comparar B1. | B1=1 solo cuando ambos valen 1. |
| GEMMA | Marcha, emergencia, liberar, rearme, confirmar posición inicial. | A1→F1→D1→A5→A6→A1; no se reanuda automáticamente. |
| Matemáticas | ADD, INT: 32767 + 1. | ERROR y ENO=0; DINT admite 32768. |
| Bits | WORD, AND: 170 con máscara 15. | 10 decimal, 16#000A. |
| Comparación | IN=45, MIN=45, MAX=55. | IN_RANGE=1, OUT_RANGE=0. |
| FC/FB | IN=5, OFFSET=2; llamar FC, FB/DB1 dos veces, FB/DB2 una vez. | FC=7; DB1=10; DB2=5. |
| Modbus | RTU, unidad 1, FC03, dirección 0, cantidad 2. | Petición 01 03 00 00 00 02 C4 0B. Leer 100 y 200; escribir 1234 con FC06; leer de nuevo. |
| Proyectos | Guardar un KOP modificado, exportar, importar en otro navegador. | Configuración idéntica; estado de ejecución reiniciado. Probar un archivo malformado. |
| Cinta | Restaurar ejemplo; colocar pieza, activar I0, ejecutar continuo, soltar I0. | Motor activo, sensores cambian, expulsor retira la pieza al final. I1 detiene el motor. |

## Revisión individual de cada herramienta
Usar el catálogo con las 85 rutas incluido en README.md para localizar cada recurso. En cada revisión comprobar cálculo o lógica de referencia, límites de entrada, unidades, simbología, explicaciones, comportamiento móvil y utilidad para el alumnado.

Registrar incidencias con este formato:

| Campo | Información |
|---|---|
| Herramienta y ruta | |
| Versión y navegador | v0.9 / |
| Datos de entrada y pasos | |
| Resultado esperado | |
| Resultado obtenido | |
| Captura (si procede) | |
| Prioridad | Crítica / alta / mejora |

Priorizar primero errores de cálculo, lógica y seguridad conceptual; después usabilidad, representación gráfica y ampliaciones. No se recomienda utilizar los simuladores para dimensionar instalaciones reales.
