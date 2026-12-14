# Automatika v0.13.10 — Corrección visual de Karnaugh

- Corregido el resaltado de grupos compartidos del mapa de Karnaugh: al aislar un grupo, todas sus celdas (incluidas las X) usan el borde, fondo y valor del color seleccionado y muestran únicamente su identificador. Las demás celdas quedan atenuadas. «Todas» conserva las etiquetas de todas las pertenencias.
- Motor de minimización, minitérminos, tabla y expresión sin cambios. 638 comprobaciones de selección con DOM simulado superadas; prueba reproducible en `node tests/karnaugh-selection.test.cjs`. Pendiente comprobación visual en navegador real.

---

# Automatika v0.13.9 — Aritmética digital e instrucciones PLC

- Laboratorio de aritmética digital: patrones interactivos de 1, 4, 8, 16 y 32 bits, interpretación con/sin signo, C/B, V, Z y N, propagación seleccionable, equivalencias ANSI por etapas (conexiones mediante nombres de señal), ejercicios.
- Comparadores: interpretación simultánea y primer bit diferente; comparador elemental ANSI.
- Instrucciones PLC: 19 operaciones/conversiones; tipos SINT, USINT, INT, UINT, DINT, UDINT y REAL; validación previa, BigInt para cálculos enteros exactos, float32 en operandos y resultado, redondeo al par, EN/ENO didáctico, bloque estilo FBD y ejemplos SCL.
- Ventanas: valores y deslizador, límites inclusivos, cuatro aplicaciones, alarma con histéresis y ejercicios.
- 329266 comprobaciones automáticas del modelo y 24 de generación ANSI superadas. Prueba reproducible: `node tests/arithmetic.test.cjs`. No es una emulación exacta de STEP 7: OUT/ENO en error se simplifican, las conversiones fuera de rango se rechazan y no se cubre toda la matriz de tipos. Pendiente navegador real.

**Documentación:** [Hoja de ruta](ROADMAP.md) · [Historial](CHANGELOG.md) · [Validación](VALIDATION.md) · [Normas de desarrollo](AGENTS.md).

---

# Automatika v0.13.8 — Circuitos combinacionales

**Documentación del proyecto:** [Hoja de ruta](ROADMAP.md) · [Historial de cambios](CHANGELOG.md) · [Validación e incidencias](VALIDATION.md) · [Normas de desarrollo](AGENTS.md).

- Cinco apartados con controles binarios, habilitación, diagramas funcionales, equivalencias ANSI por salida, expresiones con barras, tablas y ejercicios.
- Seis integrados con distribución DIP-16 y niveles físicos interactivos: 74HC151, 74HC153, 74HC138, 74HC148, CD4511B y 74LS47. Referencias de TI enlazadas en cada modelo. El 74LS47 representa RBO separadamente y no simula cascadas eléctricas.
- 25923 comprobaciones automáticas del modelo, expresiones y generación básica de encapsulados superadas. Pendiente comprobar disposición y controles en navegador real. Los esquemas son funcionales; no simulan corrientes, alimentación ni retardos. Se conserva el catálogo de 38 recursos y las demás herramientas.

---

# Automatika v0.13.7 — Visualización PID

- Respuesta del proceso (PV verde y SP azul discontinuo) y acción de control (CV naranja) en gráficos separados, con ejes temporales alineados y marcador de perturbación. Leyendas y contraste en modo oscuro.
- Se conserva el modelo matemático original, sus parámetros, la saturación y la integración condicional. Cinco casos de regresión numérica y generación gráfica superados; pendiente revisión visual en navegador real.

---

# Automatika v0.13.6 — Identidad visual en alta resolución

- Portada original WebP de 2048 × 1536 píxeles, sin recompresión ni reducción. Los cuatro iconos originales de asignatura (2048 × 2048) se incorporan a las tarjetas, cabeceras y navegación. Se ajusta visualmente el margen blanco mediante CSS, sin modificar los archivos originales.
- Imágenes verificadas contra los hashes Git de los cinco archivos facilitados. Se conservan el logo, favicon y simuladores. Pendiente validación visual en navegador real.

---

# Automatika v0.13.5 — Portada industrial y revisión

- Nueva imagen de portada facilitada por el autor, conservando su composición. WebP de 480 × 360 px optimizado para el hero (10 236 bytes), con tamaño adaptable y texto alternativo. No es el archivo original a máxima resolución.
- GRAFCET gráfico: pendiente de revisión específica por problemas observados por el usuario; no se modifica en esta versión.
- Revisión inicial de circuitos combinacionales: 512/512 casos del modelo de codificador (normal/prioritario), 28/28 casos de selección MUX/DEMUX con entradas iniciales y diferentes números de canales. Los otros apartados requieren pruebas funcionales y visuales adicionales. Se propone unificar la representación de señales, añadir selectores de bits, habilitación y casos de uso industrial.

---

# Automatika v0.13.4 — Editores gráficos PLC

