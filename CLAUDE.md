# CLAUDE.md — Portfolio personal (rbelmes.github.io)

## Qué es
Página de portfolio de Rama que reúne todos sus proyectos en un solo enlace para reclutadores (objetivo: empresas en España).
URL de destino: https://rbelmes.github.io/ (sitio de usuario de GitHub Pages, repo `rbelmes/rbelmes.github.io`, rama `main`, raíz).

## Cómo levantarlo
```bash
python3 -m http.server 8080      # Cloud Shell: Vista previa web → puerto 8080
```
También funciona con doble clic en `index.html` (scripts clásicos, sin módulos ni fetch).

## Arquitectura
- HTML/CSS/JS autónomo, sin librerías, sin CDN, sin fuentes externas, sin build. Rutas siempre relativas (nunca empezar por `/`).
- Una sola página bilingüe (ES/EN) con modo claro/oscuro: cabecera fija (menú + selector ES|EN + botón de tema), inicio (hero), Proyectos, Experiencia (+ Formación), Habilidades, Sobre mí, Contacto, pie. Detalle de proyecto en `<dialog>` nativo con galería.
- Contenido separado del código:
  - `js/i18n.js` → `window.I18N`: textos fijos de la interfaz (`UI.es` / `UI.en`, mismas claves), `t(key, vars)`, `tr(valor)` y el idioma actual.
  - `js/data/profile.js` → `window.PROFILE` (datos personales, `cv: { es: {label, file}, en: {...} }`), `window.SKILLS`, `window.EXPERIENCE`, `window.EDUCATION`. Datos sacados de los CV ES/EN de Rama (dic. 2026).
  - Textos traducibles en los datos: objeto `{ es, en }`; cadena simple = igual en ambos idiomas. `tr()` cae a `es` si falta `en`.
  - `js/data/projects.js` → `window.PROJECTS` (array; el orden es el de la página). Campos documentados en la cabecera del archivo.
  - `js/main.js` → renderiza todo. Solo `textContent`/atributos (nunca `innerHTML`); `safeHref()` acepta solo `https://`, `mailto:` y rutas relativas.
- Campos personales vacíos (`""`) → marcador amarillo visible `[COMPLETAR: …]`; enlaces opcionales vacíos (CV, LinkedIn, email) → se ocultan. Nunca inventar datos personales.
- Idioma: prioridad `?lang=es|en` en la URL (enlace para compartir) > elección guardada (`localStorage.lang`) > idioma del navegador (es/eu/ca/gl → español; resto → inglés). Al cambiar, se re-renderiza todo (también el diálogo abierto) y se actualiza `?lang=` con `history.replaceState`. HTML estático traducible con `data-i18n` / `data-i18n-aria`.
- Tema: script inline en `<head>` pone `data-theme` en `<html>` antes de pintar (guardado en `localStorage.theme`, si no, `prefers-color-scheme`). Colores solo por variables CSS (`:root` y `:root[data-theme="dark"]`); no usar colores fijos en componentes.
- `FILTER_MIN_PROJECTS` = 3. Con 1 proyecto la tarjeta se muestra ancha (imagen izquierda, texto derecha) vía `:has()`/`:only-child`.
- Proyecto sin `cover` → bloque bajo (16:5) con la inicial. Campo opcional `status` → insignia (p. ej. "En curso"). `cover` y `gallery[].src` aceptan `{ es, en }` (captura por idioma).
- Filtro: aparece con 3+ proyectos. Si algún proyecto tiene `areas` ({es,en}, la clave es el texto en español) filtra por áreas (BI y dashboards / Apps internas / Automatización); si no, por tags.

### Estructura
| Ruta | Contenido |
| --- | --- |
| `index.html` | Estructura y meta (SEO + Open Graph con URL absoluta `https://rbelmes.github.io/assets/og-image.jpg`) |
| `css/styles.css` | Tokens claro/oscuro, componentes, responsive (≤640 px), impresión |
| `js/i18n.js` | Textos de interfaz ES/EN y helpers de idioma |
| `js/main.js` | Render, filtros, diálogo, selector de idioma, botón de tema, iconos SVG inline |
| `js/data/*.js` | Datos editables |
| `assets/projects/<id>/` | Capturas WebP (1280 px de ancho, calidad 80) |
| `assets/og-image.jpg` | Vista previa al compartir (1200×627, = miniatura de LinkedIn del portfolio) |
| `assets/cv/` | PDFs del CV (se listan en `profile.cvFiles`) |
| `favicon.svg` | "R" sobre azul |
| `.nojekyll` | Evita el procesado Jekyll de Pages |

## Convenciones
- CACHÉ: GitHub Pages cachea CSS/JS ~10 min. Cada entrega que cambie CSS/JS sube el `?v=` de TODOS los `<link>`/`<script>` de `index.html` (actual: `?v=2.7`). Sin esto, el HTML nuevo se mezcla con JS viejo y los botones no responden (pasó en v2).
- Interfaz ES/EN. Código, identificadores y comentarios en inglés (igual que Hive). Todo texto nuevo debe existir en los dos idiomas.
- Paleta clara: blanco/gris + azul pizarra `#3b64c4`. Oscura: `#12161f` + azul `#82a6f7` con texto oscuro sobre el acento. Todos los pares texto/fondo ≥ 5:1 (AA).
- Tipografía del sistema (`system-ui`).
- Añadir un proyecto: copiar un bloque en `projects.js`, imágenes en `assets/projects/<id>/` en WebP ~1280 px.
- Seguridad: el repo es público; nada de claves, tokens ni datos privados (DNI, dirección, teléfono) en ningún archivo.

