# Avatar 3D y motor del avatar · Criterios de evaluación

**Alumna:** Serena Sania Esteve · DAM (TAME Formación)
**Resultado de aprendizaje:** aplica tecnologías de desarrollo para dispositivos móviles evaluando sus características y capacidades.
**Proyecto:** avatar 2.5D integrado en mi portafolio — [serenaesteve.com](https://serenaesteve.com)

---

## a) Limitaciones de ejecutar aplicaciones en dispositivos móviles

Al desarrollar el avatar 3D de mi portafolio tuve en cuenta estas limitaciones:

- **GPU poco potente:** un modelo 3D completo (unos 55.000 triángulos) iba lento. Lo sustituí por una ilustración 2.5D: **2 triángulos y un único shader**.
- **Pantallas de alta densidad:** renderizar a la densidad real del móvil (hasta 3×) multiplica por 9 los píxeles. Limité la resolución interna según el dispositivo.
- **Batería:** el bucle de animación **se pausa** cuando el avatar sale de pantalla (`IntersectionObserver`) o la app pasa a segundo plano (`visibilitychange`). En móviles de gama baja va a 30 FPS en lugar de 60.
- **Memoria y red:** quité la librería Three.js (600 KB) y escribí mi propio motor WebGL (`mini-gl.js`, unos 7 KB). Las imágenes van en WebP y se cargan de forma asíncrona.
- **Pérdida del contexto WebGL** (frecuente en móviles): si ocurre, se muestra la ilustración estática.
- **Sin ratón:** en táctil el avatar sigue el dedo y, con permiso del usuario (obligatorio en iOS), la inclinación del móvil (giroscopio).
- **Pantalla pequeña:** diseño adaptable, botones de al menos 44 px y campos con texto de 16 px, para evitar el zoom automático de iOS.
- **Accesibilidad:** respeto `prefers-reduced-motion` y `prefers-reduced-transparency`.

## b) Tecnologías de desarrollo para móviles

| Enfoque | Ejemplos | Ventajas / inconvenientes |
|---|---|---|
| Nativo | Kotlin/Java (Android), Swift (iOS) | Máximo rendimiento; dos bases de código |
| Multiplataforma | Flutter, React Native, .NET MAUI | Un solo código; capa intermedia |
| Híbrida | Capacitor, Cordova | Web empaquetada como app; depende del WebView |
| Web / PWA | HTML, CSS, JS, WebGL, Service Workers | Sin instalar ni tienda; menos acceso al hardware |
| Motores 3D | Unity, Godot, Three.js | Potentes; builds pesadas para la web |

Elegí **web + WebGL + PWA**: el avatar vive en mi portafolio, funciona en cualquier móvil y además **se puede instalar como app** y usar sin conexión (manifiesto + *service worker*).

## c) Entornos de trabajo

- **Visual Studio Code** como editor, conectado por SSH a mi servidor.
- **Servidor local** con `python3 -m http.server` para probar, y **Apache** con HTTPS (certificado de Let's Encrypt) para publicar en serenaesteve.com.
- **Chrome DevTools:**
  - modo dispositivo para emular móviles;
  - pestaña *Sensors* para simular el giroscopio;
  - pestaña *Application* para el manifiesto y el *service worker*;
  - pestaña *Network* en *Offline* para probar sin conexión.
- **Scripts propios:** `build.py` para preparar la versión publicable y la versión en inglés, y `publicar.sh` para subirla con copia de seguridad.
- **Python** (Pillow, NumPy, SciPy y un modelo de IA, Depth Anything) para generar el recorte y el mapa de profundidad de la ilustración.

## d) Configuraciones que clasifican los dispositivos

La clase `DeviceProfile` lee las características del dispositivo:

| Característica | API | Uso |
|---|---|---|
| Tipo de puntero | `matchMedia('(pointer: coarse)')` | Táctil o ratón |
| Ancho de pantalla | `screen.width` | Móvil, tablet o escritorio |
| Densidad | `devicePixelRatio` | Limitar la resolución |
| Núcleos / memoria | `hardwareConcurrency`, `deviceMemory` | Detectar gama baja |
| Red | `navigator.connection` (`saveData`, 2G) | Ahorro de datos |
| WebGL | `getContext('webgl')` | Si no hay, modo estático |
| Sensores | `DeviceOrientationEvent` | Giroscopio |

## e) Perfiles dispositivo-aplicación

| Perfil | Cuándo | Resolución máx. | FPS | Efectos |
|---|---|---|---|---|
| alto | Escritorio | 2× | 60 | Todos |
| medio | Tablet / móvil moderno | 1,75× | 60 | Todos |
| bajo | ≤ 2 GB RAM, ahorro de datos, 2G | 1,25× | 30 | Menos paralaje, cristal opaco |
| estático | Sin WebGL | — | — | Imagen fija |

El perfil también se aplica a toda la página (`<html data-perfil="…">`): en gama baja se desactiva el desenfoque del cristal, que es muy costoso en móviles.

Además, el **manifiesto de la PWA** define cómo se integra la app en cada sistema: icono adaptable en Android, `apple-touch-icon` en iOS, pantalla completa y colores.

## f) Estructura de la aplicación y clases

| Clase | Responsabilidad |
|---|---|
| `AvatarEngine` | Motor y ciclo de vida: arrancar, bucle de render, pausar/reanudar, liberar memoria (equivalente a una `Activity` de Android) |
| `DeviceProfile` | Detecta el dispositivo y elige el perfil |
| `MiniGL` | WebGL mínimo: compila shaders, sube texturas y calcula matrices |
| `AvatarModel` | Carga las texturas y dibuja el plano con el shader (paralaje, ojos, parpadeo, mano) |
| `AvatarAnimator` | Mirada, parpadeo, respiración y saludo |
| `InputTracker` | Unifica ratón, táctil y giroscopio (como el `SensorManager` de Android) |
| `AvatarBehaviors` | Cuándo saluda y qué dice (saludo según la hora, frases) |

## g) Modificaciones sobre una aplicación existente

Partí de mi portafolio anterior y lo modifiqué así:

- **Avatar 3D en la portada:** 8 versiones hasta llegar a la final (modelo 3D procedural → ilustración 2.5D con Three.js → motor WebGL propio).
- **Errores del original corregidos:** código duplicado, un script roto, enlaces de email que no funcionaban y una imagen incrustada en el HTML.
- **Nuevas funciones:**
  - versión en inglés (`/en/`) y modo oscuro;
  - filtros de proyectos;
  - convertirla en app instalable (PWA) que funciona sin conexión;
  - SEO (sitemap, datos estructurados, vista previa al compartir);
  - rediseño visual con efecto cristal.

## h) Pruebas con emuladores

- **Chrome DevTools en modo dispositivo** (iPhone SE, iPhone 13, Pixel 7 y tablet): comprobé el diseño, el perfil detectado (panel `?debug=1`), los FPS y que no hubiera desbordamientos de 320 a 1440 px.
- **Pruebas automáticas con Playwright** emulando esos dispositivos, en modo claro y oscuro, en español e inglés. Detectaron y ayudaron a corregir 12 errores, como que la página se desplazaba de lado en el móvil o el zoom de iOS.
- **Sin conexión:** con la red cortada, la app carga desde el *service worker*.
- **Giroscopio:** simulado desde la pestaña *Sensors* de DevTools.
- **Rendimiento:** unos 34 FPS en un Pixel 7 emulado sin GPU; 30 FPS estables en el perfil bajo.