- KOP: redes gráficas seleccionables, paleta de contactos e instrucciones y edición mediante inspector; ejecución por ciclos y continua.
- FBD: bloques arrastrables, conexiones por terminales entre bloques anteriores y entradas, evaluación combinacional.
- GRAFCET: etapas arrastrables, transiciones principales y alternativas, etapa activa y acciones.
- Conserva el esquema JSON anterior y la persistencia de programas; las coordenadas visuales no se guardan todavía. Iniciación y cinta transportadora conservan sus editores previos.
- Primera adaptación gráfica: KOP conserva dos contactos y una rama opcional por red; FBD no admite realimentación; GRAFCET conserva una etapa activa única. Seis comprobaciones de generación y validación de proyectos superadas. Pendiente probar gestos y disposición en navegador real.

---

# Automatika v0.13.3 — Editor gráfico de circuitos lógicos

- Lienzo SVG con cuadrícula, paleta de siete puertas ANSI, arrastre de puertas desde la paleta o colocación mediante clic, selección y movimiento con ajuste a cuadrícula y prevención de solapamientos.
- Conexión mediante terminales, ramificaciones automáticas, eliminación de conexiones y puertas, salida Q configurable y cuatro entradas interactivas más constantes 0 y 1.
- Evaluación independiente de la posición, rechazo de ciclos, X para redes incompletas, tabla de verdad interactiva, ordenación y zoom. El inspector permite editar también con selectores.
- Hasta 12 puertas en un lienzo fijo desplazable. El trazado ortogonal evita cajas de componentes y terminales ajenos; avisa si no encuentra ruta. No incluye por ahora guardado de circuitos, puntos de cable editables, circuitos secuenciales ni simulación de retardos.
- 9 pruebas de modelo y 12 de interacción con DOM simulado superadas, más verificación de protección de terminales en el ejemplo. Pendiente comprobar la apariencia y gestos de ratón en navegador real. La descarga local del repositorio no fue posible por falta de resolución DNS.

---

# Automatika v0.13.2 — Editor combinacional ANSI

- El editor de circuitos sustituye los bloques genéricos por símbolos ANSI vectoriales para AND, OR, NOT, NAND, NOR, XOR y XNOR.
- Distribución por niveles de dependencia, conexiones ortogonales, puntos de derivación, estados de señal y salida Q identificada. Se muestran únicamente las entradas utilizadas en el esquema; los controles conservan las cuatro entradas y constantes disponibles.
- Fondo de cuadrícula, contraste y tema oscuro. Se conserva la edición por selectores, las tablas de verdad y la evaluación lógica.
- Verificación de generación SVG de las siete puertas, una cadena de ocho y un circuito ramificado; pendiente validación visual y de trazado en navegador real.

---

# Automatika v0.13.1 — Notación algebraica

- Barras superiores para las negaciones individuales, agrupadas y dobles en Karnaugh, Álgebra de Boole y De Morgan. Se aplica también a los términos de las agrupaciones y a la tabla de resultados de Karnaugh.
- El botón de copia de Karnaugh conserva una expresión de texto compatible con el analizador (`NOT B · NOT D`).
- Corregida la dependencia del antiguo motor de puertas en De Morgan y el editor de circuitos; se reutiliza el motor lógico de la revisión 03.
- 15 comprobaciones de formato, cálculo y renderizado con DOM simulado superadas. Pendiente comprobar la apariencia de las barras y diagramas en navegador real.

---

# Automatika v0.13 — Laboratorios especializados

El catálogo visible pasa de 85 herramientas a 38 laboratorios y recursos principales (SSP: 17; Potencia: 13; SENH: 4; Documentación: 4). La estructura interna contiene 86 apartados accesibles, incluyendo tres accesos al mismo gestor de proyectos. El mapa de memoria antiguo queda sustituido por el laboratorio Siemens S7; los otros 84 módulos de trabajo permanecen disponibles.

- Navegación interna por apartados, con enlaces directos que se pueden compartir.
- Las 85 rutas históricas y los bloques antiguos se resuelven al nuevo laboratorio o apartado.
- Los favoritos y recursos recientes se migran al identificador del laboratorio y se eliminan duplicados.
- El buscador incluye los nombres y descripciones de los apartados; cuando hay una coincidencia inequívoca, enlaza directamente al apartado.
- La gestión de proyectos es accesible desde KOP, FBD y GRAFCET; estrella-triángulo pertenece a automatismos cableados, con un acceso desde el motor asíncrono.
- Se preservan las mejoras de las revisiones 01, 02 y 03.

## Alcance de esta fase

La v0.13 consolida navegación y organización, no constituye todavía una fusión completa de los modelos matemáticos o de los editores. Se monta un apartado a la vez; al cambiar de apartado se reinician los estados temporales, y las funciones de persistencia existentes siguen utilizando sus claves originales. La revisión técnica posterior unificará controles, cálculos, notación, contenidos repetidos y transferencia de parámetros cuando sea útil. Los bancos y formularios conservan por ahora sus temas actuales.

## Verificación

Se ha ejecutado el código JavaScript real con un DOM simulado: portada, las cuatro asignaturas, bloques, biblioteca, búsqueda, migración de favoritos, resolución de 85/85 rutas históricas y selección de 86/86 apartados (en estas últimas pruebas se sustituyó el motor de cada herramienta por un marcador para verificar el enrutado). No equivale a una prueba individual de los simuladores ni a una revisión visual real.

---

