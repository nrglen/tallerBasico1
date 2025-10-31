

function retirarDinero(saldo, monto) {
    if (monto > saldo) {
        return "Fondos insuficientes";
    }else {
        saldo -= monto;
        return `Retiro exitoso. Saldo restante: ${saldo}`;
    }
}
const prompt = require("prompt-sync")();
let saldoCuenta = 1000; // Saldo inicial de la cuenta
let montoRetiro = parseFloat(prompt("Ingrese el monto a retirar: "));  
 console.log(retirarDinero(saldoCuenta, montoRetiro));