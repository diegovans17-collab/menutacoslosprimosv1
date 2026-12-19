const seccionesMenu = [
  {
    id: "tacos",
    titulo: "Tacos",
    aviso: "",
    fotos: ["imagenes.jpg/tacos1.jpg", "imagenes.jpg/tacos2.jpg"],
    items: [
      { nombre: "BISTEC", desc: "(con papas a la francesa y nopal)", precio: 35, destacado: true },
      { nombre: "CAMPECHANO", desc: "(con papas a la francesa y nopal)", precio: 37, destacado: true },
      { nombre: "LONGANIZA", desc: "(con papas a la francesa y nopal)", precio: 35 },
      { nombre: "CECINA", desc: "(con aguacate)", precio: 37 },
      { nombre: "ENCHILADA", desc: "(con papas a la francesa y nopal)", precio: 37 },
      { nombre: "PECHUGA", desc: "(con papas a la francesa y nopal)", precio: 37 },
      { nombre: "ARRACHERA", desc: "(con papas a la francesa y nopal)", precio: 37, destacado: true },
      { subtitulo: "EXTRAS" },
      { nombre: "QUESO", desc: "Porción extra para tus tacos", precio: 13 },
      { nombre: "UNICEL", desc: "Pedir para llevar lo ya consumido en local", precio: 5 }
    ]
  },
  {
    id: "chilaquiles",
    titulo: "Chilaquiles y Enchiladas",
    aviso: "“Incluye un café y un bolillo (sujeto a disponibilidad)”",
    fotos: ["imagenes.jpg/chilaquiles.jpg"],
    items: [
      { subtitulo: "CHILAQUILES" },
      { nombre: "CON POLLO", desc: "Bañados en salsa con crema, queso y cebolla", precio: 70 },
      { nombre: "CON HUEVO", desc: "Bañados en salsa con crema, queso y cebolla", precio: 70 },
      { nombre: "CON BISTEC", desc: "Bañados en salsa con crema, queso y cebolla", precio: 75, destacado: true },
      { nombre: "CON LONGANIZA", desc: "Bañados en salsa con crema, queso y cebolla", precio: 75 },
      { subtitulo: "ENCHILADAS VERDES" },
      { nombre: "DE POLLO", desc: "Orden de 4 piezas con crema y queso", precio: 75 }
    ]
  },
  {
    id: "dorados",
    titulo: "Tacos Dorados y Flautas",
    aviso: "",
    fotos: ["imagenes.jpg/flautas.jpg", "imagenes.jpg/flautasahogadas.jpg"],
    items: [
      { subtitulo: "RICOS TACOS DORADOS" },
      { nombre: "POLLO", desc: "Crujientes con lechuga, crema y queso", precio: 70, destacado: true },
      { nombre: "QUESO", desc: "Crujientes con lechuga, crema y queso", precio: 70 },
      { nombre: "CARNE", desc: "Crujientes con lechuga, crema y queso", precio: 75, destacado: true },
      { nombre: "COMBINADA", desc: "Surtidos a tu elección", precio: 80, destacado: true },
      { subtitulo: "FLAUTAS" },
      { nombre: "QUESO O POLLO", desc: "Orden doradita con crema y queso", precio: 75, destacado: true },
      { nombre: "AHOGADAS (QUESO O POLLO)", desc: "Bañadas en salsa especial", precio: 80, destacado: true },
      { nombre: "DE CARNE", desc: "Orden doradita con crema y queso", precio: 80, destacado: true },
      { nombre: "AHOGADAS DE CARNE", desc: "Bañadas en salsa especial", precio: 85, destacado: true },
      { nombre: "COMBINADAS", desc: "Mezcla de tus ingredientes favoritos", precio: 85, destacado: true }
    ]
  },
  {
    id: "pozole",
    titulo: "Pozole",
    esPozole: true,
    fotos: ["imagenes.jpg/pozole.jpg"],
    items: [
      { nombre: "PARA COMER EN LOCAL", desc: "Incluye rábano, lechuga, salsa de árbol, 4 tostadas, orégano, cebolla y limón", precio: 110, destacado: true },
      { nombre: "PARA LLEVAR", desc: "Incluye rábano, lechuga, salsa de árbol, 4 tostadas, orégano, cebolla y limón", precio: 120, destacado: true }
    ]
  },
  {
    id: "bebidas",
    titulo: "Bebidas",
    aviso: "",
    fotos: ["imagenes.jpg/jarrito.jpg", "imagenes.jpg/coca.jpg"],
    items: [
      { nombre: "REFRESCO JARRITO", desc: "Botella de 400 ml (varios sabores)", precio: 32 },
      { nombre: "COCA-COLA", desc: "Botella de 500 ml bien fría", precio: 32 },
      { nombre: "AGUAS DE SABOR", desc: "Agua Ciel embotellada de sabor", precio: 32 }
    ]
  }
];
let currentIndex = 0;
let cuenta = {};

