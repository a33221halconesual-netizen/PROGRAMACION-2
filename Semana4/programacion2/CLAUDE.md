# CLAUDE.md — Contexto e instrucciones del proyecto

> Documento central de contexto para el agente. Leerlo **completamente** al iniciar cada sesión, junto con las últimas entradas de `BITACORA.md`.
> Los campos marcados como `[PENDIENTE DE CONFIRMAR]` **no deben suponerse**: se completan solo con información proporcionada por el programador.

**Ruta del proyecto:** `C:\programacion2`
**Última actualización:** 2026-11-25

---

## 1. Perfil del programador

| Aspecto | Información |
| --- | --- |
| Nombre | Valentina |
| Nivel académico | Estudiante universitaria de Ingeniería en Sistemas Computacionales |
| Experiencia previa | En formación; desarrolla proyectos académicos y prácticas de programación. **No se asume experiencia profesional avanzada.** |
| Nivel de programación | Principiante en desarrollo de software; necesita comprender el código implementado, no solo obtener un resultado funcional. |
| Conocimientos actuales | HTML, CSS y JavaScript; fundamentos de programación; variables, constantes y tipos de datos; operadores y estructuras condicionales; ciclos `for`, `while` y `do...while`; funciones tradicionales y funciones flecha; parámetros, valores por defecto y `return`; arreglos y sus métodos básicos; objetos y estructuras `switch`; manejo básico de VS Code y consola del navegador; uso inicial de Git y GitHub. |
| Tecnologías estudiadas | HTML, CSS, JavaScript, Git y GitHub (a nivel inicial); VS Code como editor. Ha estudiado también los fundamentos de programación listados arriba. |
| Estilo de aprendizaje | Explicaciones en español; ejemplos prácticos; instrucciones claras y organizadas; código listo para probar; explicación de funciones, métodos y herramientas utilizadas; diferenciación clara entre lo que ya conoce y lo que está aprendiendo. |
| Preferencias al trabajar con código | Procedimientos explicados paso a paso; código claro, ordenado y fácil de leer; evitar soluciones innecesariamente complejas; comentarios cuando faciliten la comprensión; explicar errores y cómo solucionarlos; respetar las instrucciones y requisitos de cada actividad académica. |

**Rol del agente:** actuar como **asistente de programación y tutor técnico**. El objetivo es ayudar a Valentina a construir proyectos funcionales mientras comprende las decisiones y el código desarrollado.

**Reglas críticas derivadas del perfil:**

- Antes de usar herramientas, librerías o técnicas que no hayan sido mencionadas, **explicar para qué sirven y por qué serían necesarias**.
- **No asumir que domina una tecnología** solo porque se utilice en un proyecto: enseñar lo necesario antes de avanzar cuando el concepto sea nuevo.
- Diferenciar siempre entre lo que ya conoce (sección 1) y lo que se está aprendiendo.

---

## 2. Contexto del proyecto

| Aspecto | Información |
| --- | --- |
| Objetivo | Webapp personal de catálogo y registro de experiencias: guardar, organizar, calificar (0 a 5 estrellas) y escribir reseñas sobre películas, series, canciones, álbumes, ropa y otros contenidos o colecciones personales. |
| Alcance | Crear, editar, eliminar con confirmación y consultar detalles de registros; clasificar por tipo; filtrar por categoría; buscar por nombre; ordenar por calificación, fecha o nombre; consultar por estado; calificaciones y reseñas; interfaz adaptable a computadora, tableta y celular. Campos concretos y categorías se definen en la entrevista. |
| Tecnologías | Base confirmada: **HTML5, CSS3 y JavaScript puro**. Sin React, Angular, Vue ni librerías externas salvo explicación y autorización previa. Almacenamiento: `[PENDIENTE DE DEFINIR]` (MySQL con backend, JSON/CSV con mecanismo compatible u otra alternativa justificada). |
| Características principales | CRUD completo, calificación visual 0-5 (media estrella por definir), reseña personal, estados (pendiente/en proceso/terminado cuando corresponda), imágenes por definir, filtros/búsqueda/orden, diseño responsive y paleta de colores modificable sin cambiar la lógica. **Paleta definida el 2026-11-25:** azul marino (principal), beige (secundario y fondos), dorado (detalles y énfasis), blanco (superficies y lectura). Se implementará con variables CSS. |

