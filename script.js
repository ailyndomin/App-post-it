// Fondos disponibles
const fondos = [
  { imagen: "hojas de arbol.jpg", color: "rgba(178, 248, 172, 0.75)" },
  { imagen: "diente de leon.jpg", color: "rgba(253, 253, 252, 0.62)" },
  { imagen: "galaxia.jpg", color: "rgba(200, 230, 255, 0.52)" },
  { imagen: "mandala.jpg", color: "rgba(232, 172, 250, 0.6)" }
];

// -----------------------------
// FUNCIONES PRINCIPALES
// -----------------------------

function hacerMovible(nota) {
  let isDragging = false, offsetX = 0, offsetY = 0;
  const cabecera = nota.querySelector(".nuevanot");

  cabecera.addEventListener("mousedown", e => {
    isDragging = true;
    const rect = nota.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    nota.style.zIndex = 9999;
  });

  document.addEventListener("mousemove", e => {
    if (!isDragging) return;

    let x = e.clientX - offsetX;
    let y = e.clientY - offsetY;

    x = Math.max(0, Math.min(window.innerWidth - nota.offsetWidth, x));
    y = Math.max(0, Math.min(window.innerHeight - nota.offsetHeight, y));

    nota.style.left = x + "px";
    nota.style.top = y + "px";
  });

  document.addEventListener("mouseup", () => {
    if (isDragging) guardarNotas();
    isDragging = false;
  });
}

function asignarBotonCerrar(nota) {
  const btnCerrar = nota.querySelector(".btncerrar");
  if (btnCerrar) {
    btnCerrar.onclick = () => {
      nota.remove();
      guardarNotas();
    };
  }
}

function asignarBotonFondo(nota) {
  const btnFondo = nota.querySelector(".btncambfondo");
  let indice = parseInt(nota.dataset.fondo) || 0;

  if (btnFondo) {
    btnFondo.onclick = () => {
      indice = (indice + 1) % fondos.length;
      nota.dataset.fondo = indice;

      const contenedor = nota.querySelector(".contenedor");
      const textarea = nota.querySelector(".nota-input-contenido");

      contenedor.style.backgroundImage = `url('${fondos[indice].imagen}')`;
      textarea.style.background = fondos[indice].color;

      guardarNotas();
    };
  }
}

function asignarBotonAgregar(nota) {
  const btn = nota.querySelector(".btnagregarnota");
  if (btn) {
    btn.onclick = crearNota;
  }
}

function asignarGuardado(nota) {
  const titulo = nota.querySelector(".nota-input-titulo");
  const texto = nota.querySelector(".nota-input-contenido");

  titulo.addEventListener("input", guardarNotas);
  texto.addEventListener("input", guardarNotas);
}

// -----------------------------
// CREAR NOTA
// -----------------------------

let offset = 40;

function crearNota() {
  const base = document.querySelector(".postit");
  const nota = base.cloneNode(true);

  nota.style.position = "absolute";
  nota.style.left = 40 + offset + "px";
  nota.style.top = 40 + offset + "px";

  offset += 30;

  nota.querySelector(".nota-input-titulo").value = "";
  nota.querySelector(".nota-input-contenido").value = "";
  nota.dataset.fondo = 0;

  inicializarNota(nota);

  document.body.appendChild(nota);

  guardarNotas();
}

// -----------------------------
// INICIALIZAR NOTA
// -----------------------------

function inicializarNota(nota) {
  nota.style.position = "absolute";

  hacerMovible(nota);
  asignarBotonCerrar(nota);
  asignarBotonFondo(nota);
  asignarBotonAgregar(nota);
  asignarGuardado(nota);
}

// -----------------------------
// GUARDADO LOCAL
// -----------------------------

function guardarNotas() {
  const data = [];

  document.querySelectorAll(".postit").forEach(nota => {
    data.push({
      titulo: nota.querySelector(".nota-input-titulo").value,
      texto: nota.querySelector(".nota-input-contenido").value,
      left: nota.style.left,
      top: nota.style.top,
      fondo: nota.dataset.fondo || 0
    });
  });

  localStorage.setItem("postits", JSON.stringify(data));
}

function restaurarNotas() {
  const data = JSON.parse(localStorage.getItem("postits"));
  if (!data || data.length === 0) return;

  document.querySelectorAll(".postit").forEach((n, i) => {
    if (i > 0) n.remove();
  });

  data.forEach((info, i) => {
    let nota;

    if (i === 0) {
      nota = document.querySelector(".postit");
    } else {
      nota = document.querySelector(".postit").cloneNode(true);
      document.body.appendChild(nota);
    }

    nota.querySelector(".nota-input-titulo").value = info.titulo;
    nota.querySelector(".nota-input-contenido").value = info.texto;
    nota.style.left = info.left;
    nota.style.top = info.top;
    nota.dataset.fondo = info.fondo;

    const contenedor = nota.querySelector(".contenedor");
    const textarea = nota.querySelector(".nota-input-contenido");

    contenedor.style.backgroundImage = `url('${fondos[info.fondo].imagen}')`;
    textarea.style.background = fondos[info.fondo].color;

    inicializarNota(nota);
  });
}

// -----------------------------
// INICIO
// -----------------------------

const notaPrincipal = document.querySelector(".postit");
notaPrincipal.style.left = "40px";
notaPrincipal.style.top = "40px";

inicializarNota(notaPrincipal);
restaurarNotas();



