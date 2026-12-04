// R: Función que busca un número secreto del 1 al 100.
function adivinar(secreto) {
    let bajo = 1; // R: Límite inferior de búsqueda.
    let alto = 100; // R: Límite superior de búsqueda.
    let intentos = 0; // R: Contador de intentos.
    let intento = 0; // R: Número que se prueba en cada intento.

    while (intento !== secreto && bajo <= alto) { // R: Repite mientras no encuentre el secreto y exista un rango.
        intento = Math.floor((bajo + alto) / 2); // R: Calcula el número que está a la mitad del rango.
        intentos++; // R: Aumenta el contador de intentos.

        if (intento < secreto) {
            console.log(`Intento ${intentos}: rango ${bajo}-${alto}, pruebo ${intento}`);
            bajo = intento + 1; // R: Descarta la mitad inferior.
        } else if (intento > secreto) {
            console.log(`Intento ${intentos}: rango ${bajo}-${alto}, pruebo ${intento}`);
            alto = intento - 1; // R: Descarta la mitad superior.
        } else {
            console.log(`Intento ${intentos}: rango ${bajo}-${alto}, pruebo ${intento}`);
        }
    }

    return intentos; // R: Devuelve la cantidad de intentos.
}

// R: Prueba con un número que sí está entre 1 y 100.
console.log("Intentos:", adivinar(100));