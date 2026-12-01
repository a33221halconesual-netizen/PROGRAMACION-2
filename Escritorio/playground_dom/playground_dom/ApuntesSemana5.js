"use strict";
/* ====================================================================
   PLAYGROUND · DOM y eventos  (Programación 2 · Semana 4)

   Cómo se usa
   1. Abre esta carpeta con Live Server y la consola del navegador (F12).
   2. Escribe tu código DENTRO de los bloques { ... } de cada ejercicio.
      Así dos ejercicios pueden usar el mismo nombre (por ejemplo
      "const lista") sin chocar entre sí.
   3. Los comentarios "// TODO" dicen qué se pide. Bórralos al terminar.
   4. Si la consola dice "Cannot read properties of null", imprime la
      búsqueda con console.log(...): casi siempre el id está mal escrito.
   5. Cada recarga deja la página como al principio. Si un ejercicio
      cambia el DOM, comenta el anterior antes de probar el siguiente.

   Este archivo se carga con defer: los elementos del HTML ya existen.
   ==================================================================== */
console.log("Playground cargado:", document.title);

/* ====================================================================
   DATOS · registro de acceso del laboratorio (semana 3)
   Es un solo texto capturado a mano: hay espacios de más, mayúsculas
   mezcladas, eventos vacíos, matrículas mal escritas y tipos que no existen.
   Está al principio y fuera de los bloques para que lo puedas usar desde cualquiera.
   ==================================================================== */
const registro = " 2024101:entrada;2024102 : Entrada;2024103:ENTRADA;;2024104:entrada ;2024101:salida;abc123:entrada;2024105:Entrada;  2024106 :entrada  ;2024102:SALIDA;2024107:baño;2024108:entrada;2024108:entrada;20241:entrada;2024109:Salida;2024110:entrada;;;2024103:salida;2024111;2024112 : ENTRADA ;20241130:entrada;2024104:salida;2024113:entrada;2024101:entrada;2024114:Comida;2024105:SALIDA ;  ;2024115:entrada;2024106:salida;2024116:entrada ;2024117:entrada;2024110:Salida;2024118:entrada;2024112:salida;2024119 :entrada;2024120:ENTRADA;2024121:entrada;2024113:SALIDA;2024122:entrada ;2024123:entrada";

/* ====================================================================
   LUNES 23 · ¿Qué es el DOM? y tipos de nodos
   ==================================================================== */
// 1. DevTools: cambia el texto del h1 desde app.js.
{
  // R: Selecciona el primer elemento h1 y cambia su texto.
  document.querySelector("h1").textContent = "otro";
}

// 2. Nodos: ¿por qué childNodes y children no miden lo mismo?
{
    const ul = document.getElementById("lista");
    console.log(ul.nodeType, ul.nodeName);
    // - 1 UL
    console.log(ul.childNodes.length, ul.children.length);
    // - 7 3
    console.log(ul.firstChild.nodeType);
    // - 3
    console.log(ul.firstElementChild.textContent);
}

// 3. Navegar el árbol desde el elemento con la clase "activo".
{
    const activo = document.querySelector(".activo");
    console.log(activo.previousElementSibling.textContent);
    // - Uno
    console.log(activo.nextElementSibling.textContent);
    // - Tres
    console.log(activo.parentElement.id);
    // - Lista
    console.log(activo.closest("ul").tagName);
    // - UL
}

/* ====================================================================
   MARTES 24 · Seleccionar, contenido y crear nodos
   ==================================================================== */
// 4. Predice antes de ejecutar (casos A a D de la diapositiva).
{
const lista = document.getElementById("lista");
const li = document.createElement("li");
li.textContent = "Cuatro";
li.classList.add("nuevo");
lista.append(li);
console.log(lista.lastElementChild.outerHTML);
// -> <li class="nuevo">Cuatro</li>
lista.children[1].remove(); // quita "Dos"
console.log(lista.children.length);
// -> 3

const frag = document.createDocumentFragment();
["a", "b", "c"].forEach((texto) => {
  const li = document.createElement("li");
  li.textContent = texto;
  frag.append(li);
});
document.getElementById("lista").append(frag);
console.log(document.querySelectorAll("#lista li").length);
// -> 6

const a = document.getElementById("enlace");
console.log(a.getAttribute("href"));
// -> https://example.com
a.setAttribute("target", "_blank");
console.log(a.hasAttribute("target"));
// -> true
a.removeAttribute("target");
console.log(a.hasAttribute("target"));
// -> false
console.log(a.id, a.href);
// -> enlace https://example.com/

const campo = document.getElementById("nombre");
campo.value = "Beto";
console.log(campo.value, campo.getAttribute("value"));
// -> Beto Ana
const chk = document.getElementById("acepto");
chk.checked = true;
console.log(chk.checked, chk.hasAttribute("checked"));
// -> true false

}
{
    const caja = document.getElementById("caja");
    // R: Cambia el contenido como texto, sin interpretar etiquetas HTML.
    caja.textContent = "<img src=x onerror=alert(1)>";
    console.log(caja.innerHTML);
    // - &lt;img src=x onerror=alert(1)&gt;
}

