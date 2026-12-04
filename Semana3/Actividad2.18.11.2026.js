// ACTIVIDAD: CUENTA BANCARIA CON CLAUSURA
// 1. CREAR CUENTA BANCARIA
function crearCuentaBancaria(saldo) { // R: Crea una funcion que recibe el saldo inicial de la cuenta.
    return { // R: Devuelve un objeto que contiene las funciones para manejar la cuenta.
        // 2. DEPOSITAR DINERO
        depositar: function(cantidad) { // R: Crea una funcion que recibe la cantidad que se desea depositar.
            saldo = saldo + cantidad; // R: Suma la cantidad depositada al saldo actual.
            console.log("Deposito realizado: $" + cantidad); // R: Muestra la cantidad que se deposito.
        },
        // 3. RETIRAR DINERO
        retirar: function(cantidad) { // R: Crea una funcion que recibe la cantidad que se desea retirar.
            if (cantidad > saldo) { // R: Comprueba si la cantidad que se quiere retirar es mayor al saldo disponible.
                console.log("Fondos insuficientes"); // R: Muestra un aviso si no hay suficiente dinero.
            } else {
                saldo = saldo - cantidad; // R: Resta la cantidad retirada al saldo actual.
                console.log("Retiro realizado: $" + cantidad); // R: Muestra la cantidad que se retiro.
            }
        },
        // 4. CONSULTAR SALDO
        consultar: function() { // R: Crea una funcion para consultar el saldo actual.
            return saldo; // R: Devuelve el saldo que tiene la cuenta.
        }
    };
}

// 5. CREAR UNA CUENTA CON SALDO INICIAL DE 100
const c = crearCuentaBancaria(100); // R: Crea una cuenta bancaria que comienza con 100 pesos.

// 6. REALIZAR OPERACIONES
c.depositar(50); // R: Deposita 50 pesos y el saldo aumenta a 150.
c.retirar(30); // R: Retira 30 pesos y el saldo disminuye a 120.
c.retirar(500); // R: Intenta retirar 500 pesos, pero muestra fondos insuficientes porque no hay suficiente saldo.

// 7. CONSULTAR RESULTADOS
console.log("Saldo actual: $" + c.consultar()); // R: Muestra el saldo actual de la cuenta, que es 120 pesos.
console.log("Saldo directo: " + c.saldo); // R: Muestra undefined porque el saldo es privado y no se puede consultar directamente.