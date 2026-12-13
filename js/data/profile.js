// Personal data shown on the site. Edit ONLY this file to change who you are.
// Translatable texts are { es: "...", en: "..." }; plain strings are the same in both languages.
// Empty values are rendered as a visible [COMPLETAR] marker (or hidden, for optional links),
// so nothing invented is ever published. Never put passwords, tokens, keys or a phone number here: this file is public.
window.PROFILE = {
  name: "Ramiro Belmes",
  headline: {
    es: "Operations Lead y Data Analyst · Operaciones financieras, reporting y automatización de procesos",
    en: "Operations Lead & Data Analyst · Finance operations, reporting and process automation",
  },
  location: {
    es: "Buenos Aires → San Sebastián, España (febrero de 2027)",
    en: "Buenos Aires → San Sebastián, Spain (February 2027)",
  },
  availability: {
    es: "Disponible para trabajo remoto como contractor (B2B) y para incorporarme en España desde febrero de 2027.",
    en: "Open to remote contractor (B2B) roles, and to on-site roles in Spain from February 2027.",
  },
  summary: {
    es:
      "Lidero un equipo financiero de back office, trading y compliance en servicios financieros. Creo herramientas que " +
      "convierten datos operativos en decisiones: tableros de gestión, apps web internas y flujos automatizados con " +
      "Google Apps Script, JavaScript, SQL, Power BI, Excel e IA.",
    en:
      "I lead a finance team across back office, trading and compliance in financial services. I build tools that turn " +
      "operational data into decisions: management dashboards, internal web apps and automated workflows using " +
      "Google Apps Script, JavaScript, SQL, Power BI, Excel and AI.",
  },
  // "Sobre mí / About me": one entry per paragraph. Empty list = visible [COMPLETAR] marker.
  about: [
    {
      es:
        "Trabajo entre las operaciones y los datos. Coordino a diario tesorería, pagos y proveedores, y a la vez " +
        "construyo las herramientas que usa el equipo: dashboards de Power BI para la dirección, cargas de datos " +
        "automáticas que sustituyen el trabajo manual y aplicaciones internas con Google Apps Script y Firebase.",
      en:
        "I work where operations meet data. I coordinate treasury, payment and vendor workflows every day, and I also " +
        "build the tools the team relies on: Power BI dashboards for senior leadership, automated data loads that replace " +
        "manual work, and internal apps built with Google Apps Script and Firebase.",
    },
    {
      es:
        "Antes fundé y dirigí durante cinco años un negocio de retail y e-commerce, a cargo de ventas, finanzas, " +
        "proveedores y logística. Esa experiencia me hace empezar siempre por el proceso de negocio y no por la herramienta.",
      en:
        "Before that, I founded and ran a retail and e-commerce business for five years, managing sales, finance, " +
        "suppliers and logistics. That experience is why I always start from the business process, not the tool.",
    },
    {
      es: "Inglés C1, con experiencia laboral en Europa (Dublín). Me instalo en San Sebastián en febrero de 2027.",
      en: "Fluent English (C1), with work experience in Europe (Dublin). I am relocating to San Sebastián in February 2027.",
    },
  ],
  email: "ramiroagustinbelmes@gmail.com", // public contact email ("" hides it)
  linkedin: "https://www.linkedin.com/in/rbelmes/",
  github: "https://github.com/rbelmes",
  // Downloadable CV per language (files in assets/cv/). A missing language hides the button.
  cv: {
    es: { label: "Descargar CV", file: "assets/cv/CV-Ramiro-Belmes-ES.pdf" },
    en: { label: "Download resume", file: "assets/cv/Resume-Ramiro-Belmes-EN.pdf" },
  },
};

// Skill groups. Add, remove or reorder freely.
window.SKILLS = [
  {
    group: { es: "Operaciones y finanzas", en: "Operations & finance" },
    items: [
      { es: "Liderazgo de equipos financieros", en: "Finance team leadership" },
      { es: "Tesorería", en: "Treasury" },
      { es: "Cobros y pagos", en: "Collections & payables" },
      { es: "Gestión de proveedores", en: "Vendor management" },
      { es: "Diseño de KPIs", en: "KPI design" },
    ],
  },
  {
    group: { es: "BI y análisis", en: "BI & analysis" },
    items: [
      "Power BI (DAX, Power Query)",
      { es: "Modelado de datos", en: "Data modeling" },
      { es: "Excel avanzado", en: "Advanced Excel" },
      "SQL (SQLite)",
    ],
  },
  {
    group: { es: "Automatización e IA", en: "Automation & AI" },
    items: [
      "Google Apps Script",
      { es: "Desarrollo asistido por IA (Claude, Gemini, ChatGPT)", en: "AI-assisted development (Claude, Gemini, ChatGPT)" },
      { es: "Integración de APIs", en: "API integration" },
      { es: "Python (básico)", en: "Python (basic)" },
    ],
  },
  {
    group: { es: "Apps internas", en: "Internal apps" },
    items: [{ es: "HTML, CSS y JavaScript", en: "HTML, CSS & JavaScript" }, "ECharts", "Chart.js", "Firebase Hosting", { es: "Git y GitHub", en: "Git & GitHub" }],
  },
  {
    group: { es: "Idiomas", en: "Languages" },
    items: [
      { es: "Español (nativo)", en: "Spanish (native)" },
      { es: "Inglés (C1)", en: "English (C1)" },
      { es: "Francés (básico)", en: "French (elementary)" },
    ],
  },
];