# Automatika v0.12.3 — Revisión 03: funciones lógicas

- ANSI como representación predeterminada, alternancia IEC/KOP/FBD/SCL y negación algebraica con barra superior.
- Siete funciones; NOT de una entrada y las demás de dos a cuatro. XOR y XNOR de más de dos entradas se definen por paridad; sus símbolos se representan mediante cascadas de XOR de dos entradas.
- Tabla de verdad interactiva, recorrido manual y automático, minitérminos, cronograma discreto, siete ejemplos industriales con direcciones ilustrativas Siemens y siete modalidades de práctica.
- Se conserva la finalidad de aprendizaje de funciones elementales; los editores de circuitos y PLC permanecen independientes.
- Pruebas: 170 combinaciones contrastadas con referencia y equivalencia KOP, y 24 comprobaciones de interacción con DOM simulado. No se ha comprobado el aspecto de los SVG ni la temporización automática en un navegador real.

---

# Automatika v0.12.2 — Revisión 02: memoria Siemens S7

- La ruta `#ssp/ud5/registro` se conserva y ahora abre Memoria y direccionamiento Siemens S7, un laboratorio inspirado en las tablas de variables de TIA Portal.
- Áreas independientes I, Q, M, DB1 y DB2 de acceso estándar; 256 bytes didácticos por área, vista de ocho bytes consecutivos, direccionamiento absoluto y orden big-endian.
- Once tipos: BOOL, BYTE, SINT, USINT, WORD, INT, UINT, DWORD, DINT, UDINT y REAL. Alta, edición y eliminación de variables, detección exacta de intersección de bits, seguimiento de escrituras, operaciones lógicas y ocho ejercicios.
- El mapa de memoria de cuatro bytes existente se conserva como recurso complementario para la interpretación de datos. No simula asignación de DB optimizados, compilación de declaraciones, periferia física ni capacidades específicas de una CPU.
- Referencias: documentación SIMATIC S7-1200 V20 sobre direccionamiento absoluto y tipos de datos; documentación STEP 7 sobre acceso estándar y optimizado a DB.
- Pruebas: 27 comprobaciones del modelo y 17 de interacción con DOM simulado superadas. Pendiente revisión visual en navegador real.

---

# Automatika v0.12.1 — Revisión 01: sistemas de numeración

- Conversor simultáneo de cuatro bases, validación de literales IEC y STEP 7 clásico, separadores de dígitos, selección automática/BYTE/WORD/DWORD, bits interactivos, ocho procedimientos y modo práctica con corrección.
- Se conserva el rango de enteros sin signo de 32 bits. No se truncan silenciosamente los valores al seleccionar un tamaño menor.
- Revisión automatizada: 21 casos de análisis de entradas, 8 comprobaciones básicas de procedimientos y 13 interacciones con DOM simulado; pendiente validación visual y funcional en navegador real.
- Revisión 02 (registro digital del PLC): 15 pruebas de estado con DOM simulado superadas; se detecta truncamiento silencioso al reducir anchura. Pendiente de mejoras didácticas y validación visual.
- El resto de las herramientas conserva su implementación y rutas.

---

# Automatika v0.12 — Portal editorial

- Portada clara con ilustración isométrica vectorial de célula industrial (robot, cinta y armario de control).
- Navegación simplificada: Inicio, Asignaturas, Herramientas, Biblioteca técnica y Acerca de.
- Búsqueda instantánea en portada, tarjetas de asignaturas compactas, 32 motivos vectoriales reutilizables para las 85 herramientas y colores por módulo.
- Laboratorios destacados, selección del laboratorio PLC, recursos de consulta, favoritos y actividad reciente. Nuevos accesos al historial y al formulario de incidencias de GitHub (requiere cuenta); pantalla completa cuando el navegador la admite.
- Se preservan las rutas hash previas, las claves locales, el logotipo, favicon y los siete módulos de simulación. No se declaran herramientas validadas individualmente.
- Diseño adaptable a móvil y tema oscuro. Familias tipográficas Manrope/Inter si están instaladas; alternativa de sistema sin dependencia externa.

## Comprobaciones de v0.12
Sintaxis JavaScript comprobada. Ejecución con DOM simulado: 85 identificadores únicos, 85 funciones de renderizado existentes, 4 asignaturas, 85 recursos con iconos asignados, búsqueda de Karnaugh y navegación por portada, asignaturas, bloques, biblioteca y acerca de. Pendiente de comprobación visual en navegador real y pruebas funcionales de cada simulador.

---

# Automatika v0.11.1 — Actualización visual

- Nueva ilustración vectorial de célula industrial en portada.
- Iconos técnicos de las cuatro asignaturas, inspirados en la propuesta 01; documentación técnica se ha dibujado para completar la familia.
- Biblioteca visual independiente en `visuals.js`; se conserva el logotipo del brazo robótico, el favicon, los simuladores y las rutas.
- Pendiente de comprobación visual en navegador antes de integrar en `main`.

---

# Automatika v0.11 — Nueva identidad visual

Anteriormente ARI Lab. Autor: Eduardo Márquez Font, profesor de Formación Profesional e ingeniero electrónico industrial.

## Cambios de v0.11

