// Plantillas de la web. build.js las usa para generar un HTML estático por página,
// con su propia dirección, título, descripción y datos estructurados.

const fs = require("fs");
const path = require("path");
// Si existe src/img/foto.jpg, la portada la muestra en lugar del dibujo
const HAY_FOTO = fs.existsSync(path.join(__dirname, "img", "foto.jpg"));

const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const enlaceExt = (url, texto) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(texto || url)}</a>`;
const dos = (n) => String(n).padStart(2, "0");
const sec = (n, titulo, cuenta) => `<div class="sec"><span class="sec__n">${dos(n)}</span><h2>${esc(titulo)}</h2>${cuenta ? `<span class="cuenta">${esc(cuenta)}</span>` : ""}</div>`;
const recorta = (t, n = 158) => (t.length <= n ? t : t.slice(0, t.lastIndexOf(" ", n - 1)) + "…");

// Copia los datos en inglés con el diccionario de en.js. Avisa de lo que falte.
// Los títulos de publicaciones, revistas, autores y direcciones web no se traducen.
const FIJOS = new Set(["portal", "url", "doi", "autores", "correo", "revista", "referencia", "numero", "inventores", "titular"]);
const PUBS = new Set(["articulos", "libros", "preprints", "congresos"]);
function traducir(D, pares, avisar) {
  const exactos = new Map(pares.filter(([k]) => !k.endsWith("…")));
  const prefijos = pares.filter(([k]) => k.endsWith("…")).map(([k, v]) => [k.slice(0, -1), v]);
  const t = (x, clave) => {
    if (exactos.has(x)) return exactos.get(x);
    const c = prefijos.filter(([k]) => x.startsWith(k)).sort((a, b) => b[0].length - a[0].length)[0];
    if (c) return c[1];
    if (/[a-záéíóúñ]{3}/i.test(x) && !/^https?:/.test(x)) avisar(x, clave);
    return x;
  };
  const rec = (v, clave, pub) => {
    if (typeof v === "string") return FIJOS.has(clave) && !(clave === "referencia") || (pub && clave === "titulo") ? v : t(v, clave);
    if (Array.isArray(v)) return v.map((x) => rec(x, clave, pub));
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, rec(x, k, pub || PUBS.has(k))]));
    return v;
  };
  return rec(D, "", false);
}

// Marca: un rayo que se refleja en una malla de triángulos y los frentes de onda que deja
const marca = (clase) => `
    <svg class="${clase}" viewBox="4 2 54 52" aria-hidden="true">
      <g stroke="#0a1630" stroke-width="1.2" stroke-linejoin="round">
        <path d="M6 51 L24 34 L30 51 Z" fill="#2f63d6"/><path d="M24 34 L42 42 L30 51 Z" fill="#4f86f0"/><path d="M42 42 L56 51 L30 51 Z" fill="#2f63d6"/>
      </g>
      <g fill="none" stroke-linecap="round" stroke-width="3.4">
        <path class="o o1" d="M22.9 19.1 A13 13 0 0 1 30.8 20.6" stroke="#7fb2ff"/>
        <path class="o o2" d="M19.2 12.2 A20.5 20.5 0 0 1 36.8 15.6" stroke="#c9dcff"/>
        <path class="o o3" d="M15.4 5.5 A28 28 0 0 1 42.9 10.9" stroke="#7fb2ff"/>
        <path class="rayo" d="M10 6 L24.5 32 L54 8" stroke="#3fd1c4" stroke-linejoin="round"/>
      </g>
    </svg>`;

// El inglés es el idioma principal (raíz de la web); el español cuelga de es/
// Huella de estilos y script: cambia cuando cambian, así el navegador no usa una copia vieja
// Mes de la última generación de la web, para el pie de página
const ACTUALIZADO = { es: new Date().toLocaleDateString("es-ES", { month: "long", year: "numeric" }), en: new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" }) };
const VERSION = require("crypto").createHash("sha1")
  .update(["styles.css", "main.js", "fonts.css"].map((f) => require("fs").readFileSync(require("path").join(__dirname, f))).join("")).digest("hex").slice(0, 8);

function generar(D, idioma) {
  const EN = idioma === "en";
  const t = (es, en) => (EN ? en : es);
  const PREF = EN ? "" : "es/";
  // Portal Científico de la UAH, en el idioma de la página
  const PORTAL = "https://portalcientifico.uah.es/";
  const portal = (ruta) => PORTAL + ruta + (EN ? "?lang=en" : "");
  const pestana = (p) => portal("investigadores/150820/" + p);
  const enPortal = (ruta) => (ruta ? " · " + enlaceExt(portal(ruta), t("Ficha en el portal UAH", "UAH portal record")) : "");
  const masPortal = (p, es, en) => `<p class="meta" style="margin-top:28px">${t(es, en)} ${enlaceExt(pestana(p), t("Portal Científico de la UAH", "UAH Research Portal"))}.</p>`;
  const P = D.persona;
  const URL_SITIO = P.url.endsWith("/") ? P.url : P.url + "/";
  const nProy = D.proyectosIP.length + D.proyectosMiembro.length;
  const nContr = D.contratosIP.length + D.contratosMiembro.length + D.contratosFormacion.length;

  // clave, dirección en español, dirección en inglés, menú, antetítulo, título y entradilla
  const S = [
    ["inicio", "", "", t("Inicio", "Home")],
    ["trayectoria", "trayectoria/", "career/", t("Trayectoria", "Career"), t("Trayectoria", "Career"), t("Trayectoria académica", "Academic career"), t("Formación, puestos, estancia en el extranjero y reconocimientos.", "Education, positions, research stay abroad and recognition.")],
    ["investigacion", "investigacion/", "research/", t("Investigación", "Research"), t("Investigación", "Research"), t("Líneas y proyectos", "Research lines and projects"), t("En qué trabajo y los proyectos competitivos que he dirigido o en los que he participado.", "What I work on, and the competitive projects I have led or taken part in.")],
    ["publicaciones", "publicaciones/", "publications/", t("Publicaciones", "Publications"), t("Publicaciones", "Publications"), t("Publicaciones y congresos", "Publications and conferences"), t("Artículos, libro, capítulos y comunicaciones a congresos desde 2001.", "Journal articles, book, chapters and conference papers since 2001.")],
    ["transferencia", "transferencia/", "technology-transfer/", t("Transferencia", "Tech transfer"), t("Transferencia", "Technology transfer"), t("De la investigación a la industria", "From research to industry"), t("Una empresa de base tecnológica, una patente y contratos con empresas y agencias espaciales.", "A technology company, a patent, and contracts with companies and space agencies.")],
    ["docencia", "docencia/", "teaching/", t("Docencia", "Teaching"), t("Docencia", "Teaching"), t("Docencia e innovación", "Teaching and innovation"), D.docencia.resumen],
    ["liderazgo", "liderazgo/", "leadership/", t("Gestión", "Leadership"), t("Liderazgo y gestión", "Leadership"), t("Tesis dirigidas y gestión universitaria", "PhD supervision and university management"), t("Dirección de tesis, cargos académicos, coordinación y órganos de representación.", "PhD theses, academic posts, coordination and representative bodies.")],
    ["evaluacion", "evaluacion/", "service/", t("Evaluación", "Service"), t("Comunidad científica", "Scientific community"), t("Evaluación y divulgación", "Service and outreach"), t("Revistas, congresos, agencias de evaluación, tribunales y actividades para el público general.", "Journals, conferences, evaluation agencies, examination boards and activities for the general public.")],
    ["contacto", "contacto/", "contact/", t("Contacto", "Contact"), t("Contacto", "Contact"), t("Contacto", "Contact"), t("Para colaboraciones, contratos, tesis y trabajos de fin de grado y de máster.", "For collaborations, contracts, and PhD, master's and bachelor's theses.")]
  ];
  const secciones = S.map(([clave, es, en, menu, eyebrow, titulo, sub]) => ({ clave, es, en, ruta: t(es, en), menu, eyebrow, titulo, sub }));
  const R = Object.fromEntries(secciones.map((x) => [x.clave, x.ruta]));

  // ---------- Esqueleto común ----------
  function pagina({ base, ruta, activo, titulo, descripcion, hero, cuerpo, jsonld, canonica = true, tipo = "website" }) {
    const raiz = base || "./";              // inicio de la web en este idioma
    const rec = canonica && !EN ? raiz.replace(/^\.\/$/, "") + "../" : raiz; // carpeta con estilos e imágenes
    const url = URL_SITIO + PREF + ruta;
    const par = secciones.find((x) => x.ruta === ruta) || secciones[0];
    const otro = rec + t(par.en, "es/" + par.es);
    const nav = secciones.filter((s) => s.ruta).map((s) => `<a href="${raiz}${s.ruta}"${s.ruta === activo ? ' class="activo" aria-current="page"' : ""}>${s.menu}</a>`).join("") + `<a class="idioma" href="${otro || "./"}" lang="${t("en", "es")}" hreflang="${t("en", "es")}" aria-label="${t("English version", "Versión en español")}" title="${t("English version", "Versión en español")}">${t("EN", "ES")}</a>`;
    const ld = jsonld ? `\n  <script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, "\\u003c")}</script>` : "";
    return `<!doctype html>
