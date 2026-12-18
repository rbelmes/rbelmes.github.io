# Portfolio

Página personal que reúne mis proyectos de portfolio en un solo enlace: **https://rbelmes.github.io/** (español e inglés, modo claro y oscuro).

Sitio estático hecho a mano con HTML, CSS y JavaScript, sin librerías ni paso de compilación, publicado con GitHub Pages.

## Proyectos

| Proyecto | Qué es | Demo | Código |
| --- | --- | --- | --- |
| Valtria Capital | Tablero gerencial para una gestora de inversiones (Apps Script + ECharts) con datos ficticios | [Demo](https://rbelmes.github.io/valtria-dashboard/) | [Repo](https://github.com/rbelmes/valtria-dashboard) |
| Hive Gestión | Plataforma de gestión para pymes (ventas, stock, finanzas) con consola SQL en SQLite dentro del navegador | [Demo](https://rbelmes.github.io/hive-gestion/) | [Repo](https://github.com/rbelmes/hive-gestion) |
| Hive | Plataforma de gestión de personas (RRHH) con datos ficticios | [Demo](https://rbelmes.github.io/hiveportfolio/) | [Repo](https://github.com/rbelmes/hiveportfolio) |
| Treasury & Receivables Dashboard (en curso) | BI de tesorería y cobros con SQL y Power BI | — | [Repo](https://github.com/rbelmes/treasury-receivables-dashboard) |

## Probarlo en local

```bash
python3 -m http.server 8080
```

Abre http://localhost:8080 (en Cloud Shell: Vista previa web → puerto 8080). También funciona abriendo `index.html` con doble clic.

## Editar contenido

- Datos personales y habilidades: `js/data/profile.js`
- Proyectos: `js/data/projects.js` (copiar un bloque para añadir uno; imágenes en `assets/projects/<id>/`)
