# Instrucciones de desarrollo de Automatika

Estas instrucciones son aplicables a todo el repositorio y a los agentes de desarrollo.

## Propósito y restricciones

- Plataforma educativa en español para FP de Automatización y Robótica Industrial.
- Mantener la aplicación estática y compatible con GitHub Pages. No añadir servidor ni dependencias de ejecución externas sin justificación.
- Priorizar exactitud técnica, claridad didáctica, accesibilidad y experiencia de usuario frente a cantidad de funciones.
- No ampliar el catálogo si un apartado especializado en un laboratorio existente resuelve la necesidad.
- No cambiar marca, logo, favicon ni imágenes aprobadas sin petición. No reducir la resolución de originales de manera silenciosa.

## Convenciones técnicas y gráficas

- Puertas digitales ANSI por defecto; IEC como alternativa. En KOP, FBD y GRAFCET respetar la simbología propia de cada lenguaje.
- Mostrar negaciones algebraicas con barra superior, también para grupos y negaciones dobles. Separar representación HTML/SVG del texto editable del analizador.
- Verde = nivel lógico 1, gris = 0, ámbar = indefinido; destacar selección con un código diferente. No confundir selección, estado y camino lógico activo.
- Evitar textos superpuestos, cables que atraviesen símbolos, ejes sin unidades y curvas indistinguibles. Verificar contraste, tema oscuro, tamaños móviles y zoom.
- Modelos Siemens: distinguir tipo, patrón y dirección; validar los operandos antes de operar. Consultar documentación oficial de STEP 7 para instrucciones y conversiones. No presentar un modelo genérico como emulación exacta.
- Circuitos integrados: contrastar pinout, polaridad y habilitación con la hoja de datos del componente concreto. Diferenciar modelo lógico de circuito eléctrico.
- No presentar ejemplos didácticos como sistemas de seguridad certificados ni como programas listos para una máquina real.

## Compatibilidad y organización

- Conservar rutas hash anteriores y acceso directo a apartados; respetar claves de almacenamiento existentes y esquemas JSON de proyectos.
- Preferir cambios pequeños y reversibles. No modificar motores ajenos al alcance de la revisión.
- Separar progresivamente cálculos y simulación de interfaz. Reutilizar componentes de diagramas, controles y tablas cuando sea útil.
- Evitar globals nuevos con nombres genéricos, identificadores DOM duplicados, intervalos activos tras navegar y escuchadores acumulados.
- Validar datos de entrada, escapar contenido de usuario y gestionar errores explícitamente.
- Las operaciones de 32 bits sin signo requieren cuidado con operadores bit a bit de JavaScript. Usar BigInt o aritmética adecuada cuando se necesite precisión exacta.

## Proceso de trabajo

1. Leer README, ROADMAP, CHANGELOG y VALIDATION; inspeccionar el código real y la versión de main.
2. Reproducir el problema con un caso de prueba o describir el cambio solicitado.
3. Implementar únicamente el alcance acordado y conservar compatibilidad.
4. Ejecutar pruebas de sintaxis, casos de referencia, extremos y regresión. Para interfaz, probar navegación y controles reales cuando haya navegador disponible.
5. Actualizar CHANGELOG y VALIDATION; ROADMAP si cambian prioridades. Actualizar versión visible y caché de recursos si cambia la aplicación.
6. Publicar los cambios acordados en main, conservando el historial. No forzar refs ni sobrescribir cambios concurrentes.
7. Comprobar el resultado de GitHub Pages por commit. Diferenciar commit integrado, despliegue completado y comprobación visual en navegador real.

## Reglas de validación

- Una prueba de modelo no equivale a una prueba visual ni funcional en navegador.
- Un DOM simulado no sustituye a Playwright o a pruebas manuales.
- Registrar versión, alcance, entradas de referencia, resultado, limitaciones e incidencias conocidas.
- Nunca declarar una prueba realizada si no se ha ejecutado. Si falta acceso a navegador o documentación, explicitarlo.
- No considerar un laboratorio estable hasta superar los criterios aplicables de VALIDATION.md.
- Antes de v0.14 se pueden incorporar pruebas pequeñas y reutilizables; Vitest, Playwright y CI son objetivos, no dependencias existentes.

## Versionado

Incrementos v0.13.x para mejoras durante la revisión; cambios de fase según ROADMAP. Los cambios puramente documentales no requieren modificar la versión de la web. Cada cambio funcional debe quedar registrado en CHANGELOG.
