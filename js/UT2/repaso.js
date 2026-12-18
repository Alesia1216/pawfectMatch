//CLASE 1

console.log("Hola, este es un mensaje de repaso en JavaScript.");
console.log(1+1);
console.log("1+1");
console.log(2);
console.log("2");

/* Variables */

var antigua = "var - no se usa"; //desuso
let nueva = "let - puede cambiar y se usa";
const constante = "const - no cambia";

console.log(antigua);
console.log(nueva);
console.log(constante);

nueva = "nuevo valor";
console.log(nueva);

const monitor = "Carla";
const precio = 7;
const precio2 = 7.5;
const aprobado = true;
const precio3 = "7";

console.log(monitor, typeof monitor);
console.log(precio, typeof precio);
console.log(precio2, typeof precio2);
console.log(aprobado, typeof aprobado);
console.log(precio3, typeof precio3);

let nodato;
console.log(nodato, typeof nodato); //undefined
let nodato2 = null;
console.log(nodato2, typeof nodato2); //object

let saldo = 100;
console.log(saldo, typeof saldo);
console.log(100 === "100"); //false === compara valor y tipo de dato
console.log(100 !== "100"); //true !== compara valor y tipo de dato

console.log(100 == "100"); //true == compara solo valor
console.log(100 != "100"); //false != compara solo valor

const articulo = {
    nombre: "Monitor 20 pulgadas",
    precio: 300,
    disponible: true
}
const cantidadMonitor = 10;
console.log(articulo.nombre + " " + cantidadMonitor + " disponible a" + articulo.precio + "€");
console.log(`El articulo ${articulo.nombre} tiene un precio de ${articulo.precio}€ y hay ${cantidadMonitor} unidades disponibles`);

const etiqueta = "sillablanca DE MADERA";
console.log(etiqueta.length);
console.log(etiqueta[etiqueta.length - 1]);
console.log(etiqueta[0]);
console.log(etiqueta.toUpperCase());
console.log(etiqueta.toLowerCase());

const avisoEntrega = "Paquete listo para recoger";
console.log(avisoEntrega.includes("listo"));
console.log(avisoEntrega.includes("animal"));
console.log(avisoEntrega.startsWith("Paquete"));
console.log(avisoEntrega.endsWith("recoger"));
console.log(avisoEntrega.indexOf("listo"));
console.log(avisoEntrega.indexOf("animal"));
console.log(avisoEntrega.slice(0, 7));

const codigo = "  EQ-47C3    ";
console.log(codigo.trim());
console.log(codigo.trimStart());
console.log(codigo.trimEnd());

console.log(codigo.trim().slice(0, 5).toLowerCase());


const notas = "pendiente, aprobado, sobresaliente";
console.log(notas.split(","));
console.log(notas.replace("sobresaliente", "NOTABLE"));

const documento = true;
if(documento){
    console.log("El documento es verdadero");
}else{
    console.log("El documento es falso");
}
const validado = documento ? "El documento es verdadero" : "El documento es falso";
console.log(validado);

//CLASE 2

const lecturas = []
lecturas[0] = 12
lecturas[1] = 16
console.log(lecturas)
console.log(lecturas[2]) /*Undefined*/

const colaReparaciones = ["Proyector", "Impresora"]
console.log(colaReparaciones)
colaReparaciones.push("Pantalla") /*PUSH añade al FINAL*/
console.log(colaReparaciones)
colaReparaciones.unshift("Router") /*UNSHIFT añade al PRINCIPIO*/
console.log(colaReparaciones)

const ultimaRetirada = colaReparaciones.pop() /*POP seleciona y quita ULTIMO ELEMENTO*/
const primeraRetirada = colaReparaciones.shift() /*SHIFT seleciona y quita PRIMER ELEMENTO*/
console.log(ultimaRetirada)
console.log(primeraRetirada)
console.log(colaReparaciones)

const etapas = ["Entrada", "Registro", "Revision", "Pago", "Salida"]

const etapasCentrales = etapas.slice(1,4) /*No modifica el array solo coger los elementos desde posicion 1 la cantidad de elementos 4 */
console.log(etapas)
console.log(etapasCentrales)

const retiradas = etapas.splice(2,1) /*Extrae el/los elementos en la posicion 2 la cantidad de elementos 1*/
console.log(retiradas)
console.log(etapas)


const tareasManana = ["Abrir edificio", "Revisar equipos"]
const tareasTarde = ["Cerrar aulas", "Activar alarma"]
const concatArr = tareasManana.concat(tareasTarde)
console.log(concatArr)

const tareasLimpio = concatArr.join(" // ")
console.log(tareasLimpio)

const nombresSalas = ["Taller", "Archivo", "Biblioteca"]
nombresSalas.sort()
console.log(nombresSalas)
nombresSalas.reverse()
console.log(nombresSalas)

const tiempos = [6, 42, 11, 3]
tiempos.sort() /* ordena solo por el primer digito */
console.log(tiempos)
tiempos.reverse()
console.log(tiempos)
tiempos.sort(function (a,b){
    return a - b
})
console.log(tiempos)
tiempos.sort(function (a,b){
    return b - a
})
console.log(tiempos)


const equipos = ["Portatil", "Tableta", "Monitor"]
equipos.forEach(function(equipo, indice){
    console.log(`Equipo ${indice}: ${equipo}`)
    console.log(`Equipo ${indice + 1}: ${equipo}`)
    console.log("Equipo " + indice + " : " + equipo)
})

const nivelesBateria = [80, 55, 12]
const todosCargados = nivelesBateria.every(function (nivel){
    return nivel >= 20
})
const todosNoCargados = nivelesBateria.every(function (nivel){
    return nivel < 20
})
console.log("Estan todos cargados a mas de 20?:  " + todosCargados)
console.log("Estan todos descargados a menos de 20?: " + todosNoCargados)


//CLASE 3

//for

const equiposFutbol = ["Madrid", "Barça", "Real Sociedad", "Valencia", "Betis"]
for(let i = 0; i < equiposFutbol.length; i++){
    console.log(`Equipo ${i+1}: ${equiposFutbol[i]}`)
}



const palabra = "MURCIELAGO"
const vocales = "AEIOU"
let totalVocales = 0
for(let i = 0; i < palabra.length; i++){
    const letra = palabra[i]
    if(vocales.includes(letra)){
        totalVocales++
    }
}
console.log(`Total de vocales en "${palabra}": ${totalVocales}`)


const duraciones = [12, 5, 8, 15, 3]
let totalDuracion = 0
for(let i = 0; i < duraciones.length; i++){
    totalDuracion += duraciones[i]
}
console.log(`Total de duración: ${totalDuracion}`)


let paginasLeidas = 0
const objetivo = 10
while(paginasLeidas < objetivo){
    console.log(`Has leído ${paginasLeidas} páginas. Sigue leyendo...`)
    paginasLeidas+=3;
}
console.log(`¡Objetivo alcanzado! Has leído ${paginasLeidas} páginas.`)



let paginasLeidass = 0
const objetivoo = 10
do{
    console.log(`Has leído ${paginasLeidass} páginas. Sigue leyendo...`)
    paginasLeidass+=3;
} while(paginasLeidass < objetivoo)
console.log(`¡Objetivo alcanzado! Has leído ${paginasLeidass} páginas.`)



const destinos = ["Paris", "Londres", "Roma", "Berlin"]
for(const destino of destinos){
    console.log(`Destino: ${destino}`)
}


