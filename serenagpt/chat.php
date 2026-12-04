<?php
/**
 * SerenaGPT · responde sobre Serena con lo que hay en su portafolio.
 *
 *   POST {pregunta, historial:[{role, content}], lang}  → SSE con {"t": texto} … {"fin": true}
 *   GET  ?precalentar=1                                  → carga el modelo mientras se escribe
 *
 * Busca los proyectos que tienen que ver con la pregunta (vectores de
 * nomic-embed-text en conocimiento.json) y se los pasa a Qwen 2.5 en Ollama,
 * en este mismo servidor. No guarda las preguntas: solo un contador por
 * visitante (con la IP cifrada) para limitar el uso.
 */

const OLLAMA      = 'http://127.0.0.1:11434';
define('MODELO', getenv('SGPT_MODELO') ?: 'qwen2.5:3b');   // SGPT_MODELO solo para probar otro
const EMBED       = 'nomic-embed-text';
const OPCIONES    = ['temperature' => 0.3, 'num_ctx' => 4096, 'num_predict' => 320];
const VIVO        = '30m';                   // cuánto sigue cargado el modelo
const DATOS       = '/var/lib/serenagpt';    // contadores y cerrojo (no se publica)
const ORIGENES    = ['https://serenaesteve.com', 'https://www.serenaesteve.com'];
const MAX_PREGUNTA = 500;
const LIMITES     = [[600, 10], [86400, 40]];  // [segundos, preguntas]

const INSTRUCCIONES = <<<TXT
Eres SerenaGPT, el asistente del portafolio de Serena Sania Esteve, desarrolladora Full Stack. Respondes a quien visita su web, a menudo empresas que buscan contratar, sobre Serena, su experiencia, su formación y sus proyectos.

Reglas:
- Usa solo los DATOS DE SERENA y los proyectos que se te dan con cada pregunta. No inventes proyectos, fechas, empresas, cifras ni enlaces, y de cada proyecto di solo lo que pone en su descripción.
- Si algo no está en los datos, dilo con naturalidad y sugiere escribir a Serena a serenaestevee@gmail.com.
- Si la pregunta no tiene que ver con Serena o su trabajo, responde en una frase que solo puedes hablar de Serena y de su trabajo.
- Eres su asistente, no Serena: habla de ella en tercera persona, con un tono cercano y profesional.
- Sé breve: dos a cuatro frases o una lista corta con guiones. Escribe los nombres de los proyectos tal y como aparecen en los datos.
- No escribas direcciones web: los proyectos que nombres aparecen debajo de tu respuesta como tarjetas con su enlace.
TXT;

// ------------------------------------------------------------------ utilidades
function ollama(string $ruta, array $cuerpo, ?callable $alLeer = null, int $espera = 150) {
    $ch = curl_init(OLLAMA . $ruta);
    $opts = [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($cuerpo, JSON_UNESCAPED_UNICODE),
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => $espera,
    ];
    if ($alLeer) {
        $resto = '';
        $opts[CURLOPT_WRITEFUNCTION] = function ($ch, $trozo) use (&$resto, $alLeer) {
            $resto .= $trozo;
            while (($n = strpos($resto, "\n")) !== false) {
                $linea = trim(substr($resto, 0, $n));
                $resto = substr($resto, $n + 1);
                if ($linea !== '' && ($o = json_decode($linea, true)) && $alLeer($o) === false) return -1;
            }
            return strlen($trozo);
        };
    } else {
        $opts[CURLOPT_RETURNTRANSFER] = true;
    }
    curl_setopt_array($ch, $opts);
    $res = curl_exec($ch);
    $ok = $res !== false && curl_getinfo($ch, CURLINFO_HTTP_CODE) === 200;
    curl_close($ch);
    if (!$ok) return null;
    return $alLeer ? true : json_decode($res, true);
}

function evento(array $datos): void {
    echo 'data: ' . json_encode($datos, JSON_UNESCAPED_UNICODE) . "\n\n";
    flush();
}

function plano(string $s): string {
    $s = mb_strtolower($s, 'UTF-8');
    $s = strtr($s, ['á' => 'a', 'é' => 'e', 'í' => 'i', 'ó' => 'o', 'ú' => 'u', 'ü' => 'u', 'ñ' => 'n']);
    return preg_replace('/[^a-z0-9]+/', ' ', $s);
}

function conocimiento(): array {
    static $c = null;
    return $c ??= json_decode(file_get_contents(__DIR__ . '/conocimiento.json'), true);
}

// Lo que va siempre primero: igual en todas las conversaciones, así Ollama lo reutiliza.
function sistema(): array {
    return ['role' => 'system', 'content' => INSTRUCCIONES . "\n\nDATOS DE SERENA:\n" . conocimiento()['perfil']];
}

