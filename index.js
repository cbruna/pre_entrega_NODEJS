// PRE-ENTREGA Curso NODEJS 2do Cuat 2025 

// Tutora: Belén Zambón
// Profesor: Nicolás Riquelme
// Alumno: Raul Cristian Bruña


import { agregarProducto, eliminarProducto, obtenerProducto, obtenerProductos } from "./fakestoreAPI.js"

const argumentos = process.argv.slice(2) //ignora los 2 primeros elementos de línea de comando
console.log(argumentos)

// Traer todos los productos con sus informaciones propias
if (argumentos[0] == "GET" && argumentos[1] == "products")
{
    obtenerProductos()
}
// Traer producto especificado
else if(argumentos[0] == "GET" && argumentos[1].includes("products/"))
{
    obtenerProducto(argumentos[1])
}
// Cargar producto especificando nombre , precio y categoría 
else if (argumentos[0] == "POST" && argumentos[1] == "products" && argumentos.length == 5)
{
    const producto = {
        title: argumentos[2],
        price: argumentos[3],
        category: argumentos[4]
    }

    agregarProducto(producto)
}
// Eliminar producto especificado
else if (argumentos[0] == "DELETE" && argumentos[1].includes("products/"))
{
    eliminarProducto(argumentos[1])
}
else
{
    console.log("Comando erróneo")
}