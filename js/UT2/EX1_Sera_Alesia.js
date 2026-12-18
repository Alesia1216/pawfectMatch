// SIMULACRO 01 · FUNDAMENTOS DE JAVASCRIPT — ALUMNADO
// Resuelve los cinco ejercicios debajo de su enunciado.
// Ejecuta el archivo en la consola. No necesitas prompt, HTML ni DOM.
// Utiliza nombres de variables diferentes en cada ejercicio.

// 1. Ventilación de una sala
// Datos: temperatura = 29 y sensorActivo = true.
// Si el sensor está activo y la temperatura supera los 28 grados, muestra
// "Activar ventilación". En cualquier otro caso, "Ventilación apagada".
// Cambia los datos y comprueba ambas situaciones.
// Tu código:

//let temperatura = 29
let sensorActivo = true
let temperatura = 19

if(sensorActivo && (temperatura > 28)){
  console.log("Activar ventilación")
}else{
  console.log("Ventilación apagada")
}





// 2. Una semana de temperaturas
// Datos: [18, 22, 30, 27, 33]. Calcula la media y cuenta cuántos días
// llegaron a 30 grados o más. Si fueron al menos dos, muestra también
// "Semana calurosa". Prueba después con otros valores.
// Tu código:

//const temperaturas = [18, 22, 30, 27, 33]
const temperaturas = [10, 2, 5, 15, -2]
let numDiasTropicales = 0;
let mediaTemp = 0

temperaturas.forEach(function(temp, indice) {
  mediaTemp += temp
  if(temp >= 30){
    numDiasTropicales++
  }
})

mediaTemp = mediaTemp / temperaturas.length
console.log(`La media de temperatura semanal es de ${mediaTemp}`)

if(numDiasTropicales >= 2){
  console.log("Semanita calurosa")
}else {
  console.log("Semanita no tan calurosa")
}





// 3. Selección de titulares
// Datos: ["  Festival de jazz ", "NUEVA biblioteca",
// "  Taller de Jazz", "Exposición de fotografía"].
// Crea otro array con los titulares que contengan JAZZ, aunque cambien
// las mayúsculas o haya espacios en los extremos. Guárdalos sin esos
// espacios y en mayúsculas. Muestra cuántos hay y únelos con " | ".
// Tu código:

const datos = ["  Festival de jazz ", "NUEVA biblioteca","  Taller de Jazz", "Exposición de fotografía"]
let jazz = []

datos.forEach(function(titular, indice) {
  let titulo = titular.trim().toUpperCase()
  if((titulo.includes("JAZZ"))){
    jazz.push(titulo)
  }
})
console.log(jazz.join(" | "))





// 4. Concurso de fotografía
// Cada puntuación es jurado × 2 + publico. Las fotos descalificadas no
// participan. Encuentra quien gana, muestra su nombre y puntuación, y
// cuenta cuántas fotos han participado. Si hay empate, gana quien aparece
// antes en el array.
const fotografiasE4 = [
  { autor: "Ana", jurado: 7, publico: 12, descalificada: false },
  { autor: "Bruno", jurado: 9, publico: 8, descalificada: false },
  { autor: "Carla", jurado: 10, publico: 15, descalificada: true },
  { autor: "Diego", jurado: 6, publico: 10, descalificada: false }
];
// Tu código:

let maxPuntuacion = 0
let nombreGanador = ""

for (let i = 0; i < fotografiasE4.length ; i++) {
  if(!fotografiasE4[i].descalificada){
    let puntuacion = fotografiasE4[i].jurado * 2 + fotografiasE4[i].publico
    if(puntuacion > maxPuntuacion){
      maxPuntuacion = puntuacion
      nombreGanador = fotografiasE4[i].autor
    }
  }
}

console.log(`El ganador es ${nombreGanador} con una puntuacion de ${maxPuntuacion}`)
console.log(`Han participado ${fotografiasE4.length} fotos (cada autor con una foto supongo)`)




// 5. Datos de una colección
// Convierte el texto JSON en un array. Ordena las piezas de mayor a menor
// antigüedad y muestra la primera. Comprueba si hay alguna de más de 100
// años. Convierte el array ordenado de nuevo a JSON y muestra su tipo.
const textoJSONE5 =
  '[{"pieza":"Mapa","antiguedad":80},{"pieza":"Reloj","antiguedad":140},{"pieza":"Cámara","antiguedad":60}]';
// Tu código:
console.log(textoJSONE5)
const tesoros =  JSON.parse(textoJSONE5)
console.log(tesoros)
tesoros.sort((a, b) => b.antiguedad - a.antiguedad)
console.log(`La pieza más antigua es ${tesoros[0].pieza} con ${tesoros[0].antiguedad} años`)
tesoros.forEach(function(tesoro, indice) {
  if(tesoro.antiguedad > 100){
    console.log(`La pieza ${tesoro.pieza} tiene más de 100 años`)
  }
})
const tesorosJSONDeNuevo = JSON.stringify(tesoros)
console.log(`El tipo de la variable es ${typeof tesorosJSONDeNuevo}`)






// 6? No tenia enunciado
// Compras con presupuesto
// Tienes 20 euros y los productos aparecen en este orden:
const precios = [6, 7, 9, 4];
// Recorre los precios con while. Compra cada producto si te alcanza el dinero. Cuando llegues a uno que no
// puedas pagar, detén el recorrido con break: no debes probar los productos siguientes.
// Muestra cuántos productos has comprado y cuánto dinero queda. Con estos datos, el producto de 9 euros detiene la compra.
let presupuesto = 20
let productosComprados = 0
while(precios.length > 0){
  let precio = precios.shift()
  if(presupuesto >= precio){
    presupuesto -= precio
    productosComprados++
  } else {
    break
  }
}
console.log(`He comprado ${productosComprados} productos y me quedan ${presupuesto} euros.`)
