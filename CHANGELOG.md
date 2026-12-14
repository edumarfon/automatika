# Historial de cambios — Automatika

Registro consolidado a partir del README y de la documentación histórica. Los resultados de prueba de versiones anteriores son registros históricos, no una certificación de la versión actual. Véase [VALIDATION.md](VALIDATION.md).

## v0.13.10 — Corrección visual de Karnaugh

- Corregido el resaltado de grupos compartidos del mapa de Karnaugh: al aislar un grupo, todas sus celdas (incluidas las X) usan el borde, fondo y valor del color seleccionado y muestran únicamente su identificador. Las demás celdas quedan atenuadas. «Todas» conserva las etiquetas de todas las pertenencias.
- Motor de minimización, minitérminos, tabla y expresión sin cambios. 638 comprobaciones de selección con DOM simulado superadas; prueba reproducible en `node tests/karnaugh-selection.test.cjs`. Pendiente comprobación visual en navegador real.

## v0.13.9 — Aritmética digital e instrucciones PLC

- Laboratorio de aritmética digital: patrones interactivos de 1, 4, 8, 16 y 32 bits, interpretación con/sin signo, C/B, V, Z y N, propagación seleccionable, equivalencias ANSI por etapas (conexiones mediante nombres de señal), ejercicios.
- Comparadores: interpretación simultánea y primer bit diferente; comparador elemental ANSI.
- Instrucciones PLC: 19 operaciones/conversiones; tipos SINT, USINT, INT, UINT, DINT, UDINT y REAL; validación previa, BigInt para cálculos enteros exactos, float32 en operandos y resultado, redondeo al par, EN/ENO didáctico, bloque estilo FBD y ejemplos SCL.
- Ventanas: valores y deslizador, límites inclusivos, cuatro aplicaciones, alarma con histéresis y ejercicios.
- 329266 comprobaciones automáticas del modelo y 24 de generación ANSI superadas. Prueba reproducible: `node tests/arithmetic.test.cjs`. No es una emulación exacta de STEP 7: OUT/ENO en error se simplifican, las conversiones fuera de rango se rechazan y no se cubre toda la matriz de tipos. Pendiente navegador real.

## Documentación sobre v0.13.8

- Creación de ROADMAP, CHANGELOG, VALIDATION y AGENTS.
- Revisión técnica de aritmética digital e instrucciones PLC; incidencias registradas, sin modificar todavía sus simuladores.

## v0.13.8 — Circuitos combinacionales

- Cinco apartados con controles binarios, habilitación, diagramas funcionales, equivalencias ANSI por salida, expresiones con barras, tablas y ejercicios.
- Seis integrados con distribución DIP-16 y niveles físicos interactivos: 74HC151, 74HC153, 74HC138, 74HC148, CD4511B y 74LS47. Referencias de TI enlazadas en cada modelo. El 74LS47 representa RBO separadamente y no simula cascadas eléctricas.
- 25923 comprobaciones automáticas del modelo, expresiones y generación básica de encapsulados superadas. Pendiente comprobar disposición y controles en navegador real. Los esquemas son funcionales; no simulan corrientes, alimentación ni retardos. Se conserva el catálogo de 38 recursos y las demás herramientas.

## v0.13.7 — Visualización PID

- Respuesta del proceso (PV verde y SP azul discontinuo) y acción de control (CV naranja) en gráficos separados, con ejes temporales alineados y marcador de perturbación. Leyendas y contraste en modo oscuro.
- Se conserva el modelo matemático original, sus parámetros, la saturación y la integración condicional. Cinco casos de regresión numérica y generación gráfica superados; pendiente revisión visual en navegador real.

## v0.13.6 — Identidad visual en alta resolución

