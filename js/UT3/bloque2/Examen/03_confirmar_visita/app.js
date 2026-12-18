// Escribe aquí tu solución. Consulta el enunciado del examen.
const formulario = document.getElementById("formulario");
const campoNombre = document.getElementById("nombre");
const campoTurno = document.getElementById("turno");
const zonaMensaje = document.getElementById("mensaje");


function verificarCampos(evento){

    const nombre = campoNombre.value;
    const turno = campoTurno.value;

    evento.preventDefault();

    if (nombre === "") {
        zonaMensaje.textContent = "Escribe tu nombre";
        return;
    }

    if (turno === "") {
        zonaMensaje.textContent = "Selecciona un turno";
        return;
    }

    zonaMensaje.textContent = "Perfecto, visita confimada por " + nombre + " en el turno de " + turno
    campoNombre.value = " "
    campoTurno.value = ""
}

formulario.addEventListener("submit", verificarCampos);
