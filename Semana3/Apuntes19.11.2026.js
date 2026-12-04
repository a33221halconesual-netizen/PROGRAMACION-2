let n = 1; // valor inicial
while (n <= 3) { // condición
  console.log("n vale " + n);
  n++; // avanza
}
// - n vale 1
// - n vale 2
// - n vale 3


let numero = 27;
let pasos = 0;
while (numero !== 1) {
  numero = numero % 2 === 0
    ? numero / 2
    : numero * 3 + 1;
  pasos++;
}
console.log(pasos); // -> 111



let monto = 1000;
let anios = 0;
while (monto < 2000) {
  monto *= 1.07;
  anios++;
}
console.log(anios); // -> 11



let k = 10;
do {
  console.log("k vale " + k);
  // -> k vale 10
  k++;
} while (k < 5); // ya es falsa
// En el navegador: pedir hasta que sea válido
let edad;
do {
  edad = Number(prompt("Edad (1 a 120)"));
} while (Number.isNaN(edad) || edad < 1 || edad > 120);



let a = 0, b = 0;
while (a > 5) a++; // el cuerpo corre 0 veces
do { b++; } while (b > 5); // corre 1 vez
console.log(a, b); // - 0 1