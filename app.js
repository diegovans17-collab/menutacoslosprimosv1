const seccionesMenu = [
  {
    id: "tacos",
    titulo: "Tacos",
    aviso: "",
    fotos: ["imagenes.jpg/tacos1.jpg", "imagenes.jpg/tacos2.jpg"],
    items: [
      { nombre: "BISTEC", desc: "(con papas y nopales)", precio: 35, destacado: true, ingredientes: ["Papas", "Nopales"] },
      { nombre: "CAMPECHANO", desc: "(con papas y nopales)", precio: 37, destacado: true, ingredientes: ["Papas", "Nopales"] },
      { nombre: "LONGANIZA", desc: "(con papas y nopales)", precio: 35, ingredientes: ["Papas", "Nopales"] },
      { nombre: "CECINA", desc: "(con aguacate)", precio: 37, ingredientes: ["Aguacate"] },
      { nombre: "ENCHILADA", desc: "(con papas y nopales)", precio: 37, ingredientes: ["Papas", "Nopales"] },
      { nombre: "PECHUGA", desc: "(con papas y nopales)", precio: 37, ingredientes: ["Papas", "Nopales"] },
      { nombre: "ARRACHERA", desc: "(con papas y nopales)", precio: 37, destacado: true, ingredientes: ["Papas", "Nopales"] },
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
      { nombre: "CON POLLO", desc: "Con pollo, crema, queso y cebolla", precio: 70, ingredientes: ["Pollo", "Crema", "Queso", "Cebolla", "Café", "Bolillo"] },
      { nombre: "CON HUEVO", desc: "Con huevo, crema, queso y cebolla", precio: 70, ingredientes: ["Huevo", "Crema", "Queso", "Cebolla", "Café", "Bolillo"] },
      { nombre: "CON BISTEC", desc: "Con bistec, crema, queso y cebolla", precio: 75, destacado: true, ingredientes: ["Bistec", "Crema", "Queso", "Cebolla", "Café", "Bolillo"] },
      { nombre: "CON LONGANIZA", desc: "Con longaniza, crema, queso y cebolla", precio: 75, ingredientes: ["Longaniza", "Crema", "Queso", "Cebolla", "Café", "Bolillo"] },
      { subtitulo: "ENCHILADAS VERDES" },
      { nombre: "DE POLLO", desc: "Orden de 4 piezas con pollo, lechuga, crema, queso y cebolla", precio: 75, ingredientes: ["Pollo", "Lechuga", "Crema", "Queso", "Cebolla", "Café", "Bolillo"] }
    ]
  },
  {
    id: "dorados",
    titulo: "Tacos Dorados y Flautas",
    aviso: "",
    fotos: ["imagenes.jpg/flautas.jpg", "imagenes.jpg/flautasahogadas.jpg"],
    items: [
      { subtitulo: "RICOS TACOS DORADOS" },
      { nombre: "POLLO", desc: "Con lechuga, crema, queso, aguacate y jitomate", precio: 70, destacado: true, ingredientes: ["Lechuga", "Crema", "Queso", "Aguacate", "Jitomate"] },
      { nombre: "QUESO", desc: "Con lechuga, crema, queso, aguacate y jitomate", precio: 70, ingredientes: ["Lechuga", "Crema", "Queso", "Aguacate", "Jitomate"] },
      { nombre: "CARNE", desc: "Con lechuga, crema, queso, aguacate y jitomate", precio: 75, destacado: true, ingredientes: ["Lechuga", "Crema", "Queso", "Aguacate", "Jitomate"] },
      { nombre: "COMBINADA", desc: "Con lechuga, crema, queso, aguacate y jitomate", precio: 80, destacado: true, ingredientes: ["Lechuga", "Crema", "Queso", "Aguacate", "Jitomate"] },
      { subtitulo: "FLAUTAS" },
      { nombre: "POLLO", desc: "Con lechuga, crema, queso, aguacate y jitomate", precio: 75, destacado: true, ingredientes: ["Lechuga", "Crema", "Queso", "Aguacate", "Jitomate"] },
      { nombre: "QUESO", desc: "Con lechuga, crema, queso, aguacate y jitomate", precio: 75, destacado: true, ingredientes: ["Lechuga", "Crema", "Queso", "Aguacate", "Jitomate"] },
      { nombre: "AHOGADAS DE POLLO", desc: "Bañadas en salsa con lechuga, crema, queso, aguacate y jitomate", precio: 80, destacado: true, ingredientes: ["Lechuga", "Crema", "Queso", "Aguacate", "Jitomate"] },
      { nombre: "AHOGADAS DE QUESO", desc: "Bañadas en salsa con lechuga, crema, queso, aguacate y jitomate", precio: 80, destacado: true, ingredientes: ["Lechuga", "Crema", "Queso", "Aguacate", "Jitomate"] },
      { nombre: "CARNE", desc: "Con lechuga, crema, queso, aguacate y jitomate", precio: 80, destacado: true, ingredientes: ["Lechuga", "Crema", "Queso", "Aguacate", "Jitomate"] },
      { nombre: "AHOGADAS DE CARNE", desc: "Bañadas en salsa con lechuga, crema, queso, aguacate y jitomate", precio: 85, destacado: true, ingredientes: ["Lechuga", "Crema", "Queso", "Aguacate", "Jitomate"] },
      { nombre: "COMBINADAS", desc: "Con lechuga, crema, queso, aguacate y jitomate", precio: 85, destacado: true, ingredientes: ["Lechuga", "Crema", "Queso", "Aguacate", "Jitomate"] }
    ]
  },
  {
    id: "pozole",
    titulo: "Pozole",
    esPozole: true,
    fotos: ["imagenes.jpg/pozole.jpg"],
    items: [
      { nombre: "PARA COMER EN LOCAL", desc: "Incluye rábano, lechuga, salsa de árbol, 4 tostadas, orégano, cebolla y limón", precio: 110, destacado: true, ingredientes: ["Rábano", "Lechuga", "Salsa de árbol", "4 Tostadas", "Orégano", "Cebolla", "Limón"] },
      { nombre: "PARA LLEVAR", desc: "Incluye rábano, lechuga, salsa de árbol, 4 tostadas, orégano, cebolla y limón", precio: 120, destacado: true, ingredientes: ["Rábano", "Lechuga", "Salsa de árbol", "4 Tostadas", "Orégano", "Cebolla", "Limón"] }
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
let cuenta = [];
let platilloSeleccionadoModal = null;

const hojaMenu = document.getElementById("hojaMenu");
const tituloSeccion = document.getElementById("tituloSeccion");
const avisoSeccion = document.getElementById("avisoSeccion");
const galeriaSeccion = document.getElementById("galeriaSeccion");
const listaPlatillos = document.getElementById("listaPlatillos");
const tabs = document.querySelectorAll(".pag-btn");
const prevBtn = document.getElementById("prevPage");
const nextBtn = document.getElementById("nextPage");
const pageIndicator = document.getElementById("pageIndicator");

function obtenerEtiquetaReal(secIndex, itemIndex) {
  const sec = seccionesMenu[secIndex];
  const item = sec.items[itemIndex];
  let subtituloActual = "";
  for (let i = 0; i <= itemIndex; i++) {
    if (sec.items[i].subtitulo) {
      subtituloActual = sec.items[i].subtitulo;
    }
  }
  const grupo = subtituloActual || sec.titulo;
  return `${grupo}: ${item.nombre}`;
}

function abrirModalOAgregar(secIndex, itemIndex) {
  const sec = seccionesMenu[secIndex];
  const item = sec.items[itemIndex];
  const etiqueta = obtenerEtiquetaReal(secIndex, itemIndex);

  if (!item.ingredientes || item.ingredientes.length === 0) {
    agregarDirectoACuenta(etiqueta, item.precio, "");
    return;
  }

  platilloSeleccionadoModal = {
    etiqueta: etiqueta,
    nombre: item.nombre,
    precio: item.precio,
    ingredientes: item.ingredientes
  };

  document.getElementById("modalPlatilloNombre").textContent = item.nombre;
  document.getElementById("modalPlatilloPrecio").textContent = `$${item.precio}`;
  document.getElementById("notaExtraInput").value = "";

  const listaCheck = document.getElementById("listaCheckboxes");
  listaCheck.innerHTML = item.ingredientes.map(ing => `
    <label class="check-item">
      <input type="checkbox" value="${ing}" checked />
      <span>${ing}</span>
    </label>
  `).join("");

  document.getElementById("ingredientesModal").classList.remove("hidden");
}

function agregarDirectoACuenta(etiqueta, precio, detalleExtra) {
  const existente = cuenta.find(i => i.etiqueta === etiqueta && i.detalle === detalleExtra);
  if (existente) {
    existente.cantidad += 1;
  } else {
    cuenta.push({ etiqueta, precio, detalle: detalleExtra, cantidad: 1 });
  }
  actualizarBarraCalculadora();
  renderPagina(currentIndex, false);
}

function restarPlatillo(etiqueta) {
  for (let i = cuenta.length - 1; i >= 0; i--) {
    if (cuenta[i].etiqueta === etiqueta) {
      cuenta[i].cantidad -= 1;
      if (cuenta[i].cantidad <= 0) cuenta.splice(i, 1);
      break;
    }
  }
  actualizarBarraCalculadora();
  renderPagina(currentIndex, false);
}

function actualizarBarraCalculadora() {
  const calcBar = document.getElementById("calcBar");
  const generalBox = document.getElementById("whatsappGeneralBox");
  const totalPiezas = cuenta.reduce((acc, i) => acc + i.cantidad, 0);
  const totalDinero = cuenta.reduce((acc, i) => acc + (i.precio * i.cantidad), 0);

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
    if (i === index) btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  });

  tituloSeccion.textContent = sec.titulo;

  if (sec.esPozole) {
    const esDiaDePozole = [4, 5, 6].includes(new Date().getDay());
    avisoSeccion.textContent = esDiaDePozole
      ? "🟢 ¡DISPONIBLE HOY! (Jueves, Viernes y Sábado)"
      : "📅 SOLAMENTE JUEVES, VIERNES Y SÁBADO";
    avisoSeccion.className = esDiaDePozole ? "aviso-seccion disponible-hoy" : "aviso-seccion";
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

  listaPlatillos.innerHTML = sec.items.map((item, itemIdx) => {
    if (item.subtitulo) return `<div class="subcategoria-titulo">${item.subtitulo}</div>`;
    const etiqueta = obtenerEtiquetaReal(index, itemIdx);
    const cantActual = cuenta.filter(c => c.etiqueta === etiqueta).reduce((s, c) => s + c.cantidad, 0);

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
            ${cantActual > 0 ? `<button type="button" class="btn-restar-discreto" onclick="restarPlatillo('${etiqueta}')">-</button>` : ""}
            <button type="button" class="btn-sumar-discreto" onclick="abrirModalOAgregar(${index}, ${itemIdx})">+</button>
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

document.getElementById("cerrarModalBtn").addEventListener("click", () => {
  document.getElementById("ingredientesModal").classList.add("hidden");
});

document.getElementById("confirmarPlatilloBtn").addEventListener("click", () => {
  if (!platilloSeleccionadoModal) return;
  const checkboxes = document.querySelectorAll("#listaCheckboxes input[type='checkbox']");
  const quitados = [];
  checkboxes.forEach(cb => {
    if (!cb.checked) quitados.push(`Sin ${cb.value}`);
  });
  const nota = document.getElementById("notaExtraInput").value.trim();
  if (nota) quitados.push(nota);

  agregarDirectoACuenta(platilloSeleccionadoModal.etiqueta, platilloSeleccionadoModal.precio, quitados.join(", "));
  document.getElementById("ingredientesModal").classList.add("hidden");
});

tabs.forEach((btn, idx) => btn.addEventListener("click", () => renderPagina(idx, true)));
prevBtn.addEventListener("click", () => { if (currentIndex > 0) renderPagina(currentIndex - 1, true); });
nextBtn.addEventListener("click", () => { if (currentIndex < seccionesMenu.length - 1) renderPagina(currentIndex + 1, true); });

let touchStartX = 0;
hojaMenu.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
hojaMenu.addEventListener("touchend", (e) => {
  const diff = touchStartX - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 50) {
    if (diff > 0 && currentIndex < seccionesMenu.length - 1) renderPagina(currentIndex + 1, true);
    else if (diff < 0 && currentIndex > 0) renderPagina(currentIndex - 1, true);
  }
}, { passive: true });

renderPagina(0, false);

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
  const totalDinero = cuenta.reduce((acc, i) => acc + (i.precio * i.cantidad), 0);
  let mensaje = "Buenas tardes me gustaria ordenar!!!!\n\n";
  cuenta.forEach(i => {
    const extraTxt = i.detalle ? ` (${i.detalle})` : "";
    mensaje += `• ${i.cantidad}x ${i.etiqueta}${extraTxt} — $${i.precio * i.cantidad}\n`;
  });
  mensaje += `\nTotal estimado: $${totalDinero}`;
  abrirWhatsAppConMensaje(mensaje);
});

document.getElementById("limpiarCuentaBtn").addEventListener("click", () => {
  cuenta = [];
  actualizarBarraCalculadora();
  renderPagina(currentIndex, false);
});