const hojaMenu = document.getElementById("hojaMenu");
const tituloSeccion = document.getElementById("tituloSeccion");
const avisoSeccion = document.getElementById("avisoSeccion");
const galeriaSeccion = document.getElementById("galeriaSeccion");
const listaPlatillos = document.getElementById("listaPlatillos");
const tabs = document.querySelectorAll(".pag-btn");
const prevBtn = document.getElementById("prevPage");
const nextBtn = document.getElementById("nextPage");
const pageIndicator = document.getElementById("pageIndicator");

function sumarPlatillo(clave, nombreMostrar, precio) {
  if (!cuenta[clave]) {
    cuenta[clave] = { nombre: nombreMostrar, precio: precio, cantidad: 1 };
  } else {
    cuenta[clave].cantidad += 1;
  }
  actualizarBarraCalculadora();
  renderPagina(currentIndex, false);
}

function restarPlatillo(clave) {
  if (!cuenta[clave]) return;
  cuenta[clave].cantidad -= 1;
  if (cuenta[clave].cantidad <= 0) {
    delete cuenta[clave];
  }
  actualizarBarraCalculadora();
  renderPagina(currentIndex, false);
}

function actualizarBarraCalculadora() {
  const calcBar = document.getElementById("calcBar");
  const generalBox = document.getElementById("whatsappGeneralBox");
  const items = Object.values(cuenta);
  const totalPiezas = items.reduce((acc, i) => acc + i.cantidad, 0);
  const totalDinero = items.reduce((acc, i) => acc + (i.precio * i.cantidad), 0);

  if (totalPiezas === 0) {
    calcBar.classList.add("hidden");
    generalBox.classList.remove("hidden");
  } else {
    calcBar.classList.remove("hidden");
    generalBox.classList.add("hidden");
    document.getElementById("calcResumen").textContent = `${totalPiezas} seleccionado(s)`;
    document.getElementById("calcTotal").textContent = `$${totalDinero}`;
  }
}

