"""
serenagpt.py · Prepara lo que sabe SerenaGPT a partir del propio portafolio.

  - perfil: sobre mí, experiencia, formación, contacto, stack y la lista de
    todos los proyectos. Va siempre al principio de la conversación y es
    siempre igual, así Ollama lo guarda en caché y no lo vuelve a leer.
  - proyectos: un fragmento por tarjeta, con su vector (nomic-embed-text)
    para buscar los que tienen que ver con cada pregunta.

Los vectores se guardan en scripts/.serenagpt-cache.json para no volver a
calcular los que no han cambiado. Si Ollama no responde, se mantiene el
conocimiento anterior.

Uso: lo llama build.py → dist/serenagpt/conocimiento.json
"""
import hashlib
import html
import json
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / 'scripts' / '.serenagpt-cache.json'
DETALLES = ROOT / 'scripts' / 'serenagpt-detalles.json'     # lo genera serenagpt_detalles.py

OLLAMA = 'http://127.0.0.1:11434/api/embed'
MODELO = 'nomic-embed-text'


def texto(fragmento):
    t = re.sub(r'<(script|style|svg)[\s\S]*?</\1>', ' ', fragmento)
    t = re.sub(r'<[^>]+>', ' ', t)
    return re.sub(r'\s+', ' ', html.unescape(t)).strip()


def seccion(page, ident):
    a = page.index(f'<section id="{ident}"')
    return page[a:page.index('</section>', a)]


def lista(fragmento, clase):
    return [texto(x) for x in re.findall(rf'<[^>]+class="{clase}"[^>]*>([\s\S]*?)</(?:div|span|li|p)>', fragmento)]


def proyectos(page):
    salida = []
    for href, num, nombre, desc, resto in re.findall(
            r'<a class="proj-row" href="([^"]+)".*?proj-num">(\d+)<.*?proj-name">([^<]+)<.*?proj-desc">([^<]+)<(.*?)</a>', page, re.S):
        tags = re.findall(r'ptag">([^<]+)', resto)
        vivo = 'github.com' not in href
        salida.append({
            'nombre': html.unescape(nombre), 'href': href, 'vivo': vivo, 'tags': tags, 'desc': html.unescape(desc),
            'texto': f"{html.unescape(nombre)}: {html.unescape(desc)} Tecnologías: {', '.join(tags)}. "
                     + ('Se puede probar en su web.' if vivo else 'Código en GitHub.'),
        })
    return salida


def datos_serena(page):
    """Lo que hay en el portafolio sobre Serena, ya separado: experiencia, formación, idiomas, cursos y stack."""
    trabajos = []
    for item in re.findall(r'<details class="exp-item"[\s\S]*?</details>', seccion(page, 'experiencia')):
        trabajos.append({
            'puesto': texto(re.search(r'class="exp-role">([^<]*)<', item).group(1)),
            'empresa': texto(re.search(r'class="exp-company">([^<]*)<', item).group(1)),
            'periodo': texto(re.search(r'class="exp-period">([^<]*)<', item).group(1)),
            'tareas': [texto(x) for x in re.findall(r'<li>([\s\S]*?)</li>', item)],
        })
    edu = seccion(page, 'educacion')
    estudios = [{'titulo': texto(d), 'centro': texto(c), 'cuando': texto(y)}
                for d, c, y in re.findall(r'class="edu-deg">([^<]*)<[\s\S]*?class="edu-sch">([^<]*)<[\s\S]*?class="edu-yr">([^<]*)<', edu)]
    idiomas = [(texto(n), texto(l)) for n, l in re.findall(r'class="lang-n">([^<]*)<[\s\S]*?class="lang-lv">([^<]*)<', edu)]
    cursos = [texto(c) for c in re.findall(r'class="cert">([^<]*)<', edu)]
    codigo = page[page.index('<pre class="code"'):page.index('</pre>', page.index('<pre class="code"'))]
    stack = []                                   # [(área, [tecnologías])] tal cual la ventana de código
    for linea in re.findall(r'<div class="ln">([\s\S]*?)</div>', codigo):
        k = re.search(r'class="t-key">"([^"]+)"', linea)
        if k:
            stack.append((k.group(1), [x.strip('"') for x in re.findall(r'class="t-str"[^>]*>([^<]+)<', linea)]))
    return {'trabajos': trabajos, 'estudios': estudios, 'idiomas': idiomas, 'cursos': cursos, 'stack': stack}


