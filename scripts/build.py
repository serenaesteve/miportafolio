"""
build.py · Prepara la carpeta dist/ con todo lo que se publica en serenaesteve.com

  1. Copia los archivos del portafolio a dist/.
  2. Pone a cada CSS/JS una versión con la huella de su contenido (?v=…)
     para que los navegadores no usen copias viejas de la caché.
  3. Genera dist/en/index.html: la misma página traducida al inglés con el
     diccionario de js/i18n.js (así Google indexa las dos versiones).
  4. Rellena el service worker (versión + archivos para usar sin conexión).
  5. Escribe sitemap.xml y robots.txt.
  6. Numera los proyectos por su posición en la lista (el primero es el 01)
     y pone los contadores: proyectos, tecnologías y «más de N» en la descripción.
  7. Prepara lo que sabe SerenaGPT (scripts/serenagpt.py).

Uso:  python3 scripts/build.py        (y después scripts/publicar.sh)
"""
import hashlib
import html
import json
import re
import shutil
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / 'dist'
SITE = 'https://serenaesteve.com'

COPY = ['assets', 'js', 'avatar', 'serenagpt', 'manifest.webmanifest', '.htaccess']
SKIP = {'tools', '__pycache__'}


def huella(path):
    return hashlib.md5((ROOT / path).read_bytes()).hexdigest()[:8]


def versionar(page):
    return re.sub(r'(href|src)="((?:avatar/|js/)[^"?]+\.(?:css|js))(?:\?v=[0-9a-f]+)?"',
                  lambda m: f'{m.group(1)}="{m.group(2)}?v={huella(m.group(2))}"', page)


def numerar(page):
    """Numera los proyectos según su posición: el primero de la lista es el 01."""
    n = iter(range(1, 1000))
    return re.sub(r'(<div class="proj-num">)\d+(</div>)',
                  lambda m: f'{m.group(1)}{next(n):02d}{m.group(2)}', page)


def contar(page):
    """Pone los contadores a partir de la propia página, para no tocarlos a mano."""
    proyectos = page.count('<a class="proj-row"')
    codigo = page[page.index('<pre class="code"'):page.index('</pre>', page.index('<pre class="code"'))]
    tecnologias = codigo.count('class="t-str"')
    page = re.sub(r'<b>\d+</b> proyectos', f'<b>{proyectos}</b> proyectos', page)
    page = re.sub(r'(<p class="proj-count"><span>)\d+', rf'\g<1>{proyectos}', page)
    page = re.sub(r'<b>\d+</b> tecnologías', f'<b>{tecnologias}</b> tecnologías', page)
    page = re.sub(r'(<span class="term-n">)\d+', rf'\g<1>{tecnologias}', page)
    page = re.sub(r'más de \d+ proyectos', f'más de {proyectos // 10 * 10} proyectos', page)
    return page


# ------------------------------------------------------------ diccionario
def diccionario():
    js = (ROOT / 'js/i18n.js').read_text(encoding='utf-8')
    cuerpo = js[js.index('var EN = {'):js.index('};', js.index('var EN = {'))]
    lit = r"""('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")"""
    pares = re.findall(lit + r'\s*:\s*' + lit, cuerpo)

    def valor(s):
        return s[1:-1].replace("\\'", "'").replace('\\"', '"')
    return {valor(a): valor(b) for a, b in pares}


def traducir(page, EN):
    """Traduce los textos y atributos visibles; no toca <script> ni <style>."""
    trozos = re.split(r'(<script[\s\S]*?</script>|<style[\s\S]*?</style>|<[^>]+>)', page)
    out = []
    for t in trozos:
        if t.startswith('<'):
            if not t.startswith(('<script', '<style')):
                t = re.sub(r'\b(aria-label|alt|title|placeholder)="([^"]*)"',
                           lambda m: f'{m.group(1)}="{html.escape(EN.get(html.unescape(m.group(2)), html.unescape(m.group(2))))}"', t)
            out.append(t)
            continue
        m = re.match(r'^(\s*)([\s\S]*?)(\s*)$', t)
        clave = html.unescape(m.group(2))
        out.append(m.group(1) + html.escape(EN[clave], quote=False) + m.group(3) if clave in EN else t)
    return ''.join(out)