// 5. Taller: tres funciones que construyen.
//    crearItem(texto, clase = "")   -> devuelve un <li> (no lo inserta)
//    llenarLista(lista, textos)     -> agrega un <li> por texto con un fragmento y devuelve cuántos agregó
//    tablaDeNotas(alumnos)          -> devuelve una <table>; la fila con calif < 6 lleva la clase "reprueba"
//    Todo texto entra con textContent, nunca con innerHTML.
{
    // R: Crea un elemento li y le coloca el texto recibido.
    function crearItem(texto, clase = "") {
        const li = document.createElement("li");
        // R: Coloca el contenido como texto.
        li.textContent = texto;
        // R: Si se recibe una clase, se la agrega al elemento.
        if (clase !== "") {
            li.className = clase;
        }
        // R: Devuelve el li sin insertarlo en la página.
        return li;
    }
  // R: Agrega varios elementos li a una lista utilizando un fragmento.
    function llenarLista(lista, textos) {
        const fragmento = document.createDocumentFragment();
        // R: Recorre todos los textos recibidos.
        for (let i = 0; i < textos.length; i++) {
            // R: Crea un li por cada texto.
            const li = crearItem(textos[i]);
            // R: Agrega el li al fragmento.
            fragmento.appendChild(li);
        }
        // R: Guarda cuántos elementos se agregaron.
        const cantidad = textos.length;
        // R: Agrega todos los elementos del fragmento a la lista.
        lista.appendChild(fragmento);
        // R: Devuelve la cantidad agregada.
        return cantidad;
    }
  // R: Construye una tabla con los nombres y calificaciones.
    function tablaDeNotas(alumnos) {
        const tabla = document.createElement("table");
        const encabezado = document.createElement("tr");
        // R: Crea los encabezados de la tabla.
        const thNombre = document.createElement("th");
        thNombre.textContent = "Alumno";
        const thCalificacion = document.createElement("th");
        thCalificacion.textContent = "Calificación";
        encabezado.appendChild(thNombre);
        encabezado.appendChild(thCalificacion);
        tabla.appendChild(encabezado);
        // R: Recorre los alumnos recibidos.
        for (let i = 0; i < alumnos.length; i++) {
            const fila = document.createElement("tr");
            const nombre = document.createElement("td");
            nombre.textContent = alumnos[i].nombre;
            const calificacion = document.createElement("td");
            calificacion.textContent = alumnos[i].calif;
            fila.appendChild(nombre);
            fila.appendChild(calificacion);
            // R: Si la calificación es menor que 6, agrega la clase reprueba.
            if (alumnos[i].calif < 6) {
                fila.classList.add("reprueba");
            }
            tabla.appendChild(fila);
        }
    // R: Devuelve la tabla construida.
        return tabla;
    }

    console.log(document.querySelector("#lista .activo").textContent);
    // - Dos
    console.log(document.querySelectorAll("li").length);
    // - 3
}

/* ====================================================================
   MIÉRCOLES 25 · Atributos, classList, style y data-*
   ==================================================================== */
// 6. Predice antes de ejecutar (casos A a D de la diapositiva).
{
    console.log(document.getElementById("nada"));
    // - null
    // R: Esta instrucción produce un error porque el elemento nada no existe.
    // R: Se conserva como demostración del error solicitado.
    // document.getElementById("nada").textContent;
    // - TypeError: Cannot read properties of null
    // Sin defer, espera a que el árbol exista:
    document.addEventListener("DOMContentLoaded", () => {
        // aquí el DOM ya existe
    });
}