- Portada original WebP de 2048 × 1536 píxeles, sin recompresión ni reducción. Los cuatro iconos originales de asignatura (2048 × 2048) se incorporan a las tarjetas, cabeceras y navegación. Se ajusta visualmente el margen blanco mediante CSS, sin modificar los archivos originales.
- Imágenes verificadas contra los hashes Git de los cinco archivos facilitados. Se conservan el logo, favicon y simuladores. Pendiente validación visual en navegador real.

## v0.13.5 — Portada industrial y revisión

- Nueva imagen de portada facilitada por el autor, conservando su composición. WebP de 480 × 360 px optimizado para el hero (10 236 bytes), con tamaño adaptable y texto alternativo. No es el archivo original a máxima resolución.
- GRAFCET gráfico: pendiente de revisión específica por problemas observados por el usuario; no se modifica en esta versión.
- Revisión inicial de circuitos combinacionales: 512/512 casos del modelo de codificador (normal/prioritario), 28/28 casos de selección MUX/DEMUX con entradas iniciales y diferentes números de canales. Los otros apartados requieren pruebas funcionales y visuales adicionales. Se propone unificar la representación de señales, añadir selectores de bits, habilitación y casos de uso industrial.

## v0.13.4 — Editores gráficos PLC

- KOP: redes gráficas seleccionables, paleta de contactos e instrucciones y edición mediante inspector; ejecución por ciclos y continua.
- FBD: bloques arrastrables, conexiones por terminales entre bloques anteriores y entradas, evaluación combinacional.
- GRAFCET: etapas arrastrables, transiciones principales y alternativas, etapa activa y acciones.
- Conserva el esquema JSON anterior y la persistencia de programas; las coordenadas visuales no se guardan todavía. Iniciación y cinta transportadora conservan sus editores previos.
- Primera adaptación gráfica: KOP conserva dos contactos y una rama opcional por red; FBD no admite realimentación; GRAFCET conserva una etapa activa única. Seis comprobaciones de generación y validación de proyectos superadas. Pendiente probar gestos y disposición en navegador real.

## v0.13.3 — Editor gráfico de circuitos lógicos

- Lienzo SVG con cuadrícula, paleta de siete puertas ANSI, arrastre de puertas desde la paleta o colocación mediante clic, selección y movimiento con ajuste a cuadrícula y prevención de solapamientos.
- Conexión mediante terminales, ramificaciones automáticas, eliminación de conexiones y puertas, salida Q configurable y cuatro entradas interactivas más constantes 0 y 1.
- Evaluación independiente de la posición, rechazo de ciclos, X para redes incompletas, tabla de verdad interactiva, ordenación y zoom. El inspector permite editar también con selectores.
- Hasta 12 puertas en un lienzo fijo desplazable. El trazado ortogonal evita cajas de componentes y terminales ajenos; avisa si no encuentra ruta. No incluye por ahora guardado de circuitos, puntos de cable editables, circuitos secuenciales ni simulación de retardos.
- 9 pruebas de modelo y 12 de interacción con DOM simulado superadas, más verificación de protección de terminales en el ejemplo. Pendiente comprobar la apariencia y gestos de ratón en navegador real. La descarga local del repositorio no fue posible por falta de resolución DNS.

## v0.13.2 — Editor combinacional ANSI

- El editor de circuitos sustituye los bloques genéricos por símbolos ANSI vectoriales para AND, OR, NOT, NAND, NOR, XOR y XNOR.
- Distribución por niveles de dependencia, conexiones ortogonales, puntos de derivación, estados de señal y salida Q identificada. Se muestran únicamente las entradas utilizadas en el esquema; los controles conservan las cuatro entradas y constantes disponibles.
- Fondo de cuadrícula, contraste y tema oscuro. Se conserva la edición por selectores, las tablas de verdad y la evaluación lógica.
- Verificación de generación SVG de las siete puertas, una cadena de ocho y un circuito ramificado; pendiente validación visual y de trazado en navegador real.

## v0.13.1 — Notación algebraica