- Nuevo nombre Automatika en cabecera, pie, presentación y títulos de las páginas.
- Logotipo aprobado, extraído de la propuesta gráfica, con fondo transparente y variantes clara/oscura y compacta para móviles.
- Favicon del brazo robótico en PNG, ICO y ruta SVG de compatibilidad. Icono para acceso directo en dispositivos compatibles.
- Las 85 herramientas, los enlaces hash y las claves de almacenamiento `arilab.*` se conservan. Se conserva asimismo el formato de proyectos JSON `ARI-Lab-project` y los nombres de exportación originales por compatibilidad.
- Publicación: reemplazar los archivos de la versión anterior por el contenido del ZIP. Mantener el nombre del repositorio y la URL de GitHub Pages si ya se han compartido enlaces.
- No se añaden simuladores ni se modifican los siete módulos `tools-*.js`.

## Validación de v0.11

- Recorrido de las 85 rutas en Chromium sin errores de JavaScript; comprobación de la identidad en temas claro y oscuro.
- Portada sin desbordamiento horizontal en anchos de 320, 390, 768, 960, 1024, 1180, 1280 y 1440 px.
- Los siete archivos de simulación coinciden byte a byte con v0.10.
- Prueba mediante HTML y recursos locales incorporados en Chromium, con almacenamiento simulado, porque el entorno bloquea la navegación HTTP. Queda pendiente comprobar el sitio publicado y el favicon en las pestañas reales del navegador.

## Histórico (v0.10 y anteriores)

# ARI Lab v0.10 — Portal educativo

**Autor:** Eduardo Márquez Font, profesor de Formación Profesional e ingeniero electrónico industrial.

## Actualización v0.10

Rediseño de la interfaz de la v0.9, sin ampliar ni modificar los 85 motores didácticos. Navegación superior, portada editorial, ilustraciones SVG originales, página de asignaturas, itinerarios por bloques y biblioteca con filtros por asignatura y tipo. Las rutas hash originales de las herramientas se conservan. Se añaden `#asignaturas`, `#simuladores`, `#formularios`, `#editores`, `#ejercicios`, `#calculadoras` y `#bibliotecas`. La clasificación editorial por tipo es exclusiva y provisional.

Tema claro/oscuro con preferencia local; la instrumentación de las herramientas conserva una superficie clara en modo oscuro para mantener el contraste de sus gráficos existentes. Favoritos, historial y proyectos conservan las claves anteriores. Los enlaces a formularios, ejercicios y recursos relacionados aparecen cuando existen en el mismo bloque. No se han creado contenidos teóricos nuevos ni se ha convertido la web en PWA.

## Publicación

Descomprime el ZIP en la raíz del repositorio de GitHub Pages (o en la carpeta configurada como origen). Sube todos los archivos, incluido `portal.css`. No requiere instalación, dependencias externas ni servidor de aplicaciones. Mantén `index.html` en la raíz del origen de publicación.

## Validación de esta entrega

- 85 herramientas renderizadas sin errores JavaScript en Chromium; comprobadas las páginas de asignaturas y bloques.
- Biblioteca de 85 herramientas; búsqueda Karnaugh y filtros de formularios y ejercicios.
- Favoritos, navegación móvil, selector de tema y escritura de preferencia en almacenamiento simulado.
- Portada y asignatura móvil a 390 px sin desbordamiento horizontal.
- Comparación byte a byte de los siete módulos `tools-*.js`; catálogo y funciones originales de simulación en `app.js` sin cambios.
- Navegación HTTP local bloqueada por la configuración del entorno; pruebas mediante carga del HTML y los recursos locales en Chromium, con almacenamiento simulado. No se ha comprobado el despliegue real en GitHub Pages ni la persistencia real tras recargar en un navegador de usuario. No constituye una revisión técnica individual de los simuladores.

La guía `REVISION_v0.9.md` sigue siendo aplicable a la fase de consolidación.

---

## Histórico de versiones

# ARI Lab · v0.9

Herramienta didáctica creada para facilitar la comprensión de los conceptos estudiados en el Ciclo Formativo de Grado Superior en Automatización y Robótica Industrial.

**Autor: Eduardo Márquez Font — Profesor de Formación Profesional e Ingeniero Electrónico Industrial.**

## Uso local
Descomprime el ZIP y abre `index.html` con Chrome, Edge o Firefox. Conserva todos los archivos de la carpeta juntos. No requiere instalar software, servidor, conexión ni registro. No transmite datos del alumnado. Los favoritos y el historial de herramientas recientes se guardan únicamente en el almacenamiento local del navegador, si está disponible.

## Publicación o actualización en GitHub Pages
Sube todos los archivos de esta versión a la raíz del repositorio, reemplazando los anteriores. Si es un repositorio nuevo, configura Settings > Pages > Deploy from a branch, rama `main`, carpeta `/ (root)`. Los identificadores de v0.1 se conservan; no cambies el nombre del repositorio si ya has distribuido enlaces.

