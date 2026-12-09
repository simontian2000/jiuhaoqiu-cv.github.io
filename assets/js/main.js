const DATA_FILES = {
  profile: "data/profile.json",
  experience: "data/experience.json",
  projects: "data/projects.json",
  education: "data/education.json",
  skills: "data/skills.json"
};

let currentLanguage = "zh";
let siteData = null;
let uiText = null;

const $ = (selector, root = document) => root.querySelector(selector);

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function localized(value) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value[currentLanguage] ?? value.zh ?? value.en ?? "";
  }
  return value ?? "";
}

async function loadJSON(path) {
  const response = await fetch(path, { cache: "no-cache" });
  if (!response.ok) throw new Error(`Unable to load ${path}: ${response.status}`);
  return response.json();
}

async function loadAllData() {
  const [profile, experience, projects, education, skills, zh, en] = await Promise.all([
    loadJSON(DATA_FILES.profile),
    loadJSON(DATA_FILES.experience),
    loadJSON(DATA_FILES.projects),
    loadJSON(DATA_FILES.education),
    loadJSON(DATA_FILES.skills),
    loadJSON("i18n/zh-CN.json"),
    loadJSON("i18n/en.json")
  ]);
  siteData = { profile, experience, projects, education, skills };
  uiText = { zh, en };
}

function t(path) {
  return path.split(".").reduce((value, key) => value?.[key], uiText[currentLanguage]) ?? path;
}

function renderMetrics(metrics = []) {
  if (!metrics.length) return "";
  return `<div class="metric-grid">${metrics.map(metric => `
    <div class="metric">
      <strong>${escapeHTML(localized(metric.value))}</strong>
      <span>${escapeHTML(localized(metric.label))}</span>
      ${metric.detail ? `<span>${escapeHTML(localized(metric.detail))}</span>` : ""}
    </div>`).join("")}</div>`;
}

function renderProfile(profile) {
  const links = (profile.links || []).map(link => `
    <a href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(localized(link.label))}</a>
  `).join("");
  return `
    <header class="hero">
      <p class="eyebrow">${escapeHTML(localized(profile.eyebrow))}</p>
      <h1>${escapeHTML(localized(profile.name))}</h1>
      <p class="alternate">${escapeHTML(localized(profile.alternateName))}</p>
      <p class="role">${escapeHTML(localized(profile.role))}</p>
      <p class="intro">${escapeHTML(localized(profile.summary))}</p>
      <div class="meta"><span>${escapeHTML(localized(profile.location))}</span>${links}</div>
      ${renderMetrics(profile.metrics)}
    </header>`;
}

function renderExperience(items) {
  const visible = items.filter(item => item.visible !== false).sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  return visible.map(item => `
    <article class="entry">
      <div class="entry-head">
        <h3>${escapeHTML(localized(item.company))}</h3>
        <span class="date">${escapeHTML(item.period || "")}</span>
      </div>
      <p class="subtitle">${escapeHTML(localized(item.position))}${item.location ? ` · ${escapeHTML(localized(item.location))}` : ""}</p>
      <ul>${(item.highlights || []).map(point => `
        <li><strong>${escapeHTML(localized(point.title))}：</strong>${escapeHTML(localized(point.description))}</li>
      `).join("")}</ul>
    </article>`).join("");
}