def pagina_en(page, EN):
    en = traducir(page, EN)
    cambios = [
        ('<html lang="es">', '<html lang="en">'),
        ('<title>Serena Sania Esteve</title>', '<title>Serena Sania Esteve · Full Stack Developer</title>'),
        ('<link rel="canonical" href="https://serenaesteve.com/">', '<link rel="canonical" href="https://serenaesteve.com/en/">'),
        ('<meta property="og:url" content="https://serenaesteve.com/">', '<meta property="og:url" content="https://serenaesteve.com/en/">'),
        ('<meta property="og:locale" content="es_ES">', '<meta property="og:locale" content="en_GB">'),
        ('<meta property="og:locale:alternate" content="en_GB">', '<meta property="og:locale:alternate" content="es_ES">'),
        ('lang="en">EN</button>', 'lang="es">ES</button>'),
        ("SerenaAvatar.mount('#avatar-stage', { lang: I18N.lang })",
         "SerenaAvatar.mount('#avatar-stage', { lang: I18N.lang, basePath: '../avatar/', fallbackImage: '../avatar/assets/serena-color.webp' })"),
    ]
    for a, b in cambios:
        assert a in en, a
        en = en.replace(a, b)
    # descripciones de Google y de las vistas previas (el número lo pone contar())
    en = re.sub(r'Serena Sania Esteve · Full Stack Developer en Valencia\. Python, PHP, JavaScript, IA aplicada y más de (\d+) proyectos\.',
                r'Serena Sania Esteve · Full Stack Developer in Valencia, Spain. Python, PHP, JavaScript, applied AI and \1+ projects.', en)
    en = re.sub(r'Desarrolladora Full Stack en Valencia\. Python, PHP, JavaScript, IA aplicada y más de (\d+) proyectos\.',
                r'Full Stack Developer in Valencia, Spain. Python, PHP, JavaScript, applied AI and \1+ projects.', en)
    # rutas relativas: desde /en/ hay que subir un nivel
    en = re.sub(r'\b(href|src)="((?:avatar|assets|js)/)', r'\1="../\2', en)
    return en


# ------------------------------------------------------------ build
def main():
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()
    for item in COPY:
        src = ROOT / item
        if src.is_dir():
            shutil.copytree(src, DIST / item, ignore=lambda d, names: [n for n in names if n in SKIP])
        elif src.exists():
            shutil.copy2(src, DIST / item)

    page = contar(numerar(versionar((ROOT / 'index.html').read_text(encoding='utf-8'))))
    (ROOT / 'index.html').write_text(page, encoding='utf-8')      # el original también queda versionado
    (DIST / 'index.html').write_text(page, encoding='utf-8')

    EN = diccionario()
    (DIST / 'en').mkdir()
    (DIST / 'en/index.html').write_text(pagina_en(page, EN), encoding='utf-8')

    # service worker: versión = huella de todo lo publicado
    precache = ['/', '/en/', '/manifest.webmanifest',
                '/avatar/assets/serena-color.webp', '/avatar/assets/serena-depth.png',
                '/avatar/assets/serena-saludo.webp', '/avatar/assets/serena-saludo-depth.png',
                '/assets/foto-serena.jpg', '/assets/favicon-32.png', '/assets/icon-192.png']
    precache += ['/' + p for p in re.findall(r'(?:href|src)="((?:avatar/|js/)[^"]+\?v=[0-9a-f]+)"', page)]
    todo = hashlib.md5()
    for f in sorted(DIST.rglob('*')):
        if f.is_file():
            todo.update(f.read_bytes())
    sw = (ROOT / 'sw.js').read_text(encoding='utf-8')
    sw = sw.replace("'__VERSION__'", f"'{todo.hexdigest()[:10]}'").replace('__PRECACHE__', json.dumps(precache, indent=2))
    (DIST / 'sw.js').write_text(sw, encoding='utf-8')

    hoy = date.today().isoformat()
    alt = (f'    <xhtml:link rel="alternate" hreflang="es" href="{SITE}/"/>\n'
           f'    <xhtml:link rel="alternate" hreflang="en" href="{SITE}/en/"/>\n'
           f'    <xhtml:link rel="alternate" hreflang="x-default" href="{SITE}/"/>\n')
    (DIST / 'sitemap.xml').write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
        f'  <url>\n    <loc>{SITE}/</loc>\n    <lastmod>{hoy}</lastmod>\n{alt}  </url>\n'
        f'  <url>\n    <loc>{SITE}/en/</loc>\n    <lastmod>{hoy}</lastmod>\n{alt}  </url>\n'
        '</urlset>\n', encoding='utf-8')
    (DIST / 'robots.txt').write_text(
        'User-agent: *\nAllow: /\nDisallow: /avatar/tools/\n\n'
        f'Sitemap: {SITE}/sitemap.xml\n', encoding='utf-8')

    sys.path.insert(0, str(ROOT / 'scripts'))
    import serenagpt
    serenagpt.generar(page, DIST / 'serenagpt' / 'conocimiento.json')

    sin_traducir = [k for k in EN if EN[k] == k]
    print(f'dist/ listo · {len(EN)} traducciones · SW {todo.hexdigest()[:10]} · {len(precache)} archivos sin conexión')


if __name__ == '__main__':
    main()
