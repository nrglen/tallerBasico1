
let inventario = [
    {nombre: "camisa", precio: 20},
    {nombre: "Zapatos", precio: 50},
    {nombre: "Faldas", precio: 35},
    {nombre: "medias", precio: 10},
    {nombre: "Gorras", precio: 15},
];

function buscarProducto(name, inventario){
    let  ProductoEncontrado = inventario.find(objeto => objeto.nombre === name);
    
    if (ProductoEncontrado) {
        console.log(`Producto encontrado: ${ProductoEncontrado.nombre}, Precio: ${ProductoEncontrado.precio}`);
    } else {
        console.log("null");
    }
}
// Ejemplo:
let productoBuscado = "Gorras"       
buscarProducto(productoBuscado, inventario);