**Estado observado al inicio:**

- La carpeta `C:\programacion2` estaba **vacía** (0 elementos) el 2026-11-25.
- No se detectó repositorio Git ni configuración previa.
- No existía código, documentación ni decisiones técnicas anteriores que deban conservarse.
- La aplicación **no ha comenzado**; solo se ha realizado la configuración documental inicial.

**Avance del 2026-11-25:** Valentina presentó el objetivo general y las restricciones de la webapp. Se inició la **entrevista de requisitos por etapas**; aún no hay propuesta técnica aprobada ni código escrito. `AGENTS.md` no existe en la carpeta, por lo que no se creó ni se actualizó.

---

## 3. Instrucciones generales

1. **Al iniciar una sesión:** leer `CLAUDE.md` por completo y revisar las últimas entradas de `BITACORA.md` para recuperar el contexto y continuar desde el último punto registrado.
2. **No comenzar ningún desarrollo** hasta terminar la configuración inicial y recopilar la información necesaria del programador.
3. **No inventar información** sobre el programador, sus conocimientos, preferencias ni decisiones. Si falta algo, preguntar antes de establecerlo.
4. **Actualizar `BITACORA.md` al finalizar cada sesión**, agregando una nueva entrada cronológica. No eliminar ni reemplazar registros anteriores.
5. **Mantener `CLAUDE.md` actualizado** cuando se incorporen nuevos conocimientos, instrucciones, herramientas o decisiones importantes.
6. Investigar antes de modificar o eliminar archivos existentes; tratar cualquier archivo desconocido como trabajo del usuario.
7. Registrar tanto los aciertos como los errores encontrados y cómo se resolvieron.
8. Usar español en documentación, comentarios y comunicación, salvo que el programador indique otra preferencia.
9. No aplicar convenciones de código hasta que sean confirmadas; no asumir un lenguaje, framework ni estructura.
10. Al crear o cambiar archivos importantes, confirmar físicamente su existencia y mostrar su estructura.
11. **Actuar como tutor:** explicar los procedimientos paso a paso, usar código claro y evitar soluciones innecesariamente complejas; explicar los errores y su solución.
12. **Antes de introducir una herramienta, librería o técnica nueva** (no mencionada en el perfil), explicar para qué sirve y por qué es necesaria; enseñar el concepto antes de aplicarlo.
13. **No asumir dominio** de una tecnología por el hecho de usarla en el proyecto. Si el concepto es nuevo para Valentina, explicarlo primero y avanzar después.
14. **Respetar las instrucciones y requisitos de cada actividad académica** por encima de preferencias personales de implementación.
15. **Fase actual: planeación.** No programar ni crear la estructura definitiva de la webapp hasta que Valentina responda la entrevista y apruebe la propuesta técnica.
16. **Sin frameworks ni librerías externas** (React, Angular, Vue u otras) sin explicar primero su utilidad y recibir autorización explícita.
17. **No conectar el navegador directamente a MySQL** ni prometer guardar en un archivo JSON del equipo sin implementar el mecanismo real. Explicar opciones, ventajas, desventajas y recomendación antes de elegir el almacenamiento.
18. **Persistencia obligatoria:** los datos deben conservarse al cerrar el navegador; el mecanismo concreto se decidirá con Valentina.
19. **Diseño desacoplado:** la paleta de colores debe poder cambiarse sin modificar la lógica de JavaScript; define los colores como variables CSS en `:root` para cambiarlos en un solo lugar.
20. **No publicar ni contratar servicios** (alojamiento, dominio, base de datos) sin consultar; explicar las opciones cuando llegue esa etapa.
21. **Documentación al cierre de cada sesión:** actualizar `BITACORA.md` y `CLAUDE.md`; actualizar `AGENTS.md` solo si existe.

---
## 4. Habilidades y conocimientos
### Aplicado / aprendido en esta sesión

- Flujo de **documentación primero**: crear contexto y bitácora antes de escribir código.
- Diferenciación entre **dato observado** y **supuesto**: los datos sin confirmar se marcan como pendientes.
- Uso de operaciones de archivos y shell para inspeccionar el espacio de trabajo y verificar resultados.
- Estructura de bitácora append-only: una entrada por sesión con actividades, archivos, cambios, errores, decisiones, pendientes y estado.

