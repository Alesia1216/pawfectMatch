// Antes de leer el código, prueba los botones con el navegador abierto.
// Al abrir, aparecen el panel y el borde azul y cambia el mensaje.
// Al cerrar, la página recupera su aspecto inicial.

// 1. Buscamos en el HTML los elementos que necesitamos.
// document representa la página. DOM es el nombre que damos a la
// representación de esa página que JavaScript puede consultar y modificar.
// querySelector es un método de document. Con "#tarjeta" le pedimos
// el elemento que tiene id="tarjeta". Guardamos el objeto en una constante.
const tarjeta = document.querySelector("#tarjeta");
const mensaje = document.querySelector("#mensaje");
const panelAyuda = document.querySelector("#panel-ayuda");
const botonAbrir = document.querySelector("#abrir-ayuda");
const botonCerrar = document.querySelector("#cerrar-ayuda");

// Una propiedad es un dato del objeto. textContent contiene su texto.
// Leemos el mensaje del HTML ahora para poder recuperarlo al cerrar.
const mensajeInicial = mensaje.textContent;

// 2. Escribimos lo que debe hacer cada botón.
// Una función agrupa instrucciones. El navegador ejecutará las de
// mostrarAyuda cuando se pulse «Mostrar ayuda», gracias al listener del final.
function mostrarAyuda() {
  // hidden es una propiedad que vale true o false.
  // false significa que el elemento deja de estar oculto.
  panelAyuda.hidden = false;
  // Al asignar otro valor a textContent, cambia el texto en pantalla.
  mensaje.textContent = "El panel de ayuda está abierto.";
  // classList da acceso a las clases del elemento. add es el método que
  // añade una clase. El CSS aplica el borde azul cuando la tarjeta la tiene.
  tarjeta.classList.add("ayuda-activa");
  // Este atributo informa a tecnologías de asistencia de que el panel está abierto.
  botonAbrir.setAttribute("aria-expanded", "true");
}

function cerrarAyuda() {
  // true vuelve a ocultar el panel. Recuperamos el texto guardado al inicio.
  panelAyuda.hidden = true;
  mensaje.textContent = mensajeInicial;
  // remove quita la clase de la tarjeta y el CSS recupera el borde inicial.
  tarjeta.classList.remove("ayuda-activa");
  botonAbrir.setAttribute("aria-expanded", "false");
  // Al ocultar «Cerrar ayuda», llevamos el foco de teclado a «Mostrar ayuda».
  botonAbrir.focus();
}

// 3. Conectamos cada botón con su función.
// addEventListener es un método del botón. Le damos el nombre del evento
// ("click") y la función que el navegador debe ejecutar cuando ocurra.
// Esa función se llama callback. Escribimos mostrarAyuda sin paréntesis
// para pasar la función. Si escribiéramos mostrarAyuda(), la ejecutaríamos al cargar.
botonAbrir.addEventListener("click", mostrarAyuda);
botonCerrar.addEventListener("click", cerrarAyuda);

// Para comprobarlo en clase, abre, cierra y vuelve a abrir.
// Pide al alumnado que señale la instrucción que cambia cada cosa en pantalla.
