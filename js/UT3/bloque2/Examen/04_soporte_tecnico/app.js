// Escribe aquí tu solución. Consulta el enunciado del examen.
const menu = document.getElementById("menu");
const seccionRegistro = document.getElementById("registro");
const seccionConsulta = document.getElementById("consulta")
const mensajeDespedida = document.getElementById("despedida")
const zonaMensajeForm = document.getElementById("mensaje");


const formulario = document.getElementById("formulario");
const campoEquipo = document.getElementById("equipo");
const campoTipo = document.getElementById("tipo");


const botonRegistro = document.getElementById("abrir-registro")
const botonConsulta = document.getElementById("abrir-consulta")
const botonCerrar = document.getElementById("cerrar-turno");

const volverRegistro = document.getElementById("volver-registro");
const volverConsulta = document.getElementById("volver-consulta");

const horasDisponibles = document.getElementById("horas-disponibles")
const partesRegistrados = document.getElementById("total")

let contadorIds = 1;
let arrayPartes = [];

botonRegistro.addEventListener("click", () => {
    menu.hidden = true
    seccionRegistro.hidden = false;
    seccionConsulta.hidden = true;
    mensajeDespedida.hidden = true;
})

botonConsulta.addEventListener("click", () => {
    menu.hidden = true
    seccionRegistro.hidden = true;
    seccionConsulta.hidden = false;
    mensajeDespedida.hidden = true;
})

botonCerrar.addEventListener("click", () => {
    menu.hidden = true
    seccionRegistro.hidden = true;
    seccionConsulta.hidden = true;
    mensajeDespedida.hidden = false;
})

volverRegistro.addEventListener("click", () => {
    menu.hidden = false
    seccionRegistro.hidden = true;
    seccionConsulta.hidden = true;
    mensajeDespedida.hidden = true;
})

volverConsulta.addEventListener("click", () => {
    menu.hidden = false
    seccionRegistro.hidden = true;
    seccionConsulta.hidden = true;
    mensajeDespedida.hidden = true;
})



function verificarCampos(evento){

   let horasAGastarPorParte 

    const equipo = campoEquipo.value.trim();
    const tipo = campoTipo.value;

    evento.preventDefault();

    if (equipo === "") {
        zonaMensajeForm.textContent = "Escribe el nombre del equipo";
        return;
    }

    if (tipo === "") {
        zonaMensajeForm.textContent = "Selecciona un tipo de trabajo";
        return;
    }

    if(tipo === "Revisión remota") {
        horasAGastarPorParte = 1
    }

    if(tipo === "Intervención presencial") {
        horasAGastarPorParte = 2
    }

    if(horasAGastarPorParte > horasDisponibles.textContent){
        zonaMensajeForm.textContent = "No hay horas suficientes para este trabajo"
        return;
    }else{
        
        let parte = {
            id:  contadorIds,
            equipo : equipo,
            tipo : tipo,
            horas : 5
        }

        arrayPartes.push(parte)  
        zonaMensajeForm.textContent = "Perfecto, parte de trabajo confimado por " + equipo + " en el trabajo de " + tipo

        contadorIds++
        let newHoras = horasDisponibles.textContent - horasAGastarPorParte
        horasDisponibles.textContent = newHoras
        let trabajosRegistrados = arrayPartes.length
        partesRegistrados.textContent = trabajosRegistrados
        console.table(arrayPartes)
        campoEquipo.value = ""
        campoTipo.value = ""

    }

    

}

formulario.addEventListener("submit", verificarCampos);