// 7. Taller: tres funciones que cambian la página.
//    alternarTema()                   -> alterna la clase "oscuro" en body y devuelve si quedó puesta
//    mostrarOcultar(id)               -> alterna hidden del elemento; devuelve si quedó visible, o null si no existe
//    dato(id, clave, valor = "n/d")   -> guarda valor en data-clave y devuelve lo guardado (siempre texto)
{
    // R: Alterna la clase oscuro en el body.
    function alternarTema() {
        document.body.classList.toggle("oscuro");
        // R: Devuelve true si el tema oscuro quedó activado.
        return document.body.classList.contains("oscuro");
    }

    // R: Muestra u oculta un elemento mediante su identificador.
    function mostrarOcultar(id) {
        const elemento = document.getElementById(id);
     // R: Si el elemento no existe, devuelve null.
        if (elemento === null) {
            return null;
        }
        // R: Cambia el estado de hidden.
        elemento.hidden = !elemento.hidden;
        // R: Devuelve true si el elemento quedó visible.
        return !elemento.hidden;
    }

    // R: Guarda un dato en un atributo data del elemento.
    function dato(id, clave, valor = "n/d") {
        const elemento = document.getElementById(id);
        // R: Si el elemento no existe, devuelve null.
        if (elemento === null) {
            return null;
        }
        // R: Convierte el valor a texto y lo guarda en el atributo.
        elemento.dataset[clave] = String(valor);
        // R: Devuelve el dato guardado.
        return elemento.dataset[clave];
    }

    // Pruebas en la consola:
    // alternarTema()
    // mostrarOcultar("caja")
    // dato("caja", "usuarioId", 42)
}

/* ====================================================================
  JUEVES 26 · Eventos
  ==================================================================== */
// 8. Predice antes de ejecutar (casos A a D de la diapositiva). Usa btn y lista.
{
    // R: Busca el botón y la lista.
    const btn = document.getElementById("btn");
    const lista = document.getElementById("lista");
    // R: Función que muestra un mensaje cuando se ejecuta.
    function mensajeBoton() {
        console.log("Se hizo clic en el botón");
    }
    // R: Comprueba que los elementos existan.
    if (btn !== null && lista !== null) {
        // R: La función se ejecuta inmediatamente por tener paréntesis.
        btn.addEventListener("click", mensajeBoton());
        // R: Sin paréntesis, la función se ejecuta cuando ocurre el clic.
        btn.addEventListener("click", mensajeBoton);
        // R: El evento también llega al elemento padre por el burbujeo.
        lista.addEventListener("click", function(e) {
            console.log("Clic recibido por la lista");
        });
    }
}

// 9. Taller: contador, tema y detalle (zona "Contador, tema y detalle").
//    ids: menos, mas, num  |  tema  |  det, detalle
//    - El contador no baja de 0 y el número entra con textContent.
//    - El botón de tema alterna la clase "oscuro" en body (el CSS ya existe).
//    - El botón de detalle muestra u oculta el párrafo con hidden
//      y cambia su propio texto entre "Mostrar" y "Ocultar".
{
    // R: Inicia el contador en cero.
    let n = 0;
    const menos = document.getElementById("menos");
    const mas = document.getElementById("mas");
    const num = document.getElementById("num");
    // R: Busca el botón del tema.
    const tema = document.getElementById("tema");
    // R: Busca el botón y el párrafo del detalle.
    const det = document.getElementById("det");
    const detalle = document.getElementById("detalle");
    // R: Aumenta el contador cuando se presiona el botón más.
    if (mas !== null && num !== null) {
        mas.addEventListener("click", function() {
            n++;
            // R: Muestra el número actualizado.
            num.textContent = n;
        });
    }

    // R: Disminuye el contador sin permitir números negativos.
    if (menos !== null && num !== null) {
        menos.addEventListener("click", function() {
            if (n > 0) {
                n--;
            }
            // R: Muestra el número actualizado.
            num.textContent = n;
        });
    }

    // R: Cambia entre el tema normal y el oscuro.
    if (tema !== null) {
        tema.addEventListener("click", function() {
            document.body.classList.toggle("oscuro");
        });
    }

    // R: Muestra u oculta el párrafo del detalle.
    if (det !== null && detalle !== null) {
        det.addEventListener("click", function() {
            // R: Cambia el estado de visibilidad.
            detalle.hidden = !detalle.hidden;
            // R: Cambia el texto del botón según el estado.
            if (detalle.hidden) {
                det.textContent = "Mostrar";
            } else {
                det.textContent = "Ocultar";
            }
        });
    }
}