## Catálogo de herramientas (85)
| Módulo | Herramienta | Ruta (añadir a la URL del sitio) |
| --- | --- | --- |
| SSP | Editor KOP avanzado | `#ssp/laboratorio-plc/kop-avanzado` |
| SSP | Editor GRAFCET configurable | `#ssp/laboratorio-plc/grafcet-avanzado` |
| SSP | Editor FBD | `#ssp/laboratorio-plc/fbd` |
| SSP | Simulador GEMMA | `#ssp/laboratorio-plc/gemma` |
| SSP | Instrucciones matemáticas PLC | `#ssp/laboratorio-plc/matematicas` |
| SSP | Operaciones sobre bits | `#ssp/laboratorio-plc/bits` |
| SSP | Bloques de comparación y ventanas | `#ssp/laboratorio-plc/comparacion` |
| SSP | Funciones FC y bloques FB | `#ssp/laboratorio-plc/fc-fb` |
| SSP | Simulador Modbus RTU y TCP | `#ssp/laboratorio-plc/modbus` |
| SSP | Gestor de proyectos PLC | `#ssp/laboratorio-plc/proyectos` |
| SSP | Cinta transportadora virtual | `#ssp/laboratorio-plc/cinta` |
| SSP | Formulario de electrónica digital | `#ssp/digital/formulario` |
| SSP | Álgebra de Boole | `#ssp/digital/boole` |
| SSP | Leyes de De Morgan | `#ssp/digital/demorgan` |
| SSP | Editor de puertas lógicas | `#ssp/digital/puertas` |
| SSP | Multiplexores | `#ssp/digital/mux` |
| SSP | Demultiplexores | `#ssp/digital/demux` |
| SSP | Codificadores | `#ssp/digital/codificador` |
| SSP | Decodificadores | `#ssp/digital/decodificador` |
| SSP | Display de siete segmentos | `#ssp/digital/display` |
| SSP | Sumadores y restadores | `#ssp/digital/sumadores` |
| SSP | Comparadores digitales | `#ssp/digital/comparadores` |
| SSP | Biestables RS, JK, D y T | `#ssp/digital/biestables` |
| SSP | Registros de desplazamiento | `#ssp/digital/desplazamiento` |
| SSP | ADC y DAC | `#ssp/digital/adc-dac` |
| SSP | Ejercicios autocorregibles | `#ssp/digital/ejercicios` |
| SSP | Mapa de memoria del PLC | `#ssp/arquitectura/memoria` |
| SP | Formulario de CA | `#potencia/ca/formulario` |
| SP | Números complejos y fasores | `#potencia/ca/complejos` |
| SP | Circuitos R, L, C, RL, RC, LC, RLC | `#potencia/ca/circuitos` |
| SP | Transitorios RC y RL | `#potencia/ca/transitorios` |
| SP | Resonancia RLC | `#potencia/ca/resonancia` |
| SP | Triángulo de potencias | `#potencia/ca/triangulo` |
| SP | Compensación de reactiva | `#potencia/ca/compensacion` |
| SP | Sistemas trifásicos | `#potencia/ca/trifasica` |
| SP | Osciloscopio virtual | `#potencia/ca/osciloscopio` |
| SP | Ejercicios autocorregibles | `#potencia/ca/ejercicios` |
| SSP | Conversor de numeración | `#ssp/ud5/numeracion` |
| SSP | Registro digital | `#ssp/ud5/registro` |
| SSP | Funciones lógicas | `#ssp/ud5/logica` |
| SSP | Enteros con signo | `#ssp/ud5/signo` |
| SSP | Escalado analógico | `#ssp/analogicas/escalado` |
| SSP | Temporizadores | `#ssp/secuencias/temporizadores` |
| SSP | Contadores | `#ssp/secuencias/contadores` |
| SSP | GRAFCET | `#ssp/secuencias/grafcet` |
| SSP | Código BCD 8421 | `#ssp/ud5/bcd` |
| SSP | Código Gray | `#ssp/ud5/gray` |
| SSP | Código ASCII | `#ssp/ud5/ascii` |
| SSP | Combinación de funciones lógicas | `#ssp/ud5/combinacion` |
| SSP | Mapas de Karnaugh | `#ssp/ud5/karnaugh` |
| SSP | Detección de flancos | `#ssp/secuencias/flancos` |
| SP | Potencias CA | `#potencia/motores/potencias` |
| SP | Motor asíncrono | `#potencia/motores/motor` |
| SP | PWM | `#potencia/electronica/pwm` |
| DT | Escalas de planos | `#documentacion/planos/escalas` |
| DT | Tolerancias | `#documentacion/planos/tolerancias` |
| DT | Listado de materiales | `#documentacion/presupuestos/materiales` |
| SENH | Circuitos resistivos | `#senh/electricidad/ohm` |
| SENH | Marcha, paro y autorretención | `#senh/automatismos/autorretencion` |
| SENH | Cilindro de doble efecto | `#senh/fluidos/cilindro` |
| SENH | Potencia hidráulica | `#senh/fluidos/hidraulica` |

