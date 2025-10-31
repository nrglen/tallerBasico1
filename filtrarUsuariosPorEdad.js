


let usuarios = [
    {nombre: "Ana", edad: 25},
    {nombre: "Luis", edad: 17}, 
    {nombre: "Carlos", edad: 30},
    {nombre: "Marta", edad: 15},
    {nombre: "Sofía", edad: 22},
    ]

function filtrarUsusariosPorEdad(usuarios, edadMinima) {
    return usuarios.filter(usuario => usuario.edad >= edadMinima);
}
let edadMinima = 18;
let usuariosMayores = filtrarUsusariosPorEdad(usuarios, edadMinima);
console.log(`Usuarios mayores de ${edadMinima} años:`, usuariosMayores);
