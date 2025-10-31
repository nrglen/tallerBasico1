
const prompt = require("prompt-sync")();
let notas = prompt("Ingrese las notas separadas por comas: ").split(",").map(Number);

function calcularPromedioNOtas(notas) {
    let suma = notas.reduce((acumulador, nota) => acumulador + nota, 0);
    let promedio = suma / notas.length;
    return promedio;
}
let promedioNotas = calcularPromedioNOtas(notas);
console.log(`El promedio de las notas es: ${promedioNotas}`);   
