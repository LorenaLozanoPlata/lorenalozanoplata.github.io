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
        li.hidden = Boolean(f) && !li.dataset.f.split(" ").includes(f);
      });
    });
  });
})();
