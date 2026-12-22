// Genera la web estática de Lorena Lozano Plata en docs/ a partir de src/.
// Uso: node build.js   (Node 18 o superior; sin dependencias)
const fs = require("fs");
const path = require("path");

const SRC = path.join(__dirname, "src");
const OUT = path.join(__dirname, "docs");

const D = require("./src/data.js");
const pares = require("./src/en.js");
const { generar, traducir } = require("./src/plantillas.js");
const sinTraducir = [];
const en = generar(traducir(D, pares, (x, clave) => sinTraducir.push(`${clave}: ${x}`)), "en");
const es = generar(D, "es");
const paginas = [...en.paginas, ...es.paginas];
const url = en.url;

// docs/ se genera entera en cada ejecución
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const p of paginas) {
  const destino = p.archivo ? path.join(OUT, p.archivo) : path.join(OUT, p.ruta, "index.html");
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, p.html);
}

// Archivos estáticos
for (const f of ["styles.css", "main.js", "fonts.css"]) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));
fs.cpSync(path.join(SRC, "fonts"), path.join(OUT, "fonts"), { recursive: true });
fs.cpSync(path.join(SRC, "img"), path.join(OUT, "img"), { recursive: true });
if (fs.existsSync(path.join(SRC, "CNAME"))) fs.copyFileSync(path.join(SRC, "CNAME"), path.join(OUT, "CNAME"));
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");

// CV en PDF (inglés y español): se imprime con Google Chrome si está instalado; si no, se usan los de src/cv/
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const CV = path.join(SRC, "cv");
fs.mkdirSync(CV, { recursive: true });
if (fs.existsSync(CHROME) && !process.argv.includes("--sin-cv")) {
  const { cvHTML } = require("./src/cv.js");
  const { execFileSync } = require("child_process");
  const datosEN = traducir(D, pares, () => {});
  for (const [idioma, datos] of [["en", datosEN], ["es", D]]) {
    const tmp = path.join(OUT, `cv-${idioma}.tmp.html`);
    fs.writeFileSync(tmp, cvHTML(datos, idioma, OUT));
    try {
      execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=3000",
        `--print-to-pdf=${path.join(CV, `lorena-lozano-plata-cv-${idioma}.pdf`)}`, "file://" + tmp], { stdio: "ignore", timeout: 60000 });
    } catch (e) { console.warn(`Aviso: no se pudo generar el CV en ${idioma}; se usa el anterior.`); }
    fs.rmSync(tmp, { force: true });
  }
}
fs.cpSync(CV, path.join(OUT, "cv"), { recursive: true });

// sitemap.xml y robots.txt
const hoy = new Date().toISOString().slice(0, 10);
const indexables = paginas.filter((p) => !p.archivo);
fs.writeFileSync(path.join(OUT, "sitemap.xml"),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexables.map((p) => `  <url><loc>${url}${p.ruta}</loc><lastmod>${hoy}</lastmod><priority>${p.prioridad || "0.5"}</priority></url>`).join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${url}sitemap.xml\n`);

if (process.argv.includes("--revisar")) console.log("Sin traducción en src/en.js:\n" + [...new Set(sinTraducir)].join("\n"));
console.log(`Web generada en docs/: ${indexables.length} páginas indexables + 404, sitemap.xml y robots.txt (${url}).`);
