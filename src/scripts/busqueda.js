const productos = Array.from(
  document.querySelectorAll("[data-producto]")
);

const buscador = document.querySelector("#buscador");
const botonesCategoria = document.querySelectorAll("[data-category]");
const botonNuevos = document.querySelector("#filtro-nuevos");
const anterior = document.querySelector("#anterior");
const siguiente = document.querySelector("#siguiente");
const numeroPagina = document.querySelector("#numero-pagina");
const sinResultados = document.querySelector("#sin-resultados");

const normalizar = (texto) =>
  texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

let categoriaSeleccionada = "todos";
let soloNuevos = false;

let paginaActual = Number(
  document.querySelector("main")?.dataset.initialPage || 1
);

const productosPorPagina = 4;

function actualizarProductos() {
  const texto = normalizar(buscador.value);

  const filtrados = productos.filter((producto) => {
    const nombre = normalizar(producto.dataset.nombre || "");
    const categoria = normalizar(producto.dataset.categoria || "");

    const coincideNombre = nombre.includes(texto);

    const coincideCategoria =
      categoriaSeleccionada === "todos" ||
      categoria === normalizar(categoriaSeleccionada);

    const coincideNuevo =
      !soloNuevos || producto.dataset.nuevo === "true";

    return coincideNombre && coincideCategoria && coincideNuevo;
  });

  const totalPaginas = Math.max(
    1,
    Math.ceil(filtrados.length / productosPorPagina)
  );

  paginaActual = Math.min(paginaActual, totalPaginas);

  const inicio = (paginaActual - 1) * productosPorPagina;
  const visibles = filtrados.slice(inicio, inicio + productosPorPagina);

  productos.forEach((producto) => {
    producto.hidden = !visibles.includes(producto);
  });

  sinResultados.classList.toggle("hidden", filtrados.length > 0);

  numeroPagina.textContent = `Página ${paginaActual} de ${totalPaginas}`;

  anterior.disabled = paginaActual === 1;
  siguiente.disabled = paginaActual === totalPaginas;
}

botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    categoriaSeleccionada = boton.dataset.category || "todos";
    paginaActual = 1;

    botonesCategoria.forEach((b) => {
      const seleccionado = b === boton;

      b.setAttribute("aria-pressed", String(seleccionado));
      b.classList.toggle("bg-[#75528d]", seleccionado);
      b.classList.toggle("text-white", seleccionado);
      b.classList.toggle("text-[#4c1d75]", !seleccionado);
    });

    actualizarProductos();
  });
});

buscador.addEventListener("input", () => {
  paginaActual = 1;
  actualizarProductos();
});

anterior.addEventListener("click", () => {
  if (paginaActual > 1) {
    paginaActual--;
    actualizarProductos();
  }
});

siguiente.addEventListener("click", () => {
  paginaActual++;
  actualizarProductos();
});

actualizarProductos();
