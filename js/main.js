// Renders the portfolio from window.PROFILE, SKILLS, EXPERIENCE, EDUCATION and PROJECTS,
// in the language chosen in window.I18N, and handles the language and theme switches.
// All data goes through textContent / attributes (never innerHTML), so data files can't inject markup.
(function () {
  "use strict";

  const { t, tr } = window.I18N;
  const profile = window.PROFILE || {};
  const skills = window.SKILLS || [];
  const experience = window.EXPERIENCE || [];
  const education = window.EDUCATION || [];
  const projects = window.PROJECTS || [];
  const FILTER_MIN_PROJECTS = 3; // tag filter appears from this many projects

  // ---------- helpers ----------

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value === undefined || value === null || value === false) continue;
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? "" : value);
    }
    for (const child of [].concat(children || [])) {
      if (child === null || child === undefined || child === false || child === "") continue;
      node.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return node;
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function isFilled(value) {
    return typeof value === "string" && value.trim() !== "";
  }

  // Visible marker for missing personal data, so placeholders are never mistaken for real content.
  function marker(label) {
    return el("span", { class: "todo", text: `[${t("todo.prefix")}: ${label}]` });
  }

  // Only allow https links, mailto and relative asset paths (no javascript:, no data:).
  const warned = new Set();
  function safeHref(value) {
    if (!isFilled(value)) return null;
    const v = value.trim();
    if (/^https:\/\//i.test(v) || /^mailto:/i.test(v)) return v;
    if (/^[a-z0-9_\-./]+$/i.test(v) && !v.startsWith("/") && !v.includes("..")) return v;
    if (!warned.has(v)) console.warn("[portfolio] Enlace ignorado (no es https ni ruta relativa):", v);
    warned.add(v);
    return null;
  }

  function externalLink(href, content, className, extra) {
    return el("a", Object.assign({ class: className, href, target: "_blank", rel: "noopener noreferrer" }, extra), content);
  }

  const ICONS = {
    linkedin: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4z",
    github: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z",
    mail: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7.3V17h16V7.3zM5.2 7l6.8 4.2L18.8 7z",
    file: "M6 2h8l6 6v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm7 1.5V9h5.5zM8 13h8v1.5H8zm0 3.5h8V18H8z",
    moon: "M21 14.5A9 9 0 0 1 9.5 3a7 7 0 1 0 11.5 11.5z",
    sun: "M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0-5a1 1 0 0 1 1 1v1.5a1 1 0 0 1-2 0V3a1 1 0 0 1 1-1zm0 17.5a1 1 0 0 1 1 1V21a1 1 0 0 1-2 0v-.5a1 1 0 0 1 1-1zM3 11h1.5a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2zm16.5 0H21a1 1 0 0 1 0 2h-1.5a1 1 0 0 1 0-2zM5.3 5.3a1 1 0 0 1 1.4 0l1 1a1 1 0 0 1-1.4 1.4l-1-1a1 1 0 0 1 0-1.4zm11 11a1 1 0 0 1 1.4 0l1 1a1 1 0 0 1-1.4 1.4l-1-1a1 1 0 0 1 0-1.4zm2.4-11a1 1 0 0 1 0 1.4l-1 1a1 1 0 1 1-1.4-1.4l1-1a1 1 0 0 1 1.4 0zm-11 11a1 1 0 0 1 0 1.4l-1 1a1 1 0 0 1-1.4-1.4l1-1a1 1 0 0 1 1.4 0z",
  };

  function icon(name) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "icon");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", ICONS[name]);
    svg.append(path);
    return svg;
  }

  function currentCv() {
    const cv = tr(profile.cv);
    return cv && isFilled(cv.label) && safeHref(cv.file) ? cv : null;
  }

  // ---------- static texts (data-i18n in index.html) ----------

  function renderStaticTexts() {
    document.documentElement.lang = window.I18N.lang;
    document.title = t("meta.title");
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
      node.setAttribute("aria-label", t(node.dataset.i18nAria));
    });
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.lang === window.I18N.lang));
    });
    updateThemeButton();
  }

  // ---------- profile ----------

  function renderProfile() {
    const labels = { name: "nombre / name", headline: "titular / headline", location: "ciudad / city", summary: "resumen / summary" };
    document.querySelectorAll("[data-field]").forEach((node) => {
      const field = node.dataset.field;
      if (field === "name-short") {
        node.textContent = isFilled(profile.name) ? profile.name : "Portfolio";
        return;
      }
      const value = tr(profile[field]);
      node.textContent = "";
      node.hidden = false;
      if (isFilled(value)) node.textContent = value;
      else if (labels[field]) node.append(marker(labels[field]));
      else node.hidden = true; // optional fields (availability) just disappear
    });

    const actions = byId("hero-actions");
    actions.textContent = "";
    actions.append(el("a", { class: "btn btn-primary", href: "#proyectos" }, t("hero.cta")));
    const cv = currentCv();
    if (cv) actions.append(el("a", { class: "btn btn-secondary", href: safeHref(cv.file), download: "" }, [icon("file"), cv.label]));
    const linkedin = safeHref(profile.linkedin);
    if (linkedin) actions.append(externalLink(linkedin, [icon("linkedin"), "LinkedIn"], "btn btn-secondary"));
    const github = safeHref(profile.github);
    if (github) actions.append(externalLink(github, [icon("github"), "GitHub"], "btn btn-ghost"));

    const about = byId("about-text");
    about.textContent = "";
    const paragraphs = (profile.about || []).map(tr).filter(isFilled);
    if (paragraphs.length) paragraphs.forEach((p) => about.append(el("p", { text: p })));
    else about.append(el("p", {}, marker("sobre mí / about me")));

    renderContact();
    byId("year").textContent = new Date().getFullYear();
  }

  function renderContact() {
    const list = byId("contact-list");
    list.textContent = "";
    const items = [];
    if (isFilled(profile.email)) {
      items.push({ iconName: "mail", label: t("contact.email"), text: profile.email, href: `mailto:${profile.email.trim()}` });
    }
    if (safeHref(profile.linkedin)) {
      items.push({ iconName: "linkedin", label: "LinkedIn", text: t("contact.viewProfile"), href: safeHref(profile.linkedin), external: true });
    }
    if (safeHref(profile.github)) {
      items.push({ iconName: "github", label: "GitHub", text: profile.github.replace(/^https:\/\//, ""), href: safeHref(profile.github), external: true });
    }
    const cv = currentCv();
    if (cv) items.push({ iconName: "file", label: t("contact.cv"), text: cv.label, href: safeHref(cv.file), download: true });

    items.forEach((item) => {
      const attrs = { class: "contact-link", href: item.href };
      if (item.external) Object.assign(attrs, { target: "_blank", rel: "noopener noreferrer" });
      if (item.download) attrs.download = "";
      list.append(el("li", {}, el("a", attrs, [icon(item.iconName), el("span", { class: "contact-label", text: item.label }), el("span", { class: "contact-value", text: item.text })])));
    });

    if (!isFilled(profile.email) || !safeHref(profile.linkedin)) {
      const missing = [!isFilled(profile.email) && "email", !safeHref(profile.linkedin) && "LinkedIn"].filter(Boolean).join(" + ");
      list.append(el("li", {}, marker(missing)));
    }
  }

  // ---------- experience ----------

  function renderExperience() {
    const section = byId("experiencia");
    if (!experience.length && !education.length) {
      section.hidden = true;
      document.querySelector('a[href="#experiencia"]')?.parentElement.remove();
      return;
    }
    const list = byId("experience-list");
    list.textContent = "";
    experience.forEach((job) => {
      const points = (job.points || []).map(tr).filter(isFilled);
      list.append(
        el("li", { class: "timeline-item" }, [
          el("div", { class: "timeline-head" }, [
            el("h3", { text: tr(job.role) }),
            el("span", { class: "timeline-period", text: tr(job.period) }),
          ]),
          el("p", { class: "timeline-company", text: [tr(job.company), tr(job.place)].filter(isFilled).join(" · ") }),
          points.length ? el("ul", { class: "timeline-points" }, points.map((pt) => el("li", { text: pt }))) : null,
        ])
      );
    });
    const edu = byId("education-list");
    edu.textContent = "";
    edu.closest(".education").hidden = !education.length;
    education.forEach((e) => {
      edu.append(el("li", {}, [el("strong", { text: tr(e.title) }), ` · ${tr(e.school)}`, e.period ? el("span", { class: "timeline-period", text: ` ${tr(e.period)}` }) : null]));
    });
  }

  // ---------- skills ----------

  function renderSkills() {
    const grid = byId("skills-grid");
    grid.textContent = "";
    skills.forEach((group) => {
      grid.append(
        el("div", { class: "skill-card" }, [
          el("h3", { text: tr(group.group) }),
          el("ul", { class: "tag-list" }, (group.items || []).map((item) => el("li", { class: "tag", text: tr(item) }))),
        ])
      );
    });
  }

  // ---------- projects ----------

  function titleWithStatus(project) {
    const status = tr(project.status);
    return [project.title, isFilled(status) ? el("span", { class: "badge", text: status }) : null];
  }

  function tagList(project) {
    return el("ul", { class: "tag-list", "aria-label": t("projects.tech") }, (project.tags || []).map((tag) => el("li", { class: "tag tag-sm", text: tag })));
  }

  function projectLinks(project, compact) {
    const links = project.links || {};
    const wrap = el("div", { class: "project-links" });
    const demo = safeHref(links.demo);
    const code = safeHref(links.code);
    if (demo) wrap.append(externalLink(demo, t("projects.demo"), "btn btn-primary btn-sm", { "aria-label": t("projects.demoAria", { title: project.title }) }));
    if (code) wrap.append(externalLink(code, [icon("github"), t("projects.code")], "btn btn-secondary btn-sm", { "aria-label": t("projects.codeAria", { title: project.title }) }));
    if (compact) {
      wrap.append(el("button", { type: "button", class: "btn btn-ghost btn-sm", onclick: (e) => openProject(project, e.currentTarget), "aria-haspopup": "dialog" }, t("projects.details")));
    }
    return wrap;
  }

  function projectCard(project) {
    const cover = safeHref(tr(project.cover));
    return el("article", { class: "project-card", "data-filter": filterKeys(project).join("|") }, [
      cover
        ? el("button", { type: "button", class: "project-cover", onclick: (e) => openProject(project, e.currentTarget), "aria-label": t("projects.detailsAria", { title: project.title }) },
            el("img", { src: cover, alt: tr(project.coverAlt), loading: "lazy", width: "1280", height: "800" }))
        : el("div", { class: "project-cover project-cover-empty", "aria-hidden": "true", text: project.title.charAt(0) }),
      el("div", { class: "project-body" }, [
        el("h3", { class: "project-title" }, titleWithStatus(project)),
        isFilled(tr(project.tagline)) ? el("p", { class: "project-tagline", text: tr(project.tagline) }) : null,
        el("p", { class: "project-desc", text: tr(project.description) }),
        tagList(project),
        projectLinks(project, true),
      ]),
    ]);
  }

  let activeTag = "";

  // Filter by "areas" (kind of work) when the data has them, else by technology tags.
  const useAreas = projects.some((p) => (p.areas || []).length);
  function filterKeys(project) {
    return useAreas ? (project.areas || []).map((a) => (typeof a === "string" ? a : a.es)) : project.tags || [];
  }
  function filterLabel(key) {
    if (!useAreas) return key;
    for (const p of projects) for (const a of p.areas || []) if ((typeof a === "string" ? a : a.es) === key) return tr(a);
    return key;
  }

  function renderProjects() {
    const grid = byId("project-grid");
    grid.textContent = "";
    if (!projects.length) {
      grid.append(el("p", { class: "section-sub", text: t("projects.empty") }));
      return;
    }
    projects.forEach((p) => grid.append(projectCard(p)));
    renderFilters();
  }

  function applyFilter(tag) {
    activeTag = tag;
    document.querySelectorAll(".filter-chip").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tag === tag)));
    document.querySelectorAll(".project-card").forEach((card) => {
      card.hidden = tag !== "" && !card.dataset.filter.split("|").includes(tag);
    });
  }

  function renderFilters() {
    const box = byId("project-filters");
    box.textContent = "";
    if (projects.length < FILTER_MIN_PROJECTS) return;
    // Areas keep the order in which they first appear; tags are sorted alphabetically.
    const keys = [...new Set(projects.flatMap(filterKeys))];
    if (!useAreas) keys.sort((a, b) => a.localeCompare(b, "es"));
    const tags = keys;
    ["", ...tags].forEach((tag) => {
      box.append(el("button", { type: "button", class: "filter-chip", "data-tag": tag, onclick: () => applyFilter(tag) }, tag ? filterLabel(tag) : t("projects.all")));
    });
    box.hidden = false;
    applyFilter(tags.includes(activeTag) ? activeTag : "");
  }

  // ---------- project dialog ----------

  const dialog = byId("project-dialog");
  const dialogContent = byId("dialog-content");
  let lastTrigger = null;
  let openProjectData = null;

  function fillDialog(project) {
    dialogContent.textContent = "";
    const gallery = (project.gallery || []).filter((g) => safeHref(tr(g.src)));
    let galleryNode = null;
    if (gallery.length) {
      const main = el("img", { class: "gallery-main", src: tr(gallery[0].src), alt: tr(gallery[0].alt) });
      const caption = el("figcaption", { text: tr(gallery[0].alt) });
      const thumbs = el("div", { class: "gallery-thumbs", role: "group", "aria-label": t("projects.shots") });
      gallery.forEach((g, i) => {
        thumbs.append(
          el("button", {
            type: "button",
            class: "thumb",
            "aria-label": t("projects.shot", { n: i + 1, alt: tr(g.alt) }),
            "aria-current": i === 0 ? "true" : null,
            onclick: (e) => {
              main.src = tr(g.src);
              main.alt = tr(g.alt);
              caption.textContent = tr(g.alt);
              thumbs.querySelectorAll(".thumb").forEach((b) => b.removeAttribute("aria-current"));
              e.currentTarget.setAttribute("aria-current", "true");
            },
          }, el("img", { src: tr(g.src), alt: "", loading: "lazy" }))
        );
      });
      galleryNode = el("figure", { class: "gallery" }, [main, caption, gallery.length > 1 ? thumbs : null]);
    }

    const problem = tr(project.problem);
    const highlights = (project.highlights || []).map(tr).filter(isFilled);
    const note = tr(project.note);
    dialogContent.append(
      el("h2", { id: "dialog-title" }, titleWithStatus(project)),
      isFilled(tr(project.tagline)) ? el("p", { class: "project-tagline", text: tr(project.tagline) }) : "",
      galleryNode || "",
      isFilled(problem) ? el("h3", { text: t("projects.problem") }) : "",
      isFilled(problem) ? el("p", { text: problem }) : "",
      highlights.length ? el("h3", { text: t("projects.highlights") }) : "",
      highlights.length ? el("ul", { class: "highlights" }, highlights.map((h) => el("li", { text: h }))) : "",
      tagList(project),
      isFilled(note) ? el("p", { class: "project-note", text: note }) : "",
      projectLinks(project, false)
    );
  }

  function openProject(project, trigger) {
    lastTrigger = trigger || null;
    openProjectData = project;
    fillDialog(project);
    dialog.showModal();
    dialog.querySelector(".dialog-close").focus();
  }

  dialog.addEventListener("close", () => {
    openProjectData = null;
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest("[data-close]")) dialog.close(); // backdrop or ×
  });

  // ---------- theme switch ----------
  // The initial theme is set by the inline script in <head> (no flash); here we only toggle and save it.

  const themeBtn = byId("theme-toggle");

  function updateThemeButton() {
    const dark = document.documentElement.dataset.theme === "dark";
    const label = t(dark ? "theme.toLight" : "theme.toDark");
    themeBtn.textContent = "";
    themeBtn.append(icon(dark ? "sun" : "moon"));
    themeBtn.setAttribute("aria-label", label);
    themeBtn.title = label;
    document.querySelector('meta[name="theme-color"]').setAttribute("content", dark ? "#12161f" : "#ffffff");
  }

  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* private mode: not saved */ }
    updateThemeButton();
  });

  // ---------- language switch ----------

  function renderAll() {
    renderStaticTexts();
    renderProfile();
    renderExperience();
    renderSkills();
    renderProjects();
    if (openProjectData) fillDialog(openProjectData);
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang === window.I18N.lang) return;
      window.I18N.set(btn.dataset.lang);
      renderAll();
      // Keep ?lang= in sync so a copied link opens in the same language.
      const url = new URL(location.href);
      url.searchParams.set("lang", window.I18N.lang);
      history.replaceState(null, "", url);
    });
  });

  // ---------- init ----------

  renderAll();
})();