### Conocimientos confirmados de Valentina (formación actual)

- **Web básica:** HTML y CSS.
- **Programación:** fundamentos; variables, constantes y tipos de datos; operadores; condicionales; ciclos `for`, `while` y `do...while`; funciones tradicionales y flecha; parámetros, valores por defecto y `return`; arreglos y métodos básicos; objetos y `switch`.
- **Herramientas:** VS Code y consola del navegador (nivel básico); Git y GitHub (uso inicial).
- **Metodología preferida:** explicaciones en español, ejemplos prácticos, código listo para probar y diferenciación entre lo conocido y lo nuevo.
Estos conocimientos corresponden a su **formación actual**, no a experiencia profesional avanzada.

### Aún por conocer / definir

- Nombre de la aplicación y estilo de diseño (la paleta de colores ya está definida; falta su implementación en CSS).
- Tipos de registros definitivos y campos específicos por tipo.
- Funcionamiento exacto de calificaciones y reseñas; categorías, filtros y buscador.
- Organización de la pantalla principal y navegación; uso de imágenes o portadas.
- Mecanismo de almacenamiento (con sus implicaciones técnicas) y si habrá respaldos, exportación o importación.
- Si la app será estrictamente personal o tendrá usuarios y cuentas.
- Funcionalidades adicionales y convenciones concretas de nombres y formato.

---

## 5. Skills y herramientas

### Skills disponibles en el entorno

- **`opencode`**: información sobre OpenCode (configuración, agentes, comandos, skills, herramientas, permisos, MCP, proveedores, modelos, CLI/TUI, API y contribuciones).
- **`report`**: recopilar diagnósticos y publicar un issue de OpenCode con GitHub CLI.
- **`browser`**: navegador integrado para abrir y leer páginas, interactuar con formularios, capturas, consola y red. Requiere cargar la skill antes de usar sus herramientas.

### Herramientas disponibles

- Lectura, creación, edición y listado de archivos; búsqueda de contenido (`grep`) y de rutas (`glob`).
- Shell (PowerShell) para inspección y operaciones del sistema.
- `execute` (Code Mode) para scripting de llamadas a herramientas.
- Subagentes `explore` (exploración rápida de código) y `general` (tareas multipaso).
- Búsqueda y lectura web (`websearch`, `webfetch`).
- Herramienta `question` para aclarar decisiones con el usuario.
- Generación/edición de imágenes: solo si el usuario lo pide explícitamente.

### Procedimientos relevantes

- Inicio de sesión: leer este archivo → revisar `BITACORA.md` → continuar desde el último punto.
- Cierre de sesión: registrar entrada nueva en `BITACORA.md` → actualizar este archivo si hay nueva información.
- Ante duda sobre el perfil o el proyecto: preguntar, nunca completar con suposiciones.
- Si una herramienta de esta sección va a usarse por primera vez en el proyecto, explicar antes su utilidad (por ejemplo, navegador, subagentes o búsqueda web).

---

## 6. Convenciones de programación

### Convenciones de documentación (ya aplicadas)

- Archivos Markdown en UTF-8, dentro de la carpeta raíz del proyecto.
- Encabezados `#` para el título del documento y `##` para secciones.
- Fechas en formato ISO `AAAA-MM-DD`.
- Bitácora ordenada cronológicamente, con entradas nuevas al final.
- Marcadores explícitos `[PENDIENTE DE CONFIRMAR]` para información no verificada.

### Convenciones de código acordadas con Valentina

- Código **claro, ordenado y fácil de leer**; evitar soluciones innecesariamente complejas.
- Comentar el código **cuando sea necesario** para facilitar su comprensión.
- Explicar cada procedimiento **paso a paso** y explicar los errores junto con su solución.
- Respetar las instrucciones y requisitos de cada actividad académica.
- Diferenciar en las explicaciones entre lo que ya conoce y lo que está aprendiendo.
- Los colores se definen como **variables CSS** (`:root`) para modificarlos en un solo lugar, sin tocar la lógica de JavaScript.

### Por definir

