// Portfolio projects. To add one: copy a whole { ... } block, change its fields and put the
// images in assets/projects/<id>/. Projects are shown in this order (first = most important).
// Translatable texts are { es: "...", en: "..." }; plain strings are the same in both languages.
//
// Fields:
//   id          unique, lowercase, no spaces (also the image folder name)
//   title       project name
//   status      (optional) badge next to the title, e.g. { es: "En curso", en: "In progress" }
//   tagline     one line, what it is
//   description 2-3 sentences for the card
//   problem     (optional) the problem it solves, shown in the detail view
//   highlights  bullet points for the detail view
//   tags        technologies (they also feed the filter, shown once there are 3+ projects)
//   cover       card image (16:10 or similar), alt text in coverAlt; "" shows the initial
//   gallery     (optional) [{ src, alt }] screenshots for the detail view
//   links       { demo, code } full URLs; leave "" to hide a button
//   note        (optional) small print, e.g. "Datos ficticios"
window.PROJECTS = [
  {
    id: "hive",
    title: "Hive",
    tagline: { es: "Plataforma de gestión de personas (RRHH)", en: "People-management (HR) platform" },
    description: {
      es:
        "Asistencia y fichaje, vacaciones y permisos, documentos y distribución de oficina para una empresa " +
        "ficticia de 50 personas. Cuatro perfiles con permisos distintos, interfaz en español e inglés e informes PDF.",
      en:
        "Attendance and clock-ins, leave and time off, documents and office seating for a fictitious " +
        "50-person company. Four roles with different permissions, a Spanish/English interface and PDF reports.",
    },
    problem: {
      es:
        "Versión de portfolio, con marca propia y datos ficticios, de la app interna de autogestión de RRHH que desarrollé. " +
        "Centraliza en una sola web lo que en muchas empresas se lleva con hojas de cálculo y correos: " +
        "quién viene a la oficina, quién está de vacaciones, cuántos días le quedan a cada persona y qué hay que aprobar.",
      en:
        "A portfolio version, with its own brand and fictitious data, of the internal HR self-service app I built. " +
        "It brings into one web app what many companies still handle with spreadsheets and emails: " +
        "who is coming to the office, who is on leave, how many days each person has left and what needs approval.",
    },
    highlights: [
      {
        es: "4 perfiles (Empleado, Gerente, Contabilidad, Administrador), cada uno con su inicio y sus permisos.",
        en: "4 roles (Employee, Manager, Accounting, Admin), each with its own home page and permissions.",
      },
      {
        es: "Fichaje de oficina o remoto, indicadores de asistencia y gráfico semanal con Chart.js.",
        en: "Office or remote clock-ins, attendance KPIs and a weekly chart with Chart.js.",
      },
      {
        es: "Vacaciones y permisos según el Estatuto de los Trabajadores: saldos, medios días, arrastre y aprobación por departamento.",
        en: "Leave rules based on Spanish labour law: balances, half days, carry-over and approval by department.",
      },
      {
        es: "Distribución de oficina con aforo por día y calendario de ausencias del equipo.",
        en: "Office seating with daily capacity, and a team absence calendar.",
      },
      {
        es: "Informe mensual en PDF generado en el navegador (jsPDF), en el idioma activo.",
        en: "Monthly PDF report generated in the browser (jsPDF), in the active language.",
      },
      {
        es: "Interfaz bilingüe ES/EN, responsive y sin paso de compilación; pruebas de reglas de negocio con Node.",
        en: "Bilingual ES/EN, responsive, no build step; business-rule tests with Node.",
      },
    ],
    tags: ["JavaScript", "HTML", "CSS", "Chart.js", "jsPDF", "i18n"],
    cover: "assets/projects/hive/cover.webp",
    coverAlt: {
      es: "Inicio del perfil Gerente en Hive: solicitudes por aprobar, asistencia del mes y equipo hoy",
      en: "Hive manager home: requests to approve, monthly attendance and the team today",
    },
    gallery: [
      { src: "assets/projects/hive/login.webp", alt: { es: "Pantalla de entrada con los cuatro perfiles de la demo", en: "Login screen with the four demo roles" } },
      { src: "assets/projects/hive/equipo.webp", alt: { es: "Asistencia del equipo con indicadores y gráfico semanal", en: "Team attendance with KPIs and weekly chart" } },
      { src: "assets/projects/hive/permisos.webp", alt: { es: "Solicitudes pendientes con el saldo que quedará", en: "Pending requests with the remaining balance" } },
      { src: "assets/projects/hive/calendario.webp", alt: { es: "Calendario de ausencias del equipo", en: "Team absence calendar" } },
      { src: "assets/projects/hive/distribucion.webp", alt: { es: "Distribución de oficina con puestos ocupados por día", en: "Office seating with occupied desks per day" } },
      { src: "assets/projects/hive/informe.webp", alt: { es: "Primera página del informe mensual en PDF", en: "First page of the monthly PDF report" } },
      { src: "assets/projects/hive/movil.webp", alt: { es: "Asistencia del equipo en un móvil", en: "Team attendance on a phone" } },
    ],
    links: {
      demo: "https://rbelmes.github.io/hiveportfolio/",
      code: "https://github.com/rbelmes/hiveportfolio",
    },
    note: {
      es: "Proyecto de portfolio con datos ficticios. Pulsa Entrar y elige un perfil: no hace falta contraseña.",
      en: "Portfolio project with fictitious data. Click Entrar (Enter) and pick a role: no password needed. The demo has an ES/EN switch.",
    },
  },
  {
    id: "treasury-receivables",
    title: "Treasury & Receivables Dashboard",
    status: { es: "En curso", en: "In progress" },
    tagline: { es: "BI de tesorería y cobros de punta a punta", en: "End-to-end treasury and receivables BI" },
    description: {
      es:
        "Caso de BI completo para una empresa de pagos LATAM ficticia, con datos sintéticos: vistas SQL en SQLite " +
        "para limpiar los datos y un modelo estrella en Power BI con medidas DAX.",
      en:
        "End-to-end BI case for a fictitious LATAM payments company, built on synthetic data: SQL views in SQLite " +
        "for data cleaning, feeding a Power BI star schema with DAX measures.",
    },
    problem: {
      es:
        "Responde a las preguntas diarias de un equipo de tesorería: cuánto nos deben y desde cuándo, " +
        "cuánto tardan en pagarnos los clientes y cómo evoluciona la caja día a día.",
      en:
        "Answers a treasury team's daily questions: how much we are owed and since when, " +
        "how long customers take to pay, and how cash evolves day by day.",
    },
    highlights: [
      { es: "Vistas SQL en SQLite para la limpieza y preparación de los datos.", en: "SQL views in SQLite for data cleaning and preparation." },
      { es: "Antigüedad de facturas (aging), DSO y flujo de caja diario.", en: "Invoice aging, DSO and daily cash flow." },
      { es: "Modelo estrella en Power BI con medidas DAX.", en: "Power BI star schema with DAX measures." },
    ],
    tags: ["Power BI", "DAX", "SQL", "SQLite"],
    cover: "",
    coverAlt: "",
    links: {
      demo: "",
      code: "https://github.com/rbelmes/treasury-receivables-dashboard",
    },
    note: { es: "Proyecto en desarrollo con datos sintéticos.", en: "Work in progress, built on synthetic data." },
  },
];