def perfil(d, lista_proyectos):
    """Datos fijos de Serena, en frases claras: el modelo pequeño se lía con el texto de la página tal cual."""
    estudios = [f"- {e['titulo']}, en {e['centro']}: " + ('lo está estudiando ahora.' if 'cursando' in e['cuando'].lower() else f"{e['cuando']} (terminado).")
                for e in d['estudios']]
    trabajos = [f"- {t['puesto']} en {t['empresa']} ({t['periodo']}): " + '; '.join(t['tareas']) + '.' for t in d['trabajos']]
    stack = [x for _, xs in d['stack'] for x in xs]
    vivos = sum(1 for p in lista_proyectos if p['vivo'])
    con_ia = sum(1 for p in lista_proyectos if set(p['tags']) & {'IA', 'Ollama', 'RAG', 'NLP'})
    return '\n'.join([
        'Serena Sania Esteve es desarrolladora Full Stack y vive en Mislata (Valencia). Está disponible para proyectos, colaboraciones y nuevas oportunidades.',
        # Lo mismo que «Sobre mí», contado en tercera persona
        'Combina experiencia administrativa real con una especialización cada vez mayor en tecnología. Le gusta construir soluciones digitales '
        'que unan funcionalidad y diseño, y se define como resolutiva, organizada y emprendedora.',
        'Formación:', *estudios,
        'Idiomas: ' + ', '.join(f'{n} ({l})' for n, l in d['idiomas']) + '. Cursos: ' + ', '.join(d['cursos']) + '.',
        'Experiencia profesional:', *trabajos,
        'Tecnologías: ' + ', '.join(stack) + '. SBD es su propio motor de bases de datos, con un lenguaje en español (no es SQL).',
        'Contacto: correo serenaestevee@gmail.com, teléfono 637 383 762, GitHub github.com/serenaesteve, '
        'LinkedIn linkedin.com/in/serena-sania-esteve.',
        f'Proyectos: tiene {len(lista_proyectos)} en su portafolio; {vivos} se pueden probar en su propia web y los demás tienen el código en GitHub. '
        f'{con_ia} usan IA, casi siempre con modelos en local (Ollama). Con cada pregunta recibirás los proyectos que tienen que ver.',
    ])


def diccionario_en():
    js = (ROOT / 'js/i18n.js').read_text(encoding='utf-8')
    cuerpo = js[js.index('var EN = {'):js.index('};', js.index('var EN = {'))]
    lit = r"""('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")"""
    valor = lambda x: x[1:-1].replace("\\'", "'").replace('\\"', '"')
    return {valor(a): valor(b) for a, b in re.findall(lit + r'\s*:\s*' + lit, cuerpo)}


def corto(desc):
    """La primera frase de la descripción de la tarjeta, sin la marca del principio («s.menu: …»)."""
    desc = re.sub(r'^[^:]{2,22}: ', '', desc)
    desc = desc.replace('mi propio', 'su propio').replace('my own', 'her own')     # lo cuenta su asistente, no ella
    frase = re.split(r'(?<=[.!?])\s', desc)[0]
    if ': ' in frase[20:]:                                 # «Paquete de ofimática…: shoja, …» → la parte de antes
        frase = frase[:frase.index(': ', 20)]
    if len(frase) > 130:
        frase = frase[:frase.rfind(',', 0, 130)] if ',' in frase[:130] else frase[:127] + '…'
    return frase.rstrip('.:,;') + '.'