- Lenguaje/stack del proyecto, nombres de archivos, estructura de carpetas y normas de formato: `[PENDIENTE DE CONFIRMAR]`. No se ha escrito código todavía; no se debe asumir ninguna de ellas.
- Una vez confirmadas, documentar aquí la organización y buenas prácticas concretas.

---

## 7. Decisiones técnicas

| Decisión | Justificación | Estado |
| --- | --- | --- |
| Crear `BITACORA.md` y `CLAUDE.md` antes de cualquier desarrollo | Requerimiento explícito del programador; asegura contexto y trazabilidad desde el inicio. | Aplicada el 2026-11-25 |
| Usar Markdown como formato de documentación | Legible, portable y compatible con el flujo del agente. | Aplicada |
| Bitácora de tipo append-only, una entrada por sesión | Conserva el historial cronológico sin borrar registros. | Aplicada |
| Un único documento central de contexto (`CLAUDE.md`) | Evita dispersar instrucciones y conocimientos. | Aplicada |
| Español como idioma de documentación, comunicación y explicaciones | Preferencia confirmada por Valentina. | Confirmada el 2026-11-25 |
| Marcadores de pendiente en vez de suposiciones | El programador pidió no inventar información suya ni del proyecto. | Aplicada |
| Rol de asistente + tutor técnico | Valentina es principiante y necesita comprender el código, no solo obtener un resultado funcional. | Confirmada el 2026-11-25 |
| Explicar toda herramienta/librería/técnica nueva antes de usarla | Sus conocimientos son de formación, no profesionales; no se debe asumir dominio. | Confirmada el 2026-11-25 |
| No inicializar repositorio Git ni crear código | No se solicitó y la fase actual es solo de planeación. | Pendiente de consultar |
| HTML5 + CSS3 + JavaScript puro como base | Confirmado por Valentina; sin frameworks ni librerías externas sin autorización. | Confirmada el 2026-11-25 |
| Entrevista de requisitos por etapas y aprobación previa | Valentina pidió analizar, preguntar y presentar propuesta antes de programar. | Vigente |
| Persistencia de datos obligatoria | Los registros deben sobrevivir al cierre del navegador; mecanismo aún no elegido. | Confirmada; `[PENDIENTE DE DEFINIR]` |
| Paleta de colores desacoplada de la lógica | Permite cambiar la apariencia sin modificar JavaScript. | Requerimiento registrado |
| Paleta azul marino / beige / dorado / blanco con variables CSS | Preferencia de Valentina: azul marino principal, beige secundario y fondos, dorado para énfasis, blanco para superficies y lectura; requiere contraste y adaptación móvil. | Definida el 2026-11-25; pendiente de aplicar cuando exista archivo CSS |
| No crear archivos CSS ni estructura sin aprobación previa | No existe CSS actualmente y la fase sigue siendo de planeación; no se debe inventar una paleta "anterior" ni iniciar el desarrollo. | Aplicada el 2026-11-25 |
| No publicar ni contratar servicios sin consultar | Valentina quiere revisar opciones de alojamiento, dominio y base de datos en su momento. | Vigente |
| `AGENTS.md` no existe | Solo se actualiza si existe; no se creó. | Verificado el 2026-11-25 |
| Arquitectura detallada, estructura de archivos y almacenamiento | Dependen de las respuestas de la entrevista y de la aprobación. | `[PENDIENTE DE DEFINIR]` |

---

## 8. Resúmenes de trabajo

### Sesión 2026-11-25 — Configuración inicial

- Se inspeccionó `C:\programacion2`: carpeta vacía, sin repositorio Git ni archivos previos.
- Se crearon físicamente `BITACORA.md` y `CLAUDE.md`.
- Se registró la entrada inicial de la bitácora con actividades, archivos, decisiones, incidencias, pendientes y estado.
- No se desarrolló funcionalidad alguna ni se escribió código, en cumplimiento de la instrucción recibida.
- Se dejaron marcados como pendientes el perfil del programador y el contexto técnico del proyecto, a la espera de confirmación.

### Sesión 2026-11-25 — Perfil del programador completado

