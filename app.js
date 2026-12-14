'use strict';
// Catálogo ampliable: añadir asignaturas, unidades y herramientas con identificadores estables.
const catalog=[{id:'ssp',name:'Sistemas Secuenciales Programables',short:'SSP',units:[{id:'ssp/ud5',name:'Fundamentos de lógica digital aplicada al PLC',code:'UD5',tools:[{id:'ssp/ud5/numeracion',name:'Conversor de sistemas de numeración',desc:'Convierte números entre decimal, binario, octal y hexadecimal y observa su representación en bits.',section:'2 · Sistemas de numeración',glyph:'16',render:converter},{id:'ssp/ud5/registro',name:'Memoria y direccionamiento Siemens S7',desc:'Crea variables como en TIA Portal, visualiza bits y bytes, escribe valores y detecta solapamientos de memoria.',section:'1 y 2 · Representación digital',glyph:'01',render:register},{id:'ssp/ud5/logica',name:'Funciones lógicas',desc:'Explora puertas ANSI e IEC, tablas de verdad interactivas, cronogramas y equivalencias KOP, FBD y SCL.',section:'4 · Funciones lógicas',glyph:'&',render:logic}]}]}];
// Nuevos bloques temáticos: numeración oficial solo donde ya existía en v0.1.
const T=(base,id,name,desc,section,glyph,render)=>({id:base+'/'+id,name,desc,section,glyph,render});
const U=(subject,id,code,name,entries)=>({id:subject+'/'+id,code,name,tools:entries.map(e=>T(subject+'/'+id,...e))});
catalog[0].units[0].tools.push(T('ssp/ud5','signo','Enteros con signo','Interpreta SINT, INT y DINT en complemento a dos.','Representación digital','±',signed));
catalog[0].units.push(U('ssp','analogicas','A1','Señales analógicas y tratamiento de datos',[
 ['escalado','Escalado de señales analógicas','Convierte señales 4–20 mA, 0–10 V y valores brutos a magnitudes físicas.','Señales analógicas','AI',analog]
]),U('ssp','secuencias','A2','Temporización, conteo y secuencias',[
 ['temporizadores','Temporizadores IEC','Simula TON, TOF y TP y observa su cronograma.','Temporización','T',timerLab],['contadores','Contadores IEC','Experimenta con flancos, CV, PV, carga y reset del CTUD.','Conteo','CT',counterLab],['grafcet','Simulador GRAFCET','Recorre una secuencia de dos cilindros activando finales de carrera.','Secuencias','SFC',grafcet]
]));
catalog.push({id:'potencia',short:'SP',glyph:'kW',name:'Sistemas de Potencia',units:[U('potencia','motores','A1','Potencia eléctrica y máquinas',[
 ['potencias','Potencias en corriente alterna','Calcula P, Q, S y el factor de potencia con un triángulo interactivo.','Monofásica y trifásica','P',powerAC],['motor','Motor asíncrono trifásico','Calcula intensidad, par, velocidad síncrona y deslizamiento.','Máquinas eléctricas','M',motor]
]),U('potencia','electronica','A2','Electrónica de potencia',[
 ['pwm','Simulador PWM','Modifica el ciclo de trabajo y visualiza la señal, su media y valor eficaz.','Modulación','PWM',pwm]
])]}, {id:'documentacion',short:'DT',glyph:'1:2',name:'Documentación Técnica',units:[U('documentacion','planos','A1','Representación y verificación dimensional',[
 ['escalas','Escalas de planos','Relaciona las dimensiones reales con las dibujadas.','Dibujo técnico','1:2',scaleDrawing],['tolerancias','Tolerancias dimensionales','Determina límites y comprueba una medida real.','Acotación','±',tolerance]
]),U('documentacion','presupuestos','A2','Mediciones y presupuestos',[
 ['materiales','Listado de materiales','Edita referencias, cantidades y costes y exporta un CSV.','Documentación de proyectos','€',bom]
])]}, {id:'senh',short:'SENH',glyph:'P/A',name:'Sistemas Eléctricos, Neumáticos e Hidráulicos',units:[U('senh','electricidad','A1','Fundamentos eléctricos',[
 ['ohm','Circuitos resistivos','Calcula tensión, intensidad y potencia en serie y paralelo.','Ley de Ohm','Ω',ohm]
]),U('senh','automatismos','A2','Automatismos eléctricos cableados',[
 ['autorretencion','Marcha, paro y autorretención','Simula el mando con contactor, pulsadores y relé térmico.','Mando eléctrico','KM',latch]
]),U('senh','fluidos','A3','Neumática e hidráulica',[
 ['cilindro','Cilindro de doble efecto','Calcula fuerza, velocidad y tiempo de avance y retroceso.','Actuadores','F',cylinder],['hidraulica','Potencia hidráulica','Relaciona presión, caudal, rendimiento y potencia de entrada.','Bombas','Q',hydraulic]
])]});
// Catálogo v0.3 — nuevas rutas sin alterar las anteriores.
catalog[0].units.push(U('ssp','programacion','A3','Programación y ejecución del PLC',[
 ['kop','Editor y simulador KOP','Edita redes, contactos NA/NC y ramas en paralelo; ejecuta ciclos del PLC.','Programación ladder','KOP',kopEditor],
 ['ciclo','Ciclo de ejecución del PLC','Experimenta con las imágenes de proceso y la actualización de entradas y salidas.','Arquitectura PLC','CPU',plcScan]
]));
catalog[1].units[0].tools.push(T('potencia/motores','estrella-triangulo','Arranque estrella-triángulo','Simula los tres contactores y el tiempo muerto entre conexiones.','Arranque de motores','YΔ',starDelta),T('potencia/motores','variador','Variador de frecuencia','Relaciona frecuencia, tensión V/f y velocidad del motor.','Accionamientos','V/f',vfdLab));
catalog[1].units[1].tools.push(T('potencia/electronica','rectificador','Rectificadores monofásicos','Compara media onda y puente de diodos mediante formas de onda.','Conversión CA/CC','AC',rectifierLab));
catalog[1].units.push(U('potencia','control','A3','Regulación automática',[
 ['pid','Simulador de control PID','Ajusta ganancias y observa la respuesta del proceso y las perturbaciones.','Control en lazo cerrado','PID',pidLab]
]));
catalog[2].units.push(U('documentacion','esquemas','A3','Esquemas y señales de automatización',[
 ['io','Tabla de entradas y salidas','Documenta señales y direcciones, detecta duplicados y exporta CSV.','Documentación PLC','I/O',ioList],
 ['simbolos','Biblioteca de simbología','Identifica símbolos de electricidad, mando y fluidos con modo estudio.','Representación gráfica','SYM',symbolLibrary]
]));
catalog[3].units[0].tools.push(T('senh/electricidad','caida','Caída de tensión','Explora el efecto de longitud, sección e intensidad sobre las pérdidas.','Conductores','ΔU',voltageDrop));
catalog[3].units[1].tools.push(T('senh/automatismos','inversion','Inversión de giro y enclavamiento','Comprueba el bloqueo cruzado de contactores y el disparo térmico.','Automatismos cableados','REV',reversalLab));
catalog[3].units[2].tools.push(T('senh/fluidos','valvulas','Válvulas distribuidoras 5/2','Compara mando monoestable y biestable y las vías de presión y escape.','Neumática','5/2',valveLab));
// v0.4 — ampliación de la UD5 y detección de flancos.
catalog[0].units[0].tools.push(
 T('ssp/ud5','bcd','Código BCD 8421','Codifica dígitos decimales, comprueba grupos inválidos y compara con binario natural.','Sistemas de numeración','BCD',codeBCD),
 T('ssp/ud5','gray','Código Gray','Convierte entre decimal, binario y Gray; compara transiciones de un encoder.','Sistemas de numeración','GRAY',codeGray),
 T('ssp/ud5','ascii','Código ASCII','Convierte texto a códigos decimales, hexadecimales y binarios; consulta la tabla ASCII.','Representación de datos','ABC',codeASCII),
 T('ssp/ud5','combinacion','Combinación de funciones lógicas','Construye expresiones con puertas lógicas, genera tablas de verdad y envíalas a Karnaugh.','Funciones lógicas','Q',logicComposition),
 T('ssp/ud5','karnaugh','Mapas de Karnaugh','Simplifica funciones de 2 a 4 variables con minitérminos, tabla de verdad y condiciones indiferentes.','Simplificación lógica','K',karnaughLab)
);
catalog[0].units.find(u=>u.id==='ssp/secuencias').tools.push(T('ssp/secuencias','flancos','Detección de flancos','Simula R_TRIG y F_TRIG ciclo a ciclo y observa la memoria del bloque.','Programación PLC','↑↓',edgeLab));
// v0.6 — laboratorio de corriente alterna, bloque independiente.
catalog[1].units.unshift(U('potencia','ca','A4','Laboratorio de corriente alterna',[
 ['formulario','Formulario de corriente alterna','Consulta fórmulas, unidades, ejemplos y despejes interactivos; imprime el formulario.','Fundamentos y referencia','ƒ',acFormulaLab],
 ['complejos','Números complejos y fasores','Opera en forma binómica y polar; compara vectores en el plano complejo.','Fundamentos y referencia','j',acComplexLab],
 ['circuitos','Simulador de circuitos R, L, C, RL, RC, LC y RLC','Analiza conexiones serie y paralelo con potencias, fasores y formas de onda.','Circuitos y frecuencia','RLC',acCircuitLab],
 ['transitorios','Régimen transitorio RC y RL','Visualiza carga, descarga y constante de tiempo de circuitos de primer orden.','Circuitos y frecuencia','τ',acTransientLab],
 ['resonancia','Resonancia RLC','Explora las curvas de corriente, desfase, factor de calidad y ancho de banda.','Circuitos y frecuencia','f₀',acResonanceLab],
 ['triangulo','Triángulo de potencias interactivo','Compara cargas resistivas, inductivas y capacitivas en monofásica y trifásica.','Potencias y trifásica','PQS',acTriangleLab],
 ['compensacion','Compensación del factor de potencia','Calcula la batería de condensadores y compara corriente y potencia reactiva.','Potencias y trifásica','cos φ',acCompLab],
 ['trifasica','Simulador de sistemas trifásicos','Analiza estrella con o sin neutro y triángulo, con cargas equilibradas o desequilibradas.','Potencias y trifásica','3φ',acThreeLab],
 ['osciloscopio','Osciloscopio virtual','Ajusta dos canales, escalas, base de tiempos, disparo y cursores.','Instrumentación y práctica','∿',acScopeLab],
 ['ejercicios','Ejercicios autocorregibles de corriente alterna','Genera circuitos aleatorios, comprueba respuestas y consulta pistas y resolución.','Instrumentación y práctica','✓',acExercises]
]));
// v0.7 — electrónica de potencia, máquinas y análisis de señal.
catalog[1].units.find(u=>u.id==='potencia/electronica').tools.push(
 T("potencia/electronica","diodos","Diodos de potencia","Explora la característica I-V, el punto de operación y el bloqueo inverso.","Semiconductores","D",peDiode),
 T("potencia/electronica","mosfet-igbt","MOSFET e IGBT","Compara pérdidas de conducción y conmutación y las señales del interruptor.","Semiconductores","Q",peSwitch),
 T("potencia/electronica","puente-h","Puente H","Simula tensión PWM bipolar y rueda libre, corriente RLE y sentido.","Accionamientos CC","H",peBridge),
 T("potencia/electronica","buck","Convertidor Buck","Calcula relación de conversión, rizado y límite de conducción continua.","Convertidores CC/CC","↓",peBuck),
 T("potencia/electronica","boost","Convertidor Boost","Explora la elevación de tensión y las ondas de corriente en la bobina.","Convertidores CC/CC","↑",peBoost),
 T("potencia/electronica","buck-boost","Convertidor Buck-Boost","Analiza la topología inversora, rizado y régimen CCM.","Convertidores CC/CC","±",peBuckBoost),
 T("potencia/electronica","rectificador-filtro","Rectificador con filtro capacitivo","Compara media onda y onda completa con condensador y carga.","Conversión CA/CC","DC",peRectFilter),
 T("potencia/electronica","spwm","Inversor trifásico SPWM","Visualiza portadora, referencias y tensión de línea conmutada.","Conversión CC/CA","3φ",peSpwm)
);
catalog[1].units.find(u=>u.id==='potencia/motores').tools.push(
 T("potencia/motores","transformador","Transformadores eléctricos","Calcula relación de espiras, corriente, pérdidas y rendimiento.","Máquinas estáticas","TR",peTransformer),
 T("potencia/motores","campo-giratorio","Campo magnético giratorio","Anima el campo trifásico y compara polos y secuencias de fase.","Máquinas eléctricas","B",peField),
 T("potencia/motores","curvas-motor","Curvas características del motor asíncrono","Explora el par y la corriente frente a velocidad y deslizamiento.","Máquinas eléctricas","M",peMotor)
);
catalog[1].units.push(U('potencia','senal','A5','Calidad de señal y respuesta en frecuencia',[
 ["armonicos","Análisis de armónicos y THD","Sintetiza ondas con armónicos y compara espectro y distorsión.","Calidad de señal","THD",peHarmonics],
 ["filtros","Filtros y diagramas de Bode","Analiza magnitud y fase de filtros RC y combinaciones aisladas.","Respuesta en frecuencia","dB",peFilters]
]));
// v0.8 — laboratorio de electrónica digital y arquitectura PLC.
catalog[0].units.push(U('ssp','digital','A4','Laboratorio de electrónica digital',[
 ['formulario','Formulario de electrónica digital','Consulta fórmulas, leyes, ejemplos y recursos relacionados.','Fundamentos y referencia','ƒ',dgFormula],
 ['boole','Álgebra de Boole','Leyes guiadas y minimización de expresiones propias de hasta cuatro variables.','Fundamentos y referencia','B',dgBoole],
 ['demorgan','Leyes de De Morgan','Compara ambas expresiones mediante puertas y tablas de verdad.','Fundamentos y referencia','¬',dgDeMorgan],
 ['puertas','Editor de puertas lógicas','Conecta hasta ocho puertas, visualiza señales y genera tablas de verdad.','Circuitos combinacionales','&',dgGateEditor],
 ['mux','Multiplexores','Selecciona un canal de entrada con dos, cuatro u ocho canales.','Circuitos combinacionales','MUX',cbMux],
 ['demux','Demultiplexores','Distribuye una señal a una salida seleccionada.','Circuitos combinacionales','DMX',cbDemux],
 ['codificador','Codificadores','Compara la codificación 8 a 3 con y sin prioridad.','Circuitos combinacionales','ENC',cbEncoder],
 ['decodificador','Decodificadores','Explora salidas one-hot, habilitación y diferentes anchuras.','Circuitos combinacionales','DEC',cbDecoder],
 ['display','Display de siete segmentos','Visualiza BCD, segmentos y niveles activos de ánodo y cátodo común.','Circuitos combinacionales','7',cbDisplay],
 ['sumadores','Sumadores y restadores','Calcula sumas y restas binarias con acarreo o préstamo por bit.','Circuitos combinacionales','Σ',arAdder],
 ['comparadores','Comparadores digitales','Compara palabras binarias con o sin signo.','Circuitos combinacionales','≷',arComparator],
 ['biestables','Biestables RS, JK, D y T','Simula almacenamiento por flanco y cronogramas de señales.','Circuitos secuenciales','FF',dgFlip],
 ['desplazamiento','Registros de desplazamiento','Edita bits y experimenta con desplazamientos y rotaciones.','Circuitos secuenciales','⇆',dgShift],
 ['adc-dac','Conversores ADC y DAC','Explora resolución, cuantificación, códigos y error.','Conversión de señales','ADC',dgADC],
 ['ejercicios','Ejercicios de electrónica digital','Practica numeración, lógica, sumas y registros con autocorrección.','Entrenamiento','✓',dgExercise]
]),U('ssp','arquitectura','A5','Arquitectura y memoria del PLC',[
 ['memoria','Mapa de memoria del PLC','Interpreta BOOL, BYTE, SINT, WORD, INT, DWORD, DINT y REAL en cuatro bytes.','Memoria y tipos de datos','MD',dgMemory]
]));
// v0.9 — laboratorio de programación industrial, rutas nuevas.
catalog[0].units.push(U('ssp','laboratorio-plc','A6','Laboratorio de programación industrial',[
 ['kop-avanzado','Editor KOP avanzado','Configura redes con contactos, ramas, bobinas, SET, RESET, TON y CTU; ejecuta ciclos.','Editores y secuencias','KOP',plKopEditor],
 ['grafcet-avanzado','Editor GRAFCET configurable','Define etapas, acciones, transiciones alternativas y saltos; observa la etapa activa.','Editores y secuencias','SFC',plGrafcet],
 ['fbd','Editor FBD','Conecta bloques lógicos, aritméticos y de comparación; observa sus valores.','Editores y secuencias','FBD',plFBD],
 ['gemma','Simulador GEMMA','Explora modos de marcha, parada, emergencia y rearme en un ejemplo de máquina.','Editores y secuencias','GEM',plGemma],
 ['matematicas','Instrucciones matemáticas PLC','Prueba operaciones, conversiones, límites y desbordamientos.','Instrucciones PLC','ADD',arMathLab],
 ['bits','Operaciones sobre bits','Aplica máscaras, desplazamientos, rotaciones y cambios de bits.','Instrucciones PLC','01',plBits],
 ['comparacion','Bloques de comparación y ventanas','Compara valores numéricos y comprueba rangos de funcionamiento.','Instrucciones PLC','CMP',arWindowLab],
 ['fc-fb','Funciones FC y bloques FB','Compara llamadas sin memoria y dos instancias con memoria estática independiente.','Arquitectura y comunicaciones','FB',plFCFB],
 ['modbus','Simulador Modbus RTU y TCP','Lee y escribe registros virtuales; analiza tramas, CRC y cabecera MBAP.','Arquitectura y comunicaciones','MB',plModbus],
 ['proyectos','Gestor de proyectos PLC','Guarda, importa y exporta configuraciones JSON de KOP, FBD y GRAFCET.','Proyectos e instalaciones virtuales','JSON',plProjects],
 ['cinta','Cinta transportadora virtual','Ejecuta un programa KOP sobre una cinta con sensores, motor y expulsor.','Proyectos e instalaciones virtuales','I/O',plConveyor]
]));

