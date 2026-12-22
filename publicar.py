#!/usr/bin/env python3
"""Regenera la web y la sube a GitHub con la API de `gh` (sin usar git local).

Uso:  python3 publicar.py "Mensaje del cambio"

Requisitos: Node 18+ y la CLI de GitHub (`gh`) con sesión iniciada en una cuenta
con permiso de escritura en el repositorio. GitHub Pages publica los cambios de
docs/ en uno o dos minutos.
"""
import base64
import json
import os
import subprocess
import sys

REPO = "LorenaLozanoPlata/lorenalozanoplata.github.io"
RAIZ = os.path.dirname(os.path.abspath(__file__))
IGNORAR_DIRS = {".git", "node_modules", "__pycache__"}
IGNORAR_ARCHIVOS = {".DS_Store"}


def api(metodo, ruta, datos=None):
    args = ["gh", "api", "-X", metodo, f"repos/{REPO}/{ruta}"]
    if datos is not None:
        args += ["--input", "-"]
    r = subprocess.run(args, input=json.dumps(datos) if datos is not None else None,
                       capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"Error en {metodo} {ruta}: {r.stderr or r.stdout}")
    return json.loads(r.stdout) if r.stdout.strip() else {}


def main():
    mensaje = sys.argv[1] if len(sys.argv) > 1 else "Actualiza la web personal"
    subprocess.run(["node", "build.js"], cwd=RAIZ, check=True)

    archivos = []
    for raiz, dirs, nombres in os.walk(RAIZ):
        dirs[:] = [d for d in dirs if d not in IGNORAR_DIRS]
        for n in nombres:
            if n not in IGNORAR_ARCHIVOS and ".privado." not in n:  # los archivos privados no salen de este ordenador
                archivos.append(os.path.relpath(os.path.join(raiz, n), RAIZ))

    arbol = []
    for ruta in sorted(archivos):
        with open(os.path.join(RAIZ, ruta), "rb") as f:
            blob = api("POST", "git/blobs", {"content": base64.b64encode(f.read()).decode(), "encoding": "base64"})
        arbol.append({"path": ruta, "mode": "100644", "type": "blob", "sha": blob["sha"]})

    padre = api("GET", "git/ref/heads/main")["object"]["sha"]
    arbol_sha = api("POST", "git/trees", {"tree": arbol})["sha"]
    if arbol_sha == api("GET", f"git/commits/{padre}")["tree"]["sha"]:
        print("No hay cambios que subir.")
        return
    commit = api("POST", "git/commits", {"message": mensaje, "tree": arbol_sha, "parents": [padre]})
    api("PATCH", "git/refs/heads/main", {"sha": commit["sha"]})
    print(f"Subidos {len(arbol)} archivos (commit {commit['sha'][:7]}). La web se actualiza en 1-2 minutos.")


if __name__ == "__main__":
    main()
