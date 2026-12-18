// 01 · Pedidos de imprenta — Aprendizaje
// Solución comentada. Usa el HTML y CSS de la práctica original.

const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const botonAnadir = document.querySelector("#anadir");
const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const botonCancelar = document.querySelector("#cancelar");

function abrirFicha() {
  vistaListado.hidden = true;
  vistaFormulario.hidden = false;
}

function cancelarFicha() {
  // Limpiamos el borrador y mostramos el listado.
  formulario.reset();
  vistaFormulario.hidden = true;
  vistaListado.hidden = false;
}

botonAnadir.addEventListener("click", abrirFicha);
botonCancelar.addEventListener("click", cancelarFicha);

// Aquí todavía no hay guardado. Evitamos que Intro recargue la página.
formulario.addEventListener("submit", evento => evento.preventDefault());
