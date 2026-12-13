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
//   areas       (optional) kind of work, e.g. [{ es: "BI y dashboards", en: "BI & dashboards" }]. When any project
//               has areas, the filter (shown once there are 3+ projects) uses areas; otherwise it uses tags.
//               Write each area exactly the same in every project (the Spanish text is the key).
//   tags        technologies shown on the card
//   cover       card image (16:10 or similar), alt text in coverAlt; "" shows the initial.
//               Can also be { es, en } to show a screenshot in each language.
//   gallery     (optional) [{ src, alt }] screenshots for the detail view (src can be { es, en } too)
//   links       { demo, code } full URLs; leave "" to hide a button
//   note        (optional) small print, e.g. "Datos ficticios"
window.PROJECTS = [
  {
    id: "valtria",
    title: "Valtria Capital",
    tagline: { es: "Tablero gerencial para una gestora de inversiones", en: "Management dashboard for an investment firm" },
    description: {
      es:
        "Sustituye un reporte mensual en PDF por un tablero navegable: comisiones, productores, cuentas, AUM, ROA, " +
        "activos y resultados en 11 solapas, con recomendaciones automáticas. Google Apps Script, ECharts y datos ficticios.",
      en:
        "Replaces a static monthly PDF report with an interactive dashboard: commissions, advisors, accounts, AUM, ROA, " +
        "assets and P&L across 11 tabs, plus automated recommendations. Google Apps Script, ECharts and fictitious data.",
    },
    problem: {
      es:
        "La gerencia recibía cada mes un PDF estático y tenía que pedir aparte cualquier dato extra. Ahora consulta un tablero " +
        "que lee una hoja de Google cargada por partes: se actualiza solo, sin reexportar, y señala qué mirar y qué hacer.",
      en:
        "Management used to get a static PDF every month and had to ask separately for anything else. Now they use a dashboard " +
        "that reads a Google Sheet loaded month by month: it updates by itself, with no re-exporting, and flags what to look at and what to do.",
    },
    highlights: [
      {
        es: "11 solapas: comisiones y su comparación, productores, cuentas, AUM, ROA y su comparación, activos, resultado mensual, detalle YTD y recomendaciones.",
        en: "11 tabs: commissions and comparison, advisors, accounts, AUM, ROA and comparison, assets, monthly P&L, YTD detail and recommendations.",
      },
      {
        es: "Recomendaciones automáticas con reglas propias: semáforo de 8 KPI, alertas con acción sugerida, rendimiento por productor, concentración del AUM y oportunidades.",
        en: "Rule-based recommendations: an 8-KPI traffic light, alerts with a suggested action, advisor performance, AUM concentration and opportunities.",
      },
      {
        es: "Reglas de negocio reales de una gestora (ROA bruta y neta, períodos comisionados, costes de bancos) verificadas a mano en Python contra los datos.",
        en: "Real investment-firm business rules (gross and net ROA, commission periods, bank costs), checked by hand in Python against the raw data.",
      },
      {
        es: "Rápido: caché y precálculo programado; cambiar de solapa es instantáneo. Control de calidad de datos para detectar errores de carga.",
        en: "Fast: caching and scheduled pre-computation make switching tabs instant. A data-quality page catches loading errors.",
      },
      {
        es: "Reporte PDF de 12 páginas, impresión por pantalla y selector ES/EN con números y fechas en cada formato.",
        en: "12-page PDF report, per-page printing and an ES/EN switch with numbers and dates in each format.",
      },
      {
        es: "La demo en GitHub Pages ejecuta el mismo backend de Apps Script con un simulador, sin duplicar reglas.",
        en: "The GitHub Pages demo runs the same Apps Script backend through a small simulator, with no duplicated rules.",
      },
    ],
    areas: [{ es: "BI y dashboards", en: "BI & dashboards" }, { es: "Apps internas", en: "Internal apps" }, { es: "Automatización", en: "Automation" }],
    tags: ["Google Apps Script", "JavaScript", "ECharts", "Python", "i18n"],
    cover: { es: "assets/projects/valtria/recomendaciones.webp", en: "assets/projects/valtria/recomendaciones-en.webp" },
    coverAlt: {
      es: "Solapa Recomendaciones de Valtria: semáforo de KPI, alertas, rendimiento de productores y oportunidades",
      en: "Valtria Recommendations tab: KPI traffic light, alerts, advisor performance and opportunities",
    },
    gallery: [
      {
        src: { es: "assets/projects/valtria/portada.webp", en: "assets/projects/valtria/portada-en.webp" },
        alt: { es: "Portada de entrada con video y botón Entrar", en: "Landing screen with video and Enter button" },
      },
      {
        src: { es: "assets/projects/valtria/recomendaciones.webp", en: "assets/projects/valtria/recomendaciones-en.webp" },
        alt: { es: "Recomendaciones: semáforo de 8 KPI, alertas y oportunidades", en: "Recommendations: 8-KPI traffic light, alerts and opportunities" },
      },
      { src: "assets/projects/valtria/comisiones.webp", alt: { es: "Comisiones brutas por productor y banco", en: "Gross commissions by advisor and bank" } },
      { src: "assets/projects/valtria/productores.webp", alt: { es: "Productores: detalle, ranking por AUM y por ganancia", en: "Advisors: detail table and rankings by AUM and profit" } },
    ],
    links: {
      demo: "https://rbelmes.github.io/valtria-dashboard/",
      code: "https://github.com/rbelmes/valtria-dashboard",
    },
    note: {
      es: "Proyecto de portfolio con datos y marca ficticios. Pulsa Entrar: no hace falta contraseña. La demo tiene selector ES/EN.",
      en: "Portfolio project with fictitious data and brand. Click Entrar (Enter): no password needed. The demo has an ES/EN switch.",
    },
  },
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
    areas: [{ es: "Apps internas", en: "Internal apps" }],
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
    areas: [{ es: "BI y dashboards", en: "BI & dashboards" }],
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
