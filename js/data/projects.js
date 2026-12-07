// Portfolio projects. To add one: copy a whole { ... } block, change its fields and put the
// images in assets/projects/<id>/. Projects are shown in this order (first = most important).
//
// Fields:
//   id          unique, lowercase, no spaces (also the image folder name)
//   title       project name
//   tagline     one line, what it is
//   description 2-3 sentences for the card
//   problem     (optional) the problem it solves, shown in the detail view
//   highlights  bullet points for the detail view
//   tags        technologies (they also feed the filter, shown once there are 3+ projects)
//   cover       card image (16:10 or similar), alt text in coverAlt
//   gallery     (optional) [{ src, alt }] screenshots for the detail view
//   links       { demo, code } full URLs; leave "" to hide a button
//   note        (optional) small print, e.g. "Datos ficticios"
//   status      (optional) badge next to the title, e.g. "En curso"
window.PROJECTS = [
  {
    id: "hive",
    title: "Hive",
    tagline: "Plataforma de gestión de personas (RRHH)",
    description:
      "Asistencia y fichaje, vacaciones y permisos, documentos y distribución de oficina para una empresa " +
      "ficticia de 50 personas. Cuatro perfiles con permisos distintos, interfaz en español e inglés e informes PDF.",
    problem:
      "Versión de portfolio, con marca propia y datos ficticios, de la app interna de autogestión de RRHH que desarrollé. " +
      "Centraliza en una sola web lo que en muchas empresas se lleva con hojas de cálculo y correos: " +
      "quién viene a la oficina, quién está de vacaciones, cuántos días le quedan a cada persona y qué hay que aprobar.",
    highlights: [
      "4 perfiles (Empleado, Gerente, Contabilidad, Administrador), cada uno con su inicio y sus permisos.",
      "Fichaje de oficina o remoto, indicadores de asistencia y gráfico semanal con Chart.js.",
      "Vacaciones y permisos según el Estatuto de los Trabajadores: saldos, medios días, arrastre y aprobación por departamento.",
      "Distribución de oficina con aforo por día y calendario de ausencias del equipo.",
      "Informe mensual en PDF generado en el navegador (jsPDF), en el idioma activo.",
      "Interfaz bilingüe ES/EN, responsive y sin paso de compilación; pruebas de reglas de negocio con Node.",
    ],
    tags: ["JavaScript", "HTML", "CSS", "Chart.js", "jsPDF", "i18n"],
    cover: "assets/projects/hive/cover.webp",
    coverAlt: "Inicio del perfil Gerente en Hive: solicitudes por aprobar, asistencia del mes y equipo hoy",
    gallery: [
      { src: "assets/projects/hive/login.webp", alt: "Pantalla de entrada con los cuatro perfiles de la demo" },
      { src: "assets/projects/hive/equipo.webp", alt: "Asistencia del equipo con indicadores y gráfico semanal" },
      { src: "assets/projects/hive/permisos.webp", alt: "Solicitudes pendientes con el saldo que quedará" },
      { src: "assets/projects/hive/calendario.webp", alt: "Calendario de ausencias del equipo" },
      { src: "assets/projects/hive/distribucion.webp", alt: "Distribución de oficina con puestos ocupados por día" },
      { src: "assets/projects/hive/informe.webp", alt: "Primera página del informe mensual en PDF" },
      { src: "assets/projects/hive/movil.webp", alt: "Asistencia del equipo en un móvil" },
    ],
    links: {
      demo: "https://rbelmes.github.io/hiveportfolio/",
      code: "https://github.com/rbelmes/hiveportfolio",
    },
    note: "Proyecto de portfolio con datos ficticios. Pulsa Entrar y elige un perfil: no hace falta contraseña.",
  },
  {
    id: "treasury-receivables",
    title: "Treasury & Receivables Dashboard",
    status: "En curso",
    tagline: "BI de tesorería y cobros de punta a punta",
    description:
      "Caso de BI completo para una empresa de pagos LATAM ficticia, con datos sintéticos: vistas SQL en SQLite " +
      "para limpiar los datos y un modelo estrella en Power BI con medidas DAX.",
    problem:
      "Responde a las preguntas diarias de un equipo de tesorería: cuánto nos deben y desde cuándo, " +
      "cuánto tardan en pagarnos los clientes y cómo evoluciona la caja día a día.",
    highlights: [
      "Vistas SQL en SQLite para la limpieza y preparación de los datos.",
      "Antigüedad de facturas (aging), DSO y flujo de caja diario.",
      "Modelo estrella en Power BI con medidas DAX.",
    ],
    tags: ["Power BI", "DAX", "SQL", "SQLite"],
    cover: "",
    coverAlt: "",
    links: {
      demo: "",
      code: "https://github.com/rbelmes/treasury-receivables-dashboard",
    },
    note: "Proyecto en desarrollo con datos sintéticos.",
  },
];