## Decisiones
- 2026-12-07: sitio de usuario en GitHub Pages (no Firebase Hosting) para tener la URL corta `rbelmes.github.io` junto a Hive. El login por dispositivo de `gh` falló en Cloud Shell: Rama creó el repo en la web y sube con token pedido por `read -s` desde `~/portfolio-repo` (ver guia-github.md). Nunca pedir el token en el chat.
- Scripts clásicos con `defer` en vez de ES Modules: funciona también abierto como archivo.
- Capturas de Hive recortadas/convertidas desde `hive/docs/screenshots/` del ZIP final (datos ficticios de Zubiko Consulting).

## Estado
- 2026-12-16: proyectos Valtria Capital, Hive Gestión, Hive y Treasury (en curso). Publicado hasta v2.6; v2.7 pendiente de subir.
- v2 (2026-12-07): publicado en https://rbelmes.github.io/ (v1); v2 añade ES/EN y modo oscuro.
- v1 (2026-12-07): sitio completo con datos de los CV de Rama. Proyectos: Hive (demo + código) y Treasury & Receivables Dashboard (en curso, solo código).
- Datos públicos (decidido por Rama 2026-12-07): email, LinkedIn y GitHub. Teléfono NO.
- CVs descargables en `assets/cv/` (ES y EN), versión sin teléfono generada con `cv-fuente/build_cv.py` (HTML → PDF con Chromium, fuente Carlito, 1 página A4). Las versiones con teléfono (`PRIVADO-*`) están en /mnt/project-files/portfolio/cv-privado/ y NO se suben.
- Auditoría v2: ES/EN sin textos sin traducir, CV cambia con el idioma, idioma y tema persisten tras recargar, `?lang=` manda, navegador en-GB + sistema oscuro abre en inglés y oscuro, sin scroll horizontal a 390 px, contraste AA en ambos temas, sin errores de consola.
- Auditoría v1 (Playwright, 1366 px y 390 px): sin errores de consola; sin scroll horizontal a 390 px; foco vuelve al botón al cerrar el diálogo (Esc o fondo); filtro y contacto probados con 3 proyectos y perfil completo; `javascript:` en enlaces bloqueado; HTML en el nombre se muestra como texto.

## Pendientes
- Treasury & Receivables Dashboard (repo público, confirmado): añadir captura y demo cuando exista.
- Opcional: capturas en inglés de Hive, dominio propio, nuevos proyectos.
- Si cambia el titular: actualizar también `meta.title` en `js/i18n.js` y `<title>`, `description` y `og:*` en `index.html` (la vista previa al compartir es siempre en español).

## Changelog
- v2.6 · 2026-12-13 · Proyecto Valtria Capital (primero; capturas ES/EN en assets/projects/valtria/), filtro por áreas, resumen y meta description alineados con la descripción de LinkedIn de Rama, ECharts en habilidades. CV: Valtria en Proyectos (descripciones de 1 línea para seguir en 1 página; márgenes 27/14 pt). Assets `?v=2.6`.
- v2.7 · 2026-12-16 · Proyecto Hive Gestión (segundo; capturas ES/EN tomadas de la demo en assets/projects/hive-gestion/; áreas Apps internas + BI y dashboards). CV: Hive Gestión en Proyectos; para seguir en 1 página, interlineado 12,3 pt, márgenes 21/12 pt y títulos más juntos. Assets `?v=2.7`.
- v2.5 · 2026-12-07 · CV: el enlace al portfolio solo en la cabecera (quitado del título de Proyectos por estar repetido).
- v2.4 · 2026-12-07 · CVs rehechos desde HTML (mismo estilo) con sección Proyectos nueva: enlace al portfolio, Hive (demo) y Treasury (en curso). Fuente fuera del repo: /mnt/project-files/portfolio/cv-fuente/ (`python3 build_cv.py <out> photo.png "<teléfono>"` + `node print.mjs <out>`); genera versión web (sin teléfono) y PRIVADO (con teléfono, nunca al repo).
- v2.3 · 2026-12-07 · LinkedIn nuevo (https://www.linkedin.com/in/rbelmes/) en la web y en los dos CV (regenerados desde los originales con `/mnt/project-files/portfolio/scripts/cv-sin-telefono.py` (PyMuPDF, fuera del repo): línea de contacto sin teléfono). Assets `?v=2.3`.
- v2.2 · 2026-12-07 · Nueva og-image (miniatura del portfolio 1200×627) y og:image:width/height/alt/locale. Miniaturas LinkedIn (portfolio y Hive) en /mnt/project-files/portfolio/miniaturas/ (fuente HTML incluida).
- v2.1 · 2026-12-07 · Versionado de assets (`?v=2.1`) para evitar mezcla con JS/CSS en caché.
- v2 · 2026-12-07 · Selector ES/EN (textos del Resume en inglés, CV según idioma, `?lang=`) y modo oscuro con botón (recuerda la elección).
- v1 · 2026-12-07 · Primera versión con datos de los CV, 2 proyectos y CVs ES/EN sin teléfono.
