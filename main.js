import { profile, experience, skills, projects } from "./data.js";

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Simple text fields
$$("[data-field]").forEach((el) => (el.textContent = profile[el.dataset.field] ?? ""));
document.title = `${profile.name} — ${profile.role}`;
$("[data-name-initials]").textContent = "✦ " + profile.name.split(" ").map((w) => w[0]).join("");
const year = $("#year");
if (year) year.textContent = new Date().getFullYear();

// About + skills
$('[data-list="about"]').innerHTML = profile.about.map((p) => `<p>${esc(p)}</p>`).join("");
$('[data-list="skills"]').innerHTML = skills.map((s) => `<li>${esc(s)}</li>`).join("");

// Projects
$('[data-list="projects"]').innerHTML = projects
  .map((p) => {
    const media = p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" />` : `<span>✦</span>`;
    const links = [p.live && ["Live", p.live], p.repo && ["Code", p.repo]]
      .filter(Boolean)
      .map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${l} ↗</a>`)
      .join("");
    return `<article class="card card--${esc(p.color || "opal")} reveal">
      <div class="card__img">${media}</div>
      <div class="card__body">
        <p class="card__meta">${esc(p.year)} · ${p.tags.map(esc).join(" · ")}</p>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.text)}</p>
        ${links ? `<div class="card__links">${links}</div>` : ""}
      </div>
    </article>`;
  })
  .join("");

// Experience
$('[data-list="experience"]').innerHTML = experience
  .map((e) => `<li class="reveal">
      <span class="when">${esc(e.when)}</span>
      <div><h3>${esc(e.title)}</h3><p class="place">${esc(e.place)}</p><p>${esc(e.text)}</p></div>
    </li>`)
  .join("");

if (profile.cvFile) {
  const cv = $("[data-cv]");
  cv.href = profile.cvFile;
  cv.setAttribute("download", "");
  cv.hidden = false;
}

// Contact
const mail = $("[data-email]");
mail.textContent = profile.email;
mail.href = `mailto:${profile.email}`;
$('[data-list="links"]').innerHTML = profile.links
  .map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`)
  .join("");

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target))),
  { threshold: 0.15 }
);
$$(".reveal").forEach((el) => io.observe(el));