// 10. Delegación: un solo escuchador en la lista de la página base.
{
    // R: Busca la lista principal.
    const lista = document.getElementById("lista");
    if (lista !== null) {
        // R: Un solo escuchador atiende los clics de todos los li.
        lista.addEventListener("click", (e) => {
            // R: Busca el li más cercano al elemento donde ocurrió el clic.
            const li = e.target.closest("li");
            // R: Comprueba que el clic haya ocurrido dentro de un li de la lista.
            if (li !== null && lista.contains(li)) {
                // R: Alterna la clase activo del elemento seleccionado.
                li.classList.toggle("activo");
            }
        });
    }
}

/* ====================================================================
   VIERNES 27 · Formularios y validación
   ==================================================================== */

// 11. Taller: validarRegistro(nombre, edad)  (función pura: no toca el DOM)
//     Devuelve "Falta el nombre", "Edad entre 1 y 120" o "Bienvenido, <nombre>".
//     Recuerda: la edad llega como texto; Number("") es 0.
{
    // R: Recibe un nombre y una edad y valida sus datos.
    function validarRegistro(nombre, edad) {

        // R: Comprueba si el nombre está vacío.
        if (nombre.trim() === "") {
            return "Falta el nombre";
        }
        // R: Convierte la edad de texto a número.
        const edadNumero = Number(edad);
        // R: Comprueba que la edad sea un número entero entre 1 y 120.
        if (
            edad.trim() === "" ||
            isNaN(edadNumero) ||
            edadNumero < 1 ||
            edadNumero > 120 ||
            edadNumero % 1 !== 0
        ) {
            return "Edad entre 1 y 120";
        }
        // R: Si los datos son correctos, devuelve el mensaje de bienvenida.
        return "Bienvenido, " + nombre.trim();
    }

    // Casos de prueba:
    console.log(validarRegistro("", "20"));
    // - Falta el nombre
    console.log(validarRegistro("Ana", "150"));
    // - Edad entre 1 y 120
    console.log(validarRegistro("Ana", ""));
    // - Edad entre 1 y 120
    console.log(validarRegistro("Ana", "abc"));
    // - Edad entre 1 y 120
    console.log(validarRegistro("Ana", "0"));
    // - Edad entre 1 y 120
    console.log(validarRegistro("Ana", "1"));
    // - Bienvenido, Ana
    console.log(validarRegistro("Ana", "120"));
    // - Bienvenido, Ana
    console.log(validarRegistro("Ana", "121"));
    // - Edad entre 1 y 120
}

// 12. El formulario #reg: preventDefault, llama a validarRegistro y muestra
//     el resultado en #mensaje con textContent. Clase "error" o "ok" con
//     classList.toggle(clase, condición).
{
    // R: Busca el formulario y el elemento donde se mostrará el mensaje.
    const formulario = document.getElementById("reg");
    const mensaje = document.getElementById("mensaje");
    if (formulario !== null && mensaje !== null) {
        // R: Escucha el envío del formulario.
        formulario.addEventListener("submit", (e) => {
            // R: Evita que la página se recargue al enviar el formulario.
            e.preventDefault();
            // R: Obtiene los valores de los campos.
            const nombre = document.getElementById("nombre").value;
            const edad = document.getElementById("edad").value;
            // R: Ejecuta la función de validación.
            const resultado = validarRegistro(nombre, edad);
            // R: Muestra el resultado como texto.
            mensaje.textContent = resultado;
            // R: Activa la clase error cuando los datos no son válidos.
            mensaje.classList.toggle("error", resultado !== "Bienvenido, " + nombre.trim());
            // R: Activa la clase ok cuando los datos son válidos.
            mensaje.classList.toggle("ok", resultado === "Bienvenido, " + nombre.trim());
        });
    }
}


