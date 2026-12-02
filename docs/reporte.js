const rutas = {
  add: {
    instruccion: "add $s1, $t0, $t7",
    formato: "Formato R",
    etapas: [
      "PC 80 lee 0x010F8820",
      "Registros 10 y 15",
      "ALU calcula 10 + 15 = 25",
      "RAM sin acceso",
      "El banco escribe $s1 = 25",
    ],
    inactivas: [3],
    resultado: "PC 80 → 84",
  },
  lw: {
    instruccion: "lw $s0, 4($zero)",
    formato: "Formato I",
    etapas: [
      "PC 56 lee 0x8C100004",
      "Base 0 · inmediato 4",
      "ALU calcula byte 4",
      "RAM[1] entrega 15",
      "El banco escribe $s0 = 15",
    ],
    inactivas: [],
    resultado: "PC 56 → 60",
  },
  j: {
    instruccion: "j destino",
    formato: "Formato J",
    etapas: [
      "PC 72 lee 0x08000014",
      "La UC activa Jump",
      "El destino se calcula en Fetch",
      "RAM sin acceso",
      "Banco sin escritura",
    ],
    inactivas: [2, 3, 4],
    resultado: "PC 72 → 80",
  },
};

const opcionesRuta = document.querySelector(".journey-options");
const fases = [...document.querySelectorAll(".route-list li")];
opcionesRuta.hidden = false;

for (const boton of opcionesRuta.querySelectorAll("button")) {
  boton.addEventListener("click", () => {
    const ruta = rutas[boton.dataset.ruta];
    for (const opcion of opcionesRuta.querySelectorAll("button")) {
      opcion.setAttribute("aria-pressed", String(opcion === boton));
    }
    document.querySelector("#ruta-asm").textContent = ruta.instruccion;
    document.querySelector("#ruta-formato").textContent = ruta.formato;
    fases.forEach((fase, indice) => {
      fase.querySelector("code").textContent = ruta.etapas[indice];
      fase.toggleAttribute("data-inactiva", ruta.inactivas.includes(indice));
    });
    const etiqueta = document.createElement("span");
    etiqueta.textContent = "Al flanco de subida";
    document.querySelector("#ruta-resultado").replaceChildren(etiqueta, ruta.resultado);
  });
}

const filtros = document.querySelector(".filters");
const filas = [...document.querySelectorAll("tr[data-formato]")];
filtros.hidden = false;

for (const boton of filtros.querySelectorAll("button")) {
  boton.addEventListener("click", () => {
    const filtro = boton.dataset.filtro;
    for (const opcion of filtros.querySelectorAll("button")) {
      opcion.setAttribute("aria-pressed", String(opcion === boton));
    }
    for (const fila of filas) {
      fila.hidden = filtro !== "todos" && fila.dataset.formato !== filtro;
    }
    const cantidad = filas.filter((fila) => !fila.hidden).length;
    document.querySelector("#cuenta-pruebas").textContent =
      cantidad === 1 ? "1 caso de prueba" : `${cantidad} casos de prueba`;
    document.querySelector(".table-scroll").scrollTop = 0;
  });
}

const filtroGaleria = document.querySelector("#filtro-galeria");
filtroGaleria.parentElement.hidden = false;

filtroGaleria.addEventListener("change", () => {
  for (const tarjeta of document.querySelectorAll("[data-galeria]")) {
    tarjeta.hidden = filtroGaleria.value !== "todas" && tarjeta.dataset.galeria !== filtroGaleria.value;
  }
});

const visor = document.querySelector("#visor");
const imagen = document.querySelector("#visor-imagen");
let enlaceAnterior;

if (typeof visor.showModal === "function") {
  for (const enlace of document.querySelectorAll("[data-capture]")) {
    enlace.addEventListener("click", (evento) => {
      if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
      evento.preventDefault();
      enlaceAnterior = enlace;
      document.querySelector("#visor-titulo").textContent = enlace.dataset.title;
      document.querySelector("#visor-original").href = enlace.href;
      imagen.src = enlace.href;
      imagen.alt = enlace.dataset.title;
      visor.showModal();
    });
  }

  visor.querySelector("[data-cerrar]").addEventListener("click", () => visor.close());
  visor.addEventListener("close", () => {
    imagen.removeAttribute("src");
    enlaceAnterior?.focus();
  });
}

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#navegacion");
const anchoReducido = window.matchMedia("(max-width: 900px)");

function ajustarMenu() {
  menu.hidden = !anchoReducido.matches;
  menu.setAttribute("aria-expanded", "false");
  nav.hidden = anchoReducido.matches;
}

menu.addEventListener("click", () => {
  nav.hidden = !nav.hidden;
  menu.setAttribute("aria-expanded", String(!nav.hidden));
});

nav.addEventListener("click", (evento) => {
  if (anchoReducido.matches && evento.target.closest("a")) ajustarMenu();
});

anchoReducido.addEventListener("change", ajustarMenu);
ajustarMenu();