/* v0.13: laboratorios especializados. Las rutas históricas y funciones de simulación se conservan.
   Cada apartado se monta en su propio contenedor, de forma aislada. */
const legacyTools=new Map(catalog.flatMap(s=>s.units.flatMap(u=>u.tools.map(t=>[t.id,t]))));
const legacyUnitRoutes=catalog.flatMap(s=>s.units.map(u=>u.id));
const labAliases=new Map(),labById=new Map(),labUnitAliases=new Map();
const labDefinitions=[
 ['ssp','ssp/ud5','UD5','Fundamentos de electrónica digital y PLC',[
  ['ssp/ud5/numeracion','Sistemas de numeración y codificación','Conversión de bases, BCD, Gray y ASCII.','calculadoras','Representación de información',[
   ['ssp/ud5/numeracion','Conversor de bases'],['ssp/ud5/bcd','Código BCD'],['ssp/ud5/gray','Código Gray'],['ssp/ud5/ascii','ASCII']]],
  ['ssp/ud5/registro','Memoria y direccionamiento Siemens S7','Organización de memoria, variables, solapamientos, tipos de datos y operaciones sobre bits.','simuladores','Representación de información',[
   ['ssp/ud5/registro','Memoria y variables'],['ssp/ud5/signo','Complemento a dos'],['ssp/laboratorio-plc/bits','Operaciones sobre bits']]],
  ['ssp/ud5/logica','Funciones y circuitos lógicos','Funciones elementales, expresiones booleanas y construcción de circuitos. ANSI, IEC, KOP, FBD y SCL.','simuladores','Lógica combinacional',[
   ['ssp/ud5/logica','Funciones elementales'],['ssp/ud5/combinacion','Funciones combinadas'],['ssp/digital/puertas','Editor de circuitos']]],
  ['ssp/ud5/karnaugh','Simplificación de funciones lógicas','Leyes de Boole, De Morgan y minimización mediante mapas de Karnaugh.','simuladores','Lógica combinacional',[
   ['ssp/digital/boole','Álgebra de Boole'],['ssp/digital/demorgan','De Morgan'],['ssp/ud5/karnaugh','Mapas de Karnaugh']]],
  ['ssp/digital/mux','Circuitos combinacionales','Selección y distribución de señales, codificación, decodificación y displays.','simuladores','Lógica combinacional',[
   ['ssp/digital/mux','Multiplexores'],['ssp/digital/demux','Demultiplexores'],['ssp/digital/codificador','Codificadores'],['ssp/digital/decodificador','Decodificadores'],['ssp/digital/display','Display de 7 segmentos']]],
  ['ssp/digital/sumadores','Aritmética digital e instrucciones PLC','Sumas, restas, comparaciones y operaciones aritméticas en el PLC.','simuladores','Tratamiento de datos',[
   ['ssp/digital/sumadores','Sumadores y restadores'],['ssp/digital/comparadores','Comparadores digitales'],['ssp/laboratorio-plc/matematicas','Instrucciones matemáticas PLC'],['ssp/laboratorio-plc/comparacion','Comparaciones y ventanas']]],
  ['ssp/digital/biestables','Circuitos secuenciales digitales','Biestables RS, JK, D y T; registros de desplazamiento y señales de reloj.','simuladores','Lógica secuencial',[
   ['ssp/digital/biestables','Biestables'],['ssp/digital/desplazamiento','Registros de desplazamiento']]],
  ['ssp/analogicas/escalado','Señales analógicas y conversión digital','Cuantificación ADC/DAC y escalado entre señales físicas, valores brutos y magnitudes.','simuladores','Tratamiento de datos',[
   ['ssp/analogicas/escalado','Escalado industrial'],['ssp/digital/adc-dac','ADC y DAC']]]
 ]],
 ['ssp','ssp/laboratorio-plc','A2','Arquitectura y programación del PLC',[
  ['ssp/programacion/ciclo','Arquitectura y ejecución del PLC','Imagen de proceso, ciclo de scan, FC, FB y memoria de instancia.','simuladores','Arquitectura',[
   ['ssp/programacion/ciclo','Ciclo de ejecución'],['ssp/laboratorio-plc/fc-fb','FC y FB']]],
  ['ssp/secuencias/temporizadores','Temporizadores, contadores y flancos','Bloques IEC de temporización, conteo y detección de flancos.','simuladores','Instrucciones PLC',[
   ['ssp/secuencias/temporizadores','Temporizadores IEC'],['ssp/secuencias/contadores','Contadores IEC'],['ssp/secuencias/flancos','Flancos']]],
  ['ssp/laboratorio-plc/kop-avanzado','Laboratorio de programación KOP','Aprendizaje guiado, programación Ladder, ejecución e instalaciones virtuales.','editores','Programación',[
   ['ssp/programacion/kop','Iniciación a KOP'],['ssp/laboratorio-plc/kop-avanzado','Editor avanzado'],['ssp/laboratorio-plc/cinta','Cinta transportadora'],['ssp/laboratorio-plc/proyectos','Gestión de proyectos']]],
  ['ssp/laboratorio-plc/fbd','Laboratorio de programación FBD','Editor de bloques lógicos y aritméticos, simulación y gestión de proyectos.','editores','Programación',[
   ['ssp/laboratorio-plc/fbd','Editor FBD'],['ssp/laboratorio-plc/proyectos','Gestión de proyectos']]],
  ['ssp/laboratorio-plc/grafcet-avanzado','Laboratorio GRAFCET','Secuencias guiadas, edición de etapas y transiciones, y gestión de proyectos.','editores','Secuencias',[
   ['ssp/secuencias/grafcet','Ejemplo guiado'],['ssp/laboratorio-plc/grafcet-avanzado','Editor configurable'],['ssp/laboratorio-plc/proyectos','Gestión de proyectos']]],
  ['ssp/laboratorio-plc/gemma','Guía GEMMA','Modos de funcionamiento y secuencias de marcha, parada y rearme.','simuladores','Secuencias',[
   ['ssp/laboratorio-plc/gemma','Simulador']]],
  ['ssp/laboratorio-plc/modbus','Comunicaciones industriales','Modbus RTU y TCP: registros, tramas, CRC y cabecera MBAP.','simuladores','Comunicaciones',[
   ['ssp/laboratorio-plc/modbus','Modbus RTU / TCP']]]
 ]],
 ['ssp','ssp/recursos','A3','Recursos de aprendizaje',[
  ['ssp/digital/formulario','Formulario de electrónica digital y PLC','Fórmulas, leyes y tablas de consulta.','formularios','Consulta',[['ssp/digital/formulario','Formulario']]],
  ['ssp/digital/ejercicios','Banco de ejercicios de electrónica digital y PLC','Entrenamiento por temas y autocorrección.','ejercicios','Práctica',[['ssp/digital/ejercicios','Ejercicios']]]
 ]],
 ['potencia','potencia/ca','A1','Corriente alterna y análisis de señales',[
  ['potencia/ca/complejos','Números complejos y fasores','Forma binómica y polar, operaciones y representación vectorial.','calculadoras','Fundamentos',[['potencia/ca/complejos','Complejos y fasores']]],
  ['potencia/ca/circuitos','Circuitos eléctricos RLC','Régimen permanente, transitorios, resonancia, filtros y diagramas de Bode.','simuladores','Circuitos',[
   ['potencia/ca/circuitos','Régimen permanente'],['potencia/ca/transitorios','Transitorios RC / RL'],['potencia/ca/resonancia','Resonancia RLC'],['potencia/senal/filtros','Filtros y Bode']]],
  ['potencia/ca/triangulo','Potencias y sistemas trifásicos','Potencias P, Q, S, factor de potencia, compensación y cargas trifásicas.','simuladores','Potencias',[
   ['potencia/ca/triangulo','Triángulo de potencias'],['potencia/motores/potencias','Cálculo rápido de potencias'],['potencia/ca/compensacion','Compensación de cos φ'],['potencia/ca/trifasica','Sistemas trifásicos']]],
  ['potencia/ca/osciloscopio','Instrumentación y análisis de señales','Osciloscopio virtual, análisis de armónicos y distorsión THD.','simuladores','Instrumentación',[
   ['potencia/ca/osciloscopio','Osciloscopio'],['potencia/senal/armonicos','Armónicos y THD']]]
 ]],
 ['potencia','potencia/electronica','A2','Electrónica de potencia',[
  ['potencia/electronica/diodos','Semiconductores de potencia','Características I-V y conmutación de diodos, MOSFET e IGBT.','simuladores','Dispositivos',[
   ['potencia/electronica/diodos','Diodos'],['potencia/electronica/mosfet-igbt','MOSFET e IGBT']]],
  ['potencia/electronica/rectificador','Rectificadores CA/CC','Media onda, onda completa y filtrado capacitivo.','simuladores','Conversión CA/CC',[
   ['potencia/electronica/rectificador','Sin filtro'],['potencia/electronica/rectificador-filtro','Con filtro capacitivo']]],
  ['potencia/electronica/buck','Convertidores CC/CC','Topologías Buck, Boost y Buck-Boost; conversión, rizado y régimen de conducción.','simuladores','Conversión CC/CC',[
   ['potencia/electronica/buck','Buck'],['potencia/electronica/boost','Boost'],['potencia/electronica/buck-boost','Buck-Boost']]],
  ['potencia/electronica/pwm','Modulación y accionamientos electrónicos','PWM, puente H, inversor trifásico SPWM y variador de frecuencia.','simuladores','Accionamientos',[
   ['potencia/electronica/pwm','PWM'],['potencia/electronica/puente-h','Puente H'],['potencia/electronica/spwm','Inversor SPWM'],['potencia/motores/variador','Variador de frecuencia']]]
 ]],
 ['potencia','potencia/motores','A3','Máquinas eléctricas y regulación',[
  ['potencia/motores/motor','Motor asíncrono trifásico','Magnitudes nominales, campo giratorio y curvas características.','simuladores','Máquinas eléctricas',[
   ['potencia/motores/motor','Cálculos nominales'],['potencia/motores/campo-giratorio','Campo magnético giratorio'],['potencia/motores/curvas-motor','Curvas características']]],
  ['potencia/motores/transformador','Transformadores eléctricos','Relación de espiras, corrientes, pérdidas y rendimiento.','calculadoras','Máquinas eléctricas',[['potencia/motores/transformador','Cálculos y rendimiento']]],
  ['potencia/control/pid','Regulación automática','Control PID y respuesta del proceso ante cambios de consigna y perturbaciones.','simuladores','Regulación',[['potencia/control/pid','Control PID']]]
 ]],
 ['potencia','potencia/recursos','A4','Recursos de aprendizaje',[
  ['potencia/ca/formulario','Formulario de Sistemas de Potencia','Fórmulas, unidades, ejemplos y despejes de corriente alterna.','formularios','Consulta',[['potencia/ca/formulario','Formulario de CA']]],
  ['potencia/ca/ejercicios','Banco de ejercicios de Sistemas de Potencia','Problemas autocorregibles de corriente alterna con pistas y resolución.','ejercicios','Práctica',[['potencia/ca/ejercicios','Problemas de CA']]]
 ]],
 ['senh','senh/electricidad','A1','Fundamentos eléctricos',[
  ['senh/electricidad/ohm','Circuitos eléctricos y conductores','Ley de Ohm, circuitos resistivos y caída de tensión.','calculadoras','Electricidad',[
   ['senh/electricidad/ohm','Circuitos resistivos'],['senh/electricidad/caida','Caída de tensión']]]
 ]],
 ['senh','senh/automatismos','A2','Automatismos eléctricos cableados',[
  ['senh/automatismos/autorretencion','Automatismos eléctricos cableados','Marcha, paro, autorretención, enclavamientos, inversión y arranque estrella-triángulo.','simuladores','Mando y potencia',[
   ['senh/automatismos/autorretencion','Marcha y paro'],['senh/automatismos/inversion','Inversión de giro'],['potencia/motores/estrella-triangulo','Estrella-triángulo']]]
 ]],
 ['senh','senh/fluidos','A3','Neumática e hidráulica',[
  ['senh/fluidos/cilindro','Neumática','Cilindros, fuerza, velocidad, tiempo de carrera y válvulas distribuidoras.','simuladores','Actuadores y distribución',[
   ['senh/fluidos/cilindro','Cilindros'],['senh/fluidos/valvulas','Válvulas 5/2']]],
  ['senh/fluidos/hidraulica','Hidráulica','Presión, caudal, potencia hidráulica y rendimiento.','calculadoras','Bombas',[['senh/fluidos/hidraulica','Potencia hidráulica']]]
 ]],
 ['documentacion','documentacion/planos','A1','Representación y verificación dimensional',[
  ['documentacion/planos/escalas','Interpretación de planos','Escalas, acotación y tolerancias dimensionales.','calculadoras','Planos',[
   ['documentacion/planos/escalas','Escalas'],['documentacion/planos/tolerancias','Tolerancias']]]
 ]],
 ['documentacion','documentacion/presupuestos','A2','Mediciones y presupuestos',[
  ['documentacion/presupuestos/materiales','Mediciones y presupuestos','Listado de materiales, cantidades, precios y exportación.','editores','Documentación de proyectos',[['documentacion/presupuestos/materiales','Listado de materiales']]]
 ]],
 ['documentacion','documentacion/esquemas','A3','Esquemas y señales de automatización',[
  ['documentacion/esquemas/io','Documentación de señales','Tabla de entradas y salidas, direcciones y asignación de señales.','editores','Documentación de proyectos',[['documentacion/esquemas/io','Tabla de señales']]],
  ['documentacion/esquemas/simbolos','Biblioteca de simbología industrial','Símbolos eléctricos, de mando y de fluidos; reconocimiento y estudio.','bibliotecas','Simbología',[['documentacion/esquemas/simbolos','Biblioteca de símbolos']]]
 ]]
];
function labSectionHref(lab,part){return part.key===lab.defaultPart?lab.id:lab.id+'~'+part.key}
function buildLabs(){
 for(const s of catalog)s.units=[];
 for(const [sid,uid,code,name,defs] of labDefinitions){
  const s=catalog.find(x=>x.id===sid),u={id:uid,code,name,tools:[]};s.units.push(u);
  for(const [id,title,desc,kind,section,parts] of defs){
   const old=legacyTools.get(id);if(!old)throw Error('Laboratorio desconocido: '+id);
   const t={...old,name:title,desc,kind,section,parts:parts.map(([path,label])=>{const legacy=legacyTools.get(path);if(!legacy)throw Error('Apartado desconocido: '+path);return {key:path.split('/').pop(),path,label,legacy}})};
   t.defaultPart=t.parts.find(p=>p.path===id)?.key||t.parts[0].key;
   t.keywords=t.parts.map(p=>[p.label,p.legacy.name,p.legacy.desc,p.legacy.glyph].join(' ')).join(' ');
   t.render=el=>renderLaboratory(el,t);u.tools.push(t);labById.set(id,t);
   for(const p of t.parts){if(!labAliases.has(p.path))labAliases.set(p.path,labSectionHref(t,p))}
  }
 }
 // The old four-byte map is fully covered by the new S7 memory simulator.
 labAliases.set('ssp/arquitectura/memoria','ssp/ud5/registro');
 for(const [old,target] of [['ssp/analogicas','ssp/ud5'],['ssp/digital','ssp/ud5'],['ssp/secuencias','ssp/laboratorio-plc'],['ssp/programacion','ssp/laboratorio-plc'],['ssp/arquitectura','ssp/laboratorio-plc'],['potencia/control','potencia/motores'],['potencia/senal','potencia/ca']])labUnitAliases.set(old,target);
 for(const id of legacyTools.keys())if(!labAliases.has(id))throw Error('Ruta histórica sin destino: '+id);
}
buildLabs();
let activeLabPart=null;
function resolveLabRoute(raw){
 const target=labAliases.get(raw)||labUnitAliases.get(raw)||raw;
 const [id,key]=target.split('~');
 const lab=labById.get(id);
 if(!lab)return {id:target,part:null,href:target};
 const part=lab.parts.find(p=>p.key===key)||lab.parts.find(p=>p.key===lab.defaultPart);
 return {id:lab.id,part:part.key,href:labSectionHref(lab,part)};
}
function migrateLabList(list,limit=Infinity){return [...new Set(list.map(x=>resolveLabRoute(x).id).filter(x=>labById.has(x)))].slice(0,limit)}
function labSearchText(s,u,t){return normalizeText([s.name,s.short,u.name,t.name,t.desc,t.section,t.glyph,t.keywords].join(' '))}
function labSearchHref(t,query){const words=normalizeText(query.trim()).split(/\s+/).filter(Boolean);if(!words.length)return t.id;const matches=t.parts.filter(p=>words.every(w=>normalizeText([p.label,p.legacy.name,p.legacy.desc,p.legacy.glyph].join(' ')).includes(w)));return matches.length===1?labSectionHref(t,matches[0]):t.id;}
function renderLaboratory(el,t){
 const part=t.parts.find(p=>p.key===activeLabPart)||t.parts.find(p=>p.key===t.defaultPart);
 const count=t.parts.length,idx=t.parts.indexOf(part);
 const header=count>1?'<section class="lab-navigation" aria-label="Apartados del laboratorio"><div class="lab-navigation-head"><div><span class="lab-kicker">LABORATORIO ESPECIALIZADO</span><h2>Explora los apartados</h2></div><span class="lab-count">'+count+' apartados</span></div><nav class="lab-tabs" aria-label="Selecciona un apartado">'+t.parts.map((p,i)=>'<a class="lab-tab '+(p===part?'active':'')+'" href="#'+labSectionHref(t,p)+'" '+(p===part?'aria-current="page"':'')+'><span class="lab-tab-index">'+String(i+1).padStart(2,'0')+'</span><span>'+p.label+'</span></a>').join('')+'</nav><div class="lab-part-intro"><div><span class="lab-kicker">APARTADO '+(idx+1)+' DE '+count+'</span><h3>'+part.label+'</h3><p>'+part.legacy.desc+'</p></div></div></section>':'';
 const cross=t.id==='potencia/motores/motor'?'<p class="lab-crosslink"><a class="textlink" href="#potencia/motores/estrella-triangulo">Simular arranque estrella-triángulo →</a></p>':'';
 el.innerHTML=header+cross+'<div class="lab-content" id="lab-content"></div>';
 const host=el.querySelector('#lab-content');
 // Unmounting on a section change releases timers that check isConnected and avoids duplicate DOM IDs.
 part.legacy.render(host);
}

