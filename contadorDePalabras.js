let palabras = ["esta es una cadena de texto que estoy usando como ejemplo para el ejercicio"]
function contarPalabras(palabras) {
    return palabras[0].split(" ").length;
}

console.log(`El numero de palabras es: ${contarPalabras(palabras)}`);