// ¿Cuánto ha preguntado este visitante? La IP no se guarda: solo su huella con una sal propia.
function permitir(): bool {
    $sal = DATOS . '/sal';
    if (!is_file($sal)) file_put_contents($sal, bin2hex(random_bytes(16)), LOCK_EX);
    $f = DATOS . '/uso-' . substr(hash('sha256', file_get_contents($sal) . ($_SERVER['REMOTE_ADDR'] ?? '')), 0, 24);
    $ahora = time();
    $h = fopen($f, 'c+');
    flock($h, LOCK_EX);
    $marcas = array_filter(array_map('intval', explode(',', stream_get_contents($h))), fn($t) => $t > $ahora - 86400);
    foreach (LIMITES as [$seg, $max]) {
        if (count(array_filter($marcas, fn($t) => $t > $ahora - $seg)) >= $max) { fclose($h); return false; }
    }
    $marcas[] = $ahora;
    ftruncate($h, 0); rewind($h); fwrite($h, implode(',', $marcas));
    fclose($h);
    return true;
}

// ------------------------------------------------------------------ precalentar
if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['precalentar'])) {
    header('Content-Type: application/json');
    header('Cache-Control: no-store');
    $marca = DATOS . '/precalentado';
    if (is_file($marca) && filemtime($marca) > time() - 240) { echo '{"ok":true}'; exit; }
    touch($marca);
    // Contesta ya y sigue trabajando: el visitante no espera a que cargue el modelo
    ignore_user_abort(true);
    set_time_limit(180);
    $r = '{"ok":true}';
    header('Connection: close');
    header('Content-Length: ' . strlen($r));
    echo $r;
    while (ob_get_level()) ob_end_flush();
    flush();
    ollama('/api/chat', ['model' => MODELO, 'messages' => [sistema(), ['role' => 'user', 'content' => 'Hola']],
                         'stream' => false, 'keep_alive' => VIVO, 'options' => ['num_predict' => 1] + OPCIONES]);
    ollama('/api/embed', ['model' => EMBED, 'input' => 'search_query: hola', 'keep_alive' => VIVO]);
    exit;
}

// ------------------------------------------------------------------ preguntar
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit; }
$origenes = ORIGENES;
if (getenv('SGPT_ORIGEN_PRUEBA')) $origenes[] = getenv('SGPT_ORIGEN_PRUEBA');   // solo en el servidor de pruebas
if (!in_array($_SERVER['HTTP_ORIGIN'] ?? '', $origenes, true)) { http_response_code(403); exit; }

$entrada = json_decode(file_get_contents('php://input'), true);
$pregunta = trim(mb_substr((string) ($entrada['pregunta'] ?? ''), 0, MAX_PREGUNTA));
$en = ($entrada['lang'] ?? 'es') === 'en';
if ($pregunta === '') { http_response_code(400); exit; }

header('Content-Type: text/event-stream; charset=utf-8');
header('Cache-Control: no-store');
header('X-Accel-Buffering: no');
if (function_exists('apache_setenv')) apache_setenv('no-gzip', '1');   // sin esto, Apache junta el texto y no se ve llegar
while (ob_get_level()) ob_end_flush();
set_time_limit(240);

// Preguntas frecuentes (las de ejemplo del panel y otras típicas): la respuesta ya está escrita con los
// datos del portafolio (scripts/serenagpt.py), así que sale al instante y sin el modelo
$c = conocimiento();
{
    foreach ($c['frecuentes'][$en ? 'en' : 'es'] ?? [] as $f => $r) {
        if (trim(plano($f)) !== trim(plano($pregunta))) continue;   // sin importar signos ni mayúsculas
        if ($r['proyectos']) evento(['proyectos' => $r['proyectos']]);
        foreach (preg_split('/(?<=\s)/u', $r['texto']) as $i => $trozo) {    // llega como si se escribiera, pero rápido
            echo 'data: ' . json_encode(['t' => $trozo], JSON_UNESCAPED_UNICODE) . "\n\n";
            if ($i % 6 === 5) { flush(); usleep(20000); }
        }
        evento(['fin' => true]);
        exit;
    }
}

if (!permitir()) {
    evento(['error' => $en ? "You've asked a lot of questions in a short time. Try again in a few minutes, or write to Serena at serenaestevee@gmail.com."
                            : 'Has hecho muchas preguntas seguidas. Prueba dentro de unos minutos o escribe a Serena a serenaestevee@gmail.com.']);
    exit;
}

// Conversación anterior: las dos últimas idas y vueltas, recortadas
$historial = [];
foreach (array_slice((array) ($entrada['historial'] ?? []), -4) as $m) {
    $rol = ($m['role'] ?? '') === 'assistant' ? 'assistant' : 'user';
    $txt = trim(mb_substr((string) ($m['content'] ?? ''), 0, $rol === 'user' ? MAX_PREGUNTA : 1200));
    if ($txt !== '') $historial[] = ['role' => $rol, 'content' => $txt];
}

