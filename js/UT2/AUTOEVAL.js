//1. El filtro de inventario inteligente
//Crea un array con al menos 4 objetos que representen productos tecnológicos (cada uno con nombre, precio y stock).
//Utiliza un bucle o métodos de arrays para recorrerlos.
//Si el producto tiene un stock menor a 5 unidades, muestra en consola un aviso en mayúsculas que diga: "[NOMBRE] - ¡STOCK BAJO! Quedan X unidades".
//Si el stock es mayor o igual a 5, muestra: "[NOMBRE] - Stock disponible".

let tecnologia = [
    { nombre: "Laptop", precio: 1200, stock: 3 },
    { nombre: "Smartphone", precio: 800, stock: 10 },
    { nombre: "Tablet", precio: 500, stock: 2 },
    { nombre: "Auriculares", precio: 150, stock: 7 }
];

tecnologia.forEach(function(producto, indice){
    if(producto.stock < 5 ){
        console.log(`${producto.nombre} - ¡STOCK BAJO! Quedan ${producto.stock} unidades`)
    }else{
        console.log(`${producto.nombre} - Stock disponible`)
    }
})

//2. Validador de contraseñas seguras
//Define una constante con una contraseña en texto (por ejemplo, "  Js_2026!  ").
//Limpia los espacios en blanco de los extremos usando métodos de strings.
//Comprueba mediante condiciones (if/else o ternario) si cumple con lo siguiente:
//Su longitud (length) es mayor o igual a 8 caracteres.
//Incluye el símbolo "!" o "?".
//Muestra por consola un mensaje indicando si la contraseña es segura o si necesita mejoras detallando qué falla.

const password = "  Js_2026!  ";
const cleanedPassword = password.trim();
if (cleanedPassword.length >= 8) {
    if(cleanedPassword.includes("!") || cleanedPassword.includes("?")){
        console.log("De locos niño, pedazo de contraseña")
    }
}else{
    console.log("Vaya truño de contraseña")
}


//3. Estadísticas de temperaturas
//Crea un array numérico con las temperaturas registradas durante una semana (por ejemplo: [18, 22, 15, 29, 31, 26, 19]).
//Utiliza un bucle (for o for...of) para calcular automáticamente:
//La temperatura máxima registrada.
//La temperatura mínima registrada.
//La temperatura media (la suma de todas dividida entre el total de días).
//Muestra los resultados formateados usando plantillas de texto (template literals).

const temperaturas =  [18, 22, 15, 29, 31, 26, 19]
let maxima = temperaturas[0]
let minima = temperaturas[0]
let media = 0

for(let i = 0; i < temperaturas.length; i++){
    if(temperaturas[i] > maxima){
        maxima = temperaturas[i]
    }
    if(temperaturas[i] < minima){
        minima = temperaturas[i]
    }
    media += temperaturas[i]
}

media = media / temperaturas.length

console.log("La temperaturas son " + temperaturas)
console.log("La temperatura maxima es " + maxima)
console.log("La temperatura minima es " + minima)
console.log("La temperatura media es " + media)









// SIMULACRO 02 · FUNDAMENTOS DE JAVASCRIPT — NIVEL AVANZADO
// Resuelve los cinco ejercicios debajo de su enunciado simulando el formato anterior.
// Ejecuta el archivo en la consola. No necesitas prompt, HTML ni DOM.
// Utiliza nombres de variables diferentes en cada ejercicio.

// 1. Control de acceso a zona VIP
// Datos: edad = 20, tieneEntradaVIP = true y listaNegra = false.
// Una persona puede acceder a la zona VIP si la listaNegra es falsa,
// y además se cumple una de estas dos condiciones: es mayor de 21 años,
// o tiene la entrada VIP pero es mayor de 18 años.
// Muestra "Acceso VIP concedido" o "Acceso denegado".
// Cambia los datos y comprueba distintas combinaciones.
// Tu código:

let Persona = {
    edad: 20,
    tieneEntradaVIP: true,
    listaNegra: false
}

if(Persona.listaNegra){
    console.log("Pa tu casa")
}else{
    if(Persona.edad >= 21){
        console.log("Pasa mi rey")
    }else{
        if(Persona.tieneEntradaVIP && (Persona.edad >= 18)){
            console.log("Dale para dentro")
        }else{
            console.log("Me da que no")
        }
    }
}



// 2. Análisis de rendimiento de servidores
// Datos: un array con la carga de CPU en porcentaje cada hora [45, 60, 85, 92, 30, 78, 88].
// Calcula la carga media, encuentra el pico máximo de uso y cuenta cuántas horas
// se ha superado el umbral del 80%. Si se superó el 80% en 3 o más horas,
// muestra adicionalmente "Alerta de sobrecarga en el sistema".
// Tu código:



// 3. Procesamiento y filtrado de logs del sistema
// Datos: [" [ERROR] Fallo de conexión ", "[INFO] Usuario conectado",
// "  [error] Base de datos no disponible ", "[WARNING] Memoria baja"].
// Crea un nuevo array únicamente con los mensajes que correspondan a errores
// (ignorando mayúsculas/minúsculas en la etiqueta como "[ERROR]") y que además
// contengan la palabra "BASE DE DATOS". Limpia los espacios en los extremos,
// conviértelos enteramente a mayúsculas, muestra cuántos errores de este tipo hay
// y únelos en un único texto separados por " /// ".
// Tu código:



// 4. Inventario de tienda online
// Dispones de un array de objetos con productos que contienen nombre, precio,
// stock y estado de descuento (boolean).
// Calcula el valor total del inventario teniendo en cuenta que si el producto
// tiene descuento, su precio efectivo se reduce en un 15% antes de multiplicarlo por el stock.
// Además, encuentra y muestra el nombre del producto más caro tras aplicar dicho descuento,
// y cuenta cuántos productos tienen stock disponible (stock > 0) y no están descontinuados.
const productosE4 = [
{ nombre: "Teclado Mecánico", precio: 80, stock: 10, descuento: true },
{ nombre: "Monitor 4K", precio: 350, stock: 3, descuento: false },
{ nombre: "Ratón Gaming", precio: 50, stock: 0, descuento: true },
{ nombre: "Auriculares", precio: 100, stock: 7, descuento: false }
];
// Tu código:

// 5. Gestión de catálogo de biblioteca mediante JSON
// Convierte el texto JSON provisto en un array de objetos.
// Filtra los libros que tengan más de 200 páginas, ordénalos de menor a mayor número de páginas
// y muestra por consola el título del libro más corto dentro de los filtrados.
// Comprueba si todos los libros del array original superan las 100 páginas.
// Finalmente, convierte el array filtrado de nuevo a formato JSON y muestra su tipo de dato.
const textoJSONE5 =
'[{"titulo":"JavaScript Avanzado","paginas":320},{"titulo":"Introducción a HTML","paginas":95},{"titulo":"Patrones de Diseño","paginas":240}]';
// Tu código: