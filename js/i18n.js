// Fixed interface texts (everything that is not personal or project data) and language helpers.
// To add a text: add the same key to both languages, then use t("key") in JS or data-i18n="key" in HTML.
(function () {
  "use strict";

  const UI = {
    es: {
      "meta.title": "Ramiro Belmes · Operaciones, datos y automatización",
      "skip": "Saltar al contenido",
      "nav.label": "Secciones",
      "nav.projects": "Proyectos",
      "nav.experience": "Experiencia",
      "nav.skills": "Habilidades",
      "nav.about": "Sobre mí",
      "nav.contact": "Contacto",
      "lang.label": "Idioma",
      "theme.toDark": "Activar modo oscuro",
      "theme.toLight": "Activar modo claro",
      "hero.cta": "Ver proyectos",
      "projects.title": "Proyectos",
      "projects.sub": "Demos funcionando con datos ficticios y su código fuente.",
      "projects.filterLabel": "Filtrar por tipo de proyecto",
      "projects.all": "Todos",
      "projects.empty": "Próximamente.",
      "projects.demo": "Ver demo",
      "projects.code": "Código",
      "projects.details": "Detalles",
      "projects.demoAria": "Ver demo de {title} (se abre en otra pestaña)",
      "projects.codeAria": "Código de {title} en GitHub (se abre en otra pestaña)",
      "projects.detailsAria": "Ver detalles de {title}",
      "projects.tech": "Tecnologías",
      "projects.problem": "Qué resuelve",
      "projects.highlights": "Qué incluye",
      "projects.shots": "Capturas",
      "projects.shot": "Captura {n}: {alt}",
      "experience.title": "Experiencia",
      "experience.education": "Formación",
      "skills.title": "Habilidades",
      "about.title": "Sobre mí",
      "contact.title": "Contacto",
      "contact.sub": "¿Te interesa mi perfil? Escríbeme y te respondo lo antes posible.",
      "contact.email": "Email",
      "contact.viewProfile": "Ver perfil",
      "contact.cv": "CV",
      "footer.built": "Sitio hecho a mano con HTML, CSS y JavaScript, publicado en GitHub Pages.",
      "dialog.close": "Cerrar",
      "noscript": "Activa JavaScript para ver los proyectos.",
      "todo.prefix": "COMPLETAR",
    },
    en: {
      "meta.title": "Ramiro Belmes · Operations, data and automation",
      "skip": "Skip to content",
      "nav.label": "Sections",
      "nav.projects": "Projects",
      "nav.experience": "Experience",
      "nav.skills": "Skills",
      "nav.about": "About me",
      "nav.contact": "Contact",
      "lang.label": "Language",
      "theme.toDark": "Switch to dark mode",
      "theme.toLight": "Switch to light mode",
      "hero.cta": "See projects",
      "projects.title": "Projects",
      "projects.sub": "Working demos with fictitious data, plus their source code.",
      "projects.filterLabel": "Filter by project type",
      "projects.all": "All",
      "projects.empty": "Coming soon.",
      "projects.demo": "Live demo",
      "projects.code": "Code",
      "projects.details": "Details",
      "projects.demoAria": "Live demo of {title} (opens in a new tab)",
      "projects.codeAria": "Source code of {title} on GitHub (opens in a new tab)",
      "projects.detailsAria": "See details of {title}",
      "projects.tech": "Technologies",
      "projects.problem": "What it solves",
      "projects.highlights": "What's inside",
      "projects.shots": "Screenshots",
      "projects.shot": "Screenshot {n}: {alt}",
      "experience.title": "Experience",
      "experience.education": "Education",
      "skills.title": "Skills",
      "about.title": "About me",
      "contact.title": "Contact",
      "contact.sub": "Interested in my profile? Drop me a line and I'll get back to you soon.",
      "contact.email": "Email",
      "contact.viewProfile": "View profile",
      "contact.cv": "Resume",
      "footer.built": "Hand-built with HTML, CSS and JavaScript, hosted on GitHub Pages.",
      "dialog.close": "Close",
      "noscript": "Please enable JavaScript to see the projects.",
      "todo.prefix": "TO DO",
    },
  };

  const LANGS = ["es", "en"];
  const STORAGE_KEY = "lang";

  function readStored() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  // Priority: ?lang=xx in the URL (shareable link) > saved choice > browser language > Spanish.
  function detect() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    const stored = readStored();
    if (LANGS.includes(stored)) return stored;
    const browser = (navigator.language || "es").slice(0, 2).toLowerCase();
    // Spanish also for the other languages of Spain (Basque, Catalan, Galician).
    return ["es", "eu", "ca", "gl"].includes(browser) ? "es" : "en";
  }

  let current = detect();

  window.I18N = {
    LANGS,
    get lang() { return current; },
    set(lang) {
      if (!LANGS.includes(lang)) return;
      current = lang;
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode: not saved */ }
    },
    // UI text by key, with {placeholders}.
    t(key, vars) {
      let text = (UI[current] && UI[current][key]) ?? UI.es[key] ?? key;
      for (const [k, v] of Object.entries(vars || {})) text = text.replace(`{${k}}`, v);
      return text;
    },
    // Data value: { es, en } object -> current language (falls back to Spanish); plain string -> itself.
    tr(value) {
      if (value && typeof value === "object" && !Array.isArray(value)) return value[current] ?? value.es ?? "";
      return value ?? "";
    },
  };
})();