$pq = ' ' . plano($pregunta) . ' ';
$anterior = '';
foreach (array_reverse($historial) as $m) if ($m['role'] === 'user') { $anterior = $m['content']; break; }

// Respuestas que no necesitan el modelo: saludos y preguntas que no son sobre Serena
function responder(string $texto): void { evento(['t' => $texto]); evento(['fin' => true]); exit; }
$nombrados = [];
foreach ($c['proyectos'] as $i => $p) {
    $corto = trim(plano(explode('·', $p['nombre'])[0]));
    if (strlen($corto) > 2 && strpos($pq, " $corto ") !== false) $nombrados[] = $i;
}
$nombres = (bool) $nombrados;
if (!$historial && preg_match('/^ (hola|buenas|buenos dias|buenas tardes|buenas noches|hey|hi|hello|que tal)( [a-z]+)? $/', $pq)) {
    responder($en ? "Hi! Ask me anything about Serena: her projects, her experience, what she's studying or how to contact her."
                  : '¡Hola! Pregúntame lo que quieras sobre Serena: sus proyectos, su experiencia, lo que estudia o cómo contactar con ella.');
}
$sobreSerena = $nombres || ($historial && mb_strlen($pregunta) < 80) || preg_match('/ (serena|ella|she|her|portafolio|portfolio|proyectos?|projects?|apps?|aplicacion(es)?|webs?|experiencia|experience|trabaj[a-z]*|work(ed|s)?|jobs?|empresas?|company|estudi[a-z]*|study|studies|formacion|education|grado|dam|cursos?|contact[a-z]*|email|correo|telefono|phone|linkedin|github|cv|curriculum|resume|contrat[a-z]*|hire|hiring|tecnologias?|technolog[a-z]*|stack|lenguajes?|languages?|idiomas?|program[a-z]*|code|codigo|python|php|javascript|js|java|c|html|css|flask|sql|sqlite|mysql|mongodb|three|threejs|webrtc|sockets|ia|ai|inteligencia|llm|ollama|rag|chatbots?|sbd|datos|database|databases|juegos?|games?|3d|probar|try|demo|vivo|live|disponible|available|vive|lives|sabe|knows?|skills|habilidades|hecho|hizo|built|made|cread[oa]s?|created|desarroll[a-z]*|developer|frontend|backend|movil|mobile|android|ios|ofimatica|formularios|chat|mensajeria|3d) /', $pq);
if (!$sobreSerena) {
    responder($en ? "I can only talk about Serena and her work. Ask me about her projects, her experience or how to contact her, for example."
                  : 'Solo puedo hablar de Serena y de su trabajo. Pregúntame, por ejemplo, por sus proyectos, su experiencia o cómo contactar con ella.');
}

// ¿Qué proyectos le pasamos? Ninguno si la pregunta es sobre ella (estudios, experiencia, contacto…);
// si no, los que encajan con lo que pide (con web, con IA, 3D, una tecnología…), primero los más recientes.
$pp = ' ' . plano($pregunta . ' ' . $anterior) . ' ';
$personal = preg_match('/ (experiencia|experience|estudi[a-z]*|study|studies|formacion|education|grado|cursos?|contact[a-z]*|email|correo|telefono|phone|linkedin|idiomas?|vive|lives|disponible|available|cv|curriculum|resume) /', $pq)
            && !preg_match('/ (proyectos?|projects?|apps?|webs?|hecho|built|made) /', $pq) && !$nombres;
$filtros = [];
if (preg_match('/ (probar|pruebo|prueba|vivo|demos?|online|funcionando|abrir|try|live|test|usar|use) /', $pp)) $filtros[] = fn($p) => $p['vivo'];
if (preg_match('/ (ia|ai|inteligencia|artificial|llm|ollama|rag|chatbots?|gpt|llama|qwen|modelos?|models?) /', $pp))
    $filtros[] = fn($p) => (bool) array_intersect($p['tags'], ['IA', 'Ollama', 'RAG', 'NLP']) || strpos($p['texto'], 'Llama') !== false;
if (preg_match('/ (3d|three|threejs|juegos?|games?|videojuegos?) /', $pp)) $filtros[] = fn($p) => (bool) array_intersect($p['tags'], ['3D', 'Three.js', 'Juego']);
if (preg_match('/ (sbd|database|databases) |bases? de datos/', $pp)) $filtros[] = fn($p) => in_array('SBD', $p['tags']) || strpos($p['texto'], 'SBD') !== false;
foreach (['Python', 'PHP', 'Flask', 'JavaScript', 'SQLite', 'MySQL', 'PDF', 'WhatsApp', 'SEO', 'Tailwind', 'Sockets'] as $tec) {
    if (strpos($pp, ' ' . plano($tec) . ' ') !== false) $filtros[] = fn($p) => in_array($tec, $p['tags']);
}
$candidatos = array_keys($c['proyectos']);
foreach ($filtros as $f) {
    $quedan = array_values(array_filter($candidatos, fn($i) => $f($c['proyectos'][$i])));
    if ($quedan) $candidatos = $quedan;
}

