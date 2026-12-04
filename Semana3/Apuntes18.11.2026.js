// Funciones: declaración, expresión y flecha

// Sin función: la fórmula del IVA se escribe varias veces.
const precioA = 100 * 1.16, precioB = 250 * 1.16, precioC = 80 * 1.16; // R: const declara tres variables y calcula el precio con IVA del 16% para cada una.
// Con función: el IVA vive en un solo lugar.
const conIva = (precio) => precio * 1.16; // R: const guarda una funcion flecha que recibe un precio y devuelve el precio con el IVA agregado.



// 1. Declaración
function saludar(nombre) { // R: function declara una funcion llamada saludar que recibe un parametro llamado nombre.
  return "Hola, " + nombre; // R: return devuelve un texto que une el saludo con el nombre recibido.
}
// 2. Expresión, guardada en una variable
const saludar2 = function (nombre) { // R: const guarda una funcion anonima en la variable saludar2, que recibe un nombre.
  return "Hola, " + nombre; // R: return devuelve el saludo junto con el nombre.
};
// 3. Función flecha
const saludar3 = (nombre) => "Hola, " + nombre; // R: const guarda una funcion flecha que recibe un nombre y devuelve un saludo.
saludar("Ana") // R: Ejecuta la funcion saludar con el texto Ana y devuelve Hola, Ana.



// 2. Función para calcular un área
function area(base, altura) { // R: function declara una funcion llamada area que recibe la base y la altura.
  return (base * altura) / 2; // R: return multiplica la base por la altura y divide entre 2 para calcular el area de un triangulo.
}
console.log(area(10, 4)); // R: console.log muestra el resultado de ejecutar area con base 10 y altura 4.
// -> 20



// 3. Diferentes formas de escribir funciones flecha
const doble = (x) => x * 2; // R: const guarda una funcion flecha que recibe un numero y devuelve el doble.
const suma = (a, b) => a + b; // R: const guarda una funcion flecha que recibe dos numeros y devuelve su suma.
const saludo = () => "hola"; // R: const guarda una funcion flecha sin parametros que devuelve el texto hola.
const info = (n) => { // R: Declara una funcion flecha que recibe un numero y permite escribir varias instrucciones.
  const m = n * 2; // R: const crea la variable m y guarda el doble del numero recibido.
  return `El doble de ${n} es ${m}`; // R: return devuelve un texto usando las variables n y m.
};
const crear = (n) => ({ valor: n }); // R: Crea una funcion flecha que recibe n y devuelve un objeto con la propiedad valor.
console.log(doble(4), suma(2, 3), saludo()); // R: Ejecuta las tres funciones y muestra sus resultados.
// -> 8 5 hola
console.log(info(5), crear(7)); // R: Ejecuta info con 5 y crear con 7, mostrando el texto y el objeto.
// -> El doble de 5 es 10 { valor: 7 }



// 4. Diferencia entre declaración y función flecha
// Declaración: funciona
console.log(cuadrado(5)); // R: Ejecuta la funcion cuadrado con el numero 5 y muestra su resultado.
function cuadrado(n) { return n * n; } // R: Declara una funcion que recibe n y devuelve n multiplicado por si mismo.
// -> 25
// Flecha en const: error
console.log(cubo(2)); // R: Intenta ejecutar cubo antes de que se inicialice la variable donde esta guardada la funcion.
const cubo = (n) => n ** 3; // R: Declara una funcion flecha que eleva el numero recibido a la tercera potencia.
// -> ReferenceError



// 5. Parámetros con valores predeterminados y Rest
function potencia(base, exp = 2) { // R: Declara una funcion que recibe una base y un exponente que por defecto vale 2.
  return base ** exp; // R: Devuelve la base elevada al exponente indicado.
}
console.log(potencia(5), potencia(2, 10)); // R: Ejecuta potencia con 5 elevado al cuadrado y 2 elevado a la decima potencia.
// -> 25 1024
function sumarTodos(...numeros) { // R: El comando ...numeros permite recibir varios numeros y guardarlos en un arreglo.
  return numeros.reduce((a, b) => a + b, 0); // R: reduce recorre los numeros y los suma, comenzando desde 0.
}
console.log(sumarTodos(1, 2, 3, 4), sumarTodos()); // R: Ejecuta la funcion con cuatro numeros y despues sin argumentos.
// -> 10 0



// 6. Pasar valores y arreglos a funciones
function cambiar(x) { x = 99; } // R: Declara una funcion que recibe x y cambia su valor a 99 dentro de la funcion.
let valorOriginal = 5; // R: let declara una variable con valor inicial de 5.
cambiar(valorOriginal); // R: Ejecuta cambiar enviando el valor original como argumento.
// valorOriginal sigue siendo 5
// R: El valor original no cambia porque la funcion solamente modifico su copia del valor.
function agregar(arr) { arr.push(99); } // R: Declara una funcion que recibe un arreglo y push agrega el numero 99 al final.
const lista = [1, 2]; // R: const crea un arreglo llamado lista con los numeros 1 y 2.
agregar(lista); // R: Ejecuta agregar enviando el arreglo lista.
// lista ahora es [1, 2, 99]
// R: El arreglo original cambia porque la funcion modifica directamente sus elementos.
const agregar2 = (arr) => [...arr, 99]; // R: Crea una funcion flecha que copia los elementos del arreglo con ... y agrega 99 al final.



// 7. Ámbito global y local
const global = "visible en todas partes"; // R: const declara una variable global que puede utilizarse dentro de otras funciones.
function probar() { // R: Declara una funcion llamada probar.
  const local = "solo aquí dentro"; // R: Declara una variable local que solamente existe dentro de esta funcion.
  console.log(global, local); // R: Muestra las variables global y local.
}
probar(); // R: Ejecuta la funcion probar y muestra los dos textos.
console.log(local); // R: Intenta acceder a local desde fuera de la funcion y produce un error.
// -> ReferenceError: local is not defined


// Sombreado
const nombre = "global"; // R: const declara una variable llamada nombre con el valor global.
function f() { // R: function declara una funcion llamada f.
  const nombre = "local"; // R: Declara otra variable con el mismo nombre, pero su valor solamente existe dentro de la funcion.
  console.log(nombre); // R: console.log muestra el valor de la variable local porque esta dentro de la funcion.
}
f(); console.log(nombre); // R: Ejecuta la funcion f y despues muestra el valor de la variable global.
// -> local global
// R: Primero imprime local y despues global porque son dos variables diferentes aunque tengan el mismo nombre.


// Global accidental
function g() { resultado = 42; } // R: function declara una funcion que asigna el valor 42 a resultado sin utilizar let, const o var.
g(); console.log(typeof resultado); // R: Ejecuta la funcion g y typeof identifica el tipo de dato de resultado.
// -> number (con "use strict": ReferenceError)
// R: Imprime number porque resultado contiene un numero. Con use strict produce un error porque la variable no fue declarada.