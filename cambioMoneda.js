
let moneda = ["USD","EUR"]

function convertirMoneda(monto,monedaDestino){
    if (monedaDestino === "USD"){
        return monto /4000; // Ejemplo de tasa de cambio
    }
    else if (monedaDestino === "EUR"){
        return monto / 4500; // Ejemplo de tasa de cambio
    }

}
// menu de opciones
const prompt = require("prompt-sync")();
console.log(`Por favor escoja la moneda a la que desea convertir:
     1. ${moneda[0]}
     2. ${moneda[1]}`);
let opcion = parseInt(prompt());   
monedaDestino = moneda[opcion - 1];

let monto = parseFloat(prompt("Ingrese el monto en COP a convertir: "));  
console.log(`El monto convertido es: ${convertirMoneda(monto,monedaDestino).toFixed(2)} ${monedaDestino}`);
