//- Una app para calcular propinas en restaurantes.
// Crea una función calcularPropina(total, porcentaje)
// que reciba el total de la cuenta y el porcentaje de 
// propina, y retorne el monto final a pagar (total + propina).
function calcularPropina(total, porcentaje) {
    let propina = total * (porcentaje / 100);
    return total + propina;
}
// Ejemplo:
let totalCuenta = 20000;  // Total de la cuenta
let porcentajePropina = 20;  // Porcentaje de propina
let montoFinal = calcularPropina(totalCuenta, porcentajePropina);
console.log(`El monto final a pagar es: ${montoFinal}`);

