//Ejercicio 2: Validar Contraseña
// - Formulario de registro.
// - Crea una función validarContraseña(contraseña) que retorne true si:
// - Tiene al menos 8 caracteres.
// - Incluye un número.
// - Incluye una mayúscula.

function validarContraseña(contraseña) {
    let tieneLongitudMinima = contraseña.length >= 8;
    let tieneNumero = /[0-9]/.test(contraseña);
    let tieneMayuscula = /[A-Z]/.test(contraseña);

    return tieneLongitudMinima && tieneNumero && tieneMayuscula;    
}
// Ejemplo:
let contraseñaUsuario = "Segura123";       
let esValida = validarContraseña(contraseñaUsuario);
console.log(`¿La contraseña es válida? ${esValida}`);
