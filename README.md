# Portfolio

Página personal que reúne mis proyectos de portfolio en un solo enlace: **https://rbelmes.github.io/**

Sitio estático hecho a mano con HTML, CSS y JavaScript, sin librerías ni paso de compilación, publicado con GitHub Pages.

## Proyectos

| Proyecto | Qué es | Demo | Código |
| --- | --- | --- | --- |
| Hive | Plataforma de gestión de personas (RRHH) con datos ficticios | [Demo](https://rbelmes.github.io/hiveportfolio/) | [Repo](https://github.com/rbelmes/hiveportfolio) |

## Probarlo en local

```bash
python3 -m http.server 8080
```

Abre http://localhost:8080 (en Cloud Shell: Vista previa web → puerto 8080). También funciona abriendo `index.html` con doble clic.

## Editar contenido

- Datos personales y habilidades: `js/data/profile.js`
- Proyectos: `js/data/projects.js` (copiar un bloque para añadir uno; imágenes en `assets/projects/<id>/`)
