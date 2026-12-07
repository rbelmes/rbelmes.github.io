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
- Una sola página: cabecera fija, inicio (hero), Proyectos, Experiencia (+ Formación), Habilidades, Sobre mí, Contacto, pie. Detalle de proyecto en `<dialog>` nativo con galería.
- Contenido separado del código:
  - `js/data/profile.js` → `window.PROFILE` (datos personales, `cvFiles: [{label, file}]`), `window.SKILLS`, `window.EXPERIENCE`, `window.EDUCATION`. Datos sacados de los CV ES/EN de Rama (dic. 2026).
  - `js/data/projects.js` → `window.PROJECTS` (array; el orden es el de la página). Campos documentados en la cabecera del archivo.
  - `js/main.js` → renderiza todo. Solo `textContent`/atributos (nunca `innerHTML`); `safeHref()` acepta solo `https://`, `mailto:` y rutas relativas.
- Campos personales vacíos (`""`) → marcador amarillo visible `[COMPLETAR: …]`; enlaces opcionales vacíos (CV, LinkedIn, email) → se ocultan. Nunca inventar datos personales.
- Filtro por tecnología: aparece solo con 3+ proyectos (`FILTER_MIN_PROJECTS`). Con 1 proyecto la tarjeta se muestra ancha (imagen izquierda, texto derecha) vía `:has()`/`:only-child`.
- Proyecto sin `cover` → bloque con la inicial. Campo opcional `status` → insignia (p. ej. "En curso").

### Estructura
| Ruta | Contenido |
| --- | --- |
| `index.html` | Estructura y meta (SEO + Open Graph con URL absoluta `https://rbelmes.github.io/assets/og-image.jpg`) |
| `css/styles.css` | Tokens (`:root`), componentes, responsive (≤640 px), impresión |
| `js/main.js` | Render, filtros, diálogo, iconos SVG inline |
| `js/data/*.js` | Datos editables |
| `assets/projects/<id>/` | Capturas WebP (1280 px de ancho, calidad 80) |
| `assets/og-image.jpg` | Vista previa al compartir (1200×630) |
| `assets/cv/` | PDFs del CV (se listan en `profile.cvFiles`) |
| `favicon.svg` | "R" sobre azul |
| `.nojekyll` | Evita el procesado Jekyll de Pages |

## Convenciones
- Interfaz en español (es-ES). Código, identificadores y comentarios en inglés (igual que Hive).
- Paleta: blanco/gris claro + acento azul pizarra `#3b64c4` (familia del `#5B8DEF` de Hive, oscurecido para contraste AA sobre blanco).
- Tipografía del sistema (`system-ui`).
- Añadir un proyecto: copiar un bloque en `projects.js`, imágenes en `assets/projects/<id>/` en WebP ~1280 px.
- Seguridad: el repo es público; nada de claves, tokens ni datos privados (DNI, dirección, teléfono) en ningún archivo.

## Decisiones
- 2026-12-07: sitio de usuario en GitHub Pages (no Firebase Hosting) para tener la URL corta `rbelmes.github.io` junto a Hive. Subida con `gh auth login` (login web) en vez de tokens.
- Scripts clásicos con `defer` en vez de ES Modules: funciona también abierto como archivo.
- Capturas de Hive recortadas/convertidas desde `hive/docs/screenshots/` del ZIP final (datos ficticios de Zubiko Consulting).

## Estado
- v1 (2026-12-07): sitio completo con datos de los CV de Rama. Proyectos: Hive (demo + código) y Treasury & Receivables Dashboard (en curso, solo código).
- Datos públicos (decidido por Rama 2026-12-07): email, LinkedIn y GitHub. Teléfono NO.
- CVs descargables en `assets/cv/` (ES y EN): copias de los PDF de Rama con la línea de contacto reescrita sin teléfono y con el enlace al portfolio (PyMuPDF: redacción real + texto en Carlito, enlaces rehechos). Si Rama exporta un CV nuevo, repetir el proceso o exportarlo ya sin teléfono.
- Auditoría v1 (Playwright, 1366 px y 390 px): sin errores de consola; sin scroll horizontal a 390 px; foco vuelve al botón al cerrar el diálogo (Esc o fondo); filtro y contacto probados con 3 proyectos y perfil completo; `javascript:` en enlaces bloqueado; HTML en el nombre se muestra como texto.

## Pendientes
- Treasury & Receivables Dashboard (repo público, confirmado): añadir captura y demo cuando exista.
- Opcional: versión en inglés, dominio propio, nuevos proyectos.
- Si cambia el titular: actualizar también `<title>`, `description` y `og:*` en `index.html`.

## Changelog
- v1 · 2026-12-07 · Primera versión con datos de los CV, 2 proyectos y CVs ES/EN sin teléfono.
