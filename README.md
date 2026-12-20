# Lorena Lozano Plata · Personal website

Web estática en inglés (idioma principal, en la raíz) y en español (en `/es/`), con los méritos clasificados por apartados. Usa el mismo diseño que la [web del GEC](https://lorenalozano.github.io/web-gec/).

| Ruta | Contenido |
|---|---|
| `src/data.js` | **Todo el contenido**, en español. |
| `src/en.js` | Traducción al inglés de cada texto de `data.js`. |
| `src/plantillas.js` | Plantillas de cada página, con los textos fijos en los dos idiomas. |
| `src/styles.css`, `src/main.js`, `src/img/` | Diseño, menú, filtros, logos y foto (`foto.jpg`). |
| `docs/` | Web generada; no se edita a mano. |

Los recuentos se calculan solos. Los archivos `*.privado.json` no se publican: `publicar.py` y `.gitignore` los dejan fuera.

## Actualizar

1. Añadir o corregir el mérito en `src/data.js` y su traducción en `src/en.js`.
2. `node build.js --revisar` genera la web y lista los textos sin traducir (los nombres propios y las siglas son normales).
3. Verla en local: `python3 -m http.server 8766 --directory docs` y abrir http://localhost:8766.
4. Publicar: `python3 publicar.py "Mensaje del cambio"`.
