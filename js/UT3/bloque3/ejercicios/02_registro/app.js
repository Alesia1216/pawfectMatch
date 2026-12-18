// 02 · Turnos de atención — Aprendizaje
// Solución comentada. Usa el HTML y CSS de la práctica original.

const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const avisoFormulario = document.querySelector("#aviso-formulario");

// Cada registro tendrá id, nombre y categoria. Guarda en categoria el valor de «Servicio».
const registros = [];
let siguienteId = 1;

function guardarRegistro(evento) {
  evento.preventDefault();
  const nombre = campoNombre.value.trim();
  const categoria = campoCategoria.value;

  // Si faltan datos seguimos en la ficha con lo escrito.
  if (nombre === "" || categoria === "") {
    avisoFormulario.textContent = "Completa los dos campos.";
    return;
  }
  avisoFormulario.textContent = "";

  // El id identifica este registro aunque se repita su nombre.
  registros.push({ id: siguienteId, nombre: nombre, categoria: categoria });
  siguienteId += 1;
  formulario.reset();
  console.table(registros);
}

formulario.addEventListener("submit", guardarRegistro);
