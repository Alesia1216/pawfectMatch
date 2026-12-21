// Completa aquí la aplicación de gestión de incidencias.
const incidencias = [
  { id: 1, equipo: "Impresora de recepción", prioridad: "Alta" },
  { id: 2, equipo: "PC de secretaría", prioridad: "Media" },
  { id: 3, equipo: "Impresora de recepción", prioridad: "Baja" },
  { id: 4, equipo: "Escáner de archivo", prioridad: "Media" }
];


const cuerpoTabla = document.querySelector("#filas");
const buscador = document.querySelector("#buscar");
const filtrador = document.querySelector("#filtro-prioridad");
const resumen = document.querySelector("#resumen");
const formulario = document.querySelector("#formulario");
const equipoFormulario =  document.querySelector("#equipo");
const prioridadFormulario =  document.querySelector("#prioridad");


const botonAbrirForm = document.querySelector("#anadir");
const botonGuardarForm = document.querySelector("#guardar");
const botonCerrarForm = document.querySelector("#cancelar");


const seccionListado = document.querySelector("#vista-listado");
const seccionFormulario = document.querySelector("#vista-formulario");


let posicion = 0
let lastId = incidencias.length

function cargarDatos() {
    console.log(incidencias)

  const incidenciasTotales = incidencias.length

  const texto = buscador.value.trim().toLowerCase();
  const opcion = filtrador.value.toLowerCase();

  console.log(opcion)

  let visibles = []

  for (const i of incidencias){
    if(i.equipo.toLowerCase().includes(texto)){
      if(i.prioridad.toLowerCase() == opcion || "todas"){
        visibles.push(i)
      }
    }
  }

  const incidenciasVisibles = visibles.length

  // Resumen: tres casos distintos
  if (incidenciasTotales === 0) {
    resumen.textContent = "Aún no hay incidencias registradas";
  } else if (incidenciasVisibles.length === 0) {
    resumen.textContent = "No hay coincidencias.";
  } else {
    resumen.textContent = "Mostrando " + incidenciasVisibles + " de " + incidenciasTotales;
  }

  cuerpoTabla.textContent = "";

 for (const incidencia of visibles) {
    const inciden = incidencia
    const fila = document.createElement("tr");

      const celdaId = document.createElement("td");
      const celdaEq = document.createElement("td");
      const celdaPri = document.createElement("td");
      const botonEditar = document.createElement("button");
      botonEditar.addEventListener("click", () => editar(inciden.id))
      const botonBorrar = document.createElement("button");
      botonBorrar.addEventListener("click", () => borrar(inciden.id))


      celdaId.textContent = incidencia.id;
      celdaEq.textContent = incidencia.equipo;
      celdaPri.textContent = incidencia.prioridad;
      botonEditar.textContent = "Editar"
      botonBorrar.textContent = "Borrar"

      fila.append(celdaId);
      fila.append(celdaEq);
      fila.append(celdaPri);
      fila.append(botonEditar);
      fila.append(botonBorrar)

    cuerpoTabla.append(fila);
  }
}


function cambiarAVistaForm(){
  seccionListado.hidden = true;
  seccionFormulario.hidden = false
  equipoFormulario.focus();
}

function cambiarAVistaListado(){
  cargarDatos();
  seccionListado.hidden = false;
  seccionFormulario.hidden = true
  formulario.reset();
}

function comprobarForm(){
  const equipo = equipoFormulario.value.trim()
  console.log(equipo)
  const prioridad = prioridadFormulario.value


  if(equipo == ""){
    botonGuardarForm.hidden = true;
  }else{
    botonGuardarForm.hidden = false;
  }

}

function guardar(evento){
  evento.preventDefault();                           // no recargar la página

  //const id = incidencias.length + 1
  console.log(lastId)
  lastId = lastId + 1
  const equipo = equipoFormulario.value
  const prioridad = prioridadFormulario.value

  const incidenciaNueva = { id: lastId, equipo: equipo, prioridad: prioridad }
  incidencias.push(incidenciaNueva)
  cambiarAVistaListado()

}

function editar(id){
    posicion = incidencias.findIndex(i => i.id === id);
  cambiarAVistaForm()

  const incidencia = incidencias[posicion]
  equipoFormulario.textContent = incidencia.equipo
  prioridadFormulario.textContent = incidencia.prioridad

}

function borrar(id) {
    posicion = incidencias.findIndex(i => i.id === id);
    if (posicion === -1) {
        return;                                        // ese id ya no existe
    }
    const incidencia = incidencias[posicion];
    if (!window.confirm("¿Borrar la incidencia de " + incidencia.equipo + "?")) {
        return;
    }

    incidencias.splice(posicion, 1);                   // quita 1 elemento en esa posición
    cargarDatos();
}



buscador.addEventListener("input", cargarDatos);  
filtrador.addEventListener("select", cargarDatos);  //NO VA
equipoFormulario.addEventListener("input", comprobarForm);  


botonAbrirForm.addEventListener("click", () => {
   cambiarAVistaForm()
});

botonCerrarForm.addEventListener("click", () => {
   cambiarAVistaListado()
});


formulario.addEventListener("submit", guardar);  


cargarDatos();