- Barras superiores para las negaciones individuales, agrupadas y dobles en Karnaugh, Álgebra de Boole y De Morgan. Se aplica también a los términos de las agrupaciones y a la tabla de resultados de Karnaugh.
- El botón de copia de Karnaugh conserva una expresión de texto compatible con el analizador (`NOT B · NOT D`).
- Corregida la dependencia del antiguo motor de puertas en De Morgan y el editor de circuitos; se reutiliza el motor lógico de la revisión 03.
- 15 comprobaciones de formato, cálculo y renderizado con DOM simulado superadas. Pendiente comprobar la apariencia de las barras y diagramas en navegador real.

## v0.13 — Laboratorios especializados

El catálogo visible pasa de 85 herramientas a 38 laboratorios y recursos principales (SSP: 17; Potencia: 13; SENH: 4; Documentación: 4). La estructura interna contiene 86 apartados accesibles, incluyendo tres accesos al mismo gestor de proyectos. El mapa de memoria antiguo queda sustituido por el laboratorio Siemens S7; los otros 84 módulos de trabajo permanecen disponibles.

- Navegación interna por apartados, con enlaces directos que se pueden compartir.
- Las 85 rutas históricas y los bloques antiguos se resuelven al nuevo laboratorio o apartado.
- Los favoritos y recursos recientes se migran al identificador del laboratorio y se eliminan duplicados.
- El buscador incluye los nombres y descripciones de los apartados; cuando hay una coincidencia inequívoca, enlaza directamente al apartado.
- La gestión de proyectos es accesible desde KOP, FBD y GRAFCET; estrella-triángulo pertenece a automatismos cableados, con un acceso desde el motor asíncrono.
- Se preservan las mejoras de las revisiones 01, 02 y 03.

### Alcance de esta fase

La v0.13 consolida navegación y organización, no constituye todavía una fusión completa de los modelos matemáticos o de los editores. Se monta un apartado a la vez; al cambiar de apartado se reinician los estados temporales, y las funciones de persistencia existentes siguen utilizando sus claves originales. La revisión técnica posterior unificará controles, cálculos, notación, contenidos repetidos y transferencia de parámetros cuando sea útil. Los bancos y formularios conservan por ahora sus temas actuales.

### Verificación

Se ha ejecutado el código JavaScript real con un DOM simulado: portada, las cuatro asignaturas, bloques, biblioteca, búsqueda, migración de favoritos, resolución de 85/85 rutas históricas y selección de 86/86 apartados (en estas últimas pruebas se sustituyó el motor de cada herramienta por un marcador para verificar el enrutado). No equivale a una prueba individual de los simuladores ni a una revisión visual real.

## v0.12.3 — Revisión 03: funciones lógicas

- ANSI como representación predeterminada, alternancia IEC/KOP/FBD/SCL y negación algebraica con barra superior.
- Siete funciones; NOT de una entrada y las demás de dos a cuatro. XOR y XNOR de más de dos entradas se definen por paridad; sus símbolos se representan mediante cascadas de XOR de dos entradas.
- Tabla de verdad interactiva, recorrido manual y automático, minitérminos, cronograma discreto, siete ejemplos industriales con direcciones ilustrativas Siemens y siete modalidades de práctica.
- Se conserva la finalidad de aprendizaje de funciones elementales; los editores de circuitos y PLC permanecen independientes.
- Pruebas: 170 combinaciones contrastadas con referencia y equivalencia KOP, y 24 comprobaciones de interacción con DOM simulado. No se ha comprobado el aspecto de los SVG ni la temporización automática en un navegador real.

## v0.12.2 — Revisión 02: memoria Siemens S7