<html lang="${idioma}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(titulo)}</title>
  <meta name="description" content="${esc(descripcion)}">
  ${canonica ? `<link rel="canonical" href="${esc(url)}">
  <link rel="alternate" hreflang="en" href="${URL_SITIO + par.en}">
  <link rel="alternate" hreflang="es" href="${URL_SITIO + "es/" + par.es}">
  <link rel="alternate" hreflang="x-default" href="${URL_SITIO + par.en}">` : `<meta name="robots" content="noindex">`}
  <meta name="theme-color" content="#0a1630">
  <meta property="og:type" content="${tipo}">
  <meta property="og:site_name" content="${esc(P.nombre)} · ${esc(P.universidad)}">
  <meta property="og:title" content="${esc(titulo)}">
  <meta property="og:description" content="${esc(descripcion)}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:locale" content="${t("es_ES", "en_GB")}">
  <link rel="stylesheet" href="${rec}fonts.css?v=${VERSION}">
  <link rel="icon" href="${rec}img/logo_mark.svg" type="image/svg+xml">
  <link rel="icon" href="${rec}img/favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="${rec}img/apple-touch-icon.png">
  <meta property="og:image" content="${URL_SITIO}img/compartir${t("-es", "")}.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(P.nombre)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="${rec}styles.css?v=${VERSION}">${ld}
