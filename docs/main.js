// Comportamiento en el navegador: menú en móvil y filtros de publicaciones.
(function () {
  const boton = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");
  if (boton && nav) {
    boton.addEventListener("click", () => {
      const abierto = nav.classList.toggle("abierto");
      boton.setAttribute("aria-expanded", abierto);
    });
  }

  // Cada grupo de botones filtra los elementos de la lista indicada en data-lista
  document.querySelectorAll(".filtros").forEach((filtros) => {
    const lista = document.getElementById(filtros.dataset.lista);
    if (!lista) return;
    filtros.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      filtros.querySelectorAll("button").forEach((x) => {
        x.classList.toggle("activo", x === b);
        x.setAttribute("aria-pressed", x === b);
      });
      const f = b.dataset.f;
      lista.querySelectorAll("li").forEach((li) => {
        li.dataset.fuera = Boolean(f) && !li.dataset.f.split(" ").includes(f) ? "1" : "";
      });
      aplicar();
    });
  });

  // Buscador de publicaciones: combina el texto escrito con los filtros
  const buscar = document.getElementById("buscar");
  const contador = document.querySelector(".buscador__n");
  const sinAcentos = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  function aplicar() {
    const q = buscar ? sinAcentos(buscar.value.trim()) : "";
    let n = 0;
    document.querySelectorAll("main .lista").forEach((lista) => {
      let visibles = 0;
      lista.querySelectorAll(":scope > li").forEach((li) => {
        if (li.dataset.texto === undefined) li.dataset.texto = sinAcentos(li.textContent);
        const ver = !li.dataset.fuera && (!q || q.split(/\s+/).every((p) => li.dataset.texto.includes(p)));
        li.hidden = !ver;
        if (ver) visibles++;
      });
      n += visibles;
      const seccion = lista.closest(".bloque");
      if (seccion && buscar) seccion.hidden = Boolean(q) && visibles === 0;
    });
    if (contador) contador.textContent = q ? n + " " + (document.documentElement.lang === "es" ? (n === 1 ? "resultado" : "resultados") : (n === 1 ? "result" : "results")) : "";
  }
  if (buscar) buscar.addEventListener("input", aplicar);

  // Botón para volver arriba
  const arriba = document.querySelector(".arriba");
  if (arriba) {
    const ver = () => arriba.classList.toggle("visible", window.scrollY > 900);
    window.addEventListener("scroll", ver, { passive: true });
    arriba.addEventListener("click", (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });
  }
})();
