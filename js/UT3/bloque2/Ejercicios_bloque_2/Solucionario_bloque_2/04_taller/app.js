// Ficha de reparación
// Declara la ficha después de validar. Puedes acceder a una de sus propiedades con ficha.bicicleta.

// 1. Selecciona los elementos que necesitas.
const formulario = document.querySelector("#formulario");
const campoBicicleta = document.querySelector("#bicicleta");
const campoAveria = document.querySelector("#averia");
const mensaje = document.querySelector("#mensaje");

// 2. Escribe qué ocurre al enviar el formulario.
function prepararFicha(evento) {
  evento.preventDefault();

  const bicicleta = campoBicicleta.value.trim();
  const averia = campoAveria.value.trim();

  if (bicicleta === "" || averia === "") {
    mensaje.textContent = "Completa la bicicleta y la avería.";
    return;
  }

  // La ficha se crea solo después de validar.
  const ficha = {
    bicicleta: bicicleta,
    averia: averia
  };

  console.log(ficha);

  // El resumen se construye con las propiedades del objeto.
  mensaje.textContent = "Ficha preparada: " + ficha.bicicleta + " — " + ficha.averia + ".";
  formulario.reset();
}

// 3. Conecta los eventos que pide el enunciado.
formulario.addEventListener("submit", prepararFicha);
