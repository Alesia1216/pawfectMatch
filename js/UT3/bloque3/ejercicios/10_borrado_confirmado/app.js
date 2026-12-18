// 10 · Envíos pendientes — Cierre de grupo
// Solución comentada. Usa el HTML y CSS de la práctica original.

const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");

// Datos en memoria. La propiedad categoria corresponde a la columna «Servicio».
const registros = [
  { id: 1, nombre: "Lugo", categoria: "Urgente" },
  { id: 3, nombre: "Oviedo", categoria: "Normal" },
  { id: 5, nombre: "Lugo", categoria: "Recogida" }
];

function mostrarRegistros(datos) {
  cuerpoTabla.textContent = "";

  for (const registro of datos) {
    const fila = document.createElement("tr");
    const celdaNombre = document.createElement("td");
    const celdaCategoria = document.createElement("td");
    celdaNombre.textContent = registro.nombre;
    celdaCategoria.textContent = registro.categoria;

    const celdaAcciones = document.createElement("td");
    const borrar = document.createElement("button");
    borrar.type = "button";
    borrar.textContent = "Eliminar";
    borrar.addEventListener("click", () => eliminarRegistro(registro.id));
    celdaAcciones.append(borrar);

    fila.append(celdaNombre, celdaCategoria, celdaAcciones);
    cuerpoTabla.append(fila);
  }
}

function eliminarRegistro(id) {
  // Buscamos la posición en el array completo por id.
  const posicion = registros.findIndex(registro => registro.id === id);
  if (posicion === -1) {
    return;
  }

  const seleccionado = registros[posicion];
  if (!window.confirm("¿Eliminar «" + seleccionado.nombre + "» (" + seleccionado.categoria + ")?")) {
    return;
  }

  registros.splice(posicion, 1);
  actualizarListado();
}

function actualizarListado() {
  mostrarRegistros(registros);
  if (registros.length === 0) {
    estadoListado.textContent = "No quedan envíos pendientes";
  } else {
    estadoListado.textContent = "Envíos pendientes: " + registros.length;
  }
}

actualizarListado();