// Short experience timeline (the full detail is in the CV). Newest first.
window.EXPERIENCE = [
  {
    role: { es: "Operations Lead y Data Analyst", en: "Operations Lead & Data Analyst" },
    company: { es: "Grupo IEB · Servicios financieros", en: "Grupo IEB · Financial services" },
    place: "Argentina",
    period: { es: "sep. 2025 – actualidad", en: "Sep 2025 – Present" },
    points: [
      {
        es: "Ascendido de Data Analyst a Operations Lead en diciembre de 2025. Lidero un equipo de 4 a 6 personas (back office, trading y compliance).",
        en: "Promoted from Data Analyst to Operations Lead in December 2025. I lead a team of 4–6 across back office, trading and compliance.",
      },
      { es: "6 o más dashboards de gestión en Power BI que usa la dirección.", en: "6+ management dashboards in Power BI used by senior leadership." },
      {
        es: "Automatización de la distribución de liquidaciones bancarias con Apps Script e IA y cargas de datos automáticas para back office.",
        en: "Automated the distribution of bank settlement reports with Apps Script and AI, plus automated data loads for the back office.",
      },
      {
        es: "Portal interno de autogestión para empleados (vacaciones, asistencia, festivos) con Google Apps Script.",
        en: "Internal employee self-service portal (leave balances, attendance, holidays) built with Google Apps Script.",
      },
      {
        es: "Cambio societario de SRL a S.A., con un ahorro de unos 20.000 USD al año.",
        en: "Led the conversion from LLC (SRL) to corporation (S.A.), saving about USD 20K per year.",
      },
    ],
  },
  {
    role: { es: "Fundador y propietario", en: "Founder & Owner" },
    company: { es: "GURE · Retail y e-commerce", en: "GURE · Retail & e-commerce" },
    place: "Argentina",
    period: { es: "jun. 2020 – sep. 2025", en: "Jun 2020 – Sep 2025" },
    points: [
      { es: "Dirección de punta a punta: ventas, finanzas, proveedores, precios y logística.", en: "Ran the business end to end: sales, finance, suppliers, pricing and logistics." },
      {
        es: "Sistema de seguimiento de cobros y deudas que redujo errores en los pagos; informes de KPIs y márgenes en Excel.",
        en: "Built a receivables tracking system that reduced payment errors; sales KPI and margin reports in Excel.",
      },
    ],
  },
  {
    role: { es: "Supervisor de equipo", en: "Team Supervisor" },
    company: { es: "Bagel Factory · Hostelería", en: "Bagel Factory · Hospitality" },
    place: { es: "Dublín, Irlanda", en: "Dublin, Ireland" },
    period: { es: "mar. 2019 – ene. 2020", en: "Mar 2019 – Jan 2020" },
    points: [{ es: "Supervisión de un equipo multicultural en un entorno de trabajo en inglés.", en: "Supervised a multicultural team in an English-speaking environment." }],
  },
  {
    role: { es: "Analista de compras", en: "Purchasing Analyst" },
    company: { es: "K&K · Comercio internacional", en: "K&K · International trade" },
    place: "Argentina–China",
    period: { es: "mar. 2018 – dic. 2018", en: "Mar 2018 – Dec 2018" },
    points: [
      {
        es: "Bases de datos de proveedores e importaciones, dashboards para la dirección y negociación de costes de importación.",
        en: "Supplier and import databases, dashboards for senior management and negotiation of import costs.",
      },
    ],
  },
];

window.EDUCATION = [
  { title: "Data Analyst", school: "Coderhouse", period: "2024" },
  {
    title: { es: "Licenciatura en Actividad Física y Deportes", en: "Bachelor's degree in Physical Activity and Sports" },
    school: "Universidad del Salvador",
    period: "2014–2017",
  },
];
