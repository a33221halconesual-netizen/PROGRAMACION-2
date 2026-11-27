```javascript
// R: Variable para seleccionar qué ejercicio queremos ejecutar.
const ejercicio = "A";

// R: switch permite ejecutar únicamente el ejercicio seleccionado.
switch (ejercicio) {

    case "A":

        // R: Obtiene todos los elementos li mediante una colección dinámica.
        const v = document.getElementsByTagName("li");

        // R: Obtiene todos los elementos li mediante una colección estática.
        const f = document.querySelectorAll("li");

        // R: Elimina el primer elemento li encontrado.
        document.querySelector("li").remove();

        // R: Imprime la cantidad de elementos que tiene cada colección.
        console.log(v.length, f.length);

        break;

    case "B":

        // R: Busca el elemento que tiene la clase activo.
        const a = document.querySelector(".activo");

        // R: Obtiene el texto del siguiente elemento HTML.
        console.log(a.nextElementSibling.textContent);

        // R: Busca el elemento ul más cercano y muestra su identificador.
        console.log(a.closest("ul").id);

        break;

    case "C":

        // R: Busca el elemento h1 del documento.
        const h = document.querySelector("h1");

        // R: Muestra el nombre de la etiqueta del siguiente elemento HTML.
        console.log(h.nextElementSibling.tagName);

        // R: Muestra el tipo del siguiente nodo, incluyendo espacios o saltos de línea.
        console.log(h.nextSibling.nodeType);

        break;

    case "D":

        // R: Busca el elemento que tiene el identificador caja.
        const c = document.getElementById("caja");

        // R: Cambia el contenido por texto, sin interpretar etiquetas HTML.
        c.textContent = "<b>x</b>";

        // R: Guarda la cantidad de elementos HTML hijos que tiene la caja.
        const a = c.children.length;

        // R: Cambia el contenido interpretando la etiqueta como HTML.
        c.innerHTML = "<b>x</b>";

        // R: Muestra la cantidad de elementos hijos antes y después del cambio.
        console.log(a, c.children.length);

        break;

    default:

        // R: Se ejecuta cuando se selecciona una opción incorrecta.
        console.log("Ejercicio no válido");

}
```