/* ====================================================================
   TALLER · Lista dinámica (base de la Tarea 4)
   ids: nuevo, agregar, aviso, tareas, pend
   - No acepta texto vacío (aviso con textContent).
   - Crea el li, limpia el campo y devuelve el foco con focus().
   - Un solo escuchador en #tareas: clic alterna "hecho"; el botón × borra.
   - El texto "n pendientes" se actualiza con cada cambio ("1 pendiente" en singular).
   Prueba con: Leer, Escribir y <b>x</b> (debe verse como texto).
   ==================================================================== */
{
    // R: Busca los elementos necesarios.
    const nuevo = document.getElementById("nuevo");
    const agregar = document.getElementById("agregar");
    const aviso = document.getElementById("aviso");
    const tareas = document.getElementById("tareas");
    const pend = document.getElementById("pend");

    // R: Cuenta las tareas que todavía no están terminadas.
    function actualizarPendientes() {
        const pendientes = tareas.querySelectorAll("li:not(.hecho)").length;

        // R: Cambia el texto dependiendo de la cantidad.
        if (pendientes === 1) {
            pend.textContent = "1 pendiente";
        } else {
            pend.textContent = pendientes + " pendientes";
        }
    }

    // R: Agrega una nueva tarea.
    function agregarTarea() {
        const texto = nuevo.value.trim();

        // R: No permite agregar texto vacío.
        if (texto === "") {
            aviso.textContent = "Escribe una tarea";
            return;
        }

        // R: Crea un elemento li.
        const li = document.createElement("li");

        // R: Crea un espacio para el texto de la tarea.
        const contenido = document.createElement("span");
        contenido.textContent = texto;

        // R: Crea el botón para borrar la tarea.
        const borrar = document.createElement("button");
        borrar.textContent = "×";
        borrar.type = "button";

        // R: Agrega el texto y el botón al li.
        li.appendChild(contenido);
        li.appendChild(borrar);

        // R: Agrega el li a la lista.
        tareas.appendChild(li);

        // R: Limpia el campo de texto.
        nuevo.value = "";

        // R: Limpia el mensaje de aviso.
        aviso.textContent = "";

        // R: Devuelve el cursor al campo.
        nuevo.focus();

        // R: Actualiza el contador.
        actualizarPendientes();
    }


    // R: Escucha el clic del botón agregar.
    if (agregar !== null) {
        agregar.addEventListener("click", agregarTarea);
    }


    // R: Un solo escuchador controla los clics dentro de la lista.
    if (tareas !== null) {
        tareas.addEventListener("click", (e) => {

            // R: Busca el li donde ocurrió el clic.
            const li = e.target.closest("li");

            if (li !== null && tareas.contains(li)) {

                // R: Si se hizo clic en el botón, elimina la tarea.
                if (e.target.tagName === "BUTTON") {
                    li.remove();
                } else {
                    // R: Si se hizo clic en el texto, alterna la clase hecho.
                    li.classList.toggle("hecho");
                }

                // R: Actualiza el contador después del cambio.
                actualizarPendientes();
            }
        });
    }

    // R: Muestra la cantidad inicial de tareas pendientes.
    actualizarPendientes();
}


