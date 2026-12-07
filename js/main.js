// Renders the portfolio from window.PROFILE, window.SKILLS and window.PROJECTS.
// All data goes through textContent / attributes (never innerHTML), so data files can't inject markup.
(function () {
  "use strict";

  const profile = window.PROFILE || {};
  const skills = window.SKILLS || [];
  const projects = window.PROJECTS || [];
  const experience = window.EXPERIENCE || [];
  const education = window.EDUCATION || [];
  const cvFiles = (profile.cvFiles || []).filter((cv) => cv && isFilled(cv.label) && safeHref(cv.file));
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
      if (child === null || child === undefined || child === false) continue;
      node.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return node;
  }

  function isFilled(value) {
    return typeof value === "string" && value.trim() !== "";
  }

  // Visible marker for missing personal data, so placeholders are never mistaken for real content.
  function marker(label) {
    return el("span", { class: "todo", text: `[COMPLETAR: ${label}]` });
  }

  // Only allow https links, mailto and relative asset paths (no javascript:, no data:).
  function safeHref(value) {
    if (!isFilled(value)) return null;
    const v = value.trim();
    if (/^https:\/\//i.test(v) || /^mailto:/i.test(v)) return v;
    if (/^[a-z0-9_\-./]+$/i.test(v) && !v.startsWith("/") && !v.includes("..")) return v;
    console.warn("[portfolio] Enlace ignorado (no es https ni ruta relativa):", v);
    return null;
  }

  function externalLink(href, text, className, extra) {
    return el("a", Object.assign({ class: className, href, target: "_blank", rel: "noopener noreferrer" }, extra), text);
  }

  const ICONS = {
    linkedin: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4z",
    github: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z",
    mail: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7.3V17h16V7.3zM5.2 7l6.8 4.2L18.8 7z",
    file: "M6 2h8l6 6v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm7 1.5V9h5.5zM8 13h8v1.5H8zm0 3.5h8V18H8z",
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

  // ---------- profile ----------

  function renderProfile() {
    const labels = { name: "tu nombre", headline: "titular", location: "ciudad / país", summary: "resumen" };
    document.querySelectorAll("[data-field]").forEach((node) => {
      const field = node.dataset.field;
      if (field === "name-short") {
        node.textContent = isFilled(profile.name) ? profile.name : "Portfolio";
        return;
      }
      const value = profile[field];
      node.textContent = "";
      if (isFilled(value)) node.textContent = value;
      else if (labels[field]) node.append(marker(labels[field]));
      else node.hidden = true; // optional fields (availability) just disappear
    });

    if (isFilled(profile.name)) {
      document.title = `${profile.name} · Portfolio`;
    }

    const actions = document.getElementById("hero-actions");
    cvFiles.forEach((cv) => actions.append(el("a", { class: "btn btn-secondary", href: safeHref(cv.file), download: "" }, [icon("file"), cv.label])));
    const linkedin = safeHref(profile.linkedin);
    if (linkedin) actions.append(externalLink(linkedin, [icon("linkedin"), "LinkedIn"], "btn btn-secondary"));
    const github = safeHref(profile.github);
    if (github) actions.append(externalLink(github, [icon("github"), "GitHub"], "btn btn-ghost"));

    const about = document.getElementById("about-text");
    const paragraphs = (profile.about || []).filter(isFilled);
    if (paragraphs.length) paragraphs.forEach((p) => about.append(el("p", { text: p })));
    else about.append(el("p", {}, marker("2 o 3 frases sobre tu trayectoria y el puesto que buscas")));

    renderContact();
    document.getElementById("year").textContent = new Date().getFullYear();
  }

  function renderContact() {
    const list = document.getElementById("contact-list");
    const items = [];
    if (isFilled(profile.email)) {
      items.push({ iconName: "mail", label: "Email", text: profile.email, href: `mailto:${profile.email.trim()}`, external: false });
    }
    if (safeHref(profile.linkedin)) {
      items.push({ iconName: "linkedin", label: "LinkedIn", text: "Ver perfil", href: safeHref(profile.linkedin), external: true });
    }
    if (safeHref(profile.github)) {
      items.push({ iconName: "github", label: "GitHub", text: profile.github.replace(/^https:\/\//, ""), href: safeHref(profile.github), external: true });
    }
    cvFiles.forEach((cv) => {
      items.push({ iconName: "file", label: "CV", text: cv.label, href: safeHref(cv.file), download: true });
    });

    items.forEach((item) => {
      const attrs = { class: "contact-link", href: item.href };
      if (item.external) Object.assign(attrs, { target: "_blank", rel: "noopener noreferrer" });
      if (item.download) attrs.download = "";
      list.append(el("li", {}, el("a", attrs, [icon(item.iconName), el("span", { class: "contact-label", text: item.label }), el("span", { class: "contact-value", text: item.text })])));
    });

    if (!isFilled(profile.email) || !safeHref(profile.linkedin)) {
      const missing = [!isFilled(profile.email) && "email", !safeHref(profile.linkedin) && "URL de LinkedIn"].filter(Boolean).join(" y ");
      list.append(el("li", {}, marker(missing)));
    }
  }

  // ---------- experience ----------

  function renderExperience() {
    const section = document.getElementById("experiencia");
    if (!experience.length && !education.length) {
      section.hidden = true;
      document.querySelector('a[href="#experiencia"]')?.parentElement.remove();
      return;
    }
    const list = document.getElementById("experience-list");
    experience.forEach((job) => {
      list.append(
        el("li", { class: "timeline-item" }, [
          el("div", { class: "timeline-head" }, [
            el("h3", { text: job.role }),
            el("span", { class: "timeline-period", text: job.period || "" }),
          ]),
          el("p", { class: "timeline-company", text: [job.company, job.place].filter(isFilled).join(" · ") }),
          (job.points || []).length ? el("ul", { class: "timeline-points" }, job.points.map((pt) => el("li", { text: pt }))) : null,
        ])
      );
    });
    const edu = document.getElementById("education-list");
    if (!education.length) edu.closest(".education").hidden = true;
    education.forEach((e) => {
      edu.append(el("li", {}, [el("strong", { text: e.title }), ` · ${e.school}`, e.period ? el("span", { class: "timeline-period", text: ` ${e.period}` }) : null]));
    });
  }

  // ---------- skills ----------

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    skills.forEach((group) => {
      grid.append(
        el("div", { class: "skill-card" }, [
          el("h3", { text: group.group }),
          el("ul", { class: "tag-list" }, (group.items || []).map((item) => el("li", { class: "tag", text: item }))),
        ])
      );
    });
  }

  // ---------- projects ----------

  function projectLinks(project, compact) {
    const links = project.links || {};
    const wrap = el("div", { class: "project-links" });
    const demo = safeHref(links.demo);
    const code = safeHref(links.code);
    if (demo) wrap.append(externalLink(demo, "Ver demo", "btn btn-primary btn-sm", { "aria-label": `Ver demo de ${project.title} (se abre en otra pestaña)` }));
    if (code) wrap.append(externalLink(code, [icon("github"), "Código"], "btn btn-secondary btn-sm", { "aria-label": `Código de ${project.title} en GitHub (se abre en otra pestaña)` }));
    if (compact) {
      wrap.append(el("button", { type: "button", class: "btn btn-ghost btn-sm", onclick: (e) => openProject(project, e.currentTarget), "aria-haspopup": "dialog" }, "Detalles"));
    }
    return wrap;
  }

  function projectCard(project) {
    const cover = safeHref(project.cover);
    return el("article", { class: "project-card", "data-tags": (project.tags || []).join("|") }, [
      cover
        ? el("button", { type: "button", class: "project-cover", onclick: (e) => openProject(project, e.currentTarget), "aria-label": `Ver detalles de ${project.title}` },
            el("img", { src: cover, alt: project.coverAlt || "", loading: "lazy", width: "1280", height: "800" }))
        : el("div", { class: "project-cover project-cover-empty", "aria-hidden": "true", text: project.title.charAt(0) }),
      el("div", { class: "project-body" }, [
        el("h3", { class: "project-title" }, [project.title, project.status ? el("span", { class: "badge", text: project.status }) : null]),
        project.tagline ? el("p", { class: "project-tagline", text: project.tagline }) : null,
        el("p", { class: "project-desc", text: project.description || "" }),
        el("ul", { class: "tag-list", "aria-label": "Tecnologías" }, (project.tags || []).map((t) => el("li", { class: "tag tag-sm", text: t }))),
        projectLinks(project, true),
      ]),
    ]);
  }

  function renderProjects() {
    const grid = document.getElementById("project-grid");
    if (!projects.length) {
      grid.append(el("p", { class: "section-sub", text: "Próximamente." }));
      return;
    }
    projects.forEach((p) => grid.append(projectCard(p)));
    renderFilters();
  }

  function renderFilters() {
    if (projects.length < FILTER_MIN_PROJECTS) return;
    const box = document.getElementById("project-filters");
    const tags = [...new Set(projects.flatMap((p) => p.tags || []))].sort((a, b) => a.localeCompare(b, "es"));
    const buttons = [];
    const apply = (tag) => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tag === tag)));
      document.querySelectorAll(".project-card").forEach((card) => {
        card.hidden = tag !== "" && !card.dataset.tags.split("|").includes(tag);
      });
    };
    ["", ...tags].forEach((tag) => {
      const b = el("button", { type: "button", class: "filter-chip", "data-tag": tag, "aria-pressed": String(tag === ""), onclick: () => apply(tag) }, tag || "Todos");
      buttons.push(b);
      box.append(b);
    });
    box.hidden = false;
  }

  // ---------- project dialog ----------

  const dialog = document.getElementById("project-dialog");
  const dialogContent = document.getElementById("dialog-content");
  let lastTrigger = null;

  function openProject(project, trigger) {
    lastTrigger = trigger || null;
    dialogContent.textContent = "";

    const gallery = (project.gallery || []).filter((g) => safeHref(g.src));
    let galleryNode = null;
    if (gallery.length) {
      const main = el("img", { class: "gallery-main", src: gallery[0].src, alt: gallery[0].alt || "" });
      const caption = el("figcaption", { text: gallery[0].alt || "" });
      const thumbs = el("div", { class: "gallery-thumbs", role: "group", "aria-label": "Capturas" });
      gallery.forEach((g, i) => {
        thumbs.append(
          el("button", {
            type: "button",
            class: "thumb",
            "aria-label": `Captura ${i + 1}: ${g.alt || ""}`,
            "aria-current": i === 0 ? "true" : null,
            onclick: (e) => {
              main.src = g.src;
              main.alt = g.alt || "";
              caption.textContent = g.alt || "";
              thumbs.querySelectorAll(".thumb").forEach((t) => t.removeAttribute("aria-current"));
              e.currentTarget.setAttribute("aria-current", "true");
            },
          }, el("img", { src: g.src, alt: "", loading: "lazy" }))
        );
      });
      galleryNode = el("figure", { class: "gallery" }, [main, caption, gallery.length > 1 ? thumbs : null]);
    }

    dialogContent.append(
      el("h2", { id: "dialog-title" }, [project.title, project.status ? el("span", { class: "badge", text: project.status }) : null]),
      project.tagline ? el("p", { class: "project-tagline", text: project.tagline }) : null,
      galleryNode,
      project.problem ? el("h3", { text: "Qué resuelve" }) : null,
      project.problem ? el("p", { text: project.problem }) : null,
      (project.highlights || []).length ? el("h3", { text: "Qué incluye" }) : null,
      (project.highlights || []).length ? el("ul", { class: "highlights" }, project.highlights.map((h) => el("li", { text: h }))) : null,
      el("ul", { class: "tag-list", "aria-label": "Tecnologías" }, (project.tags || []).map((t) => el("li", { class: "tag tag-sm", text: t }))),
      project.note ? el("p", { class: "project-note", text: project.note }) : null,
      projectLinks(project, false)
    );

    dialog.showModal();
    dialog.querySelector(".dialog-close").focus();
  }

  function closeDialog() {
    if (dialog.open) dialog.close();
  }

  dialog.addEventListener("close", () => {
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest("[data-close]")) closeDialog(); // backdrop or ×
  });

  // ---------- init ----------

  renderProfile();
  renderExperience();
  renderSkills();
  renderProjects();
})();