const main=document.querySelector('#main'), nav=document.querySelector('#nav');
const subject=catalog[0], unit=subject.units[0], tools=unit.tools;
const route=()=>resolveLabRoute(decodeURIComponent(location.hash.slice(1)||'inicio')).id;
const link=(id,label,cls='')=>`<a class="${cls}" href="#${id}">${label}</a>`;
// v0.5 — navegación y biblioteca; las rutas de los simuladores permanecen intactas.
const icons={home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',library:'<rect x="3" y="4" width="7" height="16" rx="1"/><rect x="14" y="4" width="7" height="16" rx="1"/>',ssp:'<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 1v4m6-4v4M9 19v4m6-4v4M1 9h4m-4 6h4m14-6h4m-4 6h4M9 9h6v6H9z"/>',potencia:'<path d="m13 2-9 12h7l-1 8 10-12h-8z"/>',documentacion:'<path d="M14 2H5v20h14V7zM14 2v5h5M8 11h8m-8 4h8m-8 4h5"/>',senh:'<path d="M4 5h16M4 19h16M7 5v14m10-14v14M3 9h8m2 6h8"/><circle cx="7" cy="12" r="3"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',arrow:'<path d="m9 6 6 6-6 6"/>',star:'<path d="m12 3 2.8 5.7 6.3.9-4.5 4.4 1.1 6.2-5.7-3-5.7 3 1.1-6.2-4.5-4.4 6.3-.9z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m15 6-6 6 6 6M9 12h12"/>',share:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>'};
const ico=(name)=>hasSubjectArtwork(name)?editorialSubject(name):`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.library}</svg>`;
const moduleInfo={ssp:['Lógica digital, PLC y secuencias','17'],potencia:['Corriente alterna, máquinas, accionamientos y regulación','13'],documentacion:['Planos, simbología y documentación de proyectos','4'],senh:['Electricidad, automatismos y sistemas de fluidos','4']};
const allEntries=()=>catalog.flatMap(s=>s.units.flatMap(u=>u.tools.map(t=>({s,u,t}))));
const countTools=s=>s.units.reduce((n,u)=>n+u.tools.length,0);
const normalizeText=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function loadList(k){try{const a=JSON.parse(localStorage.getItem('arilab.'+k)||'[]');return Array.isArray(a)?a.filter(x=>typeof x==='string'):[]}catch{return []}}
let favorites=migrateLabList(loadList('favorites')),recent=migrateLabList(loadList('recent'),6), libraryQuery='',libraryModule='all',libraryView='all';
function saveList(k,a){try{localStorage.setItem('arilab.'+k,JSON.stringify(a))}catch{}}
saveList('favorites',favorites);saveList('recent',recent);
function recordRecent(id){recent=[id,...recent.filter(x=>x!==id)].slice(0,6);saveList('recent',recent)}
function favoriteButton(t){const on=favorites.includes(t.id);return `<button class="favbutton ${on?'saved':''}" type="button" data-favorite="${t.id}" aria-pressed="${on}" aria-label="${on?'Quitar de favoritos':'Añadir a favoritos'}: ${t.name}" title="${on?'Quitar de favoritos':'Añadir a favoritos'}">${ico('star')}</button>`}
function toggleFavorite(id){if(!allEntries().some(e=>e.t.id===id))return;const on=favorites.includes(id);favorites=on?favorites.filter(x=>x!==id):[...favorites,id];saveList('favorites',favorites);document.querySelectorAll('[data-favorite]').forEach(b=>{if(b.dataset.favorite===id){b.classList.toggle('saved',!on);b.setAttribute('aria-pressed',String(!on));const t=allEntries().find(e=>e.t.id===id).t;b.setAttribute('aria-label',`${on?'Añadir a favoritos':'Quitar de favoritos'}: ${t.name}`);b.title=on?'Añadir a favoritos':'Quitar de favoritos'}});toast(on?'Eliminado de favoritos':'Añadido a favoritos');if(route()==='favoritos')renderLibraryResults()}
main.addEventListener('click',e=>{const b=e.target.closest('[data-favorite]');if(b)toggleFavorite(b.dataset.favorite)});
const navLink=(id,label,r,icon,extra='')=>`<a href="#${id}" class="navlink ${extra} ${r===id?'active':''}" ${r===id?'aria-current="page"':''}>${icon?ico(icon):''}<span>${label}</span></a>`;
// v0.10 — portal educativo; clasificación editorial, sin cambiar las rutas ni los motores.
const kinds={simuladores:['Simuladores','Experimenta con modelos eléctricos y de automatización.','activity'],formularios:['Formularios','Consulta fórmulas, leyes y ejemplos.','book'],editores:['Editores','Construye circuitos, programas y documentación.','edit'],ejercicios:['Ejercicios','Practica y comprueba tus respuestas.','check'],calculadoras:['Calculadoras','Resuelve problemas técnicos con valores propios.','calc'],bibliotecas:['Bibliotecas','Consulta símbolos y referencias técnicas.','library']};
Object.assign(icons,{activity:'<path d="M2 12h4l3-8 5 16 3-8h5"/>',book:'<path d="M12 5v16M3 4h5a4 4 0 0 1 4 3 4 4 0 0 1 4-3h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3z"/>',edit:'<path d="M4 20h4L21 7l-4-4L4 16zM14 6l4 4"/>',check:'<rect x="4" y="4" width="16" height="17" rx="2"/><path d="m8 13 3 3 5-6M9 2h6"/>',calc:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h2m4 0h2m-8 4h2m4 0h2m-8 4h2m4 0h2"/>',moon:'<path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>'});
const kindOf=t=>{if(t.kind)return t.kind;const id=t.id.split('/').pop();if(id==='formulario')return 'formularios';if(id==='ejercicios')return 'ejercicios';if(id==='simbolos')return 'bibliotecas';if(/editor/i.test(t.name)||['materiales','io','proyectos','combinacion'].includes(id))return 'editores';if(['numeracion','signo','bcd','gray','ascii','escalado','potencias','motor','escalas','tolerancias','ohm','cilindro','hidraulica','caida-tension','complejos','compensacion','transformador','matematicas','bits','comparacion'].includes(id)||/calculadora/i.test(t.name))return 'calculadoras';return 'simuladores'};
let libraryKind='all';
const art=(id)=>{if(id==='robot')return editorialHero();if(hasSubjectArtwork(id))return editorialSubject(id);const bodies={ssp:'<rect x="79" y="28" width="202" height="124" rx="10"/><rect x="92" y="42" width="79" height="88" rx="4"/><rect x="182" y="42" width="86" height="88" rx="4"/><path d="M105 55h51m-51 12h51m-51 12h33M195 55h60m-60 12h60m-60 12h60m-60 12h60m-60 12h60"/><path d="M103 152v13m24-13v13m24-13v13m24-13v13m24-13v13m24-13v13m24-13v13M79 65H38v-30H15M281 110h37v35h27"/><circle cx="111" cy="113" r="4"/><circle cx="127" cy="113" r="4"/>',potencia:'<path d="M20 85h320M180 15v140" opacity=".4"/><path d="M20 85C45 10 75 10 100 85S155 160 180 85 235 10 260 85 315 160 340 85" stroke-width="3"/><path d="M20 120C45 120 70 30 100 30S155 120 180 120 235 30 260 30 315 120 340 120" opacity=".7" stroke-dasharray="5 5"/><path d="M260 146h60v-35z"/><circle cx="180" cy="85" r="4"/>',documentacion:'<path d="M65 15h185l35 35v115H65zM250 15v35h35M80 145h190M220 145v20"/><path d="M100 48h95v62h-95zM111 62h72m-72 12h72m-72 12h42M90 118h115m-115-4v8m115-8v8M220 67l26 26-26 26-26-26zM220 67v52m-26-26h52"/><path d="M47 48v62m-5-62h10m-10 62h10"/>',senh:'<rect x="45" y="20" width="200" height="63"/><path d="M180 20v63m0-31h130v12H180M68 83v30h72v14M223 83v30h-23v14"/><rect x="112" y="127" width="56" height="42"/><rect x="168" y="127" width="56" height="42"/><path d="M128 162v-28l-5 8m5-8 5 8M157 135l-17 26h8m-8 0v-8M180 134l28 28m-7 0h7v-7M204 134l-22 28m0-7v7h7M140 169v9m56-9v9m-28-9v9"/>',robot:'<path d="M55 158h165M90 158v-14h102v14M117 144l15-26h30l20 26M139 118 105 53l20-13 48 78M112 42l84-30 15 23-86 30M203 20l58 57-16 15-54-59"/><circle cx="149" cy="119" r="17" fill="#183b50"/><circle cx="116" cy="53" r="15" fill="#183b50"/><circle cx="202" cy="25" r="14" fill="#183b50"/><circle cx="253" cy="85" r="10" fill="#183b50"/><path d="M253 95v15m-17 18v-18h34v18M27 27h47v28H27zM33 47v-12h8v9h9v-9h9v12h9M75 41h20M270 89h51V60h20"/><path d="M285 28h55v25h-55zM291 42h6l6-8 7 12 8-10 8 6h8"/>'};return `<svg viewBox="0 0 360 180" aria-hidden="true" fill="none"><defs><pattern id="grid-${id}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="currentColor" stroke-opacity=".12"/></pattern></defs><rect width="360" height="180" fill="url(#grid-${id})"/><g stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${bodies[id]||bodies.ssp}</g></svg>`};
const sectionHeading=(k,title,desc,more='')=>`<div class="portal-sectionhead"><div><p class="eyebrow">${k}</p><h2>${title}</h2>${desc?`<p>${desc}</p>`:''}</div>${more}</div>`;
function renderNav(r){
 const active=r==='asignaturas'||catalog.some(s=>r===s.id||r.startsWith(s.id+'/'))?'asignaturas':r==='consulta'||r==='formularios'||r==='bibliotecas'?'consulta':['simuladores','editores','ejercicios','calculadoras','favoritos'].includes(r)?'biblioteca':r;
 const links=[['inicio','Inicio'],['asignaturas','Asignaturas'],['biblioteca','Herramientas'],['consulta','Biblioteca'],['acerca','Acerca de']];
 document.querySelector('#topnav').innerHTML=links.map(([id,n])=>navLink(id,n,active)).join('');
 nav.innerHTML=links.map(([id,n])=>navLink(id,n,active)).join('')+navLink('favoritos','Favoritos',r,'star')+`<div class="navsection"><p class="navlabel">ASIGNATURAS</p>${catalog.map(s=>navLink(s.id,s.name,r,s.id)).join('')}</div>`;
}
function tile(t,s,target=t.id){return `<article class="resourcecard" data-module="${s.id}"><a class="resource-main" href="#${target}"><div class="resource-icon" aria-hidden="true">${resourceIllustration(t,s)}</div><div class="resource-copy"><span class="portal-type">${kinds[kindOf(t)][0]} · ${s.short}${t.parts?.length>1?' · '+t.parts.length+' apartados':''}</span><h3>${t.name}</h3><p>${t.desc}</p><span class="resource-meta">${t.section}</span></div>${ico('arrow')}</a>${favoriteButton(t)}</article>`}
function featuredTile(t,s){const key=t.id.split('/').pop();const sketches={circuitos:'<path d="M18 90h324M18 90C45 15 72 15 99 90S153 165 180 90 234 15 261 90 315 165 342 90" stroke-width="3"/><path d="M18 125C45 125 72 40 99 40S153 125 180 125 234 40 261 40 315 125 342 125" stroke-dasharray="5 5"/><path d="M180 15v150" opacity=".4"/>',karnaugh:'<rect x="90" y="25" width="180" height="132" rx="4"/><path d="M135 25v132m45-132v132m45-132v132M90 58h180m-180 33h180m-180 33h180"/><rect x="92" y="27" width="86" height="62" rx="11" fill="currentColor" fill-opacity=".15" stroke-width="3"/><g fill="currentColor" stroke="none" text-anchor="middle" font-size="15" font-family="monospace"><text x="112" y="47">1</text><text x="157" y="47">1</text><text x="112" y="80">1</text><text x="157" y="80">1</text><text x="202" y="47">0</text><text x="247" y="47">0</text><text x="202" y="80">0</text><text x="247" y="80">0</text><text x="112" y="113">0</text><text x="157" y="113">0</text><text x="202" y="113">0</text><text x="247" y="113">0</text><text x="112" y="146">0</text><text x="157" y="146">0</text><text x="202" y="146">0</text><text x="247" y="146">0</text></g>', 'kop-avanzado':'<path d="M24 18v144m312-144v144M24 64h65m20 0h55m20 0h70m37 0h45M89 46v36m20-36v36m55-36v36m20-36v36m-24 2 28-40M256 47q-17 17 0 34m35-34q17 17 0 34M61 64v65h28m20 0h30V64m-50 47v36m20-36v36"/>',pid:'<path d="M22 20v140h318M22 55h318" stroke-dasharray="5 5"/><path d="M22 160C60 160 58 34 113 40S162 75 192 55 236 55 340 55" stroke-width="3"/>'};return `<article class="featured-card" data-module="${s.id}"><a href="#${t.id}" class="featured-link"><div class="featured-art">${resourceIllustration(t,s)}</div><div class="featured-copy"><span class="portal-type">${s.short} · ${kinds[kindOf(t)][0]}${t.parts?.length>1?' · '+t.parts.length+' apartados':''}</span><h3>${t.name}</h3><p>${t.desc}</p><span class="featured-open">Abrir recurso ${ico('arrow')}</span></div></a>${favoriteButton(t)}</article>`}
function moduleCard(s){
 return `<a class="modulecard portal-module" data-module="${s.id}" href="#${s.id}"><div class="module-art">${editorialSubject(s.id)}<span>${s.short}</span></div><div class="module-body"><h3>${s.name}</h3><p>${moduleInfo[s.id][0]}</p><div class="modulecount"><strong>${countTools(s)} recursos</strong><span>${s.units.length} bloques ${ico('arrow')}</span></div></div></a>`;
}
function home(){
 document.title='Automatika · Portal educativo';
 const entries=allEntries();main.classList.add('home-page');
 const featured=['potencia/ca/circuitos','ssp/ud5/karnaugh','ssp/laboratorio-plc/kop-avanzado','potencia/control/pid'];
 const plc=['ssp/laboratorio-plc/grafcet-avanzado','ssp/laboratorio-plc/fbd','ssp/laboratorio-plc/modbus','ssp/laboratorio-plc/gemma'];
 const selected=ids=>ids.map(id=>entries.find(e=>e.t.id===id)).filter(Boolean);
 main.innerHTML=`<section class="portal-hero editorial-hero"><div class="hero-copy"><p class="eyebrow">TU LABORATORIO VIRTUAL DE INGENIERÍA</p><h1>Aprende<br>automatización <em>industrial.</em></h1><p>Experimenta con simuladores, editores y recursos interactivos diseñados para el Grado Superior de Automatización y Robótica Industrial.</p><div class="hero-actions">${link('biblioteca','Explorar herramientas','btn hero-primary')}${link('asignaturas','Ver asignaturas','btn hero-secondary')}</div><form class="homesearch" id="homesearch" role="search"><span>${ico('search')}</span><input id="homequery" type="search" autocomplete="off" aria-label="Buscar herramientas" placeholder="Busca: Karnaugh, PID, neumática…"><button type="submit" class="btn">Buscar</button></form><div id="home-suggestions" class="home-suggestions" hidden aria-label="Resultados de búsqueda"></div><div class="hero-metrics"><span><b>${entries.length}</b> recursos</span><span><b>${catalog.length}</b> asignaturas</span><span>Acceso libre</span></div></div><div class="hero-visual"><img class="hero-cover" src="portada-industrial-hd.webp" width="2048" height="1536" alt="Ilustración industrial: robot, cinta transportadora, PLC, HMI, motor, variador y cilindro neumático" fetchpriority="high"></div></section>
 <section class="home-subjects">${sectionHeading('EXPLORA POR ASIGNATURAS','¿Qué quieres aprender hoy?','Elige un módulo y sigue su itinerario de aprendizaje.',link('asignaturas','Todas las asignaturas →','textlink'))}<div class="modulegrid">${catalog.map(moduleCard).join('')}</div></section>
 <section class="portal-section">${sectionHeading('','Laboratorios destacados','Experimenta con los conceptos más importantes.',link('simuladores','Todos los simuladores →','textlink'))}<div class="featured-grid">${selected(featured).map(e=>featuredTile(e.t,e.s)).join('')}</div></section>
 <section class="portal-section">${sectionHeading('','Laboratorio de PLC','Edita programas y experimenta con la automatización.',link('ssp/laboratorio-plc','Ver laboratorio →','textlink'))}<div class="resourcegrid">${selected(plc).map(e=>tile(e.t,e.s)).join('')}</div></section>
 <section class="portal-section">${sectionHeading('','Herramientas a tu medida','Elige el tipo de recurso que necesitas.')}<div class="kindgrid">${Object.entries(kinds).map(([id,[label,desc,icon]])=>`<a class="kindcard" href="#${id}"><span class="kindicon">${ico(icon)}</span><div><h3>${label}</h3><p>${desc}</p><small>${entries.filter(e=>kindOf(e.t)===id).length} recursos</small></div>${ico('arrow')}</a>`).join('')}</div></section>
 ${recent.length?`<section class="portal-section">${sectionHeading('','Vistos recientemente','Retoma una herramienta que hayas utilizado.',link('favoritos','Mis favoritos →','textlink'))}<div class="resourcegrid">${selected(recent.slice(0,4)).map(e=>tile(e.t,e.s)).join('')}</div></section>`:''}
 <section class="portal-section home-about"><div><p class="eyebrow">UN PROYECTO EDUCATIVO</p><h2>De la teoría a la práctica.</h2><p>Automatika es una iniciativa de Eduardo Márquez Font, profesor de FP e ingeniero electrónico industrial. Las herramientas son modelos didácticos en fase de revisión.</p>${link('acerca','Conoce el proyecto →','textlink')}</div><div class="about-version"><span>Versión actual</span><strong>v0.13.10</strong><a href="https://github.com/edumarfon/automatika/commits/main/" target="_blank" rel="noopener noreferrer">Historial de actualizaciones ↗</a></div></section>`;
 const input=document.querySelector('#homequery'),suggestions=document.querySelector('#home-suggestions');
 input.oninput=()=>{
  const words=normalizeText(input.value.trim()).split(/\s+/).filter(Boolean);
  if(!words.length){suggestions.hidden=true;suggestions.innerHTML='';return}
  const matches=entries.filter(({s,t,u})=>words.every(w=>labSearchText(s,u,t).includes(w)));
  suggestions.innerHTML=`<div class="suggestion-count">${matches.length} coincidencias</div>${matches.slice(0,5).map(({s,t})=>`<a href="#${labSearchHref(t,input.value)}">${resourceIllustration(t,s)}<span><strong>${t.name}</strong><small>${s.short}</small></span>${ico('arrow')}</a>`).join('')}${matches.length?'<button type="button" class="textlink" id="showmatches">Ver todos los resultados →</button>':'<p class="small">Prueba con otro concepto o asignatura.</p>'}`;
  suggestions.hidden=false;
  const more=document.querySelector('#showmatches');if(more)more.onclick=()=>document.querySelector('#homesearch').requestSubmit();
 };
 input.onkeydown=e=>{if(e.key==='Escape')suggestions.hidden=true};
 document.querySelector('#homesearch').onsubmit=e=>{e.preventDefault();libraryQuery=input.value;libraryModule='all';libraryKind='all';location.hash='biblioteca'};
}
function consultationPage(){
 document.title='Biblioteca · Automatika';
 const entries=allEntries();
 main.innerHTML=`<div class="crumb">${link('inicio','Inicio')} / Biblioteca</div><p class="eyebrow">MATERIAL DE CONSULTA</p><h1>Biblioteca técnica</h1><p class="lead">Formularios, leyes y simbología para acompañar tus prácticas.</p>${['formularios','bibliotecas'].map(k=>`<section class="portal-section">${sectionHeading('',kinds[k][0],kinds[k][1],link(k,'Ver todos →','textlink'))}<div class="resourcegrid">${entries.filter(e=>kindOf(e.t)===k).map(({s,t})=>tile(t,s)).join('')}</div></section>`).join('')}<div class="footlinks">${link('biblioteca','Ver todas las herramientas →','textlink')}</div>`;
}
function aboutPage(){
 document.title='Acerca de · Automatika';
 main.innerHTML=`<div class="crumb">${link('inicio','Inicio')} / Acerca de</div><p class="eyebrow">PROYECTO EDUCATIVO</p><h1>Acerca de Automatika</h1><p class="lead">Un laboratorio virtual para aprender automatización, robótica e ingeniería industrial mediante la experimentación.</p><section class="panel about-panel"><h2>El proyecto</h2><p>Automatika ha sido creada por Eduardo Márquez Font, profesor de Formación Profesional e ingeniero electrónico industrial, para facilitar la comprensión de los conceptos del Grado Superior en Automatización y Robótica Industrial.</p><p>Los simuladores son modelos didácticos y se encuentran en fase de revisión individual. No sustituyen la documentación de fabricantes ni los procedimientos de seguridad.</p><h2>Desarrollo y actualizaciones</h2><p>La plataforma es de acceso libre, sin registro. Los favoritos y el historial se almacenan localmente en el navegador.</p><div class="hero-actions"><a class="btn" href="https://github.com/edumarfon/automatika/commits/main/" target="_blank" rel="noopener noreferrer">Ver historial</a><a class="btn secondary" href="https://github.com/edumarfon/automatika/issues/new" target="_blank" rel="noopener noreferrer">Comunicar un error</a></div></section>`;
}
function subjectsPage(){document.title='Asignaturas · Automatika';main.innerHTML=`<div class="crumb">${link('inicio','Inicio')} / Asignaturas</div><p class="eyebrow">ÁREAS DE APRENDIZAJE</p><h1>Asignaturas</h1><p class="lead">Explora los cuatro módulos y sus bloques temáticos. Cada recurso tiene su propio enlace directo.</p><div class="modulegrid subjects-grid">${catalog.map(moduleCard).join('')}</div>`}
function subjectPage(s){document.title=s.name+' · Automatika';main.innerHTML=`<div class="crumb">${link('inicio','Inicio')} / ${link('asignaturas','Asignaturas')} / ${s.short}</div><header class="portal-subhero" data-module="${s.id}"><div><p class="eyebrow">${s.short} · ASIGNATURA</p><h1>${s.name}</h1><p>${moduleInfo[s.id][0]}</p><strong>${countTools(s)} recursos · ${s.units.length} bloques</strong></div><div class="subart">${art(s.id)}</div></header>${sectionHeading('ITINERARIO','Bloques temáticos','Selecciona un bloque para consultar sus recursos. La numeración oficial solo se muestra cuando está definida.')}<div class="blocklist">${s.units.map((u,i)=>`<a class="blockcard" data-module="${s.id}" href="#${u.id}"><span class="blocknumber">${String(i+1).padStart(2,'0')}</span><div><p class="portal-type">${u.id==='ssp/ud5'?'UNIDAD DIDÁCTICA 5':'BLOQUE TEMÁTICO'}</p><h3>${u.name}</h3><p>${[...new Set(u.tools.map(t=>t.section))].slice(0,3).join(' · ')}</p></div><span class="blockcount">${u.tools.length} recursos</span>${ico('arrow')}</a>`).join('')}</div>`}
function unitPage(s,u){document.title=u.name+' · Automatika';main.innerHTML=`<div class="crumb">${link('inicio','Inicio')} / ${link('asignaturas','Asignaturas')} / ${link(s.id,s.short)} / ${u.id==='ssp/ud5'?'UD5':'Bloque temático'}</div><header class="modulehero" data-module="${s.id}"><span class="moduleicon">${ico(s.id)}</span><div><p class="eyebrow">${s.short} · ${u.id==='ssp/ud5'?'UD5':'BLOQUE TEMÁTICO'}</p><h1>${u.name}</h1><p>${u.tools.length} recursos didácticos</p></div></header>${unitBlock(s,u,false)}<div class="footlinks">${link(s.id,'← Volver a la asignatura')}</div>`}

const menu=document.querySelector('#menutoggle'), sidebar=document.querySelector('#sidebar'), overlay=document.querySelector('#navoverlay');
function setMenu(open){document.body.classList.toggle('menu-open',open);menu.setAttribute('aria-expanded',String(open));menu.innerHTML=ico(open?'close':'menu');menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');overlay.hidden=!open;sidebar.classList.toggle('mobile-open',open)}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true');overlay.onclick=()=>setMenu(false);document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
function navigate(){let r;try{const raw=decodeURIComponent(location.hash.slice(1)||'inicio'),resolved=resolveLabRoute(raw);r=resolved.id;activeLabPart=resolved.part;if(raw!==resolved.href&&typeof history!=='undefined')history.replaceState(null,'','#'+resolved.href)}catch{r='inicio';activeLabPart=null};setMenu(false);renderNav(r);main.className='page';if(r==='inicio'){home()}else if(r==='consulta'){consultationPage()}else if(r==='acerca'){aboutPage()}else if(r==='asignaturas'){subjectsPage()}else if(r==='biblioteca'||r==='favoritos'||Object.hasOwn(kinds,r)){libraryKind=Object.hasOwn(kinds,r)?r:'all';libraryView=r==='favoritos'?'favorites':'all';if(Object.hasOwn(kinds,r)){libraryQuery='';libraryModule='all'}if(r==='favoritos'){libraryQuery='';libraryModule='all'}libraryPage()}else{let found=false;for(const s of catalog){if(r===s.id){subjectPage(s);found=true;break}for(const u of s.units){if(r===u.id){unitPage(s,u);found=true;break}const t=u.tools.find(t=>t.id===r);if(t){recordRecent(t.id);toolPage(s,u,t);found=true;break}}if(found)break}if(!found){main.innerHTML=`<h1>Recurso no encontrado</h1><p>El enlace no corresponde a una herramienta de esta versión.</p>${link('inicio','Volver al inicio','btn')}`;document.title='Recurso no encontrado · Automatika'}}window.scrollTo(0,0)}
function groupTools(u){return [{name:'',tools:u.tools}]}
function unitBlock(s,u,heading=true){return `<section class="unitblock" data-module="${s.id}">${heading?`<div class="unitheading"><div><span class="unit-kicker">${u.id==='ssp/ud5'?'UNIDAD DIDÁCTICA 5':'BLOQUE TEMÁTICO'}</span><h2><a href="#${u.id}">${u.name}</a></h2></div><span class="small">${u.tools.length} recursos</span></div>`:''}${groupTools(u).map(g=>`<div class="topicgroup">${g.name?`<h3 class="topic-title">${g.name}</h3>`:''}<div class="resourcegrid">${g.tools.map(t=>tile(t,s)).join('')}</div></div>`).join('')}</section>`}
function libraryPage(){document.title=(libraryView==='favorites'?'Favoritos':kinds[libraryKind]?.[0]||'Biblioteca')+' · Automatika';main.innerHTML=`<div class="crumb">${link('inicio','Inicio')} / ${libraryView==='favorites'?'Favoritos':kinds[libraryKind]?.[0]||'Biblioteca'}</div><p class="eyebrow">RECURSOS DIDÁCTICOS</p><h1>${libraryView==='favorites'?'Mis favoritos':kinds[libraryKind]?.[0]||'Biblioteca de recursos'}</h1><p class="lead">${libraryView==='favorites'?'Accede a las herramientas que has marcado con una estrella. Se guardan en este navegador.':kinds[libraryKind]?.[1]||'Busca por concepto, nombre o asignatura y encuentra el recurso que necesitas.'}</p><div class="librarycontrols"><div class="searchfield"><span>${ico('search')}</span><input id="searchtools" type="search" aria-label="Buscar herramientas" placeholder="Buscar por nombre o concepto…"></div><select id="modulefilter" aria-label="Filtrar por asignatura"><option value="all">Todas las asignaturas</option>${catalog.map(s=>`<option value="${s.id}">${s.name}</option>`).join('')}</select><select id="kindfilter" aria-label="Filtrar por tipo"><option value="all">Todos los tipos</option>${Object.entries(kinds).map(([id,k])=>`<option value="${id}">${k[0]}</option>`).join('')}</select><button class="btn secondary" id="resetfilters">Limpiar</button></div><div class="sectiontitle"><h2 id="resultcount" role="status" aria-live="polite"></h2></div><div id="alltools"></div>`;const input=document.querySelector('#searchtools'),select=document.querySelector('#modulefilter');const kindSelect=document.querySelector('#kindfilter');kindSelect.value=libraryKind;kindSelect.onchange=()=>{libraryKind=kindSelect.value;renderLibraryResults()};input.value=libraryQuery;select.value=libraryModule;input.oninput=()=>{libraryQuery=input.value;renderLibraryResults()};select.onchange=()=>{libraryModule=select.value;renderLibraryResults()};document.querySelector('#resetfilters').onclick=()=>{input.value=libraryQuery='';select.value=libraryModule='all';kindSelect.value=libraryKind='all';renderLibraryResults();input.focus()};renderLibraryResults()}
function renderLibraryResults(){const words=normalizeText(libraryQuery.trim()).split(/\s+/).filter(Boolean);const entries=allEntries().filter(({s,u,t})=>(libraryModule==='all'||s.id===libraryModule)&&(libraryKind==='all'||kindOf(t)===libraryKind)&&(libraryView!=='favorites'||favorites.includes(t.id))&&words.every(w=>labSearchText(s,u,t).includes(w)));document.querySelector('#resultcount').textContent=`${entries.length} ${entries.length===1?'recurso':'recursos'}`;document.querySelector('#alltools').innerHTML=entries.length?catalog.map(s=>{const ts=entries.filter(e=>e.s.id===s.id);return ts.length?`<section class="librarygroup" data-module="${s.id}"><div class="libraryheading"><span class="moduleicon">${ico(s.id)}</span><h3>${s.name}</h3><span class="small">${ts.length}</span></div><div class="resourcegrid">${ts.map(e=>tile(e.t,s,labSearchHref(e.t,libraryQuery))).join('')}</div></section>`:''}).join(''):`<div class="empty-state">${ico(libraryView==='favorites'?'star':'search')}<h3>${libraryView==='favorites'&&!favorites.length?'Todavía no tienes favoritos':'No se han encontrado herramientas'}</h3><p>${libraryView==='favorites'&&!favorites.length?'Marca una estrella junto a cualquier herramienta para guardarla.':'Prueba otra palabra o elimina los filtros.'}</p><a class="textlink" href="#biblioteca">Explorar biblioteca</a></div>`}
function toolPage(s,u,t){document.title=t.name+' · Automatika';main.classList.add('tool-page');const ordered=groupTools(u).flatMap(g=>g.tools),index=ordered.indexOf(t),prev=ordered[index-1],next=ordered[index+1];main.innerHTML=`<div class="crumb">${link('inicio','Inicio')} / ${link(s.id,s.short)} / ${link(u.id,u.id==='ssp/ud5'?'UD5':u.name)}</div><header class="toolhead" data-module="${s.id}"><div class="toolhead-title"><div><span class="tool-tag">${s.short} · ${t.section}</span><h1>${t.name}</h1><p class="lead">${t.desc}</p></div><div class="tool-actions">${favoriteButton(t)}<button class="btn secondary" id="share">${ico('share')} <span>Copiar enlace</span></button></div></div></header><div class="tool-localnav"><button type="button" class="localtab" data-scroll="tool">${ico(kinds[kindOf(t)][2])} ${kindOf(t)==='simuladores'?'Simulador':'Recurso interactivo'}</button><button type="button" class="localtab" data-scroll="related">${ico('book')} Recursos relacionados</button></div><div id="tool"></div><section id="related" class="related-section">${sectionHeading('SIGUE APRENDIENDO','Recursos relacionados','Continúa explorando el bloque.')}<div class="resourcegrid">${[...u.tools.filter(x=>x!==t&&['formulario','ejercicios'].includes(x.id.split('/').pop())),...ordered.filter(x=>x!==t&&! ['formulario','ejercicios'].includes(x.id.split('/').pop()))].slice(0,3).map(x=>tile(x,s)).join('')||`<p>${link(s.id,'Ver más recursos de la asignatura','textlink')}</p>`}</div></section><div class="tool-navigation">${prev?`<a href="#${prev.id}">${ico('back')}<span><small>Anterior</small>${prev.name}</span></a>`:`<a href="#${u.id}">${ico('back')}<span><small>Volver a</small>${u.name}</span></a>`}${next?`<a href="#${next.id}"><span><small>Siguiente</small>${next.name}</span>${ico('arrow')}</a>`:`<a href="#${u.id}"><span><small>Ver todas</small>Herramientas del bloque</span>${ico('arrow')}</a>`}</div>`;document.querySelector('#share').onclick=()=>copy(location.href);t.render(document.querySelector('#tool'));const toolsNav=main.querySelector('.tool-localnav');const feedback=document.createElement('a');feedback.className='localtab feedback-link';feedback.href='https://github.com/edumarfon/automatika/issues/new?title='+encodeURIComponent('Revisión: '+t.name)+'&body='+encodeURIComponent('Herramienta: '+t.id+'\n\nResultado esperado:\n\nResultado obtenido:\n');feedback.target='_blank';feedback.rel='noopener noreferrer';feedback.textContent='Comunicar error';toolsNav.append(feedback);if(document.fullscreenEnabled&&document.querySelector('#tool').requestFullscreen){const full=document.createElement('button');full.type='button';full.className='localtab';full.textContent='Pantalla completa';full.onclick=()=>document.querySelector('#tool').requestFullscreen().catch(()=>toast('No se pudo activar la pantalla completa'));toolsNav.append(full)}main.querySelectorAll('[data-scroll]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.scroll)?.scrollIntoView({behavior:'smooth',block:'start'}))}
let toastTimer;function toast(msg){const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2200)}
async function copy(v){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(v)}else{const ta=document.createElement('textarea');ta.value=v;ta.style.position='fixed';ta.style.opacity='0';document.body.append(ta);ta.select();const ok=document.execCommand('copy');ta.remove();if(!ok)throw Error()}toast('Copiado al portapapeles')}catch{toast('No se pudo copiar. Selecciona y copia el texto manualmente.')}}
const BASES=[[10,'Decimal'],[2,'Binario'],[8,'Octal'],[16,'Hexadecimal']];
function format(n,b){return n.toString(b).toUpperCase()}
function results(n){return `<div class="resultgrid">${BASES.map(([b,name])=>`<div class="result"><span>${name} · base ${b}</span><strong>${n===null?'—':format(n,b)}</strong>${n===null?'':`<button class="copy" data-copy="${format(n,b)}">Copiar</button>`}</div>`).join('')}</div>`}
function copies(el){el.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy))}
function bitRows(bits,interactive=false){const n=bits.length;let out='';for(let j=0;j<n;j+=8){out+='<div class="bits">';for(let i=j;i<j+8;i++){const pos=n-1-i, v=bits[i],label=interactive?`E${pos}`:`b${pos}`;out+=`<div class="bitwrap"><small>${label}</small>${interactive?`<span class="led ${v?'on':''}" aria-hidden="true"></span><button class="bit ${v?'on':''}" data-bit="${i}" aria-label="Entrada E${pos}" aria-pressed="${!!v}">${v}</button>`:`<span class="bit ${v?'on':''}">${v}</span>`}<small>${2**pos}</small></div>`}out+='</div>'}return out}
function parseNumeration(raw,base,width=32){
 const s=String(raw).trim();if(!s)return {n:null,error:'Introduce un número.'};
 const prefix=s.match(/^(?:(B|W|DW)#)?(2|8|16)#/i);
 let digits=s;
 if(prefix){if(+prefix[2]!==base)return {n:null,error:'El prefijo no corresponde a esta base.'};digits=s.slice(prefix[0].length);}
 const rx={2:/^[01]+(?:_[01]+)*$/,8:/^[0-7]+(?:_[0-7]+)*$/,10:/^\d+(?:_\d+)*$/,16:/^[0-9a-f]+(?:_[0-9a-f]+)*$/i}[base];
 if(!rx||!rx.test(digits))return {n:null,error:'Dígitos no válidos para la base '+base+'.'};
 const n=parseInt(digits.replace(/_/g,''),base);
 if(!Number.isSafeInteger(n)||n>2**width-1)return {n:null,error:'Fuera de rango: máximo '+(2**width-1)+' ('+width+' bits sin signo).'};
 if(prefix&&prefix[1]){const literalWidth={B:8,W:16,DW:32}[prefix[1].toUpperCase()];if(n>2**literalWidth-1)return {n:null,error:'El valor excede el tamaño del literal '+prefix[1].toUpperCase()+'.'};}
 return {n,error:''};
}
function numerationMethod(n,method,source=10){
 const label=b=>BASES.find(x=>x[0]===b)[1];
 if(method==='pos'){
  const d=format(n,source).split('');const terms=d.map((x,i)=>({x,p:d.length-1-i,v:parseInt(x,source)*source**(d.length-1-i)}));
  return `<h3>${label(source)} → Decimal · valor posicional</h3><div class="tablewrap"><table><thead><tr><th>Dígito</th><th>Peso</th><th>Valor</th></tr></thead><tbody>${terms.map(t=>`<tr><td>${t.x}</td><td>${source}<sup>${t.p}</sup></td><td>${t.v}</td></tr>`).join('')}</tbody></table></div><p class="note mono">${terms.map(t=>t.v).join(' + ')} = ${n}</p>`;
 }
 if(method.startsWith('div')){
  const b=+method.slice(3);let q=n,rows=[];do{rows.push([q,Math.floor(q/b),format(q%b,b)]);q=Math.floor(q/b)}while(q>0);
  return `<h3>Decimal → ${label(b)} · divisiones sucesivas</h3><div class="tablewrap"><table><thead><tr><th>Dividendo</th><th>Cociente ÷ ${b}</th><th>Resto (${label(b)})</th></tr></thead><tbody>${rows.map(r=>`<tr>${r.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="note">Lee los restos de abajo hacia arriba: <strong class="mono">${format(n,b)}</strong>.</p>`;
 }
 const b=method==='group8'||method==='expand8'?8:16,k=b===8?3:4,reverse=method.startsWith('expand');
 const binary=format(n,2),padded=binary.padStart(Math.ceil(binary.length/k)*k,'0'),groups=padded.match(new RegExp('.{'+k+'}','g'));
 const digits=groups.map(g=>format(parseInt(g,2),b));
 return `<h3>${reverse?label(b)+' → Binario':'Binario → '+label(b)} · grupos de ${k} bits</h3><p>${reverse?'Sustituye cada dígito por su grupo binario.':'Agrupa desde la derecha; completa el grupo izquierdo con ceros si es necesario.'}</p><div class="tablewrap"><table><thead><tr><th>${reverse?label(b):'Binario'}</th><th>${reverse?'Binario':label(b)}</th></tr></thead><tbody>${groups.map((g,i)=>`<tr><td class="mono">${reverse?digits[i]:g}</td><td class="mono">${reverse?g:digits[i]}</td></tr>`).join('')}</tbody></table></div><p class="note mono">${reverse?digits.join(' ')+' → '+groups.join(' ')+' = '+binary:groups.join(' ')+' → '+digits.join('')+' (base '+b+')'}</p>`;
}
function converter(el){
 const methodOptions=[['pos','Base de origen → decimal'],['div2','Decimal → binario'],['div8','Decimal → octal'],['div16','Decimal → hexadecimal'],['group16','Binario → hexadecimal'],['group8','Binario → octal'],['expand16','Hexadecimal → binario'],['expand8','Octal → binario']];
 const options=BASES.map(([b,name])=>`<option value="${b}">${name}</option>`).join('');
 el.innerHTML=`<section class="panel"><div class="btnrow"><button class="btn" id="num-calc" aria-pressed="true">Calculadora</button><button class="btn secondary" id="num-practice" aria-pressed="false">Modo práctica</button></div><p class="small">Enteros sin signo de hasta 32 bits. Para complemento a dos, utiliza la herramienta Enteros con signo.</p></section>
 <div id="num-calculator"><div class="toolgrid"><section class="panel"><h2>Conversor simultáneo</h2><p class="small">Edita cualquiera de los cuatro campos. Los otros se actualizan automáticamente.</p><div class="num-inputs">${BASES.map(([b,name])=>`<div class="field"><label for="num-${b}">${name} · base ${b}</label><div class="num-entry"><input id="num-${b}" class="mono" maxlength="80" autocomplete="off" spellcheck="false" aria-describedby="num-error" ${b===16?'autocapitalize="characters"':'inputmode="numeric"'}><button type="button" class="btn secondary" data-num-copy="${b}" aria-label="Copiar ${name}">Copiar</button></div></div>`).join('')}</div><p id="num-error" class="error" role="status"></p><div class="btnrow"><button id="num-example" class="btn secondary">Ejemplo: 178</button><button id="num-clear" class="btn secondary">Limpiar</button></div></section>
 <section class="panel"><h2>Representación binaria interactiva</h2><div class="field"><label for="num-width">Tamaño del registro</label><select id="num-width"><option value="0">Automático</option><option value="8">BYTE · 8 bits</option><option value="16">WORD · 16 bits</option><option value="32">DWORD · 32 bits</option></select></div><p class="small">Pulsa un bit para invertir su estado. b0 es el menos significativo.</p><div id="num-bits"></div><p id="num-weights" class="note mono"></p><div class="btnrow"><button id="num-zero" class="btn secondary">Todo a 0</button><button id="num-ones" class="btn secondary">Todo a 1</button></div></section></div>
 <section class="panel"><h2>Procedimiento de conversión</h2><div class="fieldrow"><div class="field"><label for="num-method">Método</label><select id="num-method">${methodOptions.map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select></div><div class="field"><label for="num-source">Base para valor posicional</label><select id="num-source">${options}</select></div></div><div id="num-procedure"></div></section>
 <section class="panel"><h2>Aplicación a PLC</h2><p class="small">Literales basados IEC/ST y ejemplos de notación tipada STEP 7 clásica. La sintaxis concreta puede variar según el entorno y el lenguaje.</p><div id="num-plc"></div></section></div>
 <section class="panel" id="num-exercise" hidden><h2>Practica la conversión</h2><div class="field"><label for="num-level">Dificultad</label><select id="num-level"><option value="8">Inicial · 8 bits</option><option value="16">Intermedia · 16 bits</option><option value="32">Avanzada · 32 bits</option></select></div><p id="num-question" class="formula"></p><form id="num-answer-form"><div class="field"><label for="num-answer">Tu respuesta</label><input id="num-answer" class="mono" autocomplete="off" spellcheck="false" maxlength="80"></div><div class="btnrow"><button class="btn" type="submit">Comprobar</button><button class="btn secondary" type="button" id="num-reveal">Ver solución</button><button class="btn secondary" type="button" id="num-next">Nuevo ejercicio</button></div></form><p id="num-score" class="small"></p><p id="num-feedback" role="status"></p><div id="num-solution"></div></section>
 <section class="panel"><h2>Tabla de equivalencias</h2><div class="tablewrap"><table><thead><tr>${BASES.map(([b,name])=>`<th>${name}</th>`).join('')}</tr></thead><tbody>${Array.from({length:16},(_,n)=>`<tr>${BASES.map(([b])=>`<td class="mono">${b===2?format(n,b).padStart(4,'0'):format(n,b)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
 const $=id=>el.querySelector('#'+id),width=$('num-width'),method=$('num-method'),source=$('num-source'),fields=Object.fromEntries(BASES.map(([b])=>[b,$('num-'+b)]));let n=178,activeBase=10,currentWidth=8;
 const selectedWidth=()=>+width.value||32;
 const showMethod=()=>{$('num-procedure').innerHTML=n===null?'Introduce un valor válido para ver el procedimiento.':numerationMethod(n,method.value,+source.value)};
 function render(keep=0,focus=null,error=''){
  $('num-error').textContent=error;
  for(const [b] of BASES){if(b!==keep)fields[b].value=n===null?'':format(n,b);fields[b].setAttribute('aria-invalid',String(!!error&&b===keep));}
  el.querySelectorAll('[data-num-copy]').forEach(btn=>{btn.disabled=n===null;btn.onclick=()=>{if(n!==null)copy(format(n,+btn.dataset.numCopy))}});
  if(n===null){$('num-bits').innerHTML='—';$('num-weights').textContent='Sin valor válido.';$('num-plc').innerHTML='Introduce un valor válido.';$('num-ones').disabled=true;$('num-zero').disabled=false;showMethod();return}
  currentWidth=+width.value||(n<=255?8:n<=65535?16:32);
  const bits=format(n,2).padStart(currentWidth,'0').split('').map(Number);
  $('num-bits').innerHTML=Array.from({length:currentWidth/8},(_,j)=>`<div class="small">Byte ${currentWidth/8-1-j} · bits ${currentWidth-1-j*8}–${currentWidth-8-j*8}</div><div class="bits">${bits.slice(j*8,j*8+8).map((v,i)=>{const index=j*8+i,p=currentWidth-1-index;return `<div class="bitwrap"><small>b${p}</small><button class="bit ${v?'on':''}" type="button" data-num-bit="${index}" aria-label="Bit ${p}" aria-pressed="${!!v}">${v}</button><small>${2**p}</small></div>`}).join('')}</div>`).join('');
  el.querySelectorAll('[data-num-bit]').forEach(btn=>btn.onclick=()=>{const i=+btn.dataset.numBit,p=currentWidth-1-i;const next=n+(bits[i]?-1:1)*2**p;n=next;const nextWidth=+width.value||(n<=255?8:n<=65535?16:32);render(0,Math.max(0,nextWidth-1-p))});
  if(focus!==null)el.querySelector('[data-num-bit="'+focus+'"]')?.focus();
  $('num-weights').textContent=(bits.map((v,i)=>v?2**(currentWidth-1-i):null).filter(v=>v!==null).join(' + ')||'0')+' = '+n;
  const typed={8:'B',16:'W',32:'DW'}[currentWidth],hex=format(n,16);
  $('num-plc').innerHTML=`<div class="tablewrap"><table><thead><tr><th>Representación</th><th>Literal</th></tr></thead><tbody>${[['Decimal',format(n,10)],['Binario IEC','2#'+format(n,2)],['Octal IEC','8#'+format(n,8)],['Hexadecimal IEC','16#'+hex],['STEP 7 clásico ('+{8:'BYTE',16:'WORD',32:'DWORD'}[currentWidth]+')',typed+'#16#'+hex.padStart(currentWidth/4,'0')]].map(([l,v])=>`<tr><td>${l}</td><td class="mono">${v}</td></tr>`).join('')}</tbody></table></div>`;
  $('num-ones').disabled=false;showMethod();
 }
 function read(b){activeBase=b;source.value=String(b);const parsed=parseNumeration(fields[b].value,b,selectedWidth());n=parsed.n;render(b,null,parsed.error)}
 for(const [b] of BASES)fields[b].oninput=()=>read(b);
 width.onchange=()=>{if(n!==null&&n>2**selectedWidth()-1){const raw=format(n,activeBase);fields[activeBase].value=raw;read(activeBase)}else if(n===null){read(activeBase)}else render()};
 method.onchange=showMethod;source.onchange=showMethod;
 $('num-example').onclick=()=>{n=178;activeBase=10;source.value='10';render()};
 $('num-clear').onclick=()=>{n=null;activeBase=10;render();fields[10].focus()};
 $('num-zero').onclick=()=>{n=0;render()};
 $('num-ones').onclick=()=>{n=2**currentWidth-1;render()};
 let exercise=null,attempts=0,correct=0;
 function newExercise(){const w=+$('num-level').value,a=BASES[Math.floor(Math.random()*4)][0],other=BASES.filter(([b])=>b!==a),b=other[Math.floor(Math.random()*3)][0],value=Math.floor(Math.random()*2**w);exercise={a,b,value,done:false};$('num-question').textContent='Convierte '+format(value,a)+' (base '+a+') a base '+b+'.';$('num-answer').value='';$('num-feedback').textContent='';$('num-solution').innerHTML='';$('num-score').textContent='Aciertos: '+correct+' / '+attempts+' ejercicios corregidos';}
 function explanation(){const {a,b,value}=exercise;return numerationMethod(value,'pos',a)+(b===10?'':numerationMethod(value,'div'+b,a))}
 function grade(reveal=false){if(!exercise||exercise.done)return;const p=parseNumeration($('num-answer').value,exercise.b,+$('num-level').value);if(!reveal&&p.error){$('num-feedback').textContent=p.error;return}const ok=!reveal&&p.n===exercise.value;attempts++;if(ok)correct++;exercise.done=true;$('num-feedback').textContent=ok?'Correcto.':reveal?'Solución: '+format(exercise.value,exercise.b):'Incorrecto. Resultado correcto: '+format(exercise.value,exercise.b);$('num-solution').innerHTML=explanation();$('num-score').textContent='Aciertos: '+correct+' / '+attempts+' ejercicios corregidos';}
 function mode(practice){$('num-calculator').hidden=practice;$('num-exercise').hidden=!practice;for(const [id,on] of [['num-calc',!practice],['num-practice',practice]]){$(id).className=on?'btn':'btn secondary';$(id).setAttribute('aria-pressed',String(on))}if(practice&&!exercise)newExercise()}
 $('num-calc').onclick=()=>mode(false);$('num-practice').onclick=()=>mode(true);
 $('num-level').onchange=newExercise;$('num-next').onclick=newExercise;$('num-reveal').onclick=()=>grade(true);$('num-answer-form').onsubmit=e=>{e.preventDefault();grade()};
 width.value='0';method.value='div2';source.value='10';$('num-level').value='8';render();
}

/* Revisión 02 — modelo didáctico de direccionamiento absoluto SIMATIC S7.
   La memoria es compartida por dirección, no por variable. Cada área es independiente. */
const s7MemTypes=Object.freeze({
 BOOL:[1,0,1,'Booleano'],BYTE:[8,0,255,'Cadena de bits'],SINT:[8,-128,127,'Entero con signo'],USINT:[8,0,255,'Entero sin signo'],
 WORD:[16,0,65535,'Cadena de bits'],INT:[16,-32768,32767,'Entero con signo'],UINT:[16,0,65535,'Entero sin signo'],
 DWORD:[32,0,4294967295,'Cadena de bits'],DINT:[32,-2147483648,2147483647,'Entero con signo'],UDINT:[32,0,4294967295,'Entero sin signo'],
 REAL:[32,-3.4028234663852886e38,3.4028234663852886e38,'IEEE 754, coma flotante']
});
const s7MemAreas={I:'Entradas · imagen de proceso',Q:'Salidas · imagen de proceso',M:'Marcas',DB1:'DB1 · acceso estándar',DB2:'DB2 · acceso estándar'};
const s7MemHex=(n,width)=>'16#'+Number(n).toString(16).toUpperCase().padStart(width,'0');
function s7MemAddress(t){
 const size=s7MemTypes[t.type][0],db=t.area.startsWith('DB'),prefix=db?'%'+t.area+'.DB':'%'+t.area;
 return prefix+(size===1?(db?'X':'')+t.byte+'.'+t.bit:({8:'B',16:'W',32:'D'}[size])+t.byte);
}
function s7MemRange(t){const size=s7MemTypes[t.type][0],start=t.byte*8+(size===1?t.bit:0);return [start,start+size-1]}
function s7MemOverlap(a,b){const x=s7MemRange(a),y=s7MemRange(b);return a.area===b.area&&x[0]<=y[1]&&y[0]<=x[1]}
function s7MemRead(bytes,t,raw=false){
 const d=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),i=t.byte;
 if(t.type==='BOOL')return (bytes[i]>>t.bit)&1;
 const get=raw?{8:'getUint8',16:'getUint16',32:'getUint32'}[s7MemTypes[t.type][0]]:({SINT:'getInt8',INT:'getInt16',DINT:'getInt32',REAL:'getFloat32'}[t.type]||{8:'getUint8',16:'getUint16',32:'getUint32'}[s7MemTypes[t.type][0]]);
 return d[get](i,false);
}
function s7MemWrite(bytes,t,n,raw=false){
 const [size,lo,hi]=s7MemTypes[t.type],min=raw?0:lo,max=raw?2**size-1:hi;
 if(!Number.isFinite(n)||n<min||n>max||((raw||t.type!=='REAL')&&!Number.isInteger(n)))throw Error('Valor no válido. Rango: '+min+' a '+max+'.');
 if(size===1){const mask=1<<t.bit;bytes[t.byte]=n?bytes[t.byte]|mask:bytes[t.byte]&~mask;return}
 const set=raw?{8:'setUint8',16:'setUint16',32:'setUint32'}[size]:({SINT:'setInt8',INT:'setInt16',DINT:'setInt32',REAL:'setFloat32'}[t.type]||{8:'setUint8',16:'setUint16',32:'setUint32'}[size]);
 new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)[set](t.byte,n,false);
}
function s7MemValidateTag(t){
 const size=s7MemTypes[t.type]?.[0];
 return !!size&&Object.hasOwn(s7MemAreas,t.area)&&Number.isInteger(t.byte)&&t.byte>=0&&t.byte+Math.ceil(size/8)<=256&&(size!==1||(Number.isInteger(t.bit)&&t.bit>=0&&t.bit<=7));
}
function s7MemDisplay(n,type){return type==='BOOL'?(n?'TRUE (1)':'FALSE (0)'):Number.isNaN(n)?'NaN':Object.is(n,-0)?'−0':Number.isFinite(n)?String(n):n>0?'+∞':'−∞'}
function s7MemOperate(n,size,op,mask=0){
 const v=BigInt(n),lim=(1n<<BigInt(size))-1n,m=BigInt(mask);
 const result={not:()=>~v,shl:()=>v<<1n,shr:()=>v>>1n,rol:()=>v<<1n|v>>BigInt(size-1),ror:()=>v>>1n|(v&1n)<<BigInt(size-1),and:()=>v&m,or:()=>v|m,xor:()=>v^m}[op]();
 return Number(result&lim);
}
function register(el){
 const $=id=>el.querySelector('#'+id),mem=Object.fromEntries(Object.keys(s7MemAreas).map(k=>[k,new Uint8Array(256)]));let tags=[],selected=null,seq=0,editId=null,lastChanged=[],exerciseIndex=0,score=0,attempts=0,answered=false;
 const areas=Object.entries(s7MemAreas).map(([v,l])=>'<option value="'+v+'">'+v+' · '+l+'</option>').join('');
 const types=Object.entries(s7MemTypes).map(([v,a])=>'<option value="'+v+'">'+v+' · '+a[0]+' bit'+(a[0]===1?'':'s')+'</option>').join('');
 el.innerHTML='<div class="s7-memory"><section class="panel"><h2>Organización de la memoria · Siemens S7</h2><p>En el direccionamiento absoluto, dos variables que apuntan a los mismos bits comparten memoria: el tipo define el tamaño y la interpretación, y la dirección determina la ubicación. Selecciona un área, crea variables y observa cómo se modifican las que comparten bits.</p><div class="s7-info"><div><b>I · Entradas</b><small>Imagen de proceso de entradas.</small></div><div><b>Q · Salidas</b><small>Imagen de proceso de salidas.</small></div><div><b>M · Marcas</b><small>Memoria global de trabajo.</small></div><div><b>DB · Datos</b><small>Bloques independientes.</small></div></div><p class="note">Modelo didáctico: 256 bytes por área, DB1 y DB2 de acceso estándar. No simula el ciclo de CPU, hardware, retentividad, alineación automática de declaraciones ni acceso a periferia. En DB optimizados se trabaja por nombre simbólico, sin offsets absolutos fijos. Las escrituras en I son simuladas.</p><div class="btnrow"><button id="s7-example" class="btn">Ejemplo de solapamiento</button><button id="s7-real" class="btn secondary">Ejemplo REAL = 1</button><button id="s7-clear" class="btn secondary">Vaciar laboratorio</button></div></section>'+
 '<section class="panel"><h2>1. Tabla de variables</h2><p class="small">Inspirada en TIA Portal. Las vistas de DB representan referencias absolutas a memoria de acceso estándar, no un editor de declaración real.</p><form id="s7-tag-form"><div class="s7-form"><div class="field"><label for="s7-name">Nombre simbólico</label><input id="s7-name" maxlength="32" placeholder="Motor_marcha" required></div><div class="field"><label for="s7-type">Tipo de dato</label><select id="s7-type">'+types+'</select></div><div class="field"><label for="s7-area">Área</label><select id="s7-area">'+areas+'</select></div><div class="field"><label for="s7-byte">Byte inicial</label><input id="s7-byte" type="number" min="0" max="255" step="1" value="0" required></div><div class="field" id="s7-bit-field"><label for="s7-bit">Bit (0–7)</label><input id="s7-bit" type="number" min="0" max="7" step="1" value="0"></div></div><p id="s7-preview" class="note mono"></p><div class="btnrow"><button id="s7-add" class="btn" type="submit">Añadir variable</button><button id="s7-cancel" class="btn secondary" type="button" hidden>Cancelar edición</button></div></form><p id="s7-error" class="error" role="status"></p><div id="s7-tags" class="tablewrap"></div></section>'+
 '<section class="panel"><h2>2. Mapa de memoria: bits y bytes</h2><div class="fieldrow"><div class="field"><label for="s7-view">Área visualizada</label><select id="s7-view">'+areas+'</select></div><div class="field"><label for="s7-start">Primer byte de la vista</label><input id="s7-start" type="number" min="0" max="248" step="1" value="0"></div></div><p class="small">Cada fila contiene 8 bits. La columna izquierda es el bit 7; el bit 0 es el menos significativo de cada byte. Pulsa cualquier bit para cambiarlo. El byte de menor dirección aporta el peso mayor de una WORD o DWORD (big-endian).</p><div class="s7-legend"><span><i class="s7-picked"></i> Variable seleccionada</span><span><i class="s7-conflict"></i> Bits compartidos</span><span><i class="s7-changed"></i> Última escritura</span></div><div id="s7-grid" class="tablewrap"></div><h3>Lecturas consecutivas</h3><div id="s7-views" class="tablewrap"></div></section>'+
 '<section class="panel"><h2>3. Escritura y seguimiento de variables</h2><div id="s7-watch"></div><div id="s7-write-controls"><div class="fieldrow"><div class="field"><label for="s7-write-format">Interpretación al escribir</label><select id="s7-write-format"><option value="typed">Valor según tipo de dato</option><option value="hex">Patrón hexadecimal sin signo</option></select></div><div class="field"><label for="s7-value">Nuevo valor</label><input id="s7-value" class="mono" maxlength="40"></div></div><div class="btnrow"><button id="s7-write" class="btn">Escribir en memoria</button><button id="s7-zero" class="btn secondary">Poner a 0</button><button id="s7-ones" class="btn secondary">Todos los bits a 1</button></div><h3>Operaciones sobre el patrón de bits</h3><div class="fieldrow"><div class="field"><label for="s7-op">Operación</label><select id="s7-op"><option value="not">NOT</option><option value="shl">SHL · 1 bit</option><option value="shr">SHR · 1 bit</option><option value="rol">ROL · 1 bit</option><option value="ror">ROR · 1 bit</option><option value="and">AND</option><option value="or">OR</option><option value="xor">XOR</option></select></div><div class="field"><label for="s7-mask">Máscara hexadecimal</label><input id="s7-mask" value="FF" class="mono" maxlength="16"></div></div><button id="s7-apply" class="btn secondary">Aplicar operación</button><p class="small">Los desplazamientos son lógicos; las rotaciones conservan los bits que salen. Se opera sobre el patrón, no sobre el valor REAL.</p></div><p id="s7-write-error" class="error" role="status"></p><div id="s7-impact" role="status"></div></section>'+
 '<section class="panel"><h2>4. Tipos de datos y tamaño</h2><div class="tablewrap"><table><thead><tr><th>Tipo</th><th>Bits</th><th>Interpretación</th><th>Rango / patrón</th></tr></thead><tbody>'+Object.entries(s7MemTypes).map(([t,[w,lo,hi,kind]])=>'<tr><th>'+t+'</th><td>'+w+'</td><td>'+kind+'</td><td>'+(t==='REAL'?'±3,4028235 × 10³⁸ (máximo finito)':t==='BOOL'?'FALSE / TRUE':lo+' … '+hi)+'</td></tr>').join('')+'</tbody></table></div><p class="note">WORD e INT ocupan 16 bits, pero interpretan el patrón de modo diferente. DWORD, DINT y REAL comparten 32 bits; reinterpretar bits no equivale a convertir un número. Un BOOL ocupa un bit en este modelo absoluto; la distribución de BOOL en DB optimizados puede ser distinta.</p><p><a class="textlink" href="#ssp/arquitectura/memoria">Explorar interpretación de 4 bytes →</a> · <a class="textlink" href="#ssp/ud5/signo">Complemento a dos →</a> · <a class="textlink" href="#ssp/laboratorio-plc/bits">Operaciones sobre bits →</a></p></section>'+
 '<section class="panel"><h2>5. Practica el direccionamiento</h2><p id="s7-question" class="formula"></p><form id="s7-exercise"><div class="field"><label for="s7-answer">Respuesta</label><input id="s7-answer" maxlength="40" autocomplete="off"></div><div class="btnrow"><button class="btn">Comprobar</button><button type="button" id="s7-solution" class="btn secondary">Ver solución</button><button type="button" id="s7-next" class="btn secondary">Siguiente ejercicio</button></div></form><p id="s7-feedback" role="status"></p><p id="s7-score" class="small"></p></section></div>';
 const val=id=>$(id).value,number=id=>val(id).trim()===''?NaN:Number(val(id)),msg=(id,s)=>$(id).textContent=s;
 const getSelected=()=>tags.find(t=>t.id===selected);
 function draft(){return {name:val('s7-name').trim(),type:val('s7-type'),area:val('s7-area'),byte:number('s7-byte'),bit:number('s7-bit')}}
 function preview(){const t=draft();$('s7-bit-field').hidden=t.type!=='BOOL';$('s7-bit').disabled=t.type!=='BOOL';msg('s7-preview',s7MemValidateTag(t)?s7MemAddress(t)+' · '+s7MemTypes[t.type][0]+' bits · '+s7MemTypes[t.type][3]:'Dirección fuera del rango didáctico.')}
 function add(name,type,area,byte,bit=0){const t={id:++seq,name,type,area,byte,bit};tags.push(t);return t}
 function resetForm(){editId=null;$('s7-name').value='';$('s7-add').textContent='Añadir variable';$('s7-cancel').hidden=true;preview()}
 function select(t){selected=t.id;$('s7-view').value=t.area;const start=number('s7-start');if(t.byte<start||t.byte+Math.ceil(s7MemTypes[t.type][0]/8)>start+8)$('s7-start').value=String(Math.min(t.byte,248));msg('s7-write-error','');draw()}
 function reset(mode){Object.values(mem).forEach(b=>b.fill(0));tags=[];seq=0;selected=null;lastChanged=[];$('s7-view').value='M';$('s7-start').value='0';$('s7-area').value='M';$('s7-type').value='BOOL';$('s7-byte').value='0';$('s7-bit').value='0';resetForm();msg('s7-error','');msg('s7-write-error','');$('s7-impact').innerHTML='';
 if(mode==='overlap'){mem.M.set([0x12,0x34,0x56,0x78]);add('Marcha','BOOL','M',0,0);add('Permiso','BOOL','M',0,1);add('Estado','BYTE','M',0);add('Contador','INT','M',0);add('Consigna','WORD','M',1);add('Registro','DWORD','M',0);add('Libre','BYTE','M',4);add('Entrada','BOOL','I',0,0);selected=4}
 if(mode==='real'){mem.M.set([0x3f,0x80,0,0]);add('Temperatura','REAL','M',0);add('Patron','DWORD','M',0);add('Entero','DINT','M',0);add('PalabraAlta','WORD','M',0);selected=1}draw()}
 function changes(t,apply){const bytes=mem[t.area],before=bytes.slice(),old=tags.map(x=>s7MemRead(mem[x.area],x));apply();lastChanged=[];for(let i=0;i<256;i++){const diff=before[i]^bytes[i];for(let b=0;b<8;b++)if(diff&(1<<b))lastChanged.push({area:t.area,pos:i*8+b})}
 const affected=tags.filter(x=>s7MemOverlap(x,t)),modified=affected.filter(x=>!Object.is(old[tags.indexOf(x)],s7MemRead(mem[x.area],x))||lastChanged.some(c=>{const [l,h]=s7MemRange(x);return c.area===x.area&&c.pos>=l&&c.pos<=h}));
 $('s7-impact').innerHTML='<div class="note"><strong>Última escritura: '+s7MemAddress(t)+'</strong><br>Bits modificados: '+lastChanged.length+'. Variables que comparten la zona escrita: '+(affected.map(x=>x.name).join(', ')||'ninguna')+'.<br>Variables cuyo patrón cambió: '+(modified.map(x=>x.name).join(', ')||'ninguna')+'.</div>';draw()}
 function draw(){const area=val('s7-view'),start=Math.min(248,Math.max(0,Number.isFinite(number('s7-start'))?Math.trunc(number('s7-start')):0)),bytes=mem[area],pick=getSelected(),over=t=>tags.filter(x=>x.id!==t.id&&s7MemOverlap(x,t));
 $('s7-start').value=String(start);
 $('s7-tags').innerHTML=tags.length?'<table class="s7-table"><thead><tr><th>Nombre</th><th>Tipo</th><th>Dirección</th><th>Valor actual</th><th>Patrón hex.</th><th>Solapamiento</th><th>Acciones</th></tr></thead><tbody>'+tags.map(t=>'<tr class="'+(t.id===selected?'s7-selected-row':'')+'"><td><button type="button" class="s7-name" data-s7-select="'+t.id+'">'+t.name+'</button></td><td>'+t.type+'</td><td class="mono">'+s7MemAddress(t)+'</td><td class="mono">'+s7MemDisplay(s7MemRead(mem[t.area],t),t.type)+'</td><td class="mono">'+s7MemHex(s7MemRead(mem[t.area],t,true),Math.ceil(s7MemTypes[t.type][0]/4))+'</td><td>'+(over(t).length?'<span class="s7-warning">'+over(t).map(x=>x.name).join(', ')+'</span>':'Sin conflicto')+'</td><td><button type="button" class="btn secondary" data-s7-edit="'+t.id+'">Editar</button> <button type="button" class="btn secondary" data-s7-del="'+t.id+'">Eliminar</button></td></tr>').join('')+'</tbody></table>':'<p class="small">Todavía no hay variables. Añade una o carga un ejemplo.</p>';
 el.querySelectorAll('[data-s7-select]').forEach(b=>b.onclick=()=>select(tags.find(t=>t.id===+b.dataset.s7Select)));
 el.querySelectorAll('[data-s7-edit]').forEach(b=>b.onclick=()=>{const t=tags.find(x=>x.id===+b.dataset.s7Edit);editId=t.id;for(const [id,v] of [['name',t.name],['type',t.type],['area',t.area],['byte',t.byte],['bit',t.bit]])$('s7-'+id).value=String(v);$('s7-add').textContent='Guardar cambios';$('s7-cancel').hidden=false;preview();select(t);$('s7-name').focus()});
 el.querySelectorAll('[data-s7-del]').forEach(b=>b.onclick=()=>{const id=+b.dataset.s7Del;tags=tags.filter(x=>x.id!==id);if(selected===id)selected=null;if(editId===id)resetForm();draw()});
 let rows='',views='';
 for(let i=start;i<start+8;i++){
 const byteTag={area,byte:i,bit:0,type:'BYTE'},word={...byteTag,type:'WORD'},dword={...byteTag,type:'DWORD'};
 const names=tags.filter(t=>s7MemOverlap(t,byteTag)).map(t=>t.name);
 rows+='<tr><th class="mono">'+s7MemAddress(byteTag)+'</th>'+Array.from({length:8},(_,j)=>{const bit=7-j,pos=i*8+bit,t={...byteTag,type:'BOOL',bit},cover=tags.filter(x=>s7MemOverlap(x,t)),v=(bytes[i]>>bit)&1,classes=['s7-bit',v?'is-on':'',pick&&s7MemOverlap(pick,t)?'s7-picked':'',cover.length>1?'s7-conflict':'',lastChanged.some(c=>c.area===area&&c.pos===pos)?'s7-changed':''].join(' ');return '<td><button type="button" class="'+classes+'" data-s7-byte="'+i+'" data-s7-pos="'+bit+'" aria-label="'+s7MemAddress(t)+' = '+v+'" aria-pressed="'+!!v+'" title="'+s7MemAddress(t)+(cover.length?' · '+cover.map(x=>x.name).join(', '):'')+'"><i></i>'+v+'</button></td>'}).join('')+'<td class="mono">'+s7MemHex(bytes[i],2)+'</td><td class="mono">'+bytes[i]+'</td><td>'+ (names.join(', ')||'—')+'</td></tr>';
 views+='<tr><td class="mono">'+s7MemAddress(byteTag)+'</td><td class="mono">'+s7MemHex(bytes[i],2)+'</td><td class="mono">'+(i<255?s7MemAddress(word)+' = '+s7MemHex(s7MemRead(bytes,word,true),4):'—')+'</td><td class="mono">'+(i<253?s7MemAddress(dword)+' = '+s7MemHex(s7MemRead(bytes,dword,true),8):'—')+'</td></tr>';
 }
 $('s7-grid').innerHTML='<table class="s7-grid"><thead><tr><th>Byte</th>'+[7,6,5,4,3,2,1,0].map(b=>'<th>'+b+'</th>').join('')+'<th>Hex.</th><th>Dec.</th><th>Variables</th></tr></thead><tbody>'+rows+'</tbody></table>';
 $('s7-views').innerHTML='<table><thead><tr><th>Dirección inicial</th><th>BYTE</th><th>WORD (2 bytes)</th><th>DWORD (4 bytes)</th></tr></thead><tbody>'+views+'</tbody></table>';
 el.querySelectorAll('[data-s7-byte]').forEach(b=>b.onclick=()=>{const t={area,byte:+b.dataset.s7Byte,bit:+b.dataset.s7Pos,type:'BOOL'};changes(t,()=>s7MemWrite(bytes,t,1-s7MemRead(bytes,t)));el.querySelector('[data-s7-byte="'+t.byte+'"][data-s7-pos="'+t.bit+'"]')?.focus()});
 $('s7-write-controls').hidden=!pick;
 if(!pick){$('s7-watch').innerHTML='<p>Selecciona el nombre de una variable en la tabla para escribir y supervisar su valor.</p>';return}
 const raw=s7MemRead(mem[pick.area],pick,true),size=s7MemTypes[pick.type][0],range=s7MemRange(pick),neighbors=over(pick);
 $('s7-watch').innerHTML='<div class="s7-watch"><div><small>Variable seleccionada</small><strong>'+pick.name+'</strong></div><div><small>Dirección y tipo</small><strong>'+s7MemAddress(pick)+' · '+pick.type+'</strong></div><div><small>Valor interpretado</small><strong>'+s7MemDisplay(s7MemRead(mem[pick.area],pick),pick.type)+'</strong></div><div><small>Patrón de bits</small><strong class="mono">'+raw.toString(2).padStart(size,'0')+'</strong></div></div><p>Ocupa '+size+' bit'+(size===1?'':'s')+'; byte'+(Math.floor(range[0]/8)===Math.floor(range[1]/8)?' '+Math.floor(range[0]/8):'s '+Math.floor(range[0]/8)+'–'+Math.floor(range[1]/8))+'. '+(neighbors.length?'Comparte bits con '+neighbors.map(t=>t.name).join(', ')+'.':'No comparte bits con otras variables.')+'</p>';
 }
 function write(n,raw){const t=getSelected();if(!t)return;try{msg('s7-write-error','');changes(t,()=>s7MemWrite(mem[t.area],t,n,raw))}catch(e){msg('s7-write-error',e.message)}}
 function hex(s){s=s.trim().replace(/^(16#|0x)/i,'');if(!/^[0-9a-f]+$/i.test(s))throw Error('Introduce un patrón hexadecimal válido.');const n=parseInt(s,16);if(!Number.isSafeInteger(n))throw Error('Patrón demasiado grande.');return n}
 $('s7-tag-form').onsubmit=e=>{e.preventDefault();const t=draft();if(!/^[A-Za-z_][A-Za-z0-9_]{0,31}$/.test(t.name)){msg('s7-error','Usa un nombre sencillo: letras, números y guion bajo, sin espacios.');return}if(tags.some(x=>x.id!==editId&&x.name.toLowerCase()===t.name.toLowerCase())){msg('s7-error','Ya existe ese nombre.');return}if(!s7MemValidateTag(t)){msg('s7-error','Tipo o dirección fuera del rango del laboratorio.');return}if(editId!==null){const x=tags.find(x=>x.id===editId);Object.assign(x,t);selected=x.id}else{selected=add(t.name,t.type,t.area,t.byte,t.bit).id}msg('s7-error','');resetForm();select(getSelected())};
 ['s7-type','s7-area','s7-byte','s7-bit'].forEach(id=>$(id).oninput=preview);
 $('s7-cancel').onclick=resetForm;$('s7-view').onchange=draw;$('s7-start').onchange=draw;
 $('s7-example').onclick=()=>reset('overlap');$('s7-real').onclick=()=>reset('real');$('s7-clear').onclick=()=>reset('empty');
 $('s7-write').onclick=()=>{const t=getSelected();if(!t)return;try{const raw=val('s7-write-format')==='hex',s=val('s7-value').trim();if(!s)throw Error('Introduce un valor.');let n;if(raw)n=hex(s);else if(t.type==='BOOL'&&/^(true|false)$/i.test(s))n=/^true$/i.test(s)?1:0;else{if(!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(s))throw Error('Introduce un valor decimal válido.');n=Number(s.replace(',','.'))}write(n,raw)}catch(e){msg('s7-write-error',e.message)}};
 $('s7-zero').onclick=()=>write(0,true);$('s7-ones').onclick=()=>{const t=getSelected();if(t)write(2**s7MemTypes[t.type][0]-1,true)};
 $('s7-apply').onclick=()=>{const t=getSelected();if(!t)return;try{const size=s7MemTypes[t.type][0],op=val('s7-op'),mask=['and','or','xor'].includes(op)?hex(val('s7-mask')):0;if(mask>=2**size)throw Error('La máscara excede '+size+' bits.');write(s7MemOperate(s7MemRead(mem[t.area],t,true),size,op,mask),true)}catch(e){msg('s7-write-error',e.message)}};
 const exercises=[
 ['MB0 = 16#12 y MB1 = 16#34. ¿Cuál es MW0 en hexadecimal?','1234','hex','La WORD ocupa MB0 y MB1. El byte de menor dirección es el más significativo: 16#1234.'],
 ['¿Cuántos bits ocupa una variable INT?','16','dec','INT y WORD ocupan 16 bits (2 bytes); INT interpreta complemento a dos.'],
 ['%M0.0 y %M0.1: ¿se solapan? Responde sí/no.','no','text','Comparten byte, pero ocupan bits distintos.'],
 ['%MW0 y %MB1: ¿se solapan? Responde sí/no.','si','text','MW0 ocupa MB0 y MB1: comparten los ocho bits de MB1.'],
 ['%MW0 y %MW1: ¿cuántos bytes comparten?','1','dec','MW0 ocupa MB0–MB1 y MW1 ocupa MB1–MB2. Comparten MB1.'],
 ['Un INT tiene el patrón 16#FFFF. ¿Qué valor decimal representa?','-1','dec','En complemento a dos de 16 bits, todos los bits a 1 representan −1.'],
 ['%DB1.DBW0 y %DB2.DBW0: ¿se solapan? Responde sí/no.','no','text','Los bloques de datos son áreas independientes.'],
 ['MB0=16#3F, MB1=16#80, MB2=0, MB3=0. ¿Qué valor REAL representa MD0?','1','dec','El patrón IEEE 754 de precisión simple 16#3F800000 representa 1,0.']
 ];
 function newQuestion(){answered=false;msg('s7-question',exercises[exerciseIndex][0]);$('s7-answer').value='';msg('s7-feedback','');msg('s7-score','Aciertos: '+score+' / '+attempts)}
 function grade(reveal){if(answered)return;const [q,expected,kind,explanation]=exercises[exerciseIndex],s=val('s7-answer').trim();if(!s&&!reveal){msg('s7-feedback','Introduce una respuesta.');return}let ok=false;try{ok=!reveal&&(kind==='hex'?hex(s)===parseInt(expected,16):kind==='dec'?/^[+-]?\d+(?:[.,]\d+)?$/.test(s)&&Number(s.replace(',','.'))===Number(expected):s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')===expected)}catch{}answered=true;attempts++;if(ok)score++;msg('s7-feedback',(ok?'Correcto. ':reveal?'Solución. ':'Incorrecto. ')+explanation);msg('s7-score','Aciertos: '+score+' / '+attempts)}
 $('s7-exercise').onsubmit=e=>{e.preventDefault();grade(false)};$('s7-solution').onclick=()=>grade(true);$('s7-next').onclick=()=>{exerciseIndex=(exerciseIndex+1)%exercises.length;newQuestion()};newQuestion();reset('overlap');
}


/* Revisión 03 — laboratorio de funciones elementales. XOR/XNOR de n entradas = paridad. */
const glNames=['AND','OR','NOT','NAND','NOR','XOR','XNOR'];
const glDesc={AND:'Todas las entradas deben estar activas.',OR:'Al menos una entrada debe estar activa.',NOT:'Invierte el estado de la única entrada.',NAND:'La salida es 0 únicamente cuando todas las entradas son 1.',NOR:'La salida es 1 únicamente cuando todas las entradas son 0.',XOR:'La salida es 1 cuando el número de entradas activas es impar.',XNOR:'La salida es 1 cuando el número de entradas activas es par.'};
function glEval(name,v){const count=v.filter(Boolean).length;return +(name==='AND'?count===v.length:name==='OR'?count>0:name==='NOT'?!v[0]:name==='NAND'?count!==v.length:name==='NOR'?count===0:name==='XOR'?count%2===1:count%2===0)}
function glRows(n){return Array.from({length:2**n},(_,i)=>Array.from({length:n},(_,j)=>(i>>(n-1-j))&1))}
const glLetters=n=>[...'ABCD'].slice(0,n);
const glBar=s=>'<span class="gl-neg">'+s+'</span>';
function glFormula(name,n){
 const x=glLetters(n),base=name==='NOT'?x[0]:x.join(name==='AND'||name==='NAND'?' · ':name==='OR'||name==='NOR'?' + ':' ⊕ ');
 return 'Q = '+(['NOT','NAND','NOR','XNOR'].includes(name)?glBar(base):base);
}
function glBranches(name,n){
 const x=glLetters(n).map((_,i)=>i),row=(neg)=>x.map(i=>[i,neg]);
 if(name==='AND')return [row(false)];
 if(name==='OR')return x.map(i=>[[i,false]]);
 if(name==='NOT')return [[[0,true]]];
 if(name==='NAND')return x.map(i=>[[i,true]]);
 if(name==='NOR')return [row(true)];
 return glRows(n).filter(v=>glEval(name,v)).map(v=>v.map((bit,i)=>[i,!bit]));
}
const glColor=v=>v?'#008574':'#8c9da6';
function glSCL(name,n,industrial=false){
 const ex=glExamples[name],x=industrial?ex.inputs.slice(0,n).map(s=>'"'+s+'"'):glLetters(n).map(s=>'#'+s),q=industrial?'"'+ex.out+'"':'#Q';
 let expr=name==='NOT'?'NOT '+x[0]:x.join(' '+(name==='NAND'?'AND':name==='NOR'?'OR':name==='XNOR'?'XOR':name)+' ');
 if(['NAND','NOR','XNOR'].includes(name))expr='NOT ('+expr+')';
 return q+' := '+expr+';';
}
function glSymbol(name,v,style='ansi'){
 const n=v.length,q=glEval(name,v),neg=['NOT','NAND','NOR','XNOR'].includes(name),base=name==='NAND'?'AND':name==='NOR'?'OR':name==='XNOR'?'XOR':name;
 // For parity with 3+ inputs the ANSI/IEC teaching view uses explicit two-input cascades,
 // avoiding confusion between IEC =1 and odd parity.
 if(n>2&&base==='XOR'){
  const W=600,H=100+(n-1)*75;let p='',prev=v[0],px=50,py=35;
  const stroke=(d,on)=>'<path d="'+d+'" stroke="'+glColor(on)+'" stroke-width="2.5" fill="none"/>';
  p+='<text x="12" y="40">A · '+v[0]+'</text>';
  for(let i=1;i<n;i++){
   const x=110+(i-1)*145,y=45+(i-1)*75,final=i===n-1,next=prev^v[i],output=final&&neg?1-next:next;
   p+=stroke('M'+px+' '+py+'H'+(x-12)+'V'+(y-12)+'H'+(style==='ansi'?x+6:x),prev);
   p+='<text x="12" y="'+(y+17)+'">'+glLetters(n)[i]+' · '+v[i]+'</text>'+stroke('M55 '+(y+12)+'H'+(style==='ansi'?x+6:x),v[i]);
   if(style==='ansi'){
    p+='<path d="M'+x+' '+(y-26)+' Q'+(x+32)+' '+(y-30)+' '+(x+65)+' '+y+' Q'+(x+32)+' '+(y+30)+' '+x+' '+(y+26)+' Q'+(x+17)+' '+y+' '+x+' '+(y-26)+'Z" fill="#eaf4f5" stroke="#173c50" stroke-width="2"/><path d="M'+(x-7)+' '+(y-26)+' Q'+(x+10)+' '+y+' '+(x-7)+' '+(y+26)+'" fill="none" stroke="#173c50" stroke-width="2"/>';
   }else p+='<rect x="'+x+'" y="'+(y-26)+'" width="65" height="52" rx="2" fill="#eaf4f5" stroke="#173c50" stroke-width="2"/><text x="'+(x+32)+'" y="'+(y+5)+'" text-anchor="middle" font-size="17">'+(style==='fbd'?'XOR':'=1')+'</text>';
   px=x+65;py=y;if(final&&neg){p+='<circle cx="'+(px+5)+'" cy="'+y+'" r="5" fill="white" stroke="#173c50" stroke-width="2"/>';px+=10}
   prev=output;
  }
  p+=stroke('M'+px+' '+py+'H'+(W-55),q)+'<text x="'+(W-48)+'" y="'+(py+5)+'">Q · '+q+'</text>';
  return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+name+' en cascada, salida '+q+'" font-family="system-ui" font-size="12" fill="#173c50">'+p+'</svg>';
 }
 const W=430,H=220,mid=110,l=145,r=285,top=39,bottom=181,ys=n===1?[mid]:v.map((_,i)=>66+i*88/(n-1));let p='';
 const line=(d,on)=>'<path d="'+d+'" fill="none" stroke="'+glColor(on)+'" stroke-width="3"/>';
 const txt=(x,y,s,anchor='start',size=14)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+anchor+'">'+s+'</text>';
 ys.forEach((y,i)=>{let end=l;if(style==='ansi'&&['OR','XOR'].includes(base)){const d=Math.abs(y-mid)/71;end=l+22*(1-d*d)}p+=line('M55 '+y+'H'+end,v[i])+txt(12,y+5,glLetters(n)[i]+' · '+v[i])});
 if(style==='ansi'){
  const shape=base==='NOT'?'M145 50 L285 110 L145 170Z':base==='AND'?'M145 39 H210 A75 71 0 0 1 210 181 H145Z':'M145 39 Q230 31 285 110 Q230 189 145 181 Q189 110 145 39Z';
  p+='<path d="'+shape+'" fill="#eaf4f5" stroke="#173c50" stroke-width="2.7" stroke-linejoin="round"/>';
  if(base==='XOR')p+='<path d="M136 39 Q180 110 136 181" fill="none" stroke="#173c50" stroke-width="2.7"/>';
 }else{
  p+='<rect x="'+l+'" y="'+top+'" width="'+(r-l)+'" height="'+(bottom-top)+'" rx="2" fill="#eaf4f5" stroke="#173c50" stroke-width="2.7"/>';
  p+=txt(215,118,style==='fbd'?base:base==='AND'?'&amp;':base==='OR'?'≥1':base==='NOT'?'1':'=1','middle',25);
 }
 if(neg)p+='<circle cx="293" cy="110" r="8" fill="#fff" stroke="#173c50" stroke-width="2.7"/>';
 p+=line('M'+(neg?301:285)+' 110H370',q)+txt(378,115,'Q · '+q);
 return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Puerta '+name+' '+style+', salida '+q+'" font-family="system-ui" fill="#173c50">'+p+'</svg>';
}
function glLadder(name,v){
 const n=v.length,branches=glBranches(name,n),W=520,H=Math.max(130,branches.length*65+32),ys=branches.map((_,i)=>45+i*65),mid=(ys[0]+ys.at(-1))/2,q=glEval(name,v),ends=[];
 const line=(d,on,width=2.7)=>'<path d="'+d+'" stroke="'+glColor(on)+'" stroke-width="'+width+'" fill="none"/>';
 let p='<path d="M20 14V'+(H-12)+'M500 14V'+(H-12)+'" stroke="#173c50" stroke-width="3" fill="none"/>'+line('M20 '+mid+'H47M47 '+ys[0]+'V'+ys.at(-1),true);
 branches.forEach((branch,j)=>{
  let state=true,x=47,y=ys[j];
  branch.forEach(([i,neg],k)=>{
   const c=75+k*78,pass=neg?!v[i]:!!v[i],after=state&&pass;
   p+=line('M'+x+' '+y+'H'+c,state);
   p+='<path d="M'+c+' '+(y-13)+'V'+(y+13)+'M'+(c+20)+' '+(y-13)+'V'+(y+13)+(neg?'M'+(c-4)+' '+(y+15)+'L'+(c+24)+' '+(y-15):'')+'" fill="none" stroke="'+glColor(after)+'" stroke-width="2.5"/>';
   p+='<text x="'+(c+10)+'" y="'+(y-20)+'" text-anchor="middle" font-size="13">'+glLetters(n)[i]+' ('+v[i]+')</text>';state=after;x=c+20;
  });
  p+=line('M'+x+' '+y+'H415',state);ends.push(state);
 });
 // Each vertical collector segment is energized only if an active branch reaches it.
 for(let j=0;j<ys.length-1;j++){
  const a=ys[j],b=ys[j+1];
  if(a<mid)p+=line('M415 '+a+'V'+Math.min(b,mid),ends.slice(0,j+1).some(Boolean));
  if(b>mid)p+=line('M415 '+Math.max(a,mid)+'V'+b,ends.slice(j+1).some(Boolean));
 }
 p+=line('M415 '+mid+'H448M476 '+mid+'H500',q);
 p+='<path d="M449 '+(mid-15)+'Q433 '+mid+' 449 '+(mid+15)+'M475 '+(mid-15)+'Q491 '+mid+' 475 '+(mid+15)+'" stroke="'+glColor(q)+'" stroke-width="2.7" fill="none"/><text x="462" y="'+(mid-22)+'" text-anchor="middle">Q ('+q+')</text>';
 return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Red KOP '+name+', salida '+q+'" font-family="system-ui" fill="#173c50" font-size="13">'+p+'</svg>';
}
const glExamples={
 AND:{inputs:['Pieza_detectada','Posicion_correcta'],out:'Permiso_proceso',desc:'Autoriza el proceso cuando ambas condiciones se cumplen.'},
 OR:{inputs:['Alarma_motor','Alarma_presion'],out:'Aviso_general',desc:'Activa una señal de aviso si cualquiera de las alarmas está presente.'},
 NOT:{inputs:['Pieza_detectada'],out:'Sin_pieza',desc:'Indica que el sensor no detecta ninguna pieza.'},
 NAND:{inputs:['Permiso_1','Permiso_2'],out:'Permisos_incompletos',desc:'Informa de que falta al menos uno de los permisos.'},
 NOR:{inputs:['Alarma_motor','Alarma_presion'],out:'Sin_alarmas',desc:'Indica ausencia de ambas alarmas supervisadas.'},
 XOR:{inputs:['Sensor_1','Sensor_2'],out:'Discrepancia',desc:'Detecta que las dos señales no coinciden.'},
 XNOR:{inputs:['Sensor_1','Sensor_2'],out:'Coincidencia',desc:'Indica que ambas señales tienen el mismo estado.'}
};
function glWave(history,n){
 const W=720,H=35+(n+1)*45,dx=610/Math.max(1,history.length),names=[...glLetters(n),'Q'];let p='';
 history.forEach((_,i)=>{const x=85+i*dx;p+='<path d="M'+x+' 20V'+(H-8)+'" stroke="#dbe5e8" stroke-dasharray="3 4"/><text x="'+(x+dx/2)+'" y="13" text-anchor="middle" font-size="10">'+(i+1)+'</text>'});
 names.forEach((name,j)=>{
  const y=40+j*45,values=history.map(h=>h[j]);p+='<text x="12" y="'+(y+6)+'" font-weight="700">'+name+'</text><text x="61" y="'+(y-10)+'" font-size="10">1</text><text x="61" y="'+(y+12)+'" font-size="10">0</text><path d="M85 '+(y+9)+'H695" stroke="#b8cbd0" fill="none"/>';
  let d='M85 '+(y+(values[0]?-12:9));values.forEach((v,i)=>{const xx=85+i*dx,yy=y+(v?-12:9);if(i)d+='V'+yy;d+='H'+(xx+dx)});p+='<path d="'+d+'" stroke="'+(name==='Q'?'#d18a24':'#008574')+'" stroke-width="2.6" fill="none" stroke-linejoin="round"/>';
 });
 return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Cronograma discreto de entradas y salida" fill="#173c50" font-family="system-ui" font-size="13">'+p+'</svg>';
}
function logic(el){
 let name='AND',n=2,v=[1,0],view='ansi',history=[],timer=null,exercise=0,score=0,attempts=0,answered=false;
 const $=id=>el.querySelector('#gl-'+id),options=glNames.map(k=>'<option value="'+k+'">'+k+'</option>').join('');
 el.innerHTML='<div class="gl-lab"><section class="panel"><h2>Laboratorio de funciones lógicas</h2><p>Explora una función combinacional ideal y sus equivalencias en electrónica digital y TIA Portal.</p><div class="gatebuttons">'+glNames.map(k=>'<button type="button" data-gl-gate="'+k+'" aria-pressed="false">'+k+'</button>').join('')+'</div><div class="fieldrow"><div class="field"><label for="gl-count">Número de entradas</label><select id="gl-count"><option value="1">1 entrada (NOT)</option><option value="2">2 entradas</option><option value="3">3 entradas</option><option value="4">4 entradas</option></select></div><div class="field"><label for="gl-speed">Recorrido automático</label><select id="gl-speed"><option value="1000">1 s / combinación</option><option value="500">0,5 s / combinación</option><option value="2000">2 s / combinación</option></select></div></div><div id="gl-switches"></div><div id="gl-formula" class="formula"></div><p id="gl-desc"></p><div class="btnrow"><button id="gl-prev" class="btn secondary">Anterior</button><button id="gl-next" class="btn secondary">Siguiente</button><button id="gl-run" class="btn">Recorrer automáticamente</button><button id="gl-stop" class="btn secondary">Pausa</button></div></section>'+
 '<div class="toolgrid"><section class="panel"><h2>Representación de la función</h2><div class="gatebuttons">'+[['ansi','ANSI'],['iec','IEC'],['kop','KOP'],['fbd','FBD'],['scl','SCL']].map(([k,l])=>'<button type="button" data-gl-view="'+k+'" aria-pressed="false">'+l+'</button>').join('')+'</div><div id="gl-diagram" class="gl-diagram"></div><p id="gl-diagram-note" class="small"></p></section><section class="panel"><h2>Tabla de verdad interactiva</h2><p class="small">Pulsa el número de una combinación para cargar su estado.</p><div id="gl-truth" class="tablewrap"></div><p id="gl-minterms" class="note"></p></section></div>'+
 '<section class="panel"><h2>Cronograma de señales</h2><p class="small">Cada columna es un estado registrado al cambiar una entrada o recorrer la tabla. No representa tiempo de CPU ni retardos de propagación.</p><div id="gl-wave" class="gl-wave"></div><div class="btnrow"><button id="gl-wave-clear" class="btn secondary">Limpiar cronograma</button><button id="gl-wave-all" class="btn secondary">Registrar tabla completa</button></div></section>'+
 '<section class="panel"><h2>Aplicación industrial · TIA Portal</h2><div id="gl-industry"></div><p class="note">Ejemplo didáctico de lógica funcional; no sustituye un circuito de seguridad ni un programa de seguridad certificado.</p><button id="gl-load-example" class="btn secondary">Cargar ejemplo con sus entradas</button></section>'+
 '<section class="panel"><h2>Modo práctica</h2><div class="field"><label for="gl-practice-kind">Tipo de ejercicio</label><select id="gl-practice-kind"><option value="symbol">Identificar puerta ANSI</option><option value="truth">Completar tabla de verdad</option><option value="formula">Álgebra de Boole</option><option value="kop">Interpretar KOP</option><option value="fbd">Interpretar FBD</option><option value="scl">Interpretar SCL</option><option value="industry">Aplicación industrial</option></select></div><div id="gl-question"></div><div id="gl-answer"></div><div class="btnrow"><button id="gl-grade" class="btn">Comprobar</button><button id="gl-solution" class="btn secondary">Ver solución</button><button id="gl-new" class="btn secondary">Nuevo ejercicio</button></div><p id="gl-feedback" role="status"></p><p id="gl-score" class="small"></p><div id="gl-explanation"></div></section></div>';
 const index=()=>v.reduce((a,b)=>a*2+b,0),record=()=>{history.push([...v,glEval(name,v)]);if(history.length>32)history.shift()};
 function stop(){if(timer!==null){clearInterval(timer);timer=null}$('run').disabled=false;$('stop').disabled=true}
 function render(recordState=true){
  if(recordState)record();const q=glEval(name,v),letters=glLetters(n),rows=glRows(n),i=index();
  $('count').value=String(n);Array.from($('count').options||[]).forEach(o=>o.disabled=name==='NOT'?o.value!=='1':o.value==='1');
  el.querySelectorAll('[data-gl-gate]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.glGate===name)));
  el.querySelectorAll('[data-gl-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.glView===view)));
  $('switches').innerHTML='<div class="gl-switches">'+v.map((bit,j)=>'<div><span>Entrada '+letters[j]+'</span><button type="button" class="bit '+(bit?'on':'')+'" data-gl-bit="'+j+'" aria-pressed="'+!!bit+'">'+bit+'</button></div>').join('')+'<div class="gl-output"><span>Salida Q</span><strong class="bit '+(q?'on':'')+'" aria-live="polite">'+q+'</strong></div></div>';
  el.querySelectorAll('[data-gl-bit]').forEach(b=>b.onclick=()=>{stop();v[+b.dataset.glBit]^=1;render();el.querySelector('[data-gl-bit="'+b.dataset.glBit+'"]')?.focus()});
  $('formula').innerHTML=glFormula(name,n);$('desc').textContent=glDesc[name]+(n>2&&['XOR','XNOR'].includes(name)?' Se utiliza paridad, no la condición «exactamente una entrada».':'');
  if(view==='scl'){$('diagram').innerHTML='<pre class="gl-code">'+glSCL(name,n)+'</pre><p>A, B, C, D y Q son variables locales BOOL (usa solo las necesarias).</p>';$('diagram-note').textContent='Ejemplo de expresión SCL; declara previamente las variables BOOL.'}
  else{$('diagram').innerHTML=view==='kop'?glLadder(name,v):glSymbol(name,v,view);$('diagram-note').textContent=view==='kop'?'Verde: camino lógico activo desde la izquierda. Los contactos negados evalúan el estado 0. No representa cableado físico.':n>2&&['XOR','XNOR'].includes(name)?'Cascada de XOR de dos entradas: calcula la paridad. XNOR añade una negación final.':view==='fbd'?'Representación conceptual del bloque lógico; el círculo indica negación de salida.':'Verde: nivel lógico 1. Gris: nivel lógico 0. El círculo de salida representa negación.'}
  $('truth').innerHTML='<table class="gl-truth"><thead><tr><th>m</th>'+letters.map(x=>'<th>'+x+'</th>').join('')+'<th>Q</th></tr></thead><tbody>'+rows.map((bits,j)=>'<tr class="'+(j===i?'current ':'')+(glEval(name,bits)?'gl-true':'')+'"><td><button type="button" data-gl-row="'+j+'" aria-pressed="'+(j===i)+'">'+j+'</button></td>'+bits.map(b=>'<td>'+b+'</td>').join('')+'<td><b>'+glEval(name,bits)+'</b></td></tr>').join('')+'</tbody></table>';
  el.querySelectorAll('[data-gl-row]').forEach(b=>b.onclick=()=>{stop();v=rows[+b.dataset.glRow].slice();render();el.querySelector('[data-gl-row="'+b.dataset.glRow+'"]')?.focus()});
  $('minterms').textContent='Salida activa en m('+rows.map((bits,j)=>glEval(name,bits)?j:null).filter(j=>j!==null).join(', ')+'). '+rows.filter(bits=>glEval(name,bits)).length+' de '+rows.length+' combinaciones.';
  $('wave').innerHTML=glWave(history.length?history:[[...v,q]],n);
  const ex=glExamples[name],en=ex.inputs.length;
  $('industry').innerHTML='<p>'+ex.desc+'</p><div class="tablewrap"><table><thead><tr><th>Variable</th><th>Dirección Siemens</th><th>Tipo</th></tr></thead><tbody>'+ex.inputs.map((s,j)=>'<tr><td>'+s+'</td><td class="mono">%I0.'+j+'</td><td>BOOL</td></tr>').join('')+'<tr><td>'+ex.out+'</td><td class="mono">%Q0.0</td><td>BOOL</td></tr></tbody></table></div><pre class="gl-code">'+glSCL(name,en,true)+'</pre><p class="small">Ejemplo con '+en+' entrada'+(en===1?'':'s')+'; las direcciones son ilustrativas y dependen de la configuración de hardware.</p>';
 }
 function setGate(k){stop();name=k;n=k==='NOT'?1:Math.max(2,n);v=Array.from({length:n},(_,i)=>v[i]||0);history=[];render()}
 function step(d){const rows=glRows(n);v=rows[(index()+d+rows.length)%rows.length].slice();render()}
 el.querySelectorAll('[data-gl-gate]').forEach(b=>b.onclick=()=>setGate(b.dataset.glGate));el.querySelectorAll('[data-gl-view]').forEach(b=>b.onclick=()=>{view=b.dataset.glView;render(false)});
 $('count').onchange=()=>{stop();n=name==='NOT'?1:Math.max(2,+$('count').value);v=Array.from({length:n},(_,i)=>v[i]||0);history=[];render()};
 $('prev').onclick=()=>{stop();step(-1)};$('next').onclick=()=>{stop();step(1)};
 $('run').onclick=()=>{stop();$('run').disabled=true;$('stop').disabled=false;timer=setInterval(()=>{if(!el.isConnected||!$('truth')){clearInterval(timer);timer=null;return}step(1)},+$('speed').value)};
 $('stop').onclick=stop;$('speed').onchange=()=>{if(timer!==null)$('run').onclick()};
 $('wave-clear').onclick=()=>{history=[];render()};$('wave-all').onclick=()=>{stop();history=glRows(n).map(bits=>[...bits,glEval(name,bits)]);v=glRows(n).at(-1);render(false)};
 $('load-example').onclick=()=>{stop();n=glExamples[name].inputs.length;v=Array(n).fill(0);history=[];render()};
 let task;
 function newExercise(){answered=false;const kind=$('practice-kind').value,g=glNames[Math.floor(Math.random()*glNames.length)],size=g==='NOT'?1:2,bits=glRows(size)[Math.floor(Math.random()*2**size)],q=glEval(g,bits);task={kind,g,size,bits,q};
  const select='<div class="field"><label for="gl-response">Función lógica</label><select id="gl-response"><option value="">Selecciona una función</option>'+options+'</select></div>';
  let question='',answer=select;
  if(kind==='symbol'){question='<p>¿Qué puerta representa este símbolo?</p>'+glSymbol(g,Array(size).fill(0),'ansi').replace(/ · [01]/g,'').replace(/aria-label="[^"]*"/,'aria-label="Símbolo para identificar"'); /* remove signal labels and neutralize state colors below */question=question.replaceAll('#008574','#8c9da6')}
  if(kind==='truth'){question='<p>Completa las salidas de la función <strong>'+g+'</strong>.</p>';answer='<div class="tablewrap"><table><thead><tr>'+glLetters(size).map(x=>'<th>'+x+'</th>').join('')+'<th>Q</th></tr></thead><tbody>'+glRows(size).map((r,i)=>'<tr>'+r.map(b=>'<td>'+b+'</td>').join('')+'<td><select id="gl-ans-'+i+'" aria-label="Salida combinación '+i+'"><option value="">—</option><option value="0">0</option><option value="1">1</option></select></td></tr>').join('')+'</tbody></table></div>'}
  if(kind==='formula')question='<p>Identifica la función correspondiente a esta expresión:</p><div class="formula">'+glFormula(g,size)+'</div>';
  if(kind==='kop'||kind==='fbd'){question='<p>Con '+glLetters(size).map((x,i)=>x+' = '+bits[i]).join(', ')+', ¿cuánto vale Q?</p>'+(kind==='kop'?glLadder(g,bits):glSymbol(g,bits,'fbd')).replace(/Q (?:· |\()[01]\)?/g,'Q').replace(/aria-label="[^"]*"/,'aria-label="Diagrama del ejercicio"').replaceAll('#008574','#8c9da6');answer='<div class="field"><label for="gl-response">Salida Q</label><select id="gl-response"><option value="">Selecciona</option><option value="0">0</option><option value="1">1</option></select></div>'}
  if(kind==='scl')question='<p>Identifica la función implementada:</p><pre class="gl-code">'+glSCL(g,size)+'</pre>';
  if(kind==='industry')question='<p>¿Qué función corresponde a este comportamiento?</p><p>'+glExamples[g].desc+'</p>';
  $('question').innerHTML=question;$('answer').innerHTML=answer;$('feedback').textContent='';$('explanation').innerHTML='';$('score').textContent='Aciertos: '+score+' / '+attempts;
 }
 function grade(reveal){if(answered)return;let ok=false;if(task.kind==='truth'){const rows=glRows(task.size),a=rows.map((_,i)=>$('ans-'+i).value);if(!reveal&&a.some(v=>v==='')){$('feedback').textContent='Completa todas las filas.';return}ok=!reveal&&rows.every((r,i)=>+a[i]===glEval(task.g,r))}else{const response=$('response').value;if(!reveal&&!response){$('feedback').textContent='Selecciona una respuesta.';return}ok=!reveal&&response===(['kop','fbd'].includes(task.kind)?String(task.q):task.g)}
  attempts++;if(ok)score++;answered=true;$('feedback').textContent=ok?'Correcto.':reveal?'Solución.':'Incorrecto.';$('score').textContent='Aciertos: '+score+' / '+attempts;$('explanation').innerHTML='<div class="note"><strong>'+task.g+'</strong> · '+glDesc[task.g]+'<div class="formula">'+glFormula(task.g,task.size)+'</div>'+(task.kind==='truth'?'Salidas en orden: '+glRows(task.size).map(r=>glEval(task.g,r)).join(', '):['kop','fbd'].includes(task.kind)?'Q = '+task.q:'')+'</div>';
 }
 $('practice-kind').onchange=newExercise;$('new').onclick=newExercise;$('grade').onclick=()=>grade(false);$('solution').onclick=()=>grade(true);$('practice-kind').value='symbol';$('speed').value='1000';stop();render();newExercise();
}

const themebutton=document.querySelector('#themebutton');function syncTheme(){const dark=document.documentElement.dataset.theme==='dark';themebutton.innerHTML=ico(dark?'sun':'moon');themebutton.setAttribute('aria-label',dark?'Activar tema claro':'Activar tema oscuro');themebutton.title=themebutton.getAttribute('aria-label');themebutton.setAttribute('aria-pressed',String(dark))}themebutton.onclick=()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('arilab.theme',document.documentElement.dataset.theme)}catch{}syncTheme()};syncTheme();document.querySelector('#globalsearch').innerHTML=ico('search');document.querySelector('#globalsearch').onclick=()=>{libraryQuery='';libraryModule='all';libraryKind='all';if(route()==='biblioteca'){libraryPage();document.querySelector('#searchtools').focus()}else{location.hash='biblioteca';requestAnimationFrame(()=>document.querySelector('#searchtools')?.focus())}};window.addEventListener('hashchange',navigate);navigate();