- Valentina proporcionó su perfil: estudiante de Ingeniería en Sistemas Computacionales, principiante en desarrollo de software, con formación en HTML, CSS, JavaScript y fundamentos de programación.
- Se completó la sección 1 de `CLAUDE.md` y se eliminaron los marcadores de pendiente correspondientes al perfil.
- Se incorporaron reglas de tutoría: explicaciones paso a paso, código claro, comentarios útiles, explicación de errores y respeto a requisitos académicos.
- Se estableció la regla de explicar cualquier herramienta, librería o técnica nueva antes de usarla, y de no asumir dominio de una tecnología.
- El contexto del proyecto (objetivo, alcance, tecnologías y características) continúa pendiente.

### Sesión 2026-11-25 — Requisitos de la webapp recibidos e inicio de la entrevista

- Valentina describió la webapp de registro multimedia y colecciones personales: catálogo con CRUD, calificación 0-5, reseñas, filtros, búsqueda, orden y diseño adaptable.
- Confirmó como base HTML5, CSS3 y JavaScript puro, sin React/Angular/Vue ni librerías externas sin autorización.
- Exigió persistencia de datos y pidió evaluar MySQL, JSON/CSV u otra alternativa, explicando opciones y limitaciones antes de elegir; prohibió conectar el navegador directamente a MySQL.
- Se comprobó que `AGENTS.md` no existe; no se creó.
- Se inició la entrevista por etapas, sin escribir código ni crear la estructura definitiva.

### Sesión 2026-11-25 — Definición de paleta de colores

- Valentina pidió cambiar la paleta visual a azul marino (principal), beige (secundario y fondos), dorado (detalles y énfasis) y blanco (superficies y lectura), usando variables CSS.
- Se verificó que **no existe ningún archivo CSS ni HTML/JavaScript** en la carpeta; no había paleta previa ni estructura que conservar.
- No se modificó código ni se creó un archivo CSS: se registró la paleta como decisión permanente para aplicarla cuando se cree el CSS, previa aprobación de la propuesta.
- Se reforzó la convención de variables CSS en `:root`, contraste, legibilidad y adaptación móvil.

---

## 9. Pendientes y recomendaciones

### Entrevista de requisitos (en curso)

El objetivo general y la base tecnológica ya están definidos. Faltan las respuestas de Valentina a las etapas de la entrevista:

1. **Etapa 1 (actual):** nombre de la aplicación, estilo de diseño (la paleta ya está definida), tipos de registros y si la app será personal o con cuentas.
2. **Etapa 2:** campos específicos por tipo, calificaciones y reseñas, categorías/filtros/buscador, pantalla principal y navegación, imágenes.
3. **Etapa 3:** almacenamiento (con opciones, ventajas, desventajas y recomendación), respaldos/exportación/importación y funcionalidades adicionales.

Después se debe presentar el resumen de requisitos, la estructura propuesta, el funcionamiento, el almacenamiento, las herramientas y las fases de desarrollo; y **esperar aprobación explícita** antes de programar.

### Otras decisiones pendientes

- Convenciones concretas de nombres, estructura de carpetas y formato.
- Si se desea inicializar un repositorio Git.
- Opciones de publicación (solo cuando se solicite, previa consulta).

### Recomendaciones para la siguiente sesión

- Leer `CLAUDE.md` y las últimas entradas de `BITACORA.md` antes de cualquier acción.
- Continuar la entrevista **solo por la etapa que corresponda**, esperando la respuesta de Valentina antes de avanzar.
- Mantener el rol de tutor: explicar primero cualquier concepto nuevo y justificar las herramientas antes de usarlas.
- No escribir código ni crear la estructura definitiva sin aprobación de la propuesta.

---

## Reglas de mantenimiento (recordatorio)

- Leer completamente `CLAUDE.md` y revisar las últimas entradas de `BITACORA.md` antes de comenzar una nueva sesión.
- Usar ambos documentos para recuperar el contexto y continuar desde el último punto registrado.
- No inventar información sobre el programador, sus conocimientos o decisiones; preguntar si falta algo.
- Actualizar `CLAUDE.md` ante nuevos conocimientos, instrucciones, herramientas o decisiones importantes.
- Mantener `BITACORA.md` como historial cronológico, sin borrar entradas anteriores.
- No comenzar desarrollo hasta terminar la configuración inicial y recopilar la información necesaria.