| SSP | Editor KOP | `#ssp/programacion/kop` |
| SSP | Ciclo del PLC | `#ssp/programacion/ciclo` |
| SP | Arranque estrella-triángulo | `#potencia/motores/estrella-triangulo` |
| SP | Variador de frecuencia | `#potencia/motores/variador` |
| SP | Rectificadores | `#potencia/electronica/rectificador` |
| SP | PID | `#potencia/control/pid` |
| DT | Tabla de entradas y salidas | `#documentacion/esquemas/io` |
| DT | Biblioteca de simbología | `#documentacion/esquemas/simbolos` |
| SENH | Caída de tensión | `#senh/electricidad/caida` |
| SENH | Inversión de giro | `#senh/automatismos/inversion` |
| SENH | Válvulas 5/2 | `#senh/fluidos/valvulas` |
| SP | Diodos de potencia | `#potencia/electronica/diodos` |
| SP | MOSFET e IGBT | `#potencia/electronica/mosfet-igbt` |
| SP | Puente H | `#potencia/electronica/puente-h` |
| SP | Convertidor Buck | `#potencia/electronica/buck` |
| SP | Convertidor Boost | `#potencia/electronica/boost` |
| SP | Convertidor Buck-Boost | `#potencia/electronica/buck-boost` |
| SP | Rectificador con filtro capacitivo | `#potencia/electronica/rectificador-filtro` |
| SP | Inversor trifásico SPWM | `#potencia/electronica/spwm` |
| SP | Transformadores eléctricos | `#potencia/motores/transformador` |
| SP | Campo magnético giratorio | `#potencia/motores/campo-giratorio` |
| SP | Curvas características del motor asíncrono | `#potencia/motores/curvas-motor` |
| SP | Análisis de armónicos y THD | `#potencia/senal/armonicos` |
| SP | Filtros y diagramas de Bode | `#potencia/senal/filtros` |


## Desarrollo
- `app.js`: catálogo, navegación, portada y tres herramientas originales.
- `tools-extra.js`: herramientas nuevas, funciones de cálculo y diagramas SVG. Se carga antes de `app.js`.
- `tools-v03.js`: 11 herramientas incorporadas en v0.3; se carga después de `tools-extra.js` y antes de `app.js`.
- `styles.css`: estilos y adaptación a pantallas pequeñas.
- `index.html`: estructura, autoría y metadatos.
- `favicon.svg`: icono.

Se mantienen las rutas de la UD5 original. Los nuevos bloques A1, A2, A3 son agrupaciones temáticas provisionales, no números de UD oficiales.

## Alcance y límites
Recursos didácticos simplificados: no son simuladores físicos completos ni sustituyen especificaciones, normativa o procedimientos de seguridad. Las simulaciones de temporizadores y GRAFCET avanzan por pasos. El listado de materiales solo se conserva en la herramienta abierta; exporta CSV antes de salir. No incluye cuentas ni calificaciones.

## Comprobaciones de v0.2
Sintaxis JavaScript revisada con Node. Pruebas de renderizado de las 18 rutas, búsqueda, autoría, TON, CTUD, GRAFCET, autorretención, exportación CSV, validación de motor y portada a 390 px en Chromium con recursos incorporados en la página de prueba. El entorno de pruebas bloquea la navegación por file:// y localhost; no se ha verificado el despliegue real en GitHub Pages ni la apertura directa desde disco en ese entorno.


## Cambios de v0.3
- 29 herramientas en cuatro módulos (10 SSP, 7 SP, 5 DT y 7 SENH).
- 11 rutas nuevas, con conservación de las 18 rutas de v0.2 y de la autoría.
- Editor KOP de hasta 8 redes, 4 ramas por red y 6 contactos por rama, con 4 entradas y 2 bobinas de ejemplo. La ejecución es manual por ciclos, no hay guardado de programas.
- Simuladores de ciclo PLC, arranque estrella-triángulo, control PID, V/f, rectificación, inversión de giro y válvulas 5/2. Modelos conceptuales, no simuladores físicos completos.
- Tabla de señales exportable (CSV UTF-8), catálogo gráfico de 12 símbolos con modo estudio y cálculo resistivo de caída de tensión.
- Nuevas herramientas sin dependencias externas. No se asignan números de UD definitivos.

## Comprobaciones de v0.3
Node: comprobación de sintaxis de los archivos JavaScript. Chromium mediante Playwright: apertura de las 29 rutas con recursos incorporados en la página de prueba, sin errores JavaScript; validación del resultado inicial de las calculadoras; autorretención y modificación de ramas KOP; actualización de imágenes de proceso; secuencia estrella-tiempo muerto-triángulo; retorno/memoria de la válvula; enclavamiento y térmico; duplicados y descarga CSV de E/S; modo estudio; PID sin ganancias; caída de tensión de 4,2 V para el ejemplo. Portada y editor KOP a 390 px, sin desbordamiento horizontal de página. No se ha desplegado en GitHub ni comprobado directamente desde file://. Los símbolos son representaciones didácticas simplificadas; no se ha verificado su conformidad normativa.

## Cambios de v0.4
- 35 herramientas: 16 SSP, 7 SP, 5 DT y 7 SENH. Se mantienen los identificadores de las versiones anteriores.
- `tools-v04.js`: seis herramientas nuevas, cargadas después de `tools-v03.js` y antes de `app.js`.
- BCD 8421 bidireccional, Gray reflejado y ASCII estándar, con validación de entradas.
- Combinación de funciones con analizador booleano (sin eval), tabla de verdad y transferencia de la función al mapa de Karnaugh.
- Karnaugh de 2, 3 y 4 variables: minitérminos, indiferentes X, tabla editable, grupos coloreados seleccionables, solución SOP mínima en número de términos y luego literales, y modo estudio. Se muestra una solución mínima, no todas las alternativas. No incorpora un editor de agrupaciones manual ni minimización POS.
- Flancos R_TRIG y F_TRIG por ciclo de PLC, con historial de señales.
- Sin dependencias externas nuevas, sin servidor y sin almacenamiento remoto.

