"use strict";

// ==========================================
// TALLER · FUNCIONES SOBRE EL DOM
// SEMANA 4 · DOM Y EVENTOS
// ==========================================


// 1. FUNCIÓN alternarTema()

function alternarTema() {
    // Alterna la clase oscuro en el body.
    const resultado = document.body.classList.toggle("oscuro");

    // Devuelve true si la clase quedó puesta y false si se quitó.
    return resultado;
}

console.log(alternarTema());
console.log(alternarTema());

// Predicción:
// true
// false

// Resultado real:
// true
// false

// Explicación:
// El primer llamado agrega la clase oscuro al body.
// El segundo llamado elimina la clase oscuro.


// ==========================================


// 2. FUNCIÓN mostrarOcultar(id)

function mostrarOcultar(id) {
    // Busca el elemento por medio de su ID.
    const elemento = document.getElementById(id);

    // Comprueba si el elemento existe.
    if (elemento === null) {
        return null;
    }

    // Cambia el estado de la propiedad hidden.
    elemento.hidden = !elemento.hidden;

    // Devuelve true si está visible y false si está oculto.
    return !elemento.hidden;
}

console.log(mostrarOcultar("caja"));
console.log(mostrarOcultar("caja"));
console.log(mostrarOcultar("nada"));

// Predicción:
// false
// true
// null

// Resultado real:
// false
// true
// null

// Explicación:
// El primer llamado oculta la caja y devuelve false.
// El segundo llamado vuelve a mostrarla y devuelve true.
// El tercer llamado devuelve null porque no existe el elemento.


// ==========================================


// 3. FUNCIÓN dato(id, clave, valor = "n/d")

function dato(id, clave, valor = "n/d") {
    // Busca el elemento por medio de su ID.
    const elemento = document.getElementById(id);

    // Comprueba si el elemento existe.
    if (elemento === null) {
        return null;
    }

    // Guarda el valor en el atributo data correspondiente.
    elemento.dataset[clave] = String(valor);

    // Devuelve el valor guardado como texto.
    return elemento.dataset[clave];
}

console.log(dato("caja", "usuarioId", 42));
console.log(dato("caja", "rol"));

// Predicción:
// "42"
// "n/d"

// Resultado real:
// "42"
// "n/d"

// Explicación:
// El primer llamado guarda el número 42 como texto
// en el atributo data-usuario-id.
// El segundo llamado utiliza el valor predeterminado "n/d"
// porque no se proporcionó un valor.


// ==========================================


// COMPROBACIÓN DEL ATRIBUTO DATA

console.log(
    document.getElementById("caja").getAttribute("data-usuario-id")
);

// Predicción:
// "42"

// Resultado real:
// "42"

// Explicación:
// getAttribute permite comprobar que el atributo
// data-usuario-id existe y contiene el valor "42".