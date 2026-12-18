// 04 · Agenda de visitas — Aprendizaje
// Solución comentada. Usa el HTML y CSS de la práctica original.

const lista = document.querySelector("#destinos");

// Datos en memoria.
const destinos = [
  "Museo de Ciencias",
  "Archivo municipal",
  "Jardín botánico",
  "Teatro Principal"
];

function mostrarDestinos() {
  for (const destino of destinos) {
    // Añadimos un elemento a la lista por cada destino.
    const elemento = document.createElement("li");
    elemento.textContent = destino;
    lista.append(elemento);
  }
}

mostrarDestinos();
