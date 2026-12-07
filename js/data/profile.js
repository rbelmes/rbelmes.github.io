// Personal data shown on the site. Edit ONLY this file to change who you are.
// Empty strings ("") are rendered as a visible [COMPLETAR] marker (or hidden, for optional links),
// so nothing invented is ever published. Never put passwords, tokens or keys here: this file is public.
window.PROFILE = {
  name: "Ramiro Belmes",
  headline: "Operations Lead y Data Analyst · Operaciones financieras, reporting y automatización de procesos",
  location: "Buenos Aires → San Sebastián, España (febrero de 2027)",
  availability: "Disponible para trabajo remoto como contractor (B2B) y para incorporarme en España desde febrero de 2027.",
  summary:
    "Lidero un equipo financiero de back office, trading y compliance en servicios financieros. Construyo el reporting " +
    "de gestión con Power BI y Excel y automatizo procesos manuales con Google Apps Script e IA, incluida una app " +
    "interna de autogestión de RRHH.",
  // "Sobre mí": one string per paragraph. Empty list = visible [COMPLETAR] marker.
  about: [
    "Trabajo entre las operaciones y los datos. Coordino a diario tesorería, pagos y proveedores, y a la vez " +
      "construyo las herramientas que usa el equipo: dashboards de Power BI para la dirección, cargas de datos " +
      "automáticas que sustituyen el trabajo manual y aplicaciones internas con Google Apps Script y Firebase.",
    "Antes fundé y dirigí durante cinco años un negocio de retail y e-commerce, a cargo de ventas, finanzas, " +
      "proveedores y logística. Esa experiencia me hace empezar siempre por el proceso de negocio y no por la herramienta.",
    "Inglés C1, con experiencia laboral en Europa (Dublín). Me instalo en San Sebastián en febrero de 2027.",
  ],
  email: "ramiroagustinbelmes@gmail.com", // public contact email ("" hides it)
  linkedin: "https://www.linkedin.com/in/ramiro-b-b2653357/",
  github: "https://github.com/rbelmes",
  // Downloadable CVs. Put the PDFs in assets/cv/ and list them here; an empty list hides the buttons.
  // Example: [{ label: "CV en español", file: "assets/cv/cv-ramiro-belmes-es.pdf" }]
  cvFiles: [
    { label: "CV en español", file: "assets/cv/CV-Ramiro-Belmes-ES.pdf" },
    { label: "Resume in English", file: "assets/cv/Resume-Ramiro-Belmes-EN.pdf" },
  ],
};

// Skill groups. Add, remove or reorder freely.
window.SKILLS = [
  {
    group: "Operaciones y finanzas",
    items: ["Liderazgo de equipos financieros", "Tesorería", "Cobros y pagos", "Gestión de proveedores", "Diseño de KPIs"],
  },
  {
    group: "BI y análisis",
    items: ["Power BI (DAX, Power Query)", "Modelado de datos", "Excel avanzado", "SQL (SQLite)"],
  },
  {
    group: "Automatización e IA",
    items: ["Google Apps Script", "Desarrollo asistido por IA (Claude, Gemini, ChatGPT)", "Integración de APIs", "Python (básico)"],
  },
  {
    group: "Apps internas",
    items: ["HTML, CSS y JavaScript", "Firebase Hosting", "Chart.js", "Git y GitHub"],
  },
  {
    group: "Idiomas",
    items: ["Español (nativo)", "Inglés (C1)", "Francés (básico)"],
  },
];

// Short experience timeline (the full detail is in the CV). Newest first.
window.EXPERIENCE = [
  {
    role: "Operations Lead y Data Analyst",
    company: "Grupo IEB · Servicios financieros",
    place: "Argentina",
    period: "sep. 2025 – actualidad",
    points: [
      "Ascendido de Data Analyst a Operations Lead en diciembre de 2025. Lidero un equipo de 4 a 6 personas (back office, trading y compliance).",
      "6 o más dashboards de gestión en Power BI que usa la dirección.",
      "Automatización de la distribución de liquidaciones bancarias con Apps Script e IA y cargas de datos automáticas para back office.",
      "Portal interno de autogestión para empleados (vacaciones, asistencia, festivos) con Google Apps Script.",
      "Cambio societario de SRL a S.A., con un ahorro de unos 20.000 USD al año.",
    ],
  },
  {
    role: "Fundador y propietario",
    company: "GURE · Retail y e-commerce",
    place: "Argentina",
    period: "jun. 2020 – sep. 2025",
    points: [
      "Dirección de punta a punta: ventas, finanzas, proveedores, precios y logística.",
      "Sistema de seguimiento de cobros y deudas que redujo errores en los pagos; informes de KPIs y márgenes en Excel.",
    ],
  },
  {
    role: "Supervisor de equipo",
    company: "Bagel Factory · Hostelería",
    place: "Dublín, Irlanda",
    period: "mar. 2019 – ene. 2020",
    points: ["Supervisión de un equipo multicultural en un entorno de trabajo en inglés."],
  },
  {
    role: "Analista de compras",
    company: "K&K · Comercio internacional",
    place: "Argentina–China",
    period: "mar. 2018 – dic. 2018",
    points: ["Bases de datos de proveedores e importaciones, dashboards para la dirección y negociación de costes de importación."],
  },
];

window.EDUCATION = [
  { title: "Data Analyst", school: "Coderhouse", period: "2024" },
  { title: "Licenciatura en Actividad Física y Deportes", school: "Universidad del Salvador", period: "2014–2017" },
];