</head>
<body>
  <a class="saltar" href="#main">${t("Ir al contenido", "Skip to content")}</a>
  <header class="topbar">
    <div class="topbar__inner">
      <a class="brand" href="${raiz}" aria-label="${esc(P.nombre)}${t(", inicio", ", home")}">${marca("brand__logo")}
        <span class="brand__text"><strong>Lorena Lozano</strong><small>${t("Profesora Titular", "Associate Professor")}</small></span>
      </a>
      <a class="brand__uni" href="https://www.uah.es" target="_blank" rel="noopener">
        <img src="${rec}img/logo_uah_blanco.png" alt="Universidad de Alcalá" width="121" height="32">
      </a>
      <button class="menu-btn" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span><b>${t("Menú", "Menu")}</b></button>
      <nav id="nav" class="nav" aria-label="${t("Principal", "Main")}">${nav}</nav>
    </div>
  </header>

  <section class="hero${hero.clase ? " " + hero.clase : ""}">${hero.html}</section>

  <main id="main">${cuerpo}</main>
  <a class="arriba" href="#" aria-label="${t("Volver arriba", "Back to top")}" title="${t("Volver arriba", "Back to top")}">↑</a>

  <footer class="footer">
    <div class="footer__inner">
      <div class="pie-marca">${marca("")}<div><strong>${esc(P.nombre)}</strong><br>${esc(P.cargo)}<br>${esc(P.universidad)}<br><span class="actualizado">${t("Última actualización: ", "Last updated: ")}${ACTUALIZADO[idioma]}</span></div></div>
      <div><h2 class="pie-tit">${t("Contacto", "Contact")}</h2><a href="mailto:${esc(P.correo)}">${esc(P.correo)}</a><br>${esc(P.direccion[1])}<br>${esc(P.direccion[3])}</div>
      <div><h2 class="pie-tit">${t("Enlaces", "Links")}</h2>${enlaceExt(P.grupo.url, t("Web del GEC", "GEC website"))}<br>${enlaceExt(pestana("detalle"), t("Portal científico de la UAH", "UAH research portal"))}<br>${enlaceExt(P.perfiles[1][1], "ORCID")}<br>${enlaceExt(P.perfiles.find((x) => x[0] === "LinkedIn")[1], "LinkedIn")}<br><a href="${rec}cv/lorena-lozano-plata-cv-${idioma}.pdf" download>${t("CV en PDF", "CV (PDF)")}</a></div>
    </div>
  </footer>
  <script src="${rec}main.js?v=${VERSION}" defer></script>