- La ruta `#ssp/ud5/registro` se conserva y ahora abre Memoria y direccionamiento Siemens S7, un laboratorio inspirado en las tablas de variables de TIA Portal.
- Áreas independientes I, Q, M, DB1 y DB2 de acceso estándar; 256 bytes didácticos por área, vista de ocho bytes consecutivos, direccionamiento absoluto y orden big-endian.
- Once tipos: BOOL, BYTE, SINT, USINT, WORD, INT, UINT, DWORD, DINT, UDINT y REAL. Alta, edición y eliminación de variables, detección exacta de intersección de bits, seguimiento de escrituras, operaciones lógicas y ocho ejercicios.
- El mapa de memoria de cuatro bytes existente se conserva como recurso complementario para la interpretación de datos. No simula asignación de DB optimizados, compilación de declaraciones, periferia física ni capacidades específicas de una CPU.
- Referencias: documentación SIMATIC S7-1200 V20 sobre direccionamiento absoluto y tipos de datos; documentación STEP 7 sobre acceso estándar y optimizado a DB.
- Pruebas: 27 comprobaciones del modelo y 17 de interacción con DOM simulado superadas. Pendiente revisión visual en navegador real.

## v0.12.1 — Revisión 01: sistemas de numeración

- Conversor simultáneo de cuatro bases, validación de literales IEC y STEP 7 clásico, separadores de dígitos, selección automática/BYTE/WORD/DWORD, bits interactivos, ocho procedimientos y modo práctica con corrección.
- Se conserva el rango de enteros sin signo de 32 bits. No se truncan silenciosamente los valores al seleccionar un tamaño menor.
- Revisión automatizada: 21 casos de análisis de entradas, 8 comprobaciones básicas de procedimientos y 13 interacciones con DOM simulado; pendiente validación visual y funcional en navegador real.
- Revisión 02 (registro digital del PLC): 15 pruebas de estado con DOM simulado superadas; se detecta truncamiento silencioso al reducir anchura. Pendiente de mejoras didácticas y validación visual.
- El resto de las herramientas conserva su implementación y rutas.

## v0.12 — Portal editorial

- Portada clara con ilustración isométrica vectorial de célula industrial (robot, cinta y armario de control).
- Navegación simplificada: Inicio, Asignaturas, Herramientas, Biblioteca técnica y Acerca de.
- Búsqueda instantánea en portada, tarjetas de asignaturas compactas, 32 motivos vectoriales reutilizables para las 85 herramientas y colores por módulo.
- Laboratorios destacados, selección del laboratorio PLC, recursos de consulta, favoritos y actividad reciente. Nuevos accesos al historial y al formulario de incidencias de GitHub (requiere cuenta); pantalla completa cuando el navegador la admite.
- Se preservan las rutas hash previas, las claves locales, el logotipo, favicon y los siete módulos de simulación. No se declaran herramientas validadas individualmente.
- Diseño adaptable a móvil y tema oscuro. Familias tipográficas Manrope/Inter si están instaladas; alternativa de sistema sin dependencia externa.

### Comprobaciones de v0.12
Sintaxis JavaScript comprobada. Ejecución con DOM simulado: 85 identificadores únicos, 85 funciones de renderizado existentes, 4 asignaturas, 85 recursos con iconos asignados, búsqueda de Karnaugh y navegación por portada, asignaturas, bloques, biblioteca y acerca de. Pendiente de comprobación visual en navegador real y pruebas funcionales de cada simulador.

## v0.11.1 — Actualización visual

- Nueva ilustración vectorial de célula industrial en portada.
- Iconos técnicos de las cuatro asignaturas, inspirados en la propuesta 01; documentación técnica se ha dibujado para completar la familia.
- Biblioteca visual independiente en `visuals.js`; se conserva el logotipo del brazo robótico, el favicon, los simuladores y las rutas.
- Pendiente de comprobación visual en navegador antes de integrar en `main`.

## v0.11 — Identidad Automatika

Cambio de ARI Lab a Automatika; logo y favicon nuevos, conservación de rutas y proyectos.

## v0.10 — Portal educativo

Navegación editorial, biblioteca, filtros, tema y favoritos; motores didácticos conservados.

## v0.9 y anteriores

Catálogo original de 85 herramientas. Consultar README y REVISION_v0.9.md para el histórico de esta etapa.