def respuestas_fijas(d, lista):
    """Las preguntas de ejemplo y otras típicas se responden con los datos del portafolio, sin el modelo:
    salen al instante, no se equivocan y cambian solas cuando cambia el portafolio."""
    EN = diccionario_en()
    salida = {}
    for lang in ('es', 'en'):
        en = lang == 'en'
        tr = (lambda x: EN.get(x, x)) if en else (lambda x: x)

        def lista_md(ps, n):
            return '\n'.join(f"- **{tr(p['nombre'])}**: {corto(tr(p['desc']))}" for p in ps[:n])

        def r(texto, ps=()):
            return {'texto': texto, 'proyectos': [p['nombre'] for p in ps][:4]}

        vivos = [p for p in lista if p['vivo']]
        ia = [p for p in lista if set(p['tags']) & {'IA', 'Ollama', 'RAG', 'NLP'}]
        tres_d = [p for p in lista if set(p['tags']) & {'3D', 'Three.js', 'Juego'}]
        sbd = next(p for p in lista if p['nombre'].startswith('SBD'))
        con_sbd = [p for p in lista if p is not sbd and ('SBD' in p['tags'] or 'SBD' in p['desc'])]
        ahora = next((e for e in d['estudios'] if 'cursando' in e['cuando'].lower()), d['estudios'][0])
        antes = [e for e in d['estudios'] if e is not ahora]
        def nivel(l):
            l = tr(l).replace(' · ', ', ')
            return l if en else re.sub(r'\b(?![ABC][12]\b)\w+', lambda m: m.group(0).lower(), l)
        idiomas = [f"{tr(n) if en else tr(n).lower()} ({nivel(l)})" for n, l in d['idiomas']]
        y = ' and ' if en else ' y '
        lista_idiomas = ', '.join(idiomas[:-1]) + y + idiomas[-1]
        trabajos = '\n'.join(f"- **{tr(t['puesto'])}** {'at' if en else 'en'} {tr(t['empresa'])} ({tr(t['periodo'])}): "
                             + '; '.join(tr(x)[0].lower() + tr(x)[1:] for x in t['tareas']) + '.' for t in d['trabajos'])
        areas = {'frontend': 'Frontend', 'backend': 'Backend', 'realtime': 'Tiempo real' if not en else 'Real time',
                 'data': 'Datos' if not en else 'Data', 'ai': 'IA' if not en else 'AI', 'marketing': 'Marketing'}
        stack = '\n'.join(f"- **{areas.get(k, k)}**: {', '.join(xs)}" for k, xs in d['stack'])
        contacto = ("You can email her at serenaestevee@gmail.com or call her on 637 383 762. She's also on LinkedIn "
                    "(serena-sania-esteve) and GitHub (serenaesteve). She's available for projects, collaborations and new opportunities."
                    if en else
                    'Puedes escribirle a serenaestevee@gmail.com o llamarla al 637 383 762. También está en LinkedIn '
                    '(serena-sania-esteve) y en GitHub (serenaesteve). Está disponible para proyectos, colaboraciones y nuevas oportunidades.')
        if en:
            salida[lang] = {
                'Which projects can I try?': r(f"{len(vivos)} of her projects run on their own website. These are the most recent:\n{lista_md(vivos, 6)}\n\nYou'll find the rest with the **Live** label in the project list.", vivos),
                'What has she built with AI?': r(f"{len(ia)} of her projects use AI, almost always with models running locally through Ollama. Some of the most recent:\n{lista_md(ia, 5)}", ia),
                'What experience does she have?': r(f"She combines programming with real administrative experience:\n{trabajos}"),
                'How can I contact her?': r(contacto),
                'Who is Serena?': r(f"Serena Sania Esteve is a Full Stack developer based in Mislata (Valencia). She's studying {tr(ahora['titulo'])} at {ahora['centro']} and combines programming with real administrative experience. She has {len(lista)} projects in her portfolio, {len(vivos)} of them running on their own website, and she has even built her own database engine, **SBD**."),
                'What is she studying?': r(f"She's currently studying **{tr(ahora['titulo'])}** at {ahora['centro']}. Before that: " + '; '.join(f"{tr(e['titulo'])} ({e['centro']}, {tr(e['cuando'])})" for e in antes) + f". She has also taken courses in {', '.join(tr(c) for c in d['cursos'])}."),
                'What technologies does she use?': r(f"By area:\n{stack}\n\nOn top of that, **SBD** is her own database engine."),
                'Does she have any games?': r(f"These are her game and 3D projects:\n{lista_md(tres_d, 6)}", tres_d),
                'What is SBD?': r(f"**SBD** is Serena's own database engine, {re.sub(r'^Database engine ', '', tr(sbd['desc']))}\n\n{len(con_sbd)} of her other projects use it, such as " + ', '.join(tr(p['nombre']) for p in con_sbd[:3]) + '.', [sbd]),
                'Is she available for work?': r("Yes: she's available for projects, collaborations and new opportunities. You can email her at serenaestevee@gmail.com or message her on LinkedIn."),
                'What languages does she speak?': r(f"She speaks {lista_idiomas}."),
                'Which projects use SBD?': r(f"These projects use **SBD**, her own database engine:\n{lista_md(con_sbd, 8)}", con_sbd),
            }
        else:
            salida[lang] = {
                '¿Qué proyectos se pueden probar?': r(f"{len(vivos)} de sus proyectos funcionan en su propia web. Estos son los más recientes:\n{lista_md(vivos, 6)}\n\nEl resto los verás con la etiqueta **En vivo** en la lista de proyectos.", vivos),
                '¿Qué ha hecho con IA?': r(f"{len(ia)} de sus proyectos usan IA, casi siempre con modelos que funcionan en local con Ollama. Algunos de los más recientes:\n{lista_md(ia, 5)}", ia),
                '¿Qué experiencia tiene?': r(f"Combina la programación con experiencia administrativa real:\n{trabajos}"),
                '¿Cómo contacto con ella?': r(contacto),
                '¿Quién es Serena?': r(f"Serena Sania Esteve es desarrolladora Full Stack y vive en Mislata (Valencia). Estudia {ahora['titulo']} en {ahora['centro']} y combina la programación con experiencia administrativa real. Tiene {len(lista)} proyectos en su portafolio, {len(vivos)} de ellos funcionando en su propia web, y hasta ha creado su propio motor de bases de datos, **SBD**."),
                '¿Qué estudia?': r(f"Está estudiando **{ahora['titulo']}** en {ahora['centro']}. Antes: " + '; '.join(f"{e['titulo']} ({e['centro']}, {e['cuando']})" for e in antes) + f". Además ha hecho cursos de {', '.join(d['cursos'])}."),
                '¿Qué tecnologías usa?': r(f"Por áreas:\n{stack}\n\nAdemás, **SBD** es su propio motor de bases de datos."),
                '¿Tiene algún juego?': r(f"Estos son sus proyectos de juegos y 3D:\n{lista_md(tres_d, 6)}", tres_d),
                '¿Qué es SBD?': r(f"**SBD** es su propio motor de bases de datos, {re.sub(r'^Motor de bases de datos ', '', sbd['desc'])}\n\nLo usan {len(con_sbd)} de sus otros proyectos, como " + ', '.join(p['nombre'] for p in con_sbd[:3]) + '.', [sbd]),
                '¿Está disponible para trabajar?': r('Sí: está disponible para proyectos, colaboraciones y nuevas oportunidades. Puedes escribirle a serenaestevee@gmail.com o por LinkedIn.'),
                '¿Qué idiomas habla?': r(f"Habla {lista_idiomas}."),
                '¿Qué proyectos tiene con SBD?': r(f"Estos proyectos usan **SBD**, su propio motor de bases de datos:\n{lista_md(con_sbd, 8)}", con_sbd),
            }
    return salida