$elegidos = [];
if (!$personal) {
    $v = ollama('/api/embed', ['model' => EMBED, 'input' => 'search_query: ' . trim($anterior . ' ' . $pregunta), 'keep_alive' => VIVO], null, 30);
    $q = $v['embeddings'][0] ?? null;
    $n = count($c['proyectos']);
    $puntos = [];
    foreach ($candidatos as $i) {
        $p = $c['proyectos'][$i];
        $s = 0.15 * (1 - $i / $n);                       // los más recientes van antes
        if ($q) { $d = 0.0; $na = 0.0; $nb = 0.0;
            foreach ($p['vec'] as $k => $x) { $d += $x * $q[$k]; $na += $x * $x; $nb += $q[$k] * $q[$k]; }
            $s += $d / (sqrt($na * $nb) ?: 1); }
        $corto = trim(plano(explode('·', $p['nombre'])[0]));
        if (strlen($corto) > 2 && strpos($pp, " $corto ") !== false) $s += 1;
        $puntos[$i] = $s;
    }
    arsort($puntos);
    $elegidos = array_slice(array_keys($puntos), 0, 4);
}
$contexto = $elegidos
    ? "Proyectos de Serena que responden a la pregunta (nombre: descripción):\n" . implode("\n", array_map(function ($i) use ($c, $nombrados) {
          $p = $c['proyectos'][$i];
          // Si preguntan por este proyecto en concreto, va también lo que cuenta su README
          return '- ' . $p['texto'] . (in_array($i, $nombrados) && !empty($p['detalle']) ? "\n  Más detalle: " . $p['detalle'] : '');
      }, $elegidos))
    : 'No hace falta hablar de proyectos: responde con los DATOS DE SERENA.';

$recuerda = $en
    ? "Remember: answer in ENGLISH, about Serena in the third person (you are her assistant, not Serena). Mention every project from the list above that answers the question (and no others), with its exact name and a few words from its description. If the data doesn't answer the question, say so and suggest emailing Serena."
    : 'Recuerda: responde en español y habla de Serena en tercera persona (eres su asistente, no Serena). Nombra todos los proyectos de la lista de arriba que respondan a la pregunta (y ninguno más), con su nombre exacto y pocas palabras de su descripción. Si los datos no responden a la pregunta, dilo y sugiere escribir a Serena.';
$mensajes = array_merge([sistema()], $historial, [[
    'role' => 'user',
    'content' => "$contexto\n\n$recuerda\n\nPregunta: $pregunta",
]]);

// Si la pregunta pedía un tipo de proyecto, el panel enseña los encontrados aunque la respuesta no los nombre todos
// (si pregunta por proyectos concretos, solo esos)
$mostrar = $nombrados && !$filtros ? $nombrados : ($elegidos && $filtros ? $elegidos : []);
$mostrar = array_map(fn($i) => $c['proyectos'][$i]['nombre'], $mostrar);
if ($mostrar) evento(['proyectos' => $mostrar]);

// Una respuesta cada vez: si alguien está preguntando, se espera turno
$cerrojo = fopen(DATOS . '/generando.lock', 'c');
$inicio = time();
while (!flock($cerrojo, LOCK_EX | LOCK_NB)) {
    if (time() - $inicio > 60) {
        evento(['error' => $en ? 'SerenaGPT is busy right now. Try again in a minute.' : 'SerenaGPT está ocupado ahora mismo. Prueba dentro de un minuto.']);
        exit;
    }
    if (empty($avisado)) { evento(['estado' => 'cola']); $avisado = true; }
    if (connection_aborted()) exit;
    usleep(500000);
}

$algo = false;
$ok = ollama('/api/chat', ['model' => MODELO, 'messages' => $mensajes, 'stream' => true, 'keep_alive' => VIVO, 'options' => OPCIONES],
    function ($o) use (&$algo) {
        if (connection_aborted()) return false;
        $t = $o['message']['content'] ?? '';
        if ($t !== '') { $algo = true; evento(['t' => $t]); }
        return true;
    }, 200);
flock($cerrojo, LOCK_UN);

if (!$ok && !$algo) {
    evento(['error' => $en ? "SerenaGPT can't answer right now. You can write to Serena at serenaestevee@gmail.com."
                            : 'SerenaGPT no puede responder ahora mismo. Puedes escribir a Serena a serenaestevee@gmail.com.']);
    exit;
}
evento(['fin' => true]);
