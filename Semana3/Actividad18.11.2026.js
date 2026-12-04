// TALLER: AMBITO - ¿QUE IMPRIME?


// A

let x = 1; // R: Supongo que x vale 1.

function f() {
    let x = 2; // R: Supongo que cambia el valor de x a 2.
    return x; // R: Supongo que devuelve 2 | Realmente devuelve 2, pero solamente utiliza la variable local de la funcion.
}

console.log(f(), x); // R: Supongo que imprime 2 y 2 | Realmente imprime 2 y 1, porque la x de afuera no cambia.


// B

function g() {
    total = 5; // R: Supongo que guarda el valor 5 en una variable | Realmente crea una variable global porque no se declaro con let, const o var.
}

g(); // R: Supongo que ejecuta la funcion y asigna 5 a total | Realmente ejecuta la funcion y crea la variable global total.

console.log(total); // R: Supongo que imprime 5 | Realmente imprime 5 porque total existe como variable global.


// C

const fs = []; // R: Supongo que crea un arreglo vacio para guardar funciones.

for (let i = 0; i < 3; i++) // R: Supongo que el ciclo se repite 3 veces con los valores 0, 1 y 2.
    fs.push(() => i * 10); // R: Supongo que guarda los resultados 0, 10 y 20 | Realmente guarda tres funciones que utilizan cada una el valor de i de su propia vuelta.

console.log(fs.map((f) => f())); // R: Supongo que imprime [0, 10, 20] | Realmente imprime [0, 10, 20], porque map ejecuta cada funcion guardada y obtiene su resultado.


// D

function crear() {
    let n = 10; // R: Supongo que crea una variable n con valor 10.
    return () => ++n; // R: Supongo que devuelve n y aumenta su valor | Realmente devuelve una funcion que aumenta n en 1 cada vez que se ejecuta.
}

const a = crear(), b = crear(); // R: Supongo que a y b guardan funciones con el mismo valor de n | Realmente cada funcion tiene su propia variable n, ambas comienzan en 10.

console.log(a(), a(), b()); // R: Supongo que imprime 11, 12 y 11 | Realmente imprime 11, 12 y 11, porque a conserva su propio n y b tiene otro independiente.


// PRUEBA DEL CASO B CON "USE STRICT"
// Agregar "use strict"; al inicio del archivo y volver a ejecutar el caso B.
// R: Supongo que seguira imprimiendo 5 | Realmente se produce un error porque en modo estricto no se permite asignar un valor a una variable que no fue declarada.