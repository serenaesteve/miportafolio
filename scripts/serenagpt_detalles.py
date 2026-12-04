"""
serenagpt_detalles.py · Saca de cada README un resumen para SerenaGPT.

Cuando alguien pregunta por un proyecto concreto, SerenaGPT recibe este
detalle además de la descripción de la tarjeta. Se queda con la
introducción y las listas de lo que hace, y quita lo que no debe salir:
contraseñas de ejemplo, rutas del servidor, comandos y bloques de código.

Se ejecuta a mano cuando se añaden proyectos (tarda un poco: baja los
README de GitHub) y deja scripts/serenagpt-detalles.json, que lee build.py.

Uso: python3 scripts/serenagpt_detalles.py
"""
import json
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SALIDA = ROOT / 'scripts' / 'serenagpt-detalles.json'
MAX = 900

# Proyectos con web propia: su README está en el servidor
LOCALES = {
    'soffice.serenaesteve.com': '/root/soffice', 'sforms.serenaesteve.com': '/root/sforms',
    'scloud.serenaesteve.com': '/root/scloud', 'gestorpacientes.serenaesteve.com': '/root/volante',
    'interiordesign.serenaesteve.com': '/root/interior-design', 'shabit.serenaesteve.com': '/root/shabit',
    'schat.serenaesteve.com': '/root/schat', 'cobertura.serenaesteve.com': '/root/work/cobertura',
    'tornillos3d.serenaesteve.com': '/root/tornillos', 'sbd.serenaesteve.com': '/root/sbd',
    'inventario.serenaesteve.com': '/root/gestor-inventario', 'serenia.serenaesteve.com': '/root/kroma',
    'erp.serenaesteve.com': '/root/Sistema-de-gesti-n-empresarial', 'iu.serenaesteve.com': '/root/serena-iu',
    'contactos.serenaesteve.com': '/root/contactos', 'sgt.serenaesteve.com': '/var/www/html/web/sgt',
}
FUERA = re.compile(r'contraseñ|password|clave|token|secret|@\S+\.(test|local)\b|/root|/srv|/var/|/etc/|127\.0\.0\.1|localhost|'
                   r'\b(sudo|pip3?|npm) (install|run|i)\b|python3? (-m|\S+\.py)|systemctl|\.env|puerto \d|:\d{4}\b|acceso por defecto|usuario[s]? de (ejemplo|prueba)|'
                   r'\S+@\S+|\badmin\b|usuario:|email:|login:|demo|producción|base `?\w+`? en|\bRA\d\b.*(memoria|respuestas)', re.I)


def leer_readme(href):
    host = re.sub(r'^https?://', '', href).split('/')[0]
    if host in LOCALES:
        f = Path(LOCALES[host]) / 'README.md'
        return f.read_text(encoding='utf-8', errors='replace') if f.exists() else ''
    m = re.search(r'github\.com/serenaesteve/([^/"#?]+)', href) or re.search(r'serenaesteve\.github\.io/([^/]+)', href)
    if not m:
        return ''
    repo = m.group(1)
    for rama in ('main', 'master'):
        for nombre in (repo, repo + '.'):
            try:
                url = f'https://raw.githubusercontent.com/serenaesteve/{nombre}/{rama}/README.md'
                return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'portafolio'}), timeout=20).read().decode('utf-8', 'replace')
            except Exception:
                pass
    return ''


def resumir(md):
    md = re.sub(r'```[\s\S]*?```', '', md)                 # bloques de código
    md = re.sub(r'<[^>]+>', '', md)                         # HTML (capturas…)
    md = re.sub(r'!\[[^\]]*\]\([^)]*\)', '', md)            # imágenes
    md = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', md)        # enlaces: solo el texto
    lineas = []
    for l in md.splitlines():
        l = l.strip()
        if not l or l.startswith(('|', '#', '>')) and not l.startswith('> '):
            continue                                        # tablas y títulos fuera
        if FUERA.search(l) or l.startswith('`') or l.count('`') > 3:
            continue
        l = l.lstrip('>').strip()
        l = re.sub(r'\*\*|__|`', '', l)
        if len(l) < 25 and not l.startswith(('-', '*')):
            continue
        lineas.append(l)
    texto = ' '.join(lineas)
    texto = re.sub(r'\s+', ' ', texto.replace('---', ' ')).strip()
    if len(texto) > MAX:
        corte = texto[:MAX]
        texto = corte[:corte.rfind('. ') + 1] or corte
    return texto


def main():
    page = (ROOT / 'index.html').read_text(encoding='utf-8')
    hrefs = re.findall(r'<a class="proj-row" href="([^"]+)"', page)
    detalles = {}
    for href in hrefs:
        t = resumir(leer_readme(href))
        if len(t) > 120:                                     # un README de una línea no aporta nada
            detalles[href] = t
    SALIDA.write_text(json.dumps(detalles, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'{len(detalles)} de {len(hrefs)} proyectos con detalle → {SALIDA.name}')


if __name__ == '__main__':
    main()
