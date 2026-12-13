const formNota = document.getElementById("form-nota");
const inputTitulo = document.getElementById("titulo-nota");
const selectCategoria = document.getElementById("categoria-nota");
const inputContenido = document.getElementById("contenido-nota");
const btnAgregar = document.getElementById("btn-agregar");
const filtroCategoria = document.getElementById("filtro-categoria");
const listaNotas = document.getElementById("lista-notas");
const listaVacia = document.getElementById("lista-vacia");
const contadorNotas = document.getElementById("contador-notas");
const mensajeEstado = document.getElementById("mensaje-estado");
const btnDeshacer = document.getElementById("btn-deshacer");
const btnVaciar = document.getElementById("btn-vaciar");

let notas = JSON.parse(localStorage.getItem("app_notas_ux")) || [];
let ultimaEliminada = null;

function guardarNotas() {
  localStorage.setItem("app_notas_ux", JSON.stringify(notas));
}

function mostrarEstado(texto, tipo, permitirDeshacer = false) {
  mensajeEstado.textContent = texto;
  mensajeEstado.className = "mensaje " + tipo;
  btnDeshacer.hidden = !permitirDeshacer;
}

function actualizarEstadoBotonAgregar() {
  const tituloValido = inputTitulo.value.trim().length > 0;
  const contenidoValido = inputContenido.value.trim().length > 0;
  btnAgregar.disabled = !(tituloValido && contenidoValido);
}

function renderizarNotas() {
  const categoriaActiva = filtroCategoria.value;
  const visibles = categoriaActiva === "Todas"
    ? notas
    : notas.filter((nota) => nota.categoria === categoriaActiva);

  listaNotas.innerHTML = "";
  contadorNotas.textContent = visibles.length;
  listaVacia.hidden = visibles.length > 0;
  btnVaciar.disabled = notas.length === 0;

  visibles.forEach((nota) => {
    const li = document.createElement("li");
    li.className = "nota-item";

    const cuerpo = document.createElement("div");
    cuerpo.className = "nota-cuerpo";

    const h3 = document.createElement("h3");
    h3.textContent = nota.titulo;

    const p = document.createElement("p");
    p.textContent = nota.contenido;

    const badge = document.createElement("span");
    badge.className = "etiqueta";
    badge.textContent = nota.categoria;

    cuerpo.append(h3, p, badge);

    const btnEliminar = document.createElement("button");
    btnEliminar.type = "button";
    btnEliminar.className = "boton-peligro";
    btnEliminar.textContent = "Eliminar";
    btnEliminar.setAttribute("aria-label", "Eliminar nota " + nota.titulo);
    btnEliminar.addEventListener("click", () => eliminarNota(nota.id));

    li.append(cuerpo, btnEliminar);
    listaNotas.appendChild(li);
  });
}

function eliminarNota(id) {
  const indice = notas.findIndex((n) => n.id === id);
  if (indice === -1) return;

  ultimaEliminada = { nota: notas[indice], indice };
  notas.splice(indice, 1);
  guardarNotas();
  renderizarNotas();
  mostrarEstado("Nota eliminada. Puedes deshacer esta acción.", "info", true);
}

inputTitulo.addEventListener("input", actualizarEstadoBotonAgregar);
inputContenido.addEventListener("input", actualizarEstadoBotonAgregar);

formNota.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const titulo = inputTitulo.value.trim();
  const contenido = inputContenido.value.trim();

  if (!titulo || !contenido) return;

  notas.unshift({
    id: Date.now(),
    titulo,
    categoria: selectCategoria.value,
    contenido
  });

  ultimaEliminada = null;
  guardarNotas();
  formNota.reset();
  actualizarEstadoBotonAgregar();
  renderizarNotas();
  mostrarEstado("Nota agregada correctamente.", "exito");
  inputTitulo.focus();
});

formNota.addEventListener("reset", () => {
  setTimeout(actualizarEstadoBotonAgregar, 0);
  mostrarEstado("Campos limpios.", "info");
});

btnDeshacer.addEventListener("click", () => {
  if (!ultimaEliminada) return;
  notas.splice(ultimaEliminada.indice, 0, ultimaEliminada.nota);
  ultimaEliminada = null;
  guardarNotas();
  renderizarNotas();
  mostrarEstado("Nota restaurada.", "exito");
});

btnVaciar.addEventListener("click", () => {
  if (!confirm("¿Seguro que quieres eliminar todas tus notas? Esta acción no se puede deshacer.")) {
    return;
  }
  notas = [];
  ultimaEliminada = null;
  guardarNotas();
  renderizarNotas();
  mostrarEstado("Todas las notas fueron eliminadas.", "info");
});

filtroCategoria.addEventListener("change", () => {
  renderizarNotas();
  mostrarEstado("Mostrando categoría: " + filtroCategoria.value + ".", "info");
});

actualizarEstadoBotonAgregar();
renderizarNotas();