/* ====================================================================
   RETO · El laboratorio, ahora en pantalla
   ids: lab-form, matricula, lab-msg, lab-cont, dentro
   Reutiliza tus funciones de la semana 3: esMatriculaValida, decidirAcceso,
   limpiarEventos y quienEstaDentro. Pégalas aquí dentro del bloque.
   Capacidad: 12.
   1. dibujar(dentro)   -> un li por matrícula con botón Salir (data-matricula) y el contador "n / 12"
   2. registrar         -> submit, preventDefault, decidirAcceso y mensaje con textContent
   3. salir             -> un solo escuchador en #dentro (delegación y dataset)
   4. estado visual     -> clase "lleno" en el contador; "ok" o "error" en el mensaje
   5. arranque          -> la lista inicial sale de quienEstaDentro(limpiarEventos(registro))
   ==================================================================== */
{
    // R: Comprueba que una matrícula tenga exactamente siete números.
    function esMatriculaValida(matricula) {
        return /^\d{7}$/.test(matricula);
    }


    // R: Limpia los eventos y conserva solamente los registros válidos.
    function limpiarEventos(texto) {
        const partes = texto.split(";");
        const eventos = [];

        for (let i = 0; i < partes.length; i++) {
            const datos = partes[i].split(":");

            if (datos.length === 2) {
                const matricula = datos[0].trim();
                const tipo = datos[1].trim().toLowerCase();

                if (
                    esMatriculaValida(matricula) &&
                    (tipo === "entrada" || tipo === "salida")
                ) {
                    eventos.push({
                        matricula: matricula,
                        tipo: tipo
                    });
                }
            }
        }

        return eventos;
    }


    // R: Determina quién se encuentra dentro del laboratorio.
    function quienEstaDentro(eventos) {
        const dentro = [];

        for (let i = 0; i < eventos.length; i++) {
            const matricula = eventos[i].matricula;

            if (eventos[i].tipo === "entrada") {
                if (!dentro.includes(matricula)) {
                    dentro.push(matricula);
                }
            }

            if (eventos[i].tipo === "salida") {
                const posicion = dentro.indexOf(matricula);

                if (posicion !== -1) {
                    dentro.splice(posicion, 1);
                }
            }
        }

        return dentro;
    }


    // R: Decide si una persona puede entrar al laboratorio.
    function decidirAcceso(matricula, dentro, capacidad = 12) {

        if (!esMatriculaValida(matricula)) {
            return "matrícula inválida";
        }

        if (dentro.includes(matricula)) {
            return "ya está dentro";
        }

        if (dentro.length >= capacidad) {
            return "laboratorio lleno";
        }

        return "acceso permitido";
    }


    // R: Busca los elementos del laboratorio.
    const formulario = document.getElementById("lab-form");
    const matriculaInput = document.getElementById("matricula");
    const mensaje = document.getElementById("lab-msg");
    const contador = document.getElementById("lab-cont");
    const dentroLista = document.getElementById("dentro");

    // R: Establece la capacidad del laboratorio.
    const capacidad = 12;

    // R: Obtiene las matrículas que están dentro al iniciar.
    let personasDentro = quienEstaDentro(limpiarEventos(registro));


    // R: Dibuja las personas que están dentro del laboratorio.
    function dibujar(dentro) {

        // R: Limpia la lista antes de volver a dibujarla.
        dentroLista.textContent = "";

        // R: Recorre las matrículas que están dentro.
        for (let i = 0; i < dentro.length; i++) {
            const li = document.createElement("li");

            // R: Muestra la matrícula.
            li.appendChild(document.createTextNode(dentro[i] + " "));

            // R: Crea el botón para registrar la salida.
            const boton = document.createElement("button");
            boton.textContent = "Salir";
            boton.type = "button";

            // R: Guarda la matrícula en el atributo data-matricula.
            boton.dataset.matricula = dentro[i];

            // R: Agrega el botón al elemento li.
            li.appendChild(boton);

            // R: Agrega el li a la lista.
            dentroLista.appendChild(li);
        }

        // R: Actualiza el contador de personas.
        contador.textContent = dentro.length + " / " + capacidad;

        // R: Agrega la clase lleno cuando se alcanza la capacidad.
        contador.classList.toggle("lleno", dentro.length >= capacidad);
    }


    // R: Muestra un mensaje y actualiza sus clases.
    function mostrarMensaje(texto, correcto) {
        mensaje.textContent = texto;

        mensaje.classList.toggle("ok", correcto);
        mensaje.classList.toggle("error", !correcto);
    }


    // R: Registra una entrada cuando se envía el formulario.
    function registrar(e) {
        e.preventDefault();

        const matricula = matriculaInput.value.trim();

        // R: Comprueba si la persona puede entrar.
        const resultado = decidirAcceso(matricula, personasDentro, capacidad);

        if (resultado === "acceso permitido") {
            personasDentro.push(matricula);

            mostrarMensaje("Acceso permitido", true);

            // R: Actualiza la lista y el contador.
            dibujar(personasDentro);

            // R: Limpia el campo y devuelve el foco.
            matriculaInput.value = "";
            matriculaInput.focus();

        } else {
            mostrarMensaje(resultado, false);
        }
    }


    // R: Escucha el envío del formulario.
    if (formulario !== null) {
        formulario.addEventListener("submit", registrar);
    }


    // R: Un solo escuchador controla los botones Salir.
    if (dentroLista !== null) {
        dentroLista.addEventListener("click", (e) => {

            // R: Comprueba que se haya presionado un botón.
            if (e.target.tagName === "BUTTON") {

                // R: Obtiene la matrícula guardada en el botón.
                const matricula = e.target.dataset.matricula;

                // R: Busca la posición de la matrícula.
                const posicion = personasDentro.indexOf(matricula);

                if (posicion !== -1) {
                    // R: Elimina a la persona de la lista de quienes están dentro.
                    personasDentro.splice(posicion, 1);

                    // R: Muestra el mensaje de salida.
                    mostrarMensaje("Salida registrada", true);

                    // R: Actualiza la lista y el contador.
                    dibujar(personasDentro);
                }
            }
        });
    }


    // R: Dibuja la lista inicial al cargar la página.
    dibujar(personasDentro);
}

/* ====================================================================
   ZONA LIBRE
   Practica aquí lo que quieras. Los elementos #libre y #tabla-destino
   están vacíos para que construyas sin tocar los demás ejercicios.
   ==================================================================== */
{
    // R: Espacio disponible para realizar prácticas personales.
}