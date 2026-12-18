// EXAMEN · BUCLES · ALUMNADO
// Resuelve los 5 ejercicios debajo de cada enunciado.
// Comprueba tus resultados en la consola. Usa nombres distintos en cada ejercicio.


// 1. Turnos pares
// Usa for para mostrar los turnos pares entre 1 y ultimoTurnoE1,
// en orden ascendente y con un turno por línea.
const ultimoTurnoE1 = 10;
// Tu código:

for (let i = 1; i <= ultimoTurnoE1; i++) {
  if ( i % 2 == 0){
    console.log("Numero par encontrado: " + i)
  }
}


// 2. Llenar el depósito
// Usa while para sumar los litros de cada garrafa en orden hasta
// alcanzar o superar el objetivo, o hasta agotar las garrafas.
// Muestra cuántas has usado y cuántos litros has reunido.
const garrafasE2 = [4, 3, 5, 2];
const objetivoE2 = 10;
// Tu código:
let litrosReunidos = 0;
let garrafasUsadas = 0;

while (litrosReunidos >= objetivoE2 || garrafasE2.length != 0 ) {
  console.log(`litros reunidos: ${litrosReunidos}`)
  litrosReunidos += garrafasE2[0];
  console.log(`litros reunidos: ${litrosReunidos}`)
  garrafasUsadas++;
  garrafasE2.shift()
}

console.log(`Se han usado ${garrafasUsadas} garrafas y se han acumulado ${litrosReunidos} litros`)


// 3. Fichas para revisar
// Usa for...of para crear un array con los nombres de los equipos
// que estén activos y tengan menos de 3 unidades. Muestra los nombres
// separados por " | " y el número de equipos seleccionados.
const equiposE3 = [
  { nombre: "Balones", activo: true, unidades: 2 },
  { nombre: "Redes", activo: false, unidades: 0 },
  { nombre: "Conos", activo: true, unidades: 3 },
  { nombre: "Petos", activo: true, unidades: 1 }
];
// Tu código:

let nombresEquipos = []

for(const equipo of equiposE3){
  if(equipo.activo && equipo.unidades >= 3){
    nombresEquipos.push(equipo.nombre);
  }
}

console.log("Equipos -> " + nombresEquipos.join("|"))
console.log("Numero equipos seleccionados -> " + nombresEquipos.length)

// 4. Asientos libres por fila
// En esta sala, "L" significa libre y "O", ocupado. Usa dos bucles
// anidados para mostrar cuántos asientos libres tiene cada fila,
// empezando por la fila 1. Al final, muestra el total de la sala.
const salaE4 = [
  ["L", "O", "L"],
  ["O", "O", "O"],
  ["L", "L", "O"]
];
// Tu código:

let asientosLibresFila = 0;

let asientosLibres = 0;

for (const fila of salaE4) {
  for (const asiento of fila){
    if(asiento.includes("L")){
      asientosLibres++;
      asientosLibresFila++;
    }
  }
   console.log(`En la fila ${fila} hay ${asientosLibresFila} asientos libres`)
   asientosLibresFila = 0;
}

console.log(`Hay ${asientosLibres} asientos libres en total`)


// 5. La racha más larga
// Cada número indica los pasos de un día. Usa un bucle para encontrar
// y mostrar cuántos días seguidos se alcanzaron al menos 7000 pasos
// en la racha más larga. Si ningún día llega al objetivo, muestra 0.
const pasosE5 = [7200, 8000, 4300, 6900, 7000, 8200, 7600];
// Tu código:

let rachaDias = 0;
let estamosEnRacha = true
const objetivoPasos = 7000

for (const pasosDelDia of pasosE5){
  estamosEnRacha = true
  if(pasosDelDia >= objetivoPasos && estamosEnRacha){
    rachaDias++
  }else{
    estamosEnRacha = false
    rachaDias = 0
  }
}

console.log(`Durante ${rachaDias} dias seguidos se han alcazado ${objetivoPasos} pasos`)
