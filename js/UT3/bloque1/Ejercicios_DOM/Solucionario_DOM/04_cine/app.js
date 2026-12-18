// Seleccionamos los elementos que usa este ejercicio.
const botonTarde = document.querySelector("#botonTarde");
const botonNoche = document.querySelector("#botonNoche");
const botonQuitar = document.querySelector("#botonQuitar");
const horarioTarde = document.querySelector("#horarioTarde");
const horarioNoche = document.querySelector("#horarioNoche");
const mensaje = document.querySelector("#mensaje");

function mostrarTarde() {
  // Mostramos el horario de tarde y dejamos resaltado solo su botón.
  horarioTarde.hidden = false;
  horarioNoche.hidden = true;
  mensaje.textContent = "Sesión de tarde seleccionada.";
  botonTarde.classList.add("destacado");
  botonNoche.classList.remove("destacado");
}

function mostrarNoche() {
  // Mostramos el horario nocturno y dejamos resaltado solo su botón.
  horarioTarde.hidden = true;
  horarioNoche.hidden = false;
  mensaje.textContent = "Sesión nocturna seleccionada.";
  botonTarde.classList.remove("destacado");
  botonNoche.classList.add("destacado");
}

function quitarSeleccion() {
  // Ocultamos los horarios y recuperamos el mensaje y los estilos iniciales.
  horarioTarde.hidden = true;
  horarioNoche.hidden = true;
  mensaje.textContent = "Elige una sesión.";
  botonTarde.classList.remove("destacado");
  botonNoche.classList.remove("destacado");
}

// El navegador ejecuta la función correspondiente al hacer clic.
botonTarde.addEventListener("click", mostrarTarde);
botonNoche.addEventListener("click", mostrarNoche);
botonQuitar.addEventListener("click", quitarSeleccion);