function renderPagina(index, animar = true) {
  currentIndex = index;
  const sec = seccionesMenu[index];

  if (animar) {
    hojaMenu.classList.remove("page-turn");
    void hojaMenu.offsetWidth;
    hojaMenu.classList.add("page-turn");
  }

  tabs.forEach((btn, i) => {
    btn.classList.toggle("active", i === index);
    if (i === index) {
      btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  });

  tituloSeccion.textContent = sec.titulo;

  if (sec.esPozole) {
    const diaSemana = new Date().getDay();
    const esDiaDePozole = [4, 5, 6].includes(diaSemana);
    if (esDiaDePozole) {
      avisoSeccion.textContent = "🟢 ¡DISPONIBLE HOY! (Jueves, Viernes y Sábado)";
      avisoSeccion.className = "aviso-seccion disponible-hoy";
    } else {
      avisoSeccion.textContent = "📅 SOLAMENTE JUEVES, VIERNES Y SÁBADO";
      avisoSeccion.className = "aviso-seccion";
    }
    avisoSeccion.classList.remove("hidden");
  } else if (sec.aviso) {
    avisoSeccion.textContent = sec.aviso;
    avisoSeccion.className = "aviso-seccion";
    avisoSeccion.classList.remove("hidden");
  } else {
    avisoSeccion.classList.add("hidden");
  }

  galeriaSeccion.className = sec.fotos.length === 1 ? "galeria-seccion single" : "galeria-seccion";
  galeriaSeccion.innerHTML = sec.fotos
    .map(src => `<img src="${src}" alt="${sec.titulo}" onerror="this.style.display='none'" />`)
    .join("");

  listaPlatillos.innerHTML = sec.items.map(item => {
    if (item.subtitulo) {
      return `<div class="subcategoria-titulo">${item.subtitulo}</div>`;
    }
    const clave = `${sec.id}_${item.nombre}`;
    const nombreEtiqueta = `${sec.titulo}: ${item.nombre}`;
    const cantActual = cuenta[clave] ? cuenta[clave].cantidad : 0;

    return `
      <div class="item-fila">
        <div class="item-linea-principal">
          <div class="item-nombre-wrap">
            <span class="item-nombre">${item.nombre}</span>
            ${item.destacado ? `<span class="sello-destacado">★ Destacado</span>` : ""}
            ${cantActual > 0 ? `<span class="badge-cantidad">x${cantActual}</span>` : ""}
          </div>
          <span class="item-puntos"></span>
          <div class="precio-accion-wrap">
            <span class="item-precio">$${item.precio}</span>
            ${cantActual > 0 ? `<button type="button" class="btn-restar-discreto" onclick="restarPlatillo('${clave}')" title="Quitar uno">-</button>` : ""}
            <button type="button" class="btn-sumar-discreto" onclick="sumarPlatillo('${clave}', '${nombreEtiqueta}', ${item.precio})" title="Sumar a mi cuenta">+</button>
          </div>
        </div>
        ${item.desc ? `<div class="item-desc">${item.desc}</div>` : ""}
      </div>
    `;
  }).join("");

  pageIndicator.textContent = `Página ${index + 1} de ${seccionesMenu.length}`;
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === seccionesMenu.length - 1;
}

tabs.forEach((btn, idx) => {
  btn.addEventListener("click", () => renderPagina(idx, true));
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) renderPagina(currentIndex - 1, true);
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < seccionesMenu.length - 1) renderPagina(currentIndex + 1, true);
});

let touchStartX = 0;
let touchEndX = 0;

hojaMenu.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

hojaMenu.addEventListener("touchend", (e) => {
  touchEndX = e.changedTouches[0].screenX;
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 50) {
    if (diff > 0 && currentIndex < seccionesMenu.length - 1) {
      renderPagina(currentIndex + 1, true);
    } else if (diff < 0 && currentIndex > 0) {
      renderPagina(currentIndex - 1, true);
    }
  }
}, { passive: true });

renderPagina(0, false);

// BOTONES DE WHATSAPP (NÚMERO OFICIAL: 525560915759)
function abrirWhatsAppConMensaje(mensajeTexto) {
  const tel = "525560915759";
  const textoCodificado = encodeURIComponent(mensajeTexto);
  const destino = ["https://", "api.", "whatsapp.com", "/send?phone=", tel, "&text=", textoCodificado].join("");
  window.open(destino, "_blank");
}

document.getElementById("whatsappBtn").addEventListener("click", () => {
  abrirWhatsAppConMensaje("Buenas tardes me gustaria ordenar!!!!");
});

document.getElementById("enviarPedidoCalcBtn").addEventListener("click", () => {
  const items = Object.values(cuenta);
  const totalDinero = items.reduce((acc, i) => acc + (i.precio * i.cantidad), 0);
  let mensaje = "Buenas tardes me gustaria ordenar!!!!\n\n";
  items.forEach(i => {
    mensaje += `• ${i.cantidad}x ${i.nombre} ($${i.precio * i.cantidad})\n`;
  });
  mensaje += `\nTotal estimado: $${totalDinero}`;
  abrirWhatsAppConMensaje(mensaje);
});

document.getElementById("limpiarCuentaBtn").addEventListener("click", () => {
  cuenta = {};
  actualizarBarraCalculadora();
  renderPagina(currentIndex, false);
});