function renderProjects(items) {
  const visible = items.filter(item => item.visible !== false).sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  if (!visible.length) return `<p>${escapeHTML(t("labels.empty"))}</p>`;
  return visible.map(item => `
    <article class="entry">
      <span class="tag">${escapeHTML(localized(item.category))}</span>
      <div class="entry-head">
        <h3>${escapeHTML(localized(item.title))}</h3>
        <span class="date">${escapeHTML(item.period || "")}</span>
      </div>
      <p>${escapeHTML(localized(item.summary))}</p>
      ${(item.contributions || []).length ? `
        <p><strong>${escapeHTML(t("labels.contributions"))}</strong></p>
        <ul>${item.contributions.map(point => `<li>${escapeHTML(localized(point))}</li>`).join("")}</ul>
      ` : ""}
      ${item.status ? `<div class="project-status"><strong>${escapeHTML(t("labels.status"))}：</strong>${escapeHTML(localized(item.status))}</div>` : ""}
      ${(item.metrics || []).length ? `
        <div class="project-metrics">${item.metrics.map(metric => `
          <div class="project-metric">
            <strong>${escapeHTML(localized(metric.value))}</strong>
            <span>${escapeHTML(localized(metric.label))}</span>
            ${metric.detail ? `<span>${escapeHTML(localized(metric.detail))}</span>` : ""}
          </div>`).join("")}</div>
      ` : ""}
      ${item.link ? `<p><a href="${escapeHTML(item.link)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("labels.viewProject"))} →</a></p>` : ""}
    </article>`).join("");
}

function renderEducation(items) {
  const visible = items.filter(item => item.visible !== false).sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  return visible.map(item => `
    <article class="entry">
      <div class="entry-head">
        <h3>${escapeHTML(localized(item.school))}</h3>
        <span class="date">${escapeHTML(item.period || "")}</span>
      </div>
      <p class="subtitle">${escapeHTML(localized(item.degree))} · ${escapeHTML(localized(item.major))}</p>
      ${localized(item.details) ? `<p>${escapeHTML(localized(item.details))}</p>` : ""}
      ${(item.achievements || []).length ? `<ul>${item.achievements.map(a => `<li>${escapeHTML(localized(a))}</li>`).join("")}</ul>` : ""}
    </article>`).join("");
}

function renderSkills(items) {
  const visible = items.filter(item => item.visible !== false).sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  return `<div class="skills-grid">${visible.map(group => `
    <section class="skill-group">
      <h3>${escapeHTML(localized(group.category))}</h3>
      <ul>${(group.items || []).map(item => `<li>${escapeHTML(localized(item))}</li>`).join("")}</ul>
    </section>`).join("")}</div>`;
}

function section(id, number, title, content) {
  return `<section class="section" id="${id}">
    <h2 class="section-title"><span class="section-number">${number}</span>${escapeHTML(title)}</h2>
    ${content || `<p>${escapeHTML(t("labels.empty"))}</p>`}
  </section>`;
}

function renderPage() {
  const profile = siteData.profile;
  const labels = uiText[currentLanguage];
  document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";
  document.title = currentLanguage === "zh" ? "九号球 · CV | NO.9" : "NO.9 · CV";
  const description = currentLanguage === "zh"
    ? "九号球 / NO.9 — 供应链管理、国际关务、流程优化与数字化实践。"
    : "NO.9 — Supply chain, customs operations, process improvement and digitalization.";
  $('meta[name="description"]')?.setAttribute("content", description);
  $('meta[property="og:title"]')?.setAttribute("content", document.title);
  $('meta[property="og:description"]')?.setAttribute("content", description);
  $('meta[name="twitter:title"]')?.setAttribute("content", document.title);
  $('meta[name="twitter:description"]')?.setAttribute("content", description);

  $("#zh-btn").setAttribute("aria-pressed", String(currentLanguage === "zh"));
  $("#en-btn").setAttribute("aria-pressed", String(currentLanguage === "en"));
  $("#print-btn").textContent = t("labels.print");

  const navItems = [
    ["experience", "experience"],
    ["projects", "projects"],
    ["education", "education"],
    ["skills", "skills"]
  ];
  const nav = `<nav aria-label="CV sections">${navItems.map(([id, key]) =>
    `<a href="#${id}">${escapeHTML(t(`nav.${key}`))}</a>`
  ).join("")}</nav>`;

  $("#cv").innerHTML =
    renderProfile(profile) +
    nav +
    section("experience", "01", t("sections.experience"), renderExperience(siteData.experience)) +
    section("projects", "02", t("sections.projects"), renderProjects(siteData.projects)) +
    section("education", "03", t("sections.education"), renderEducation(siteData.education)) +
    section("skills", "04", t("sections.skills"), renderSkills(siteData.skills));

  $("#site-footer").textContent = t("labels.footer");
}

function setLanguage(language, updateURL = true) {
  currentLanguage = language === "en" ? "en" : "zh";
  if (siteData && uiText) renderPage();
  if (updateURL) {
    const url = new URL(window.location.href);
    if (currentLanguage === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    window.history.replaceState({}, "", url);
  }
}

async function init() {
  $("#zh-btn").addEventListener("click", () => setLanguage("zh"));
  $("#en-btn").addEventListener("click", () => setLanguage("en"));
  $("#print-btn").addEventListener("click", () => window.print());

  currentLanguage = new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "zh";
  try {
    await loadAllData();
    renderPage();
  } catch (error) {
    console.error(error);
    $("#cv").innerHTML = `<p class="error">${currentLanguage === "zh" ? "内容加载失败，请检查 data/ 和 i18n/ 文件。" : "Content failed to load. Check the data/ and i18n/ files."}</p>`;
  }
}

document.addEventListener("DOMContentLoaded", init);
