# Taller DevTools — DOM y eventos

Taller de la semana 4: «Cambia la página sin tocar el archivo».

## Archivos

| Archivo | Para qué se usa |
| --- | --- |
| `index.html` | Página base, sin script. Muestra «Hola». Se usa en las pruebas de Elements y Consola. |
| `index-appjs.html` | La misma página con `app.js` enlazado al final del `body`. Muestra «otro» al cargar. |
| `index-head-error.html` | La misma página con el `script` en el `head` y sin `defer`. Sirve para ver el error. |
| `app.js` | Cambia el texto del `h1` a «otro». Es el mismo cambio que se hizo en la consola. |

## Prueba rápida

1. Abrir `index.html` y presionar F12 → pestaña Elements → editar el `h1` → recargar.
2. En `index.html`, abrir la Consola y ejecutar:
   `document.querySelector("h1").textContent = "otro";`
3. Abrir `index-appjs.html`: el `h1` aparece como «otro» sin tocar el HTML.
4. Abrir `index-head-error.html` y mirar la Consola: aparece el error de `null`.
5. Para volver a la versión funcional, abrir `index-appjs.html` (o `index.html` para la página base).

Todo se registra en `../../DOCUMENTACION/BITACORA.md`.