def vectores(textos):
    cache = json.loads(CACHE.read_text(encoding='utf-8')) if CACHE.exists() else {}
    clave = {t: hashlib.sha1(t.encode()).hexdigest() for t in textos}
    faltan = [t for t in textos if clave[t] not in cache]
    for i in range(0, len(faltan), 16):
        lote = faltan[i:i + 16]
        cuerpo = json.dumps({'model': MODELO, 'input': ['search_document: ' + t for t in lote]}).encode()
        pet = urllib.request.Request(OLLAMA, data=cuerpo, headers={'Content-Type': 'application/json'})
        res = json.load(urllib.request.urlopen(pet, timeout=300))
        for t, v in zip(lote, res['embeddings']):
            cache[clave[t]] = [round(x, 5) for x in v]
    vigentes = {clave[t] for t in textos}
    CACHE.write_text(json.dumps({k: v for k, v in cache.items() if k in vigentes}), encoding='utf-8')
    return [cache[clave[t]] for t in textos]


def generar(page, destino):
    lista_proyectos = proyectos(page)
    try:
        vecs = vectores([p['texto'] for p in lista_proyectos])
    except Exception as e:                       # sin Ollama: se queda lo anterior
        print(f'SerenaGPT: sin vectores nuevos ({e}); se mantiene el conocimiento anterior')
        return False
    detalles = json.loads(DETALLES.read_text(encoding='utf-8')) if DETALLES.exists() else {}
    for p, v in zip(lista_proyectos, vecs):
        p['vec'] = v
        if detalles.get(p['href']):
            p['detalle'] = detalles[p['href']]
    destino.parent.mkdir(parents=True, exist_ok=True)
    d = datos_serena(page)
    destino.write_text(json.dumps({'perfil': perfil(d, lista_proyectos), 'proyectos': lista_proyectos,
                                   'frecuentes': respuestas_fijas(d, lista_proyectos)},
                                  ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    return True


if __name__ == '__main__':
    page = (ROOT / 'index.html').read_text(encoding='utf-8')
    destino = ROOT / 'dist' / 'serenagpt' / 'conocimiento.json'
    if generar(page, destino):
        datos = json.loads(destino.read_text(encoding='utf-8'))
        print(datos['perfil'])
        print(len(datos['proyectos']), 'proyectos con vector')
