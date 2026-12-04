// R: Función que recibe un número y devuelve el día correspondiente.
function nombreDia(numero) {
    switch (numero) { // R: Compara el número con los diferentes casos.
        case 1:
            return "lunes"; // R: Si es 1, devuelve lunes.
        case 2:
            return "martes"; // R: Si es 2, devuelve martes.
        case 3:
            return "miercoles"; // R: Si es 3, devuelve miércoles.
        case 4:
            return "jueves"; // R: Si es 4, devuelve jueves.
        case 5:
            return "viernes"; // R: Si es 5, devuelve viernes.
        case 6:
        case 7:
            return "fin de semana"; // R: Si es 6 o 7, devuelve fin de semana.
        default:
            return "dia invalido"; // R: Si no coincide con ningún caso, devuelve día inválido.
    }
}

// R: Pide al usuario un número para saber qué día corresponde.
let dia = Number(prompt("Ingresa un número del 1 al 7 para conocer el día:"));

// R: Muestra el resultado de acuerdo con el número que ingresó el usuario.
console.log(nombreDia(dia));



// R: Función que recibe el nombre de un animal y devuelve su sonido.
function ruido(animal) {
    switch (animal) { // R: Compara el nombre del animal con los animales registrados.
        case "perro":
            return "guau"; // R: Si es perro, devuelve guau.
        case "gato":
            return "miau"; // R: Si es gato, devuelve miau.
        case "vaca":
            return "muuu"; // R: Si es vaca, devuelve muuu.
        case "pato":
            return "cuac"; // R: Si es pato, devuelve cuac.
        case "oveja":
            return "beee"; // R: Si es oveja, devuelve beee.
        default:
            return "???"; // R: Si no está registrado, devuelve ???.
    }
}

// R: Pregunta al usuario qué animal quiere consultar.
let animal = prompt("¿Qué animal quieres consultar? Escribe perro, gato, vaca, pato u oveja.");

// R: Convierte la respuesta a minúsculas para facilitar la comparación.
animal = animal.toLowerCase();

// R: Guarda el sonido que devuelve la función ruido().
let sonido = ruido(animal);

// R: Si el sonido es ???, significa que el animal no está registrado.
if (sonido === "???") {
    console.log("Animal no registrado: ???");
} else {
    console.log("El " + animal + " hace: " + sonido);
}