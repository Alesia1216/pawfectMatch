/* =====================================================
   1. ELEMENTOS DEL HTML  (querySelector / querySelectorAll)
   ===================================================== */
const secciones = document.querySelectorAll("section");   // TODAS las secciones
const menu = document.querySelector("#menu");
const seccionRegistro = document.querySelector("#registro");
const seccionConsulta = document.querySelector("#consulta");
const despedida = document.querySelector("#despedida");

const formulario = document.querySelector("#formulario");
const campoEquipo = document.querySelector("#equipo");
const campoTipo = document.querySelector("#tipo");
const rotulo = document.querySelector("#rotulo");
const botonGuardar = document.querySelector("#guardar");
const mensaje = document.querySelector("#mensaje");

const horasDisponibles = document.querySelector("#horas-disponibles");
const total = document.querySelector("#total");
const buscador = document.querySelector("#buscar");
const cuerpo = document.querySelector("#cuerpo");
const resumen = document.querySelector("#resumen");


/* =====================================================
   2. DATOS  (fuera de las funciones para que se conserven)
   ===================================================== */
const arrayPartes = [];     // el array guarda los datos
let contadorIds = 1;        // solo avanza con altas válidas; nunca baja
let horasLibres = 5;        // fuente de verdad de las horas
let idEnEdicion = null;     // null = alta nueva; un número = editando ese parte


/* =====================================================
   3. NAVEGACIÓN  (hidden)
   ===================================================== */
// Muestra UNA sección y oculta todas las demás (recorremos con for...of)
function mostrar(seccionAMostrar) {
    for (const seccion of secciones) {
        seccion.hidden = (seccion !== seccionAMostrar);
    }
}

document.querySelector("#abrir-registro").addEventListener("click", () => {
    prepararAlta();
    mostrar(seccionRegistro);
    campoEquipo.focus();                 // cursor directamente en el campo
});

document.querySelector("#abrir-consulta").addEventListener("click", () => {
    actualizarListado();
    mostrar(seccionConsulta);
});

document.querySelector("#cerrar-turno").addEventListener("click", () => {
    if (!window.confirm("¿Cerrar el turno?")) {   // confirm devuelve true/false
        return;                                   // si rechaza, no cambia nada
    }
    mostrar(despedida);
});

// Dos botones comparten la misma función: currentTarget dice cuál se pulsó
for (const boton of document.querySelectorAll(".volver")) {
    boton.addEventListener("click", volverAlMenu);
}

function volverAlMenu(evento) {
    if (evento.currentTarget.id === "volver-registro") {
        prepararAlta();                  // sale de la ficha: descarta el borrador
    }
    mostrar(menu);
}


/* =====================================================
   4. AVISOS  (classList.add / remove)
   ===================================================== */
function avisar(texto, esError) {
    mensaje.textContent = texto;
    mensaje.classList.remove("ok", "error");      // quita las dos...
    if (esError) {
        mensaje.classList.add("error");           // ...y pone la que toca
    } else {
        mensaje.classList.add("ok");
    }
}


/* =====================================================
   5. FICHA: ALTA, EDICIÓN Y LIMPIAR  (reset, find, value)
   ===================================================== */
function prepararAlta() {
    idEnEdicion = null;
    formulario.reset();                  // campos a su valor inicial
    mensaje.textContent = "";
    mensaje.classList.remove("ok", "error");
    rotulo.textContent = "Registrar trabajo";
    botonGuardar.textContent = "Guardar trabajo";
}

function prepararEdicion(id) {
    const parte = arrayPartes.find(p => p.id === id);  // devuelve el objeto
    if (!parte) {
        return;                                        // no existe
    }
    idEnEdicion = parte.id;
    campoEquipo.value = parte.equipo;                  // copiamos a los campos;
    campoTipo.value = parte.tipo;                      // el objeto no cambia hasta guardar
    mensaje.textContent = "";
    rotulo.textContent = "Editar trabajo";
    botonGuardar.textContent = "Guardar cambios";
    mostrar(seccionRegistro);
    campoEquipo.focus();
}

document.querySelector("#limpiar").addEventListener("click", prepararAlta);


/* =====================================================
   6. GUARDAR  (submit, preventDefault, trim, return, push, objeto)
   ===================================================== */
