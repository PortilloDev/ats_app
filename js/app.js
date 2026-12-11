/* ATS CV Builder — sin dependencias. Estado = { content, format } guardado en localStorage. */
(function () {
  "use strict";

  const STORAGE_KEY = "ats_cv_builder_v1";
  const MM = 96 / 25.4; // px por mm a 96 dpi
  const PAGE_H_MM = 297;

  // ---------- Fuentes ----------
  const FONTS = [
    { name: "Inter", g: true }, { name: "Roboto", g: true }, { name: "Lato", g: true },
    { name: "Open Sans", g: true }, { name: "Source Sans 3", g: true }, { name: "IBM Plex Sans", g: true },
    { name: "Work Sans", g: true }, { name: "Nunito Sans", g: true }, { name: "Montserrat", g: true },
    { name: "Raleway", g: true }, { name: "Poppins", g: true }, { name: "DM Sans", g: true },
    { name: "Merriweather", g: true }, { name: "Lora", g: true }, { name: "Source Serif 4", g: true },
    { name: "EB Garamond", g: true }, { name: "Playfair Display", g: true },
    { name: "Arial", g: false }, { name: "Helvetica Neue", g: false }, { name: "Georgia", g: false },
    { name: "Times New Roman", g: false }, { name: "Verdana", g: false }
  ];
  const WEIGHTS = [["300", "Light 300"], ["400", "Regular 400"], ["500", "Medium 500"], ["600", "Semibold 600"], ["700", "Bold 700"], ["800", "Extra bold 800"]];

  // ---------- Definición de controles de formato ----------
  // type: range (con unidad), font, weight, color, bool, select
  const FORMAT_GROUPS = [
    { title: "Tipografía", open: true, fields: [
      { k: "fontBody", label: "Fuente del texto", type: "font" },
      { k: "fontHeading", label: "Fuente de títulos", type: "font" },
      { k: "baseSize", label: "Tamaño base", type: "range", min: 7, max: 13, step: 0.1, unit: "pt", css: "--base-size" },
      { k: "lineHeight", label: "Interlineado", type: "range", min: 1, max: 2, step: 0.01, unit: "", css: "--lh" },
      { k: "smallSize", label: "Fechas / URLs", type: "range", min: 6, max: 11, step: 0.1, unit: "pt", css: "--small-size" },
      { k: "sideSize", label: "Texto lateral", type: "range", min: 6, max: 12, step: 0.1, unit: "pt", css: "--side-size" }
    ]},
    { title: "Nombre y cabecera", fields: [
      { k: "nameSize", label: "Tamaño nombre", type: "range", min: 16, max: 48, step: 0.5, unit: "pt", css: "--name-size" },
      { k: "nameFirstW", label: "Peso nombre", type: "weight", css: "--name-first-w" },
      { k: "nameLastW", label: "Peso apellidos", type: "weight", css: "--name-last-w" },
      { k: "nameTracking", label: "Espaciado letras", type: "range", min: -0.08, max: 0.2, step: 0.005, unit: "em", css: "--name-tracking" },
      { k: "headlineSize", label: "Tamaño titular", type: "range", min: 7, max: 16, step: 0.1, unit: "pt", css: "--headline-size" },
      { k: "headlineGap", label: "Espacio nombre→titular", type: "range", min: 0, max: 10, step: 0.2, unit: "mm", css: "--headline-gap" },
      { k: "showBar", label: "Barra de acento", type: "bool" },
      { k: "barW", label: "Ancho barra", type: "range", min: 4, max: 60, step: 1, unit: "mm", css: "--bar-w" },
      { k: "barH", label: "Grosor barra", type: "range", min: 0.2, max: 3, step: 0.1, unit: "mm", css: "--bar-h" },
      { k: "barGap", label: "Espacio sobre barra", type: "range", min: 0, max: 15, step: 0.2, unit: "mm", css: "--bar-gap" },
      { k: "summaryGap", label: "Espacio sobre resumen", type: "range", min: 0, max: 15, step: 0.2, unit: "mm", css: "--summary-gap" }
    ]},
    { title: "Títulos de sección", fields: [
      { k: "sectionSize", label: "Tamaño", type: "range", min: 6, max: 16, step: 0.1, unit: "pt", css: "--section-size" },
      { k: "sectionW", label: "Peso", type: "weight", css: "--section-w" },
      { k: "sectionUpper", label: "MAYÚSCULAS", type: "bool" },
      { k: "sectionTracking", label: "Espaciado letras", type: "range", min: 0, max: 0.3, step: 0.005, unit: "em", css: "--section-tracking" },
      { k: "sectionLine", label: "Línea tras el título", type: "bool" },
      { k: "lineH", label: "Grosor línea", type: "range", min: 0.1, max: 1.5, step: 0.05, unit: "mm", css: "--line-h" },
      { k: "sectionTitleGap", label: "Espacio bajo título", type: "range", min: 0, max: 10, step: 0.2, unit: "mm", css: "--section-title-gap" }
    ]},
    { title: "Elementos (experiencia, formación…)", fields: [
      { k: "itemTitleSize", label: "Tamaño del puesto", type: "range", min: 7, max: 16, step: 0.1, unit: "pt", css: "--item-title-size" },
      { k: "itemTitleW", label: "Peso del puesto", type: "weight", css: "--item-title-w" },
      { k: "itemGap", label: "Espacio entre elementos", type: "range", min: 0, max: 15, step: 0.2, unit: "mm", css: "--item-gap" },
      { k: "bulletGap", label: "Espacio entre viñetas", type: "range", min: 0, max: 4, step: 0.1, unit: "mm", css: "--bullet-gap" },
      { k: "bulletIndent", label: "Sangría viñetas", type: "range", min: 2, max: 10, step: 0.2, unit: "mm", css: "--bullet-indent" }
    ]},
    { title: "Página y columnas", fields: [
      { k: "sidePosition", label: "Columna lateral", type: "select", options: [["right", "Derecha"], ["left", "Izquierda"], ["none", "Sin columna"]] },
      { k: "sideWidth", label: "Ancho lateral", type: "range", min: 40, max: 100, step: 0.5, unit: "mm", css: "--side-w" },
      { k: "marginTop", label: "Margen superior", type: "range", min: 0, max: 30, step: 0.5, unit: "mm", css: "--m-top" },
      { k: "marginBottom", label: "Margen inferior", type: "range", min: 0, max: 30, step: 0.5, unit: "mm", css: "--m-bottom" },
      { k: "marginOuter", label: "Margen exterior", type: "range", min: 0, max: 30, step: 0.5, unit: "mm", css: "--m-outer" },
      { k: "gutter", label: "Separación columnas", type: "range", min: 0, max: 25, step: 0.5, unit: "mm", css: "--m-gutter" },
      { k: "sidePad", label: "Relleno lateral", type: "range", min: 0, max: 20, step: 0.5, unit: "mm", css: "--side-pad" },
      { k: "sectionGap", label: "Espacio entre secciones", type: "range", min: 0, max: 20, step: 0.2, unit: "mm", css: "--section-gap" }
    ]},
    { title: "Columna lateral", fields: [
      { k: "sideSectionGap", label: "Espacio entre bloques", type: "range", min: 0, max: 20, step: 0.2, unit: "mm", css: "--side-section-gap" },
      { k: "sideLineGap", label: "Espacio entre líneas", type: "range", min: 0, max: 6, step: 0.1, unit: "mm", css: "--side-line-gap" },
      { k: "groupGap", label: "Espacio entre grupos", type: "range", min: 0, max: 12, step: 0.2, unit: "mm", css: "--group-gap" },
      { k: "chipStyle", label: "Estilo habilidades", type: "select", options: [["pill", "Etiquetas"], ["plain", "Texto separado por ·"]] },
      { k: "chipSize", label: "Tamaño etiqueta", type: "range", min: 6, max: 11, step: 0.1, unit: "pt", css: "--chip-size" },
      { k: "chipRadius", label: "Redondeo", type: "range", min: 0, max: 6, step: 0.1, unit: "mm", css: "--chip-radius" },
      { k: "chipPadY", label: "Relleno vertical", type: "range", min: 0, max: 3, step: 0.1, unit: "mm", css: "--chip-pad-y" },
      { k: "chipPadX", label: "Relleno horizontal", type: "range", min: 0, max: 6, step: 0.1, unit: "mm", css: "--chip-pad-x" },
      { k: "chipGap", label: "Separación etiquetas", type: "range", min: 0, max: 5, step: 0.1, unit: "mm", css: "--chip-gap" },
      { k: "chipBorderW", label: "Grosor borde", type: "range", min: 0, max: 1, step: 0.05, unit: "mm", css: "--chip-border-w" }
    ]},
    { title: "Colores", fields: [
      { k: "accent", label: "Acento", type: "color", css: "--accent" },
      { k: "text", label: "Texto", type: "color", css: "--text" },
      { k: "nameColor", label: "Nombre y títulos", type: "color", css: "--name-color" },
      { k: "muted", label: "Texto secundario", type: "color", css: "--muted" },
      { k: "pageBg", label: "Fondo página", type: "color", css: "--page-bg" },
      { k: "sideBg", label: "Fondo lateral", type: "color", css: "--side-bg" },
      { k: "sideText", label: "Texto lateral", type: "color", css: "--side-text" },
      { k: "chipBorder", label: "Borde etiquetas", type: "color", css: "--chip-border" },
      { k: "chipBg", label: "Fondo etiquetas", type: "color", css: "--chip-bg" }
    ]}
  ];

  const PRESET_CLASSIC = {
    fontBody: "Inter", fontHeading: "Inter", baseSize: 7.9, lineHeight: 1.22, smallSize: 6.8, sideSize: 7.8,
    nameSize: 30, nameFirstW: "300", nameLastW: "700", nameTracking: -0.03, headlineSize: 8.4, headlineGap: 2,
    showBar: true, barW: 13, barH: 0.6, barGap: 3.4, summaryGap: 3.4,
    sectionSize: 8.4, sectionW: "500", sectionUpper: true, sectionTracking: 0.02, sectionLine: true, lineH: 0.25, sectionTitleGap: 2.6,
    itemTitleSize: 9.8, itemTitleW: "700", itemGap: 2.4, bulletGap: 0.1, bulletIndent: 3.6,
    sidePosition: "right", sideWidth: 61.5, marginTop: 8, marginBottom: 6, marginOuter: 10, gutter: 7.5, sidePad: 5.5, sectionGap: 3.8,
    sideSectionGap: 5, sideLineGap: 1.6, groupGap: 2.8, chipStyle: "pill", chipSize: 6.7, chipRadius: 3, chipPadY: 0.7, chipPadX: 2.6, chipGap: 1.5, chipBorderW: 0.2,
    accent: "#2b47c9", text: "#27272a", nameColor: "#111111", muted: "#6b6b70", pageBg: "#ffffff", sideBg: "#f4f4f5", sideText: "#27272a", chipBorder: "#c9c9cf", chipBg: "#ffffff"
  };
  const PRESETS = {
    "Clásico": PRESET_CLASSIC,
    "Compacto": Object.assign({}, PRESET_CLASSIC, {
      baseSize: 8.6, lineHeight: 1.3, nameSize: 26, headlineSize: 9, sectionGap: 4, itemGap: 3, summaryGap: 4, barGap: 4,
      itemTitleSize: 10, sideSize: 8.2, chipSize: 7, sideSectionGap: 5, groupGap: 3, marginTop: 9, marginBottom: 8
    }),
    "Serif elegante": Object.assign({}, PRESET_CLASSIC, {
      fontBody: "Source Sans 3", fontHeading: "Source Serif 4", baseSize: 9.6, nameFirstW: "400", nameLastW: "700", nameTracking: -0.01,
      accent: "#8a3b12", sideBg: "#faf6f1", chipBorder: "#d9c7b5", sectionTracking: 0.08, sectionW: "600"
    }),
    "Minimal": Object.assign({}, PRESET_CLASSIC, {
      fontBody: "IBM Plex Sans", fontHeading: "IBM Plex Sans", accent: "#111111", sideBg: "#ffffff", showBar: false,
      chipStyle: "plain", sectionLine: false, sectionW: "600", sidePad: 2, gutter: 9
    })
  };

  // ---------- Estado ----------
  const clone = (o) => JSON.parse(JSON.stringify(o));
  function freshState() {
    const s = clone(window.DEFAULT_CV);
    s.format = Object.assign({}, PRESET_CLASSIC, s.format || {});
    return s;
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      s.format = Object.assign({}, PRESET_CLASSIC, s.format || {});
      return s;
    } catch (e) { return null; }
  }
  let state = load() || freshState();
  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    setStatus("Guardando…");
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); setStatus("Guardado ✓"); }
      catch (e) { setStatus("No se pudo guardar en el navegador: usa «Descargar JSON»"); }
    }, 300);
  }

  // ---------- Utilidades ----------
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const lines = (arr) => (arr || []).map((x) => String(x).trim()).filter(Boolean);
  function getPath(path) { return path.split(".").reduce((o, k) => (o == null ? o : o[k]), state); }
  function setPath(path, val) {
    const ks = path.split("."); const last = ks.pop();
    const t = ks.reduce((o, k) => o[k], state); t[last] = val;
  }
  function setStatus(t) { $("#status").textContent = t; }

  // ---------- Render del CV ----------
  function renderCV() {
    const c = state.content, f = state.format;
    applyFormat(f);

    const mainHtml = `
      <header class="cv-header">
        <h1 class="cv-name"><span class="first">${esc(c.firstName)}</span> <span class="last">${esc(c.lastName)}</span></h1>
        ${c.headline ? `<p class="cv-headline">${md(c.headline)}</p>` : ""}
        ${f.showBar ? `<div class="cv-bar" aria-hidden="true"></div>` : ""}
        ${c.summary ? `<p class="cv-summary">${md(c.summary)}</p>` : ""}
      </header>
      ${c.main.map((sec) => `
        <section class="cv-section">
          <h2 class="cv-section-title"><span>${esc(sec.title)}</span></h2>
          ${sec.items.map((it) => {
            const b = lines(it.bullets);
            return `<article class="cv-item">
              ${it.dates ? `<div class="cv-dates">${esc(it.dates)}</div>` : ""}
              ${it.title ? `<h3 class="cv-item-title">${md(it.title)}</h3>` : ""}
              ${it.subtitle ? `<div class="cv-item-sub">${md(it.subtitle)}</div>` : ""}
              ${it.description ? `<p class="cv-item-desc">${md(it.description)}</p>` : ""}
              ${b.length ? `<ul>${b.map((x) => `<li>${md(x)}</li>`).join("")}</ul>` : ""}
            </article>`;
          }).join("")}
        </section>`).join("")}`;

    const sideHtml = c.side.map((sec) => {
      let body = "";
      if (sec.type === "lines") body = `<div class="cv-side-lines">${lines(sec.lines).map((l) => `<p>${md(l)}</p>`).join("")}</div>`;
      if (sec.type === "links") body = (sec.items || []).map((l) => `<div class="cv-link"><div class="cv-link-label">${esc(l.label)}</div>${l.url ? `<div class="cv-link-url"><a href="${esc(l.url)}">${esc(l.url)}</a></div>` : ""}</div>`).join("");
      if (sec.type === "skills") body = (sec.groups || []).map((g) => `<div class="cv-skill-group">${g.title ? `<h3 class="cv-group-title">${esc(g.title)}</h3>` : ""}<ul class="cv-chips">${lines(g.items).map((s) => `<li class="cv-chip">${esc(s)}</li>`).join("")}</ul></div>`).join("");
      if (sec.type === "languages") body = (sec.items || []).map((l) => `<div class="cv-lang"><span class="cv-lang-name">${esc(l.name)}</span><span class="cv-lang-level">${esc(l.level)}</span></div>`).join("");
      return `<section class="cv-side-section cv-side-${esc(sec.type)}">${sec.title ? `<h2 class="cv-side-title">${esc(sec.title)}</h2>` : ""}${body}</section>`;
    }).join("");

    // El contenido principal va primero en el HTML (orden de lectura de los ATS).
    const cv = $("#cv");
    cv.innerHTML = `<div class="cv-main">${mainHtml}</div>` + (f.sidePosition === "none" ? "" : `<aside class="cv-side">${sideHtml}</aside>`);
    document.title = `CV ${c.firstName} ${c.lastName}`.trim();
    requestAnimationFrame(updateGuides);
  }

  function applyFormat(f) {
    const cv = $("#cv");
    FORMAT_GROUPS.forEach((g) => g.fields.forEach((fd) => {
      if (!fd.css) return;
      const v = f[fd.k];
      cv.style.setProperty(fd.css, fd.type === "range" ? v + (fd.unit || "") : v);
    }));
    cv.style.setProperty("--font-body", fontStack(f.fontBody));
    cv.style.setProperty("--font-heading", fontStack(f.fontHeading));
    cv.style.setProperty("--section-case", f.sectionUpper ? "uppercase" : "none");
    cv.className = [
      f.sidePosition === "left" ? "side-left" : "", f.sidePosition === "none" ? "no-side" : "",
      f.sectionLine ? "section-line" : "", f.chipStyle === "plain" ? "chips-plain" : ""
    ].filter(Boolean).join(" ");
    loadFonts([f.fontBody, f.fontHeading]);
  }
  function fontStack(name) {
    const serif = /Merriweather|Lora|Serif|Garamond|Playfair|Georgia|Times/.test(name);
    return `"${name}", ${serif ? 'Georgia, "Times New Roman", serif' : 'Arial, Helvetica, sans-serif'}`;
  }
  let loadedFontsKey = "";
  function loadFonts(names) {
    const g = [...new Set(names)].filter((n) => (FONTS.find((x) => x.name === n) || {}).g);
    const key = g.join("|");
    if (key === loadedFontsKey) return;
    loadedFontsKey = key;
    $("#gfonts").href = g.length ? "https://fonts.googleapis.com/css2?" + g.map((n) => `family=${n.replace(/ /g, "+")}:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400`).join("&") + "&display=swap" : "";
    if (document.fonts) document.fonts.ready.then(() => updateGuides());
  }

  // ---------- Guías de página y zoom ----------
  let zoom = 1;
  function updateGuides() {
    const scaler = $("#scaler");
    scaler.querySelectorAll(".page-guide").forEach((n) => n.remove());
    const cv = $("#cv");
    const pagePx = PAGE_H_MM * MM;
    cv.style.minHeight = PAGE_H_MM + "mm";
    const pages = Math.max(1, Math.ceil((cv.offsetHeight - 2) / pagePx));
    // Rellena hasta el final de la última página para que el fondo lateral llegue abajo
    cv.style.minHeight = `calc(${pages * PAGE_H_MM}mm - 2px)`;
    const hPx = cv.offsetHeight;
    for (let i = 1; i < pages; i++) {
      const d = document.createElement("div");
      d.className = "page-guide";
      d.style.top = (i * pagePx) + "px";
      d.innerHTML = `<span>fin página ${i}</span>`;
      scaler.appendChild(d);
    }
    $("#pageCount").textContent = pages === 1 ? "1 página" : `${pages} páginas`;
    const box = $("#scalerBox");
    box.style.width = (210 * MM * zoom) + "px";
    box.style.height = (hPx * zoom) + "px";
    scaler.style.transform = `scale(${zoom})`;
    $("#zoomLabel").textContent = Math.round(zoom * 100) + "%";
  }
  function setZoom(z) { zoom = Math.min(2, Math.max(0.3, z)); updateGuides(); }
  function fitZoom() { const w = $("#preview").clientWidth - 48; setZoom(Math.min(1.2, w / (210 * MM))); }

  // ---------- Editor de contenido ----------
  const openSet = new Set(["content.main.0.items.0"]);
  const TEMPLATES = {
    mainItem: () => ({ dates: "", title: "Nuevo elemento", subtitle: "", description: "", bullets: [] }),
    mainSection: () => ({ title: "Nueva sección", items: [TEMPLATES.mainItem()] }),
    lines: () => ({ type: "lines", title: "Nueva lista", lines: ["Línea 1"] }),
    links: () => ({ type: "links", title: "Enlaces", items: [{ label: "Web", url: "https://" }] }),
    skills: () => ({ type: "skills", title: "Habilidades", groups: [{ title: "Grupo", items: ["Habilidad"] }] }),
    languages: () => ({ type: "languages", title: "Idiomas", items: [{ name: "Idioma", level: "Nivel" }] }),
    link: () => ({ label: "Enlace", url: "https://" }),
    group: () => ({ title: "Nuevo grupo", items: [] }),
    language: () => ({ name: "Idioma", level: "Nivel" })
  };
  const SIDE_TYPE_LABEL = { lines: "Lista", links: "Enlaces", skills: "Habilidades", languages: "Idiomas" };

  const inp = (path, label, ph = "") => `<label class="field"><span>${label}</span><input type="text" data-path="${path}" value="${esc(getPath(path))}" placeholder="${esc(ph)}"></label>`;
  const area = (path, label, rows = 3, isLines = false) => {
    const v = getPath(path);
    return `<label class="field"><span>${label}</span><textarea rows="${rows}" data-path="${path}" ${isLines ? 'data-lines="1"' : ""}>${esc(isLines ? (v || []).join("\n") : v)}</textarea></label>`;
  };
  const tools = (arrPath, idx, len, what = "") => `
    <button class="icon" data-action="up" data-path="${arrPath}" data-idx="${idx}" ${idx === 0 ? "disabled" : ""} title="Subir ${what}">↑</button>
    <button class="icon" data-action="down" data-path="${arrPath}" data-idx="${idx}" ${idx === len - 1 ? "disabled" : ""} title="Bajar ${what}">↓</button>
    <button class="icon" data-action="dup" data-path="${arrPath}" data-idx="${idx}" title="Duplicar ${what}">⧉</button>
    <button class="icon danger" data-action="remove" data-path="${arrPath}" data-idx="${idx}" title="Eliminar ${what}">✕</button>`;
  function itemBox(path, title, bodyHtml, arrPath, idx, len) {
    return `<details class="item" data-open-key="${path}" ${openSet.has(path) ? "open" : ""}>
      <summary><span class="t">${esc(title || "(sin título)")}</span>${tools(arrPath, idx, len, "elemento")}</summary>
      <div class="body">${bodyHtml}</div></details>`;
  }

  function renderEditor() {
    const c = state.content;
    let h = `<p class="hint">Los cambios se ven al momento y se guardan solos en este navegador. Usa <b>**texto**</b> para negrita.</p>`;
    h += `<div class="card"><div class="card-head"><h3>Cabecera</h3></div>
      <div class="row">${inp("content.firstName", "Nombre")}${inp("content.lastName", "Apellidos")}</div>
      ${inp("content.headline", "Titular")}
      ${area("content.summary", "Resumen", 5)}</div>`;

    h += `<h4 style="margin:16px 0 8px">Columna principal</h4>`;
    c.main.forEach((sec, si) => {
      const sp = `content.main.${si}`;
      h += `<div class="card"><div class="card-head">
        <input class="title-input" data-path="${sp}.title" value="${esc(sec.title)}" title="Título de la sección">
        ${tools("content.main", si, c.main.length, "sección")}</div>`;
      sec.items.forEach((it, ii) => {
        const ip = `${sp}.items.${ii}`;
        h += itemBox(ip, it.title, `
          <div class="row">${inp(ip + ".dates", "Fechas", "ene. 2023 – actualidad")}${inp(ip + ".title", "Título / puesto")}</div>
          ${inp(ip + ".subtitle", "Empresa / centro / subtítulo")}
          ${area(ip + ".description", "Descripción", 2)}
          ${area(ip + ".bullets", "Viñetas (una por línea)", 4, true)}`, sp + ".items", ii, sec.items.length);
      });
      h += `<div class="add-row"><button data-action="add" data-path="${sp}.items" data-tpl="mainItem">+ Añadir elemento</button></div></div>`;
    });
    h += `<div class="add-row"><button data-action="add" data-path="content.main" data-tpl="mainSection">+ Añadir sección principal</button></div>`;

    h += `<h4 style="margin:20px 0 8px">Columna lateral</h4>`;
    c.side.forEach((sec, si) => {
      const sp = `content.side.${si}`;
      h += `<div class="card"><div class="card-head">
        <input class="title-input" data-path="${sp}.title" value="${esc(sec.title)}" title="Título del bloque">
        <span class="tag">${SIDE_TYPE_LABEL[sec.type] || sec.type}</span>
        ${tools("content.side", si, c.side.length, "bloque")}</div>`;
      if (sec.type === "lines") h += area(sp + ".lines", "Líneas (una por línea)", 4, true);
      if (sec.type === "links") {
        sec.items.forEach((l, li) => { h += itemBox(`${sp}.items.${li}`, l.label, `${inp(`${sp}.items.${li}.label`, "Texto")}${inp(`${sp}.items.${li}.url`, "URL")}`, sp + ".items", li, sec.items.length); });
        h += `<div class="add-row"><button data-action="add" data-path="${sp}.items" data-tpl="link">+ Enlace</button></div>`;
      }
      if (sec.type === "skills") {
        sec.groups.forEach((g, gi) => { const gp = `${sp}.groups.${gi}`; h += itemBox(gp, g.title, `${inp(gp + ".title", "Nombre del grupo")}${area(gp + ".items", "Habilidades (una por línea)", 5, true)}`, sp + ".groups", gi, sec.groups.length); });
        h += `<div class="add-row"><button data-action="add" data-path="${sp}.groups" data-tpl="group">+ Grupo</button></div>`;
      }
      if (sec.type === "languages") {
        sec.items.forEach((l, li) => { const lp = `${sp}.items.${li}`; h += itemBox(lp, l.name, `<div class="row">${inp(lp + ".name", "Idioma")}${inp(lp + ".level", "Nivel")}</div>`, sp + ".items", li, sec.items.length); });
        h += `<div class="add-row"><button data-action="add" data-path="${sp}.items" data-tpl="language">+ Idioma</button></div>`;
      }
      h += `</div>`;
    });
    h += `<div class="add-row">
      <button data-action="add" data-path="content.side" data-tpl="lines">+ Lista</button>
      <button data-action="add" data-path="content.side" data-tpl="links">+ Enlaces</button>
      <button data-action="add" data-path="content.side" data-tpl="skills">+ Habilidades</button>
      <button data-action="add" data-path="content.side" data-tpl="languages">+ Idiomas</button></div>`;

    const panel = $("#panel-content");
    const scroll = panel.scrollTop;
    panel.innerHTML = h;
    panel.scrollTop = scroll;
  }

  // ---------- Editor de formato ----------
  function renderFormatEditor() {
    const f = state.format;
    let h = `<p class="hint">Preajustes (sustituyen el formato actual, no el contenido):</p><div class="presets">` +
      Object.keys(PRESETS).map((p) => `<button data-preset="${esc(p)}">${esc(p)}</button>`).join("") + `</div>`;
    FORMAT_GROUPS.forEach((g, gi) => {
      h += `<details class="fgroup" data-gi="${gi}" ${openGroups.has(gi) ? "open" : ""}><summary>${g.title}</summary><div class="body">`;
      g.fields.forEach((fd) => {
        const v = f[fd.k];
        h += `<div class="ctrl"><span>${fd.label}</span>`;
        if (fd.type === "range") {
          h += `<input type="range" data-fk="${fd.k}" min="${fd.min}" max="${fd.max}" step="${fd.step}" value="${v}">
                <span class="num"><input type="number" data-fk="${fd.k}" min="${fd.min}" max="${fd.max}" step="${fd.step}" value="${v}"><small>${fd.unit}</small></span>`;
        } else if (fd.type === "font") {
          const known = FONTS.some((x) => x.name === v);
          h += `<select data-fk="${fd.k}">${(known ? FONTS : FONTS.concat([{ name: v }])).map((x) => `<option ${x.name === v ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select>`;
        } else if (fd.type === "weight") {
          h += `<select data-fk="${fd.k}">${WEIGHTS.map(([w, l]) => `<option value="${w}" ${String(v) === w ? "selected" : ""}>${l}</option>`).join("")}</select>`;
        } else if (fd.type === "select") {
          h += `<select data-fk="${fd.k}">${fd.options.map(([o, l]) => `<option value="${o}" ${v === o ? "selected" : ""}>${l}</option>`).join("")}</select>`;
        } else if (fd.type === "color") {
          h += `<input type="color" data-fk="${fd.k}" value="${esc(v)}"><span class="hex">${esc(v)}</span>`;
        } else if (fd.type === "bool") {
          h += `<input type="checkbox" data-fk="${fd.k}" ${v ? "checked" : ""}>`;
        }
        h += `</div>`;
      });
      h += `</div></details>`;
    });
    const panel = $("#panel-format"); const sc = panel.scrollTop;
    panel.innerHTML = h; panel.scrollTop = sc;
  }
  const openGroups = new Set([0]);
  function findField(k) { for (const g of FORMAT_GROUPS) for (const f of g.fields) if (f.k === k) return f; }

  // ---------- Eventos ----------
  function refreshAll() { renderEditor(); renderFormatEditor(); renderCV(); refreshJson(); save(); }
  function refreshJson() { if ($("#panel-data").classList.contains("active")) $("#jsonArea").value = JSON.stringify(state, null, 2); }

  // Contenido: escritura
  $("#panel-content").addEventListener("input", (e) => {
    const el = e.target; const path = el.dataset.path; if (!path) return;
    setPath(path, el.dataset.lines ? el.value.split("\n") : el.value);
    // actualizar el título del desplegable si cambia
    const det = el.closest("details.item");
    if (det && (/\.(title|label|name)$/.test(path))) { const t = det.querySelector(":scope > summary .t"); if (t && path.startsWith(det.dataset.openKey + ".")) t.textContent = el.value || "(sin título)"; }
    renderCV(); save();
  });
  // Contenido: acciones de estructura
  $("#panel-content").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-action]"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const arr = getPath(b.dataset.path); const i = +b.dataset.idx;
    switch (b.dataset.action) {
      case "add": arr.push(TEMPLATES[b.dataset.tpl]()); openSet.add(`${b.dataset.path}.${arr.length - 1}`); break;
      case "remove": {
        const it = arr[i]; const name = (it && (it.title || it.label || it.name)) || "este elemento";
        if (!confirm(`¿Eliminar «${name}»?`)) return;
        arr.splice(i, 1); break;
      }
      case "dup": arr.splice(i + 1, 0, clone(arr[i])); break;
      case "up": if (i > 0) [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; break;
      case "down": if (i < arr.length - 1) [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; break;
    }
    openSet.clear(); // las rutas cambian al reordenar; evita abrir el elemento equivocado
    if (b.dataset.action === "add") openSet.add(`${b.dataset.path}.${arr.length - 1}`);
    refreshAll();
  });
  $("#panel-content").addEventListener("toggle", (e) => {
    const d = e.target; if (!d.dataset || !d.dataset.openKey) return;
    d.open ? openSet.add(d.dataset.openKey) : openSet.delete(d.dataset.openKey);
  }, true);

  // Formato
  function onFormat(e) {
    const el = e.target; const k = el.dataset.fk; if (!k) return;
    const fd = findField(k);
    let v = fd.type === "bool" ? el.checked : el.value;
    if (fd.type === "range") { v = parseFloat(v); if (isNaN(v)) return; }
    state.format[k] = v;
    if (fd.type === "range") $("#panel-format").querySelectorAll(`[data-fk="${k}"]`).forEach((n) => { if (n !== el) n.value = v; });
    if (fd.type === "color") el.nextElementSibling.textContent = v;
    renderCV(); save();
  }
  $("#panel-format").addEventListener("input", onFormat);
  $("#panel-format").addEventListener("change", onFormat);
  $("#panel-format").addEventListener("toggle", (e) => {
    const d = e.target; if (!d.dataset || d.dataset.gi == null) return;
    d.open ? openGroups.add(+d.dataset.gi) : openGroups.delete(+d.dataset.gi);
  }, true);
  $("#panel-format").addEventListener("click", (e) => {
    const b = e.target.closest("[data-preset]"); if (!b) return;
    state.format = Object.assign({}, PRESETS[b.dataset.preset]);
    refreshAll();
  });

  // Pestañas
  document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".tabs button").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("active", p.id === "panel-" + b.dataset.tab));
    refreshJson();
  }));

  // Barra superior
  $("#btnPrint").addEventListener("click", () => window.print());
  $("#btnSave").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    const slug = `${state.content.firstName}-${state.content.lastName}`.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-");
    a.href = URL.createObjectURL(blob); a.download = `cv-${slug}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $("#fileImport").addEventListener("change", (e) => {
    const file = e.target.files[0]; if (!file) return;
    file.text().then((t) => { applyImported(t); e.target.value = ""; });
  });
  $("#btnReset").addEventListener("click", () => {
    if (!confirm("¿Volver al CV y formato por defecto? Se perderán los cambios no exportados.")) return;
    state = freshState(); refreshAll();
  });
  $("#btnApplyJson").addEventListener("click", () => applyImported($("#jsonArea").value));
  $("#btnCopyJson").addEventListener("click", () => { navigator.clipboard && navigator.clipboard.writeText($("#jsonArea").value); setStatus("JSON copiado"); });
  function applyImported(text) {
    try {
      const s = JSON.parse(text);
      if (!s.content || !Array.isArray(s.content.main) || !Array.isArray(s.content.side)) throw new Error("Falta content.main o content.side");
      s.format = Object.assign({}, PRESET_CLASSIC, s.format || {});
      state = s; refreshAll(); setStatus("JSON importado ✓");
    } catch (err) { alert("JSON no válido: " + err.message); }
  }

  // Zoom
  document.querySelectorAll("[data-zoom]").forEach((b) => b.addEventListener("click", () => {
    const z = b.dataset.zoom; z === "fit" ? fitZoom() : setZoom(Math.round((zoom + parseFloat(z)) * 10) / 10);
  }));
  window.addEventListener("resize", () => updateGuides());
  window.addEventListener("beforeprint", () => { /* el CSS de impresión quita el zoom */ });

  // Inicio
  renderEditor(); renderFormatEditor(); renderCV(); fitZoom();
})();
