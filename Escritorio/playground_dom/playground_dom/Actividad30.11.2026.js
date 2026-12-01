```javascript
"use strict";

// R: Función que crea un elemento li y devuelve el elemento sin insertarlo.
function crearItem(texto, clase = "") {

    // R: Crea un elemento li.
    const li = document.createElement("li");

    // R: Coloca el texto dentro del li sin interpretar etiquetas HTML.
    li.textContent = texto;

    // R: Si se indica una clase, se agrega al elemento.
    if (clase !== "") {
        li.className = clase;
    }

    // R: Devuelve el elemento li creado.
    return li;
}


// R: Función que agrega varios elementos li a una lista.
function llenarLista(lista, textos) {

    // R: Crea un fragmento para guardar temporalmente los elementos.
    const fragmento = document.createDocumentFragment();

    // R: Recorre todos los textos del arreglo.
    for (let i = 0; i < textos.length; i++) {

        // R: Crea un li utilizando la función crearItem.
        const li = crearItem(textos[i]);

        // R: Agrega el li al fragmento.
        fragmento.appendChild(li);
    }

    // R: Guarda la cantidad de elementos que se van a agregar.
    const cantidad = textos.length;

    // R: Agrega todos los elementos del fragmento a la lista.
    lista.appendChild(fragmento);

    // R: Devuelve la cantidad de elementos agregados.
    return cantidad;
}


// R: Función que construye una tabla con los nombres y calificaciones.
function tablaDeNotas(alumnos) {

    // R: Crea una tabla.
    const tabla = document.createElement("table");

    // R: Crea una fila para los encabezados.
    const encabezado = tabla.insertRow();

    // R: Crea las celdas de los encabezados.
    const celdaNombre = encabezado.insertCell();
    const celdaCalificacion = encabezado.insertCell();

    // R: Escribe los encabezados como texto.
    celdaNombre.textContent = "Alumno";
    celdaCalificacion.textContent = "Calificación";

    // R: Recorre el arreglo de alumnos.
    for (let i = 0; i < alumnos.length; i++) {

        // R: Crea una nueva fila.
        const fila = tabla.insertRow();

        // R: Crea las celdas de nombre y calificación.
        const nombre = fila.insertCell();
        const calificacion = fila.insertCell();

        // R: Coloca los datos del alumno.
        nombre.textContent = alumnos[i].nombre;
        calificacion.textContent = alumnos[i].calif;

        // R: Si la calificación es menor que 6, agrega la clase reprueba.
        if (alumnos[i].calif < 6) {
            fila.className = "reprueba";
        }
    }

    // R: Devuelve la tabla sin insertarla en la página.
    return tabla;
}


// ====================================================================
// PRUEBAS DE LAS TRES FUNCIONES
// ====================================================================

// R: Prueba la función crearItem.
const item1 = crearItem("Hi");
console.log(item1);
// -> <li>Hi</li>

const item2 = crearItem("Hi", "x");
console.log(item2);
// -> <li class="x">Hi</li>


// R: Prueba la función llenarLista.
const ul = document.getElementById("lista");

console.log(llenarLista(ul, ["a", "b"]));
// -> 2

console.log(ul.children.length);
// -> 3


// R: Prueba la función tablaDeNotas.
const alumnos = [
    { nombre: "Ana", calif: 9 },
    { nombre: "Beta", calif: 5 }
];

const t = tablaDeNotas(alumnos);

// R: Muestra la cantidad de filas de la tabla.
console.log(t.rows.length);
// -> 3

// R: Muestra la clase de la tercera fila.
console.log(t.rows[2].className);
// -> reprueba

// R: Inserta la tabla en el elemento tabla-destino del HTML.
document.getElementById("tabla-destino").appendChild(t);
```