function guardar(evento) {
    evento.preventDefault();                           // no recargar la página

    const equipo = campoEquipo.value.trim();
    const tipo = campoTipo.value;

    // Validación: si falla, avisamos y "return" corta la función
    if (equipo === "") {
        avisar("Escribe el nombre del equipo", true);
        campoEquipo.focus();
        return;
    }
    if (tipo === "") {
        avisar("Selecciona un tipo de trabajo", true);
        return;
    }

    let horas = 1;
    if (tipo === "Intervención presencial") {
        horas = 2;
    }

    // Si estamos editando, las horas de ESE parte vuelven a estar disponibles
    const original = arrayPartes.find(p => p.id === idEnEdicion);  // undefined si es alta
    let libres = horasLibres;
    if (original) {
        libres = libres + original.horas;
    }

    if (horas > libres) {                              // justo las que quedan SÍ se acepta
        avisar("No hay horas suficientes para este trabajo", true);
        return;
    }

    if (original) {
        // EDITAR: se modifica el mismo objeto, conserva su id
        original.equipo = equipo;
        original.tipo = tipo;
        original.horas = horas;
    } else {
        // ALTA: objeto nuevo al array
        const parte = {
            id: contadorIds,
            equipo: equipo,
            tipo: tipo,
            horas: horas
        };
        arrayPartes.push(parte);
        contadorIds = contadorIds + 1;
    }

    horasLibres = libres - horas;
    const textoFinal = "Parte guardado: " + equipo + " (" + tipo + ")";
    prepararAlta();                                    // limpia ficha y sale del modo edición
    avisar(textoFinal, false);                         // aviso DESPUÉS de limpiar
    actualizarListado();
    console.table(arrayPartes);
}

formulario.addEventListener("submit", guardar);


/* =====================================================
   7. BORRAR  (findIndex, confirm, splice)
   ===================================================== */
function borrar(id) {
    const posicion = arrayPartes.findIndex(p => p.id === id);
    if (posicion === -1) {
        return;                                        // ese id ya no existe
    }
    const parte = arrayPartes[posicion];
    if (!window.confirm("¿Borrar el parte de " + parte.equipo + "?")) {
        return;
    }

    horasLibres = horasLibres + parte.horas;           // devuelve las horas
    arrayPartes.splice(posicion, 1);                   // quita 1 elemento en esa posición
    if (idEnEdicion === id) {
        prepararAlta();                                // estaba abierto en la ficha
    }
    actualizarListado();
}


/* =====================================================
   8. DIBUJAR EL LISTADO  (createElement, append, classList.toggle)
   ===================================================== */
function crearBoton(texto, accion) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = texto;
    boton.addEventListener("click", accion);
    return boton;
}

function crearFila(parte) {
    const fila = document.createElement("tr");

    for (const dato of [parte.equipo, parte.tipo, parte.horas]) {
        const celda = document.createElement("td");
        celda.textContent = dato;
        fila.append(celda);
    }

    const acciones = document.createElement("td");
    acciones.append(
        // Función flecha: el clic llama a la función con el id de ESTA fila
        crearBoton("Editar", () => prepararEdicion(parte.id)),
        crearBoton("Borrar", () => borrar(parte.id)),
        crearBoton("Hecho", () => fila.classList.toggle("hecho"))  // alterna la clase
    );
    fila.append(acciones);

    return fila;
}

/* =====================================================
   9. ACTUALIZAR PANTALLA  (filter, includes, toLowerCase, input)
   ===================================================== */
function actualizarListado() {
    // Qué ver: coincidencias con el buscador (el array completo no se toca)
    const texto = buscador.value.trim().toLowerCase();
    const visibles = arrayPartes.filter(p =>
        p.equipo.toLowerCase().includes(texto)
    );

    // Dibujar: vaciar UNA vez y luego una fila por parte
    cuerpo.textContent = "";
    for (const parte of visibles) {
        cuerpo.append(crearFila(parte));
    }

    // Datos de la consulta
    horasDisponibles.textContent = horasLibres;
    total.textContent = arrayPartes.length;

    // Resumen: tres casos distintos
    if (arrayPartes.length === 0) {
        resumen.textContent = "Aún no hay trabajos registrados.";
    } else if (visibles.length === 0) {
        resumen.textContent = "No hay coincidencias.";
    } else {
        resumen.textContent = "Mostrando " + visibles.length + " de " + arrayPartes.length;
    }
}

buscador.addEventListener("input", actualizarListado);   // al escribir o borrar

/* =====================================================
   10. ARRANQUE
   ===================================================== */
mostrar(menu);
actualizarListado();