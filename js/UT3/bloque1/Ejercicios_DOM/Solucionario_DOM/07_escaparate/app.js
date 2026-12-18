// Seleccionamos los elementos que usa este ejercicio.
const botonDestacar = document.querySelector("#botonDestacar");
const botonQuitar = document.querySelector("#botonQuitar");
const ficha = document.querySelector("#ficha");

function destacarNovela() {
  // Añadimos la clase a la ficha para que el CSS cambie su borde.
  ficha.classList.add("destacado");
}

function quitarDestacado() {
  // Quitamos la misma clase para recuperar el borde inicial.
  ficha.classList.remove("destacado");
}

// El navegador ejecuta la función correspondiente al hacer clic.
botonDestacar.addEventListener("click", destacarNovela);
botonQuitar.addEventListener("click", quitarDestacado);
