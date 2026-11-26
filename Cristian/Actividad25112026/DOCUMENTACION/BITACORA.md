# Bitácora de actividades

Registro cronológico de avances, decisiones, errores y pruebas de las actividades de Valentina.

---

## 2026-11-25 — Configuración inicial del entorno

- **Actividad:** Preparación de la carpeta de trabajo y documentación base (no es una actividad del profesor).
- **Instrucciones recibidas:** Configurar el entorno antes de desarrollar cualquier actividad; esperar a que Valentina comparta las instrucciones del profesor.
- **Objetivo:** Organizar la carpeta de trabajo y dejar los documentos de contexto y bitácora listos para futuras sesiones.
- **Estado inicial de la carpeta:** Vacía. No existían proyectos ni documentación previa que conservar o actualizar.
- **Archivos creados:**
  - `DOCUMENTACION/CLAUDE.md`: perfil de Valentina, función del asistente, reglas de código y formato de entrega.
  - `DOCUMENTACION/AGENTS.md`: instrucciones generales para agentes que trabajen en el proyecto.
  - `DOCUMENTACION/BITACORA.md`: este registro.
  - `ACTIVIDADES/README.md`: nota breve sobre dónde se guardará cada actividad.
- **Conceptos utilizados:** Organización de carpetas, documentación de contexto, continuidad entre sesiones.
- **Solución implementada:** Se crearon las carpetas `ACTIVIDADES/` y `DOCUMENTACION/` con sus archivos base, sin modificar trabajos anteriores.
- **Errores encontrados:** Ninguno.
- **Pruebas realizadas:** Se revisó el contenido de la carpeta antes y después de la creación de archivos; se confirmó que no había archivos previos.
- **Estado:** Completado.
- **Pendientes:** Esperar la actividad que comparta Valentina con las instrucciones del profesor.

---

## 2026-11-25 — Taller DevTools — DOM y eventos

- **Nombre de la actividad:** Taller DevTools — DOM y eventos («Cambia la página sin tocar el archivo»), semana 4, taller de 15 minutos.
- **Instrucciones del profesor:**
  1. Elements: abrir la página, F12, pestaña Elements, hacer doble clic en el texto del `h1`, cambiarlo y recargar para ver que vuelve «Hola».
  2. Consola: ejecutar `document.querySelector("h1").textContent = "otro";` y observar el cambio.
  3. app.js: pasar el cambio al archivo externo `app.js`, vincularlo al HTML, mover la etiqueta `script` al `head` sin `defer` y observar el error.
  - Pregunta en pareja: ¿por qué al recargar vuelve «Hola»? Respuesta guiada: el HTML no cambió, solo cambió el árbol en memoria.
- **Objetivo:** Comprender la diferencia entre el HTML guardado en disco, el DOM en memoria y la ejecución de JavaScript, incluyendo el efecto de la ubicación del `script` y de `defer`.
- **Archivos creados:**
  - `ACTIVIDADES/TALLER_DEVTOOLS_DOM_EVENTOS/index.html`: página base sin script; muestra «Hola» para las pruebas de Elements y Consola.
  - `ACTIVIDADES/TALLER_DEVTOOLS_DOM_EVENTOS/index-appjs.html`: misma página con `app.js` al final del `body`; muestra «otro» al cargar.
  - `ACTIVIDADES/TALLER_DEVTOOLS_DOM_EVENTOS/index-head-error.html`: misma página con el `script` en el `head` sin `defer`; demuestra el error.
  - `ACTIVIDADES/TALLER_DEVTOOLS_DOM_EVENTOS/app.js`: cambia el texto del `h1` a «otro».
  - `ACTIVIDADES/TALLER_DEVTOOLS_DOM_EVENTOS/README.md`: guía rápida para elegir cada archivo y volver a la versión funcional.
- **Archivos modificados:**
  - `DOCUMENTACION/CLAUDE.md`: se actualizaron los conocimientos y el estado actual.
  - `DOCUMENTACION/BITACORA.md`: se agregó esta entrada sin borrar la anterior.
- **Conceptos utilizados:** DOM, árbol DOM en memoria, DevTools (Elements y Consola), `document.querySelector`, `.textContent`, vinculación de un archivo JavaScript externo, momento de ejecución del `script`, `head` sin `defer` y `defer`.
- **Solución implementada:** Se mantuvo un solo proyecto con tres variantes de HTML que comparten el mismo `h1` y el mismo `app.js`, de modo que cada procedimiento del profesor se prueba por separado sin mezclar estados. La versión funcional deja el `script` al final del `body`.
- **Errores encontrados y cómo se resolvieron:** Al probar con el `script` en el `head` sin `defer` apareció el error esperado: `TypeError: Cannot set properties of null (setting 'textContent')`. No se corrigió en esa variante porque el profesor pidió observarlo; se documentó `index-appjs.html` como forma de volver a la versión funcional. Explicación: el navegador aún no había creado el `h1` cuando se ejecutó el script.
- **Pruebas realizadas:** Sí se ejecutaron en un navegador real mediante el navegador integrado, sirviendo la carpeta con `python -m http.server 8765`:
  - `index.html` mostró «Hola» al cargar.
  - Tras ejecutar en consola `document.querySelector("h1").textContent = "otro"`, el texto pasó a «otro».
  - Tras recargar, volvió a «Hola».
  - `index-appjs.html` mostró «otro» sin errores en consola.
  - `index-head-error.html` mantuvo «Hola» y mostró el `TypeError` indicado arriba.
- **Estado:** Completado y verificado.
- **Pendientes:** Ninguno para esta actividad. Quedar a la espera de la siguiente instrucción del profesor.