</body>
</html>
`;
  }

  const heroSimple = (eyebrow, titulo, sub) => ({
    html: `<div class="hero__inner"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(titulo)}</h1>${sub ? `<p class="sub">${esc(sub)}</p>` : ""}</div>`
  });

  // ---------- Bloques reutilizables ----------
  const autores = (a) => esc(a).replace(/L\. Lozano(?!-)/g, "<strong>L. Lozano</strong>");
  const etapa = (a) => (a >= 2020 ? "e2020" : a >= 2010 ? "e2010" : "e2000");

  function listaPublicaciones(pubs, id) {
    return `<ul class="lista"${id ? ` id="${id}"` : ""}>${pubs.map((p) => `
      <li${id ? ` data-f="${etapa(p.anio)}${p.p ? " primera" : ""}"` : ""}><span class="anio">${p.anio}</span><div><div class="t">${esc(p.titulo)}</div>
      <div class="meta">${autores(p.autores)}. <em>${esc(p.revista)}</em>${p.detalle ? ", " + esc(p.detalle) : ""}.${p.doi ? " DOI: " + enlaceExt("https://doi.org/" + p.doi, p.doi) : p.url ? " " + enlaceExt(p.url, "IEEE Xplore") : ""}${enPortal(p.portal)}</div></div></li>`).join("")}</ul>`;
  }
  function filtros(lista, pubs) {
    const op = [["", t("Todo", "All")], ["e2020", t("Desde 2020", "Since 2020")], ["e2010", "2010 – 2019"], ["e2000", t("Antes de 2010", "Before 2010")], ["primera", t("Primera autora", "First author")]]
      .map(([f, x]) => [f, x, f === "" ? pubs.length : f === "primera" ? pubs.filter((p) => p.p).length : pubs.filter((p) => etapa(p.anio) === f).length])
      .filter((o) => o[2]);
    return `<div class="filtros" data-lista="${lista}" role="group" aria-label="${t("Filtrar", "Filter")}">${op.map(([f, x, n]) => `<button type="button" data-f="${f}" aria-pressed="${f === ""}"${f === "" ? ' class="activo"' : ""}>${x} (${n})</button>`).join("")}</div>`;
  }
  const listaHitos = (l) => `<ul class="lista lista--ancha">${l.map((x) => `<li><span class="anio">${esc(x.anio)}</span><div><div class="t">${esc(x.t)}</div>${x.m || x.url ? `<div class="meta">${esc(x.m)}${x.url ? " " + enlaceExt(x.url, x.enlace) : ""}</div>` : ""}</div></li>`).join("")}</ul>`;
  const listaProyectos = (l) => `<ul class="proy">${l.map((p) => `
          <li><div><div class="t">${esc(p.titulo)}</div>
            <div class="meta"><span class="periodo">${esc(p.periodo)}</span>${[p.financiador ? esc(p.financiador) : "", p.referencia ? "Ref. " + esc(p.referencia) : ""].filter(Boolean).join(" · ")}${enPortal(p.portal)}</div>${p.nota ? `<div class="nota">${esc(p.nota)}</div>` : ""}</div></li>`).join("")}</ul>`;
  const tarjetas = (l, clase = "hito") => `<div class="grid">${l.map((x) => `<div class="card ${clase}"><h3>${esc(x.titulo)}</h3><p>${esc(x.texto)}</p></div>`).join("")}</div>`;
  const perfiles = P.perfiles.map(([n, u]) => enlaceExt(u.startsWith(PORTAL) ? pestana("detalle") : u, n));

  function bloqueEBT(enlaces) {
    const E = D.ebt;
    return `<section class="ebt"><div class="wrap ebt__inner">
      <div>
        <p class="eyebrow">${esc(E.etiqueta)}</p>
        <h2>${esc(E.nombre)} <span>${esc(E.lema)}</span></h2>
        ${E.texto.map((t) => `<p>${esc(t)}</p>`).join("")}
        ${enlaces ? `<div class="ebt__enlaces">${E.enlaces.map(([t, u]) => enlaceExt(u, t)).join("")}</div>` : ""}
      </div>
      <dl class="ebt__datos">${E.datos.map((d) => `<div><dt>${esc(d.texto)}</dt><dd>${esc(d.valor)}</dd></div>`).join("")}</dl>
    </div></section>`;
  }

  // ---------- Datos estructurados (schema.org) ----------
  const personaLD = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      "@id": URL_SITIO + "#persona",
      name: P.nombre,
      jobTitle: P.cargo,
      email: P.correo,
      url: URL_SITIO + PREF,
      image: HAY_FOTO ? URL_SITIO + "img/foto.jpg" : undefined,
      worksFor: { "@type": "CollegeOrUniversity", name: P.universidad, url: "https://www.uah.es" },
      affiliation: { "@type": "ResearchOrganization", name: P.grupo.nombre, url: P.grupo.url },
      alumniOf: { "@type": "CollegeOrUniversity", name: P.universidad },
      knowsAbout: D.lineas.map((l) => l.titulo),
      sameAs: P.perfiles.map((x) => x[1])
    }
  };

  // ---------- Páginas ----------
  const salida = [];
  const anadir = (ruta, html, opciones = {}) => salida.push({ ruta: PREF + ruta, html, ...opciones });
  const tituloDe = (x) => `${x} | ${P.nombre}`;
  const paginaSeccion = (clave, cuerpo, descripcion) => {
    const s = secciones.find((x) => x.clave === clave);
    const ruta = s.ruta;
    anadir(ruta, pagina({
      base: "../".repeat(ruta.split("/").filter(Boolean).length), ruta, activo: ruta,
      titulo: tituloDe(s.clave === "evaluacion" ? s.titulo : s.eyebrow),
      descripcion: recorta(descripcion || s.sub),
      hero: heroSimple(s.eyebrow, s.titulo, s.sub), cuerpo
    }), { prioridad: "0.8" });
  };
  // Página hecha de bloques numerados: [título, html, número de méritos (opcional), id (opcional)]
  const bloques = (lista, desde = 1) => lista.map(([t, html, n, id], i) => `<section class="bloque"${id ? ` id="${id}"` : ""}>${sec(desde + i, t, n)}${html}</section>`).join("");

  // Inicio
  const indice = [
    [R.investigacion, nProy, t("Proyectos competitivos", "Competitive projects"), t(`${D.proyectosIP.length} como investigadora principal, entre ellos la Cátedra ENIA IA3.`, `${D.proyectosIP.length} as principal investigator, including the ENIA IA3 Chair.`)],
    [R.publicaciones, D.articulos.length + D.libros.length, t("Artículos, libro y capítulos", "Articles, book and chapters"), t("En revistas de IEEE, Elsevier, IET y otras editoriales internacionales.", "In journals from IEEE, Elsevier, IET and other international publishers.")],
    [R.publicaciones + "#" + t("congresos", "conferences"), D.congresos.length, t("Comunicaciones a congresos", "Conference papers"), t("EuCAP, IEEE APS-URSI, ACES, PIERS y otros, desde 2001.", "EuCAP, IEEE APS-URSI, ACES, PIERS and others, since 2001.")],
    [R.transferencia, nContr, t("Contratos de I+D", "R&D contracts"), t("Altair, ESA, Volvo, Acciona Energía, INTA o CNES, entre otros. Además, una EBT y una patente.", "Altair, ESA, Volvo, Acciona Energía, INTA and CNES, among others. Also a technology company and a patent.")],
    [R.docencia, D.docencia.innovacion.length, t("Proyectos de innovación docente", "Teaching innovation projects"), t("Docencia en ocho titulaciones y trabajos de fin de grado y de máster.", "Teaching in eight degrees, and bachelor's and master's theses.")],
    [R.liderazgo, D.tesis.filter((x) => /^\d/.test(x.anio)).length, t("Tesis doctorales dirigidas", "PhD theses supervised"), t("Y una más en curso. También cargos de gestión en el Departamento y la Escuela.", "And one more ongoing. Also management posts in the Department and the School.")],
    [R.evaluacion, D.agencias.length, t("Organismos para los que he evaluado", "Organisations I have evaluated for"), t("ANECA, ACCUA, AGAUR o ARAID. También comités editoriales, tribunales y divulgación.", "ANECA, ACCUA, AGAUR and ARAID, among others. Also editorial boards, PhD examination boards and outreach.")],
    [R.trayectoria, 3, t("Sexenios de investigación", "Six-year research periods"), t("Formación, puestos, estancia en Arizona State University y reconocimientos.", "Education, positions, research stay at Arizona State University and recognition.")]
  ];
  anadir("", pagina({
    base: "", ruta: "", activo: "", tipo: "profile",
    titulo: `${P.nombre} | ${P.universidad}`,
    descripcion: recorta(t(`${P.nombre}, ${P.cargo} de la ${P.universidad}. ${P.lema}.`, `${P.nombre}, ${P.cargo} at the ${P.universidad}, Spain. ${P.lema}.`)),
    jsonld: personaLD,
    hero: {
      clase: "hero--inicio",
      html: `<div class="hero__inner">
        <div>
          <p class="eyebrow">${esc(P.cargo)} · UAH</p>
          <h1>Lorena <em>Lozano</em> Plata</h1>
          <p class="sub">${esc(P.lema)}.</p>
          <p class="sub cruce">${t("En el cruce de dos mundos: el electromagnetismo y la ciencia de la computación, incluida la inteligencia artificial.", "Where two worlds meet: electromagnetics and computer science, including artificial intelligence.")}</p>
          <div class="acciones">
            <a class="btn btn--rojo" href="${R.investigacion}">${t("Investigación", "Research")} →</a>
            <a class="btn btn--linea" href="${R.publicaciones}">${t("Publicaciones", "Publications")}</a>
            <a class="btn btn--linea" href="${R.contacto}">${t("Contacto", "Contact")}</a>
            <a class="btn btn--linea" href="${t("../", "")}cv/lorena-lozano-plata-cv-${idioma}.pdf" download>${t("CV en PDF", "CV (PDF)")}</a>
          </div>
        </div>
        ${HAY_FOTO ? `<img class="retrato" src="${t("../", "")}img/foto.jpg" alt="Lorena Lozano Plata" width="340" height="340">` : marca("marca-grande")}
      </div>`
    },
    cuerpo: `
      <section class="cifras-banda"><div class="wrap">${[["3", t("sexenios de investigación", "six-year research periods"), R.trayectoria + "#bloque-reconocimientos"], [D.articulos.length, t("artículos en revistas", "journal articles"), R.publicaciones + t("#articulos", "#articles")], [D.proyectosIP.length, t("proyectos como IP", "projects as PI"), R.investigacion + "#bloque-proyectos-ip"], [nContr, t("contratos de I+D", "R&D contracts"), R.transferencia + "#bloque-contratos"]].map(([v, x, h]) => `<a class="c" href="${h}"><strong>${v}</strong><span>${x}</span></a>`).join("")}</div></section>
      <div class="wrap">
        <section class="bloque">${sec(1, t("Perfil", "Profile"))}
          <p class="lead">${esc(P.bio[0])}</p>
          ${P.bio.slice(1).map((p) => `<p class="intro">${esc(p)}</p>`).join("")}
          <dl class="datos">
            <div><dt>${t("Departamento", "Department")}</dt><dd>${esc(P.departamento)}<br><span class="meta">${esc(P.centro)}</span></dd></div>
            <div><dt>${t("Área", "Field")}</dt><dd>${esc(P.area)}</dd></div>
            <div><dt>${t("Grupo", "Group")}</dt><dd>${enlaceExt(P.grupo.url, P.grupo.nombre)}</dd></div>
          </dl>
        </section>
        ${D.novedades && D.novedades.length ? `<section class="bloque">${sec(2, t("Novedades", "News"))}
          <ul class="lista novedades">${D.novedades.map((x) => `<li><span class="anio">${esc(x.fecha)}</span><div><div class="t"><a href="${R[{ "investigacion/": "investigacion", "liderazgo/": "liderazgo", "publicaciones/": "publicaciones", "evaluacion/": "evaluacion" }[x.enlace]]}">${esc(x.t)}</a></div><div class="meta">${esc(x.m)}</div></div></li>`).join("")}</ul>
        </section>` : ""}
        <section class="bloque">${sec(3, t("Méritos por apartados", "At a glance"))}
          <div class="grid grid--4">${indice.map(([r, n, x, y]) => `<a class="card indice" href="${r}"><span class="num">${n}</span><h3>${esc(x)}</h3><p>${esc(y)}</p></a>`).join("")}</div>
        </section>
      </div>
      ${bloqueEBT()}
      <div class="wrap">
        <section class="bloque">${sec(4, t("Publicaciones recientes", "Recent publications"))}
          ${listaPublicaciones(D.articulos.slice(0, 3))}
          <p><a class="mono" href="${R.publicaciones}">${t("Ver todas las publicaciones", "See all publications")} →</a></p>
        </section>
      </div>
      <section class="llamada"><div class="wrap llamada__inner">
        <div><h2>${t("¿Hablamos?", "Let's talk")}</h2><p>${t("Colaboraciones, contratos con empresas, tesis doctorales y trabajos de fin de grado o de máster.", "Research collaborations, industry contracts, PhD supervision and student projects.")}</p></div>
        <div class="acciones"><a class="btn btn--rojo" href="mailto:${esc(P.correo)}">${t("Escríbeme", "Email me")}</a>${enlaceExt(P.perfiles.find((x) => x[0] === "LinkedIn")[1], "LinkedIn").replace("<a ", '<a class="btn btn--linea" ')}</div>
      </div></section>`
  }), { prioridad: EN ? "1.0" : "0.9" });

  paginaSeccion("trayectoria", `<div class="wrap">${bloques([
    [t("Puestos", "Positions"), listaHitos(D.puestos)],
    [t("Formación", "Education"), listaHitos(D.formacion)],
    [t("Estancia de investigación", "Research stay"), listaHitos(D.estancias)],
    [t("Reconocimientos", "Recognition"), tarjetas(D.reconocimientos), undefined, "bloque-reconocimientos"]
  ])}</div>`, t(`Trayectoria de ${P.nombre}: doctora por la Universidad de Alcalá, profesora titular desde 2018, tres sexenios de investigación y estancia en Arizona State University.`, `Academic career of ${P.nombre}: PhD from the University of Alcalá, Associate Professor since 2018, and research stay at Arizona State University.`));

  paginaSeccion("investigacion", `<div class="wrap">${bloques([
    [t("Líneas de investigación", "Research lines"), `<div class="grid">${D.lineas.map((l, i) => `<div class="card linea"><span class="num">${dos(i + 1)}</span><h3>${esc(l.titulo)}</h3><p>${esc(l.texto)}</p><div class="tags">${l.etiquetas.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div></div>`).join("")}</div>`],
    [t("Proyectos como investigadora principal", "Projects as principal investigator"), listaProyectos(D.proyectosIP), D.proyectosIP.length, "bloque-proyectos-ip"],
    [t("Proyectos como miembro del equipo", "Projects as team member"), listaProyectos(D.proyectosMiembro), D.proyectosMiembro.length]
  ])}${masPortal("financiacion", "Fechas, convocatorias y equipos de cada proyecto, en la pestaña de financiación del", "Dates, calls and teams for each project are in the funding tab of the")}<p class="meta">${t("Los contratos con empresas están en", "Contracts with industry are listed under")} <a href="../${R.transferencia}">${t("Transferencia", "Technology transfer")}</a>.</p></div>`,
    t(`Líneas de investigación y proyectos competitivos de ${P.nombre}: trazado de rayos, sección radar, inteligencia artificial, Cátedra ENIA IA3 con Indra y SIMUVIAL.`, `Research lines and competitive projects of ${P.nombre}: ray tracing, radar cross section, artificial intelligence, and the ENIA IA3 Chair with Indra.`));

  const anclas = t(["articulos", "libros", "preprints", "congresos"], ["articles", "books", "preprints", "conferences"]);
  const I = D.impacto;
  const bandaImpacto = I ? `<section class="cifras-banda"><div class="wrap">${[[I.citas, t("citas", "citations")], [I.h, t("índice h", "h-index")], [I.i10, t("índice i10", "i10-index")], [I.citasRecientes, t(`citas desde ${I.desde}`, `citations since ${I.desde}`)]].map(([v, x]) => `<a class="c" href="${I.url}" target="_blank" rel="noopener"><strong>${v}</strong><span>${x}</span></a>`).join("")}</div></section>
    <div class="wrap"><p class="meta fuente-impacto">${t("Según", "Source:")} ${enlaceExt(I.url, "Google Scholar")}, ${t("consultado el", "accessed")} ${esc(I.fecha)}.</p></div>` : "";
  paginaSeccion("publicaciones", bandaImpacto + `<div class="wrap">
    <div class="buscador"><label for="buscar">${t("Buscar en publicaciones", "Search publications")}</label><input id="buscar" type="search" placeholder="${t("Título, coautor, revista o año", "Title, co-author, journal or year")}" autocomplete="off"><span class="buscador__n" aria-live="polite"></span></div>
    <nav class="indice-pagina" aria-label="${t("En esta página", "On this page")}">${t(["Artículos", "Libro y capítulos", "Preprints", "Congresos"], ["Articles", "Book and chapters", "Preprints", "Conferences"]).map((x, i) => `<a href="#${anclas[i]}">${x}</a>`).join("")}</nav>
    ${bloques([
      [t("Artículos en revistas", "Journal articles"), filtros("pubs", D.articulos) + listaPublicaciones(D.articulos, "pubs"), D.articulos.length, anclas[0]],
      [t("Libro y capítulos", "Book and chapters"), listaPublicaciones(D.libros), D.libros.length, anclas[1]],
      ["Preprints", listaPublicaciones(D.preprints), D.preprints.length, anclas[2]],
      [t("Comunicaciones a congresos", "Conference papers"), filtros("congs", D.congresos) + listaPublicaciones(D.congresos, "congs"), D.congresos.length, anclas[3]]
    ])}
    ${masPortal("publicaciones", "Todas las publicaciones, con su acceso abierto cuando lo hay, en el", "All publications, with open-access versions where available, are in the")}
    ${masPortal("colaboracion", "Coautores e instituciones con las que colaboro, en el", "Co-authors and partner institutions are shown in the")}
    <p class="meta">${t("Métricas actualizadas en", "Up-to-date metrics on")} ${perfiles[2]}, ${perfiles[3]} ${t("y", "and")} ${perfiles[4]}.</p></div>`,
    t(`Artículos de ${P.nombre} en IEEE Transactions on Antennas and Propagation, IEEE TAES, Computer Physics Communications y otras revistas, y comunicaciones a congresos.`, `Articles by ${P.nombre} in IEEE Transactions on Antennas and Propagation, IEEE TAES, Computer Physics Communications and other journals, and conference papers.`));

  const X = D.patente;
  paginaSeccion("transferencia", bloqueEBT(true) + `<div class="wrap">${bloques([
    [t("Clientes internacionales de newFASANT", "International clients of newFASANT"), `<div class="tabla-caja"><table class="tabla"><thead><tr>${t(["Cliente", "País", "Trabajo", "Periodo"], ["Client", "Country", "Work", "Period"]).map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${D.clientesEBT.map((c) => `<tr><td>${esc(c[0])}</td><td>${esc(c[1])}</td><td>${esc(c[2])}</td><td class="per">${esc(c[3])}</td></tr>`).join("")}</tbody></table></div>`],
    [t("Patente", "Patent"), `<div class="card hito"><h3>${esc(X.titulo)}</h3><p>${esc(X.numero)}, ${t("concedida el", "granted on")} ${esc(X.concedida)}. ${t("Inventores", "Inventors")}: ${esc(X.inventores)}. ${t("Titular", "Assignee")}: ${esc(X.titular)}. ${esc(X.licencia)}.${X.citas ? " " + esc(X.citas) + "." : ""} ${enlaceExt(X.url, t("Ver la patente", "View the patent"))}</p></div>`],
    [t("Contratos como investigadora principal", "Contracts as principal investigator"), listaProyectos(D.contratosIP), D.contratosIP.length, "bloque-contratos"],
    [t("Contratos como miembro del equipo", "Contracts as team member"), listaProyectos(D.contratosMiembro), D.contratosMiembro.length],
    [t("Como becaria e investigadora en formación (1999-2007)", "As a research fellow and early-stage researcher (1999-2007)"), listaProyectos(D.contratosFormacion), D.contratosFormacion.length]
  ])}${masPortal("financiacion", "Fechas, entidades y equipos de cada contrato, en la pestaña de financiación del", "Dates, partners and teams for each contract are in the funding tab of the")}</div>`, t(`Transferencia de ${P.nombre}: cofundadora de newFASANT, adquirida por Altair en 2019, patente estadounidense y contratos con ESA, Volvo, NASA JPL o Acciona.`, `Technology transfer by ${P.nombre}: co-founder of newFASANT, acquired by Altair in 2019, a US patent and contracts with ESA, Volvo, NASA JPL and Acciona.`));

  const C = D.docencia;
  paginaSeccion("docencia", `<section class="cifras-banda"><div class="wrap">${C.cifras.map(([v, x, ancla]) => ancla ? `<a class="c" href="#${ancla}"><strong>${esc(v)}</strong><span>${esc(x)}</span></a>` : `<div class="c"><strong>${esc(v)}</strong><span>${esc(x)}</span></div>`).join("")}</div></section>
    <div class="wrap">${bloques([
      [t("Materias", "Subjects"), `<ul class="clientes" style="margin-top:0">${C.materias.map((m) => `<li>${esc(m)}</li>`).join("")}</ul><h3 class="sub">${t("Posgrado", "Postgraduate")}</h3>${tarjetas(C.posgrado)}`],
      [t("Proyectos de innovación docente", "Teaching innovation projects"), `<ul class="lista">${C.innovacion.map(([a, x, r]) => `<li><span class="anio">${a}</span><div><div class="t">${esc(x)}</div><div class="meta">${esc(P.universidad)} · Ref. UAH/${esc(r)}</div></div></li>`).join("")}</ul><h3 class="sub">${t("Grupos de innovación docente", "Teaching innovation groups")}</h3>${tarjetas(C.grupos)}`, C.innovacion.length, "bloque-innovacion"],
      [t("Dirección de trabajos y tutela", "Thesis supervision and mentoring"), tarjetas(C.trabajos)],
      [t("Horas impartidas por curso", "Teaching hours by academic year"), `<div class="tabla-caja"><table class="tabla"><thead><tr>${t(["Curso", "Horas", "Asignaturas y titulaciones"], ["Year", "Hours", "Subjects and degrees"]).map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${C.cursos.map(([c, h, a]) => `<tr><td class="per">${esc(c)}</td><td class="per">${h}</td><td>${esc(a)}</td></tr>`).join("")}<tr><td><strong>Total</strong></td><td class="per"><strong>${C.cursos.reduce((s, x) => s + x[1], 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, t(".", ","))}</strong></td><td></td></tr></tbody></table></div><p class="meta" style="margin-top:14px">${t("Fuente: hojas de servicios de carácter académico de la Universidad de Alcalá. Hasta 2008-09 se expresan en créditos (1 crédito = 10 horas) y en 2009-10 en ECTS (8 horas en grado y 7 en máster).", "Source: University of Alcalá academic service records. Up to 2008-09 they are given in credits (1 credit = 10 hours) and in 2009-10 in ECTS (8 hours for bachelor's and 7 for master's courses).")} ${esc(C.notaHoras)}</p>`, null, "bloque-horas"],
      [t("Titulaciones", "Degrees"), tarjetas(C.titulaciones), C.titulaciones.length, "bloque-titulaciones"],
      [t("Quinquenios docentes", "Five-year teaching periods"), `<ul class="lista">${C.quinquenios.map((q) => `<li><span class="anio">${esc(q.anio)}</span><div><div class="t">${esc(q.t)}</div><div class="meta">${esc(q.m)}</div></div></li>`).join("")}</ul><p class="meta" style="margin-top:14px">${t("Evaluados por la Universidad de Alcalá. Además, valoración «Muy Favorable» en el programa DOCENTIA en 2016-17 y 2021-22.", "Assessed by the University of Alcalá. In addition, rated «Very Favourable» in the DOCENTIA programme in 2016-17 and 2021-22.")}</p>`, C.quinquenios.length, "bloque-quinquenios"],
      [t("Cursos y formación", "Courses and training"), tarjetas(C.formacion)],
      [t("Tribunales", "Examination boards"), tarjetas(C.tribunales)]
    ])}</div>`, t(`Docencia de ${P.nombre} en la Universidad de Alcalá: programación, bases de datos, inteligencia artificial, doce proyectos de innovación y dirección de TFG y TFM.`, `Teaching by ${P.nombre} at the University of Alcalá: programming, databases, artificial intelligence, twelve innovation projects and thesis supervision.`));

  paginaSeccion("liderazgo", `<div class="wrap">${bloques([
    [t("Tesis doctorales", "PhD theses"), listaHitos(D.tesis)],
    [t("Cargos académicos", "Academic posts"), listaHitos(D.cargos), D.cargos.length],
    [t("Coordinación y calidad", "Coordination and quality"), listaHitos(D.coordinacion)],
    [t("Órganos de representación y comisiones", "Representative bodies and committees"), listaHitos(D.representacion)]
  ])}${masPortal("tesis", "Tesis dirigidas y tribunales, también en el", "Supervised theses and PhD examination boards are also listed in the")}<p class="meta">${t("La dirección de proyectos está en", "Project leadership is listed under")} <a href="../${R.investigacion}">${t("Investigación", "Research")}</a>${t(" y la de contratos, en", ", and contract leadership under")} <a href="../${R.transferencia}">${t("Transferencia", "Technology transfer")}</a>.</p></div>`,
    t(`Tesis doctorales dirigidas por ${P.nombre} y cargos en la Universidad de Alcalá: subdirectora y secretaria de Departamento, vicesecretaria de Escuela y coordinadora de Calidad.`, `PhD theses supervised by ${P.nombre} and posts at the University of Alcalá: deputy head and secretary of Department, deputy secretary of School and quality coordinator.`));

  paginaSeccion("evaluacion", `<div class="wrap">${bloques([
    [t("Revistas", "Journals"), listaHitos(D.editorial)],
    [t("Comités de congresos", "Conference committees"), listaHitos(D.comitesCongresos)],
    [t("Agencias y programas de evaluación", "Evaluation agencies and programmes"), listaHitos(D.agencias)],
    [t("Tribunales de tesis doctorales", "PhD examination boards"), listaHitos(D.tribunalesTesis)],
    [t("Comisiones de selección de profesorado", "Academic staff selection committees"), listaHitos(D.seleccion)],
    [t("Divulgación", "Outreach"), listaHitos(D.divulgacion)]
  ])}</div>`, t(`Actividad de ${P.nombre} como editora, revisora y evaluadora (ANECA, ACCUA, AGAUR, ARAID), tribunales de tesis y divulgación científica.`, `Service by ${P.nombre} as editor, reviewer and evaluator (ANECA, ACCUA, AGAUR, ARAID), PhD examination boards and science outreach.`));

  paginaSeccion("contacto", `<div class="wrap"><section class="bloque"><div class="contacto">
      <div class="card"><h2 class="h3">${t("Correo", "Email")}</h2><p class="grande"><a href="mailto:${esc(P.correo)}">${esc(P.correo)}</a></p></div>
      <div class="card"><h2 class="h3">${t("Dirección", "Address")}</h2><address>${P.direccion.map(esc).join("<br>")}</address></div>
    </div></section>
    <section class="bloque">${sec(1, t("Perfiles en línea", "Online profiles"))}<div class="perfiles-botones">${perfiles.join("")}</div></section>
    <section class="bloque">${sec(2, t("Currículum", "Curriculum vitae"))}<p class="intro">${t("CV resumido, generado con los mismos datos que esta web.", "Short CV, generated from the same data as this website.")}</p><p><a class="btn btn--rojo" href="${t("../../", "../")}cv/lorena-lozano-plata-cv-${idioma}.pdf" download>${t("Descargar el CV en PDF", "Download the CV (PDF)")}</a> <a class="btn btn--linea btn--claro" href="${t("../../", "../")}cv/lorena-lozano-plata-cv-${idioma === "es" ? "en" : "es"}.pdf" download>${t("English version", "Versión en español")}</a></p></section></div>`,
    t(`Contacto de ${P.nombre}: ${P.correo}. ${P.direccion[1]}.`, `Contact ${P.nombre}: ${P.correo}. ${P.direccion[1]}.`));

  // 404: una sola, en el idioma principal (rutas absolutas: GitHub Pages la sirve en cualquier dirección)
  if (EN) {
    const base404 = new URL(URL_SITIO).pathname;
    salida.push({
      archivo: "404.html",
      html: pagina({
        base: base404, ruta: "404.html", activo: null, canonica: false,
        titulo: tituloDe("Page not found"), descripcion: "The page you are looking for does not exist.",
        hero: heroSimple("Error 404", "Page not found", "The address does not exist or has changed."),
        cuerpo: `<div class="wrap"><section class="bloque"><p class="intro">Go back to the <a href="${base404}">home page</a> or to the <a href="${base404}es/" lang="es">versión en español</a>.</p></section></div>`
      })
    });
    // Las primeras direcciones en español no llevaban es/: se redirigen
    for (const x of secciones.slice(1)) salida.push({
      archivo: x.es + "index.html",
      html: `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>${esc(P.nombre)}</title><link rel="canonical" href="${URL_SITIO}es/${x.es}"><meta http-equiv="refresh" content="0; url=../es/${x.es}"></head><body><a href="../es/${x.es}">Ir a la página</a></body></html>\n`
    });
  }

  return { paginas: salida, url: URL_SITIO };
}

module.exports = { generar, traducir };