## Comprobaciones de v0.4
Se verificó la sintaxis de todos los archivos JavaScript con Node. Se abrieron las 35 rutas en Chromium (Playwright, recursos locales incorporados en una página de prueba) sin errores de ejecución. Se comprobaron casos de BCD, Gray, ASCII, transferencia de función a Karnaugh, agrupación de las cuatro esquinas, condiciones indiferentes incompatibles, edición sincronizada, ocultación de solución y flancos de subida y bajada. El algoritmo SOP se contrastó con las salidas especificadas de 7.142 funciones: todas las funciones ternarias (0/1/X) de 2 y 3 variables y 500 casos deterministas de 4 variables. Esta comprobación verifica equivalencia, no todas las posibles soluciones mínimas. Vista móvil de Karnaugh a 390 px sin desbordamiento de página. La política del navegador del entorno impide abrir file:// y navegar a un sitio de pruebas; no se ha comprobado el despliegue real en GitHub Pages.

## Novedades v0.5 — Reorganización de la interfaz
- Portada compacta con cuatro asignaturas y buscador; catálogo completo independiente (`#biblioteca`).
- Módulos con bloques temáticos y herramientas accesibles directamente. UD5 agrupada por numeración, representación digital y lógica.
- Menú lateral persistente en escritorio y desplegable en móvil; favoritos (`#favoritos`) y recientes locales.
- Se conservan las 35 herramientas y sus rutas. No se asignan números de UD nuevos.
- Colores diferenciados por módulo, navegación anterior/siguiente y autoría conservada. Se incorpora el favicon de brazo robótico diseñado previamente.

## v0.6 — Laboratorio de corriente alterna

- 45 herramientas (SSP: 16, SP: 17, DT: 5, SENH: 7). Se conservan las 35 rutas anteriores, favicon, autoría, favoritos y estructura v0.5.
- Bloque `#potencia/ca`: 10 recursos organizados en fundamentos, circuitos, potencias e instrumentación.
- Formulario con 11 apartados, 15 cálculos/despejes seleccionables y opción de impresión/guardar PDF del navegador.
- Fasores RMS, convención pasiva; Q inductiva positiva y Q capacitiva negativa. Modelos ideales; no son simuladores SPICE ni herramientas de dimensionamiento normativo. LC ideal singular en resonancia se trata explícitamente.
- RLC serie/paralelo con un componente de cada tipo; sin pérdidas adicionales ni topologías mixtas arbitrarias. Ondas U/I normalizadas para comparar fase; fasores y tabla en unidades reales.
- Trifásica: fuente equilibrada, cargas R+jX por rama, estrella con/sin neutro o triángulo. |ΣS| no equivale a todas las definiciones de potencia aparente bajo desequilibrio.
- Osciloscopio: dos ondas sinusoidales de igual frecuencia, disparo ideal y dos cursores temporales. No mide señales reales. Ejercicios: puntuación de primer intento de la sesión, tolerancia configurable en código, sin registro remoto.
- Validación: las 45 rutas se cargaron en Chromium con recursos locales inyectados; se verificaron R, L, C, resonancia LC, trifásica estrella/triángulo y neutro flotante, formulario, ejercicios, compensación y osciloscopio. Vista móvil 390 px sin desbordamiento en circuitos. El entorno bloquea navegación directa local/HTTP; no se ha probado el despliegue en GitHub Pages ni la impresión física.

## v0.7 — Electrónica de potencia y máquinas eléctricas

- 58 herramientas: SSP 16, SP 30, DT 5, SENH 7. Las 45 rutas anteriores permanecen intactas.
- `tools-v07.js`: 13 recursos nuevos agrupados en los bloques existentes de electrónica y máquinas, más calidad de señal y respuesta en frecuencia.
- Modelos didácticos: diodo lineal por tramos, estimación de pérdidas MOSFET/IGBT, puente H ideal RLE, convertidores CCM con aviso fuera de dominio, filtro rectificador de fuente ideal, SPWM ideal, transformador con pérdidas parametrizadas, campo giratorio sinusoidal, motor equivalente serie, síntesis armónica y filtros RC aislados.
- No es SPICE, no permite cableado libre ni dimensionamiento certificado; no simula parásitos, seguridad, temperaturas ni transitorios de conmutación reales.
- Esquemas de principio de Buck, Boost y Buck-Boost; gráficos de corriente, mando y pérdidas; animación del campo magnético con reproducción, pausa, avance manual y secuencia de fases seleccionable.
- Validación v0.7: sintaxis de todos los JavaScript comprobada con Node; 58 rutas renderizadas sin errores de ejecución en Chromium con recursos locales inyectados. Se contrastaron valores de referencia de diodo, puente H (periodicidad), relaciones y rizado de convertidores, detección CCM/DCM, filtrado capacitivo, fundamental SPWM, transformador, motor, THD y filtro RC a su frecuencia de corte. Se probaron cambios de parámetros, animación y vista móvil de Buck a 390 px. La navegación a URLs de prueba está bloqueada por el entorno; no se ha verificado publicación real ni apertura file://.

