// TALLER: CICLOS - ¿QUE IMPRIME?
// A
let n = 1; // R: Supongo que n comienza en 1.
while (n <= 3) n++; // R: Supongo que while repite n++ mientras n sea menor o igual a 3 | Realmente aumenta n de uno en uno hasta que llega a 4, porque cuando vale 4 la condicion deja de cumplirse.
console.log(n); // R: Supongo que imprime 3 | Realmente imprime 4, porque el ciclo termina cuando n llega a 4.
// -> 4


// B
let k = 10, v = 0; // R: Supongo que k comienza en 10 y v comienza en 0.
while (k < 5) { // R: Supongo que while repetira el ciclo mientras k sea menor que 5 | Realmente no entra al ciclo porque k vale 10 y no es menor que 5.
    v++; // R: Supongo que aumenta v en 1 | Realmente no se ejecuta porque la condicion es falsa desde el inicio.
    k++; // R: Supongo que aumenta k en 1 | Realmente tampoco se ejecuta porque el ciclo no inicia.
}
console.log(v, k); // R: Supongo que imprime 0 y 10 | Realmente imprime 0 y 10 porque ninguna variable cambio.
// -> 0 10


// C
let kDo = 10, vDo = 0; // R: Supongo que kDo comienza en 10 y vDo comienza en 0.
do { // R: Supongo que do ejecuta las instrucciones mientras kDo sea menor que 5 | Realmente ejecuta las instrucciones al menos una vez antes de comprobar la condicion.
    vDo++; // R: Supongo que aumenta vDo en 1 | Realmente vDo pasa de 0 a 1 en la primera ejecucion.
    kDo++; // R: Supongo que aumenta kDo en 1 | Realmente kDo pasa de 10 a 11 en la primera ejecucion.
} while (kDo < 5); // R: Supongo que vuelve a repetir si kDo es menor que 5 | Realmente no repite porque kDo vale 11 y no es menor que 5.
console.log(vDo, kDo); // R: Supongo que imprime 1 y 11 | Realmente imprime 1 y 11 porque do ejecuta una vez y despues termina.
// -> 1 11


// D
let t = 3; // R: Supongo que t comienza en 3.
while (t > 0) { // R: Supongo que while repite las instrucciones mientras t sea mayor que 0.
    console.log(t); // R: Supongo que muestra el valor actual de t en cada vuelta | Realmente imprime 3, despues 2 y finalmente 1.
    t--; // R: Supongo que disminuye t en 1 en cada vuelta | Realmente t pasa de 3 a 2, despues a 1 y finalmente a 0, haciendo que el ciclo termine.
}

console.log("fin"); // R: Supongo que imprime fin al terminar el ciclo | Realmente imprime fin despues de que while termina.
// -> 3
// -> 2
// -> 1
// -> fin
