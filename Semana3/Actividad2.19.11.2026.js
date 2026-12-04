// TALLER: FUNCIONES CON WHILE
// 1. SUMA DE DIGITOS
function sumaDigitos(n) { // R: Declara una funcion que recibe un numero para sumar sus digitos.
    let suma = 0; // R: Crea una variable que comienza en 0 y acumulara la suma de los digitos.
    while (n > 0) { // R: while repite las instrucciones mientras n sea mayor que 0.
        let digito = n % 10; // R: % obtiene el residuo de la division entre 10, que corresponde al ultimo digito.

        suma = suma + digito; // R: Suma el ultimo digito a la variable suma.

        n = Math.trunc(n / 10); // R: Divide n entre 10 y Math.trunc elimina los decimales para quitar el ultimo digito.
    }

    return suma; // R: Devuelve la suma total de los digitos.
}

console.log(sumaDigitos(1234)); // R: Ejecuta la funcion con 1234 y muestra la suma de sus digitos.
// -> 10

console.log(sumaDigitos(9)); // R: Ejecuta la funcion con 9 y muestra su unico digito.
// -> 9



 
// 2. MAXIMO COMUN DIVISOR (MCD)

function mcd(a, b) { // R: Declara una funcion que recibe dos numeros para calcular su maximo comun divisor.

    while (b !== 0) { // R: while repite el ciclo mientras b sea diferente de 0.

        let residuo = a % b; // R: Calcula el residuo de dividir a entre b.

        a = b; // R: Guarda el valor de b en a para continuar con el algoritmo.

        b = residuo; // R: Guarda el residuo en b para la siguiente vuelta.
    }

    return a; // R: Devuelve el ultimo valor de a, que es el maximo comun divisor.
}

console.log(mcd(48, 18)); // R: Ejecuta la funcion con 48 y 18 y muestra su maximo comun divisor.
// -> 6

console.log(mcd(7, 13)); // R: Ejecuta la funcion con 7 y 13 y muestra su maximo comun divisor.
// -> 1



// 3. ANIOS PARA DUPLICAR UNA INVERSION

function aniosParaDuplicar(monto, tasa = 7) { // R: Declara una funcion que recibe el monto inicial y una tasa anual del 7% por defecto.

    let anios = 0; // R: Crea un contador que comienza en 0 para registrar los anios transcurridos.

    let objetivo = monto * 2; // R: Calcula la cantidad que se necesita alcanzar para duplicar la inversion.

    while (monto < objetivo) { // R: while repite el ciclo mientras el monto sea menor que el doble de la inversion.

        monto = monto + (monto * tasa / 100); // R: Calcula el porcentaje de ganancia anual y lo agrega al monto.

        anios++; // R: Aumenta en 1 el contador de anios por cada vuelta del ciclo.
    }

    return anios; // R: Devuelve la cantidad de anios que se necesitaron para duplicar la inversion.
}

console.log(aniosParaDuplicar(1000)); // R: Ejecuta la funcion con 1000 y la tasa predeterminada del 7%.
// -> 11

console.log(aniosParaDuplicar(500, 10)); // R: Ejecuta la funcion con 500 y una tasa anual del 10%.
// -> 8