## v0.8 — Electrónica digital y arquitectura del PLC

- 74 herramientas: SSP 32, SP 30, DT 5 y SENH 7. Las 58 rutas de v0.7 se conservan.
- Nuevo laboratorio digital: formulario imprimible, leyes de Boole y De Morgan, editor combinacional de hasta ocho puertas con conexiones seleccionables y tabla de verdad, MUX/DEMUX, codificador con prioridad opcional, decodificador con EN, display BCD, sumadores y restadores con acarreo/préstamo, comparador con/sin signo, biestables por flanco, desplazamientos/rotaciones, ADC/DAC y entrenador con seis tipos de ejercicio.
- Mapa de memoria: MB0–MB3, bits Mx.y, palabras y doble palabra con orden de bytes Siemens S7; lectura/escritura tipada e interpretación IEEE 754.
- El editor no permite arrastrar cables, realimentaciones ni guardar circuitos; sus conexiones se configuran mediante selectores. La simplificación de expresiones usa tablas y minimización de suma de productos, no un motor simbólico que derive leyes paso a paso. Los biestables son modelos ideales por flanco; el ADC es un modelo unipolar por truncamiento, no específico de hardware. El entrenador calcula una puntuación local a la sesión.
- Validación: sintaxis de todos los archivos JavaScript con Node, renderizado de las 74 rutas en Chromium (recursos locales inyectados), 1.024 combinaciones de suma/resta de 4 bits con acarreo/préstamo, equivalencias de Boole y De Morgan, casos de memoria y cuantificación, biestables y rotaciones. Pruebas de interacción del editor, MUX, biestables, escritura en memoria y entrenador; vista móvil de memoria a 390 px sin desbordamiento horizontal de la página. No se ha verificado el despliegue real en GitHub Pages.

## v0.9 — Laboratorio de programación industrial

- 85 herramientas: SSP 43, SP 30, DT 5 y SENH 7. Las 74 rutas anteriores se mantienen. Nuevo archivo `tools-v09.js`, incorporado antes de `app.js`; conserva la estructura estática sin dependencias externas.
- KOP avanzado: hasta 12 redes, dos contactos NA/NC en serie o paralelo, rama adicional en paralelo, bobinas, SET, RESET, TON y CTU; marcas y salidas, ciclo manual o continuo con paso simulado de 100 ms, historial de ciclos. El color del esquema representa el resultado lógico global de la red, no el estado de cada tramo. CTU se reinicia con el estado del simulador. El ejemplo de autorretención usa M1 como variable intermedia para aplicar el paro a ambas ramas.
- GRAFCET: hasta 12 etapas con acción continua, receptividad principal y alternativa, destinos configurables y prioridad de la transición principal. Una etapa activa, un cambio por ciclo; no implementa paralelismo AND, acciones memorizadas ni receptividades temporizadas.
- FBD: hasta 12 bloques combinacionales conectados mediante selectores a entradas, constantes o bloques anteriores. Sin realimentación; SEL es una variante de dos entradas con alternativa cero. No es un editor IEC completo.
- GEMMA: siete estados de ejemplo, parada solicitada, emergencia, liberación, rearme e inicialización. No es un sistema de seguridad real.
- Matemáticas, bits, comparaciones y FC/FB: modelos didácticos, no reproducen todas las convenciones de CPU específicas. REAL_TO_INT usa la convención de redondeo descrita en la herramienta, no ROUND de Siemens.
- Modbus: servidor y cliente virtuales, FC03 y FC06, direcciones PDU 0–7, excepción 02, CRC-16 RTU y cabecera MBAP TCP. No hay comunicaciones reales.
- Proyectos: un archivo de configuración por tipo KOP/FBD/GRAFCET en localStorage, exportación e importación JSON con validación de esquema, sin estado de ejecución ni sincronización. KOP y cinta comparten el proyecto KOP guardado. Para transferir cambios guarda explícitamente desde el editor. La cinta tiene ejemplo propio recuperable con «Restaurar ejemplo».
- Cinta: una pieza a la vez, sensores de entrada y salida, motor y expulsor. Modelo discreto 2D ideal, no es Factory I/O ni una simulación física.
- Validación: sintaxis Node de todos los archivos JavaScript, 85 rutas renderizadas con Chromium mediante carga local de los recursos, casos de autorretención y paro, transiciones GRAFCET, CRC RTU, desplazamientos y rotaciones de bits, formato JSON válido e inválido, y pruebas de interacción KOP, GEMMA, FBD, cinta y Modbus. Ancho de documento igual a 390 px en la vista móvil FBD. Almacenamiento simulado en el entorno de pruebas; queda pendiente la validación real en GitHub Pages y la revisión didáctica individual de las 85 herramientas.
- Se adjunta `REVISION_v0.9.md` con una guía de pruebas manuales para consolidar esta versión antes de añadir más recursos.
