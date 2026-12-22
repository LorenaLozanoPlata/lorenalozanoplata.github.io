// CV resumido en PDF, generado con los mismos datos que la web (inglés y español).
// build.js lo imprime con Google Chrome si está instalado; si no, conserva los PDF de src/cv/.
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function cvHTML(D, idioma, raizDocs) {
  const t = (es, en) => (idioma === "en" ? en : es);
  const P = D.persona;
  const I = D.impacto;
  const marcar = (a) => esc(a).replace(/L\. Lozano(-Plata)?/g, "<b>$&</b>");
  const filas = (lista) => lista.map((x) => `<tr><td class="a">${esc(x.anio)}</td><td><b>${esc(x.t)}</b>${x.m ? `<br><span>${esc(x.m)}</span>` : ""}</td></tr>`).join("");
  const proy = (lista) => lista.map((p) => `<tr><td class="a">${esc(p.periodo)}</td><td><b>${esc(p.titulo)}</b><br><span>${[p.financiador, p.referencia ? t("Ref. ", "Ref. ") + p.referencia : ""].filter(Boolean).map(esc).join(" · ")}</span></td></tr>`).join("");
  const pubs = (lista) => lista.map((a) => `<li>${marcar(a.autores)}. «${esc(a.titulo)}». <i>${esc(a.revista)}</i>${a.detalle ? ", " + esc(a.detalle) : ""}, ${a.anio}.${a.doi ? ` DOI: ${esc(a.doi)}` : ""}</li>`).join("");
  const nContr = D.contratosIP.length + D.contratosMiembro.length + D.contratosFormacion.length;
  const fecha = new Date().toLocaleDateString(t("es-ES", "en-GB"), { day: "numeric", month: "long", year: "numeric" });
  return `<!doctype html><html lang="${idioma}"><head><meta charset="utf-8"><title>${esc(P.nombre)} · CV</title>
<link rel="stylesheet" href="file://${raizDocs}/fonts.css">
<style>
@page { size: A4; margin: 16mm 16mm 18mm; }
body { font-family: "IBM Plex Sans", sans-serif; font-size: 9.6pt; line-height: 1.42; color: #141b2b; margin: 0; }
header { display: grid; grid-template-columns: 1fr 30mm; gap: 8mm; align-items: center; border-bottom: 2.5pt solid #087570; padding-bottom: 5mm; margin-bottom: 4mm; }
h1 { font-family: "Space Grotesk"; font-size: 24pt; margin: 0 0 1mm; color: #0a1630; }
.cargo { font-size: 11pt; margin: 0 0 2mm; }
.contacto { font-size: 8.6pt; color: #5a6477; }
.contacto a { color: #087570; text-decoration: none; }
header img { width: 30mm; height: 30mm; object-fit: cover; border-radius: 2mm; }
h2 { font-family: "Space Grotesk"; font-size: 12pt; color: #087570; margin: 5mm 0 1.5mm; border-bottom: .6pt solid #e1e5ec; padding-bottom: .8mm; break-after: avoid; }
p { margin: 0 0 1.6mm; }
table { width: 100%; border-collapse: collapse; }
td { vertical-align: top; padding: .9mm 0; }
td.a { width: 24mm; font-family: "IBM Plex Mono"; font-size: 8.4pt; color: #5a6477; padding-right: 3mm; }
td span, .meta { color: #5a6477; font-size: 8.8pt; }
tr { break-inside: avoid; }
.cifras { display: grid; grid-template-columns: repeat(6, 1fr); gap: 2mm; margin: 2mm 0 1mm; }
.cifras div { border: .6pt solid #e1e5ec; border-radius: 1.5mm; padding: 1.6mm 2mm; }
.cifras b { display: block; font-family: "Space Grotesk"; font-size: 14pt; color: #0a1630; }
.cifras span { font-size: 7.4pt; text-transform: uppercase; letter-spacing: .04em; color: #5a6477; }
ol { margin: 0; padding-left: 5mm; } ol li { margin-bottom: 1.1mm; break-inside: avoid; }
footer { margin-top: 6mm; font-size: 8pt; color: #5a6477; border-top: .6pt solid #e1e5ec; padding-top: 2mm; }
</style></head><body>
<header><div>
  <h1>${esc(P.nombre)}</h1>
  <p class="cargo">${esc(P.cargo)} · ${esc(P.departamento)} · ${esc(P.universidad)}</p>
  <p class="contacto">${esc(P.correo)} · <a href="${esc(P.url)}">${esc(P.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</a> · ORCID ${esc(P.perfiles[1][1].replace("https://orcid.org/", ""))}</p>
</div><img src="file://${raizDocs}/img/foto.jpg" alt=""></header>

<div class="cifras">
  <div><b>3</b><span>${t("sexenios", "research periods")}</span></div>
  <div><b>${D.articulos.length}</b><span>${t("artículos", "articles")}</span></div>
  <div><b>${D.congresos.length}</b><span>${t("congresos", "conference papers")}</span></div>
  <div><b>${D.proyectosIP.length + D.proyectosMiembro.length}</b><span>${t("proyectos", "projects")}</span></div>
  <div><b>${nContr}</b><span>${t("contratos de I+D", "R&amp;D contracts")}</span></div>
  ${I ? `<div><b>${esc(I.h)}</b><span>${t("índice h", "h-index")}</span></div>` : ""}
</div>
${I ? `<p class="meta">${t("Google Scholar", "Google Scholar")}: ${esc(I.citas)} ${t("citas", "citations")}, ${t("índice h", "h-index")} ${esc(I.h)}, ${t("índice i10", "i10-index")} ${esc(I.i10)} (${t("consulta del", "accessed")} ${esc(I.fecha)}).</p>` : ""}

<h2>${t("Perfil", "Profile")}</h2>
${P.bio.slice(0, 3).map((x) => `<p>${esc(x)}</p>`).join("")}

<h2>${t("Puestos", "Positions")}</h2><table>${filas(D.puestos)}</table>
<h2>${t("Formación", "Education")}</h2><table>${filas(D.formacion)}${filas(D.estancias)}</table>
<h2>${t("Reconocimientos", "Recognition")}</h2><table>${D.reconocimientos.map((r) => `<tr><td class="a"></td><td><b>${esc(r.titulo)}</b><br><span>${esc(r.texto)}</span></td></tr>`).join("")}</table>
<h2>${t("Líneas de investigación", "Research lines")}</h2><p>${D.lineas.map((l) => esc(l.titulo)).join(" · ")}.</p>
<h2>${t("Proyectos como investigadora principal", "Projects as principal investigator")}</h2><table>${proy(D.proyectosIP)}</table>
<p class="meta">${t(`Además, miembro del equipo en ${D.proyectosMiembro.length} proyectos competitivos.`, `Also team member in ${D.proyectosMiembro.length} competitive projects.`)}</p>
<h2>${t("Transferencia", "Technology transfer")}</h2><table><tr><td class="a">2010</td><td><b>${t("Cofundadora de newFASANT S.L.", "Co-founder of newFASANT S.L.")}</b><br><span>${t("Empresa de base tecnológica de la UAH; 15 contratos internacionales en nueve países; adquirida por Altair Engineering en 2019.", "UAH spin-off; 15 international contracts in nine countries; acquired by Altair Engineering in 2019.")}</span></td></tr>
<tr><td class="a">2011</td><td><b>${t("Patente", "Patent")} ${esc(D.patente.numero)}</b><br><span>${esc(D.patente.titulo)}. ${esc(D.patente.licencia)}.${D.patente.citas ? " " + esc(D.patente.citas) + "." : ""}</span></td></tr>${proy(D.contratosIP)}</table>
<p class="meta">${t(`En total, ${nContr} contratos de I+D con empresas y organismos (Altair, ESA, Volvo, Acciona Energía, INTA, CNES y otros).`, `In total, ${nContr} R&amp;D contracts with companies and agencies (Altair, ESA, Volvo, Acciona Energía, INTA, CNES and others).`)}</p>
<h2>${t("Artículos en revistas", "Journal articles")}</h2><ol>${pubs(D.articulos)}</ol>
<h2>${t("Libro y capítulos", "Book and chapters")}</h2><ol>${pubs(D.libros)}</ol>
<h2>${t("Tesis doctorales dirigidas", "PhD theses supervised")}</h2><table>${filas(D.tesis)}</table>
<h2>${t("Docencia", "Teaching")}</h2><p>${esc(D.docencia.resumen)} ${D.docencia.cifras.map(([v, x]) => `${esc(v)} ${esc(x)}`).join(" · ")}.</p>
<h2>${t("Cargos académicos", "Academic positions")}</h2><table>${filas(D.cargos)}</table>
<h2>${t("Evaluación", "Peer review and evaluation")}</h2><table>${filas(D.editorial)}${filas(D.agencias)}</table>
<footer>${t(`CV resumido, generado el ${fecha} a partir de`, `Short CV, generated on ${fecha} from`)} ${esc(P.url)}${idioma === "es" ? "es/" : ""}. ${t("Relación completa de publicaciones, proyectos y contratos en la web.", "Full lists of publications, projects and contracts on the website.")}</footer>
</body></html>`;
}

module.exports = { cvHTML };
