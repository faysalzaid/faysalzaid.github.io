(function () {
  "use strict";
  var P = window.PORTFOLIO || {};
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safeUrl(u) {
    u = String(u || "").trim();
    return /^(https?:|mailto:|#|\/)/i.test(u) ? u : "";
  }

  var ICONS = {
    github: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.42c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/></svg>',
    external: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    folder: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
  };

  // ---------- Hero ----------
  var first = (P.name || "").split(" ")[0] || "Portfolio";
  document.title = (P.name ? P.name + " · " : "") + (P.role || "Portfolio");
  $("hero-name").textContent = P.name || "";
  $("logo-name").textContent = P.name || "Portfolio";
  $("logo-mark").textContent = first.charAt(0).toUpperCase();
  $("footer-name").textContent = P.name || "";
  $("year").textContent = new Date().getFullYear();
  $("hero-tagline").textContent = P.tagline || "";
  if (!P.available) $("badge").style.display = "none";
  var resume = safeUrl(P.resumeUrl);
  if (!resume || resume === "#") $("resume-btn").style.display = "none";
  else $("resume-btn").href = resume;

  // Typewriter for the role line
  (function type() {
    var el = $("hero-role"), text = P.role || "", i = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = text; return; }
    (function step() {
      el.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(step, 45);
    })();
  })();

  $("stats").innerHTML = (P.stats || []).map(function (s) {
    return '<div class="stat"><strong>' + esc(s.value) + "</strong><span>" + esc(s.label) + "</span></div>";
  }).join("");

  // ---------- About ----------
  $("about-text").innerHTML = (P.about || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  var skillsFlat = [];
  (P.skills || []).forEach(function (g) { skillsFlat = skillsFlat.concat(g.items.slice(0, 2)); });
  $("code-block").innerHTML =
    '<span class="tk-k">const</span> <span class="tk-p">developer</span> = {\n' +
    '  name: <span class="tk-s">"' + esc(P.name) + '"</span>,\n' +
    '  role: <span class="tk-s">"' + esc(P.role) + '"</span>,\n' +
    '  stack: [' + skillsFlat.slice(0, 5).map(function (s) { return '<span class="tk-s">"' + esc(s) + '"</span>'; }).join(", ") + "],\n" +
    '  openToWork: <span class="tk-b">' + (P.available ? "true" : "false") + "</span>,\n" +
    '  <span class="tk-p">build</span>(idea) {\n' +
    '    <span class="tk-k">return</span> ship(idea, { quality: <span class="tk-s">"high"</span> });\n' +
    "  },\n};\n" +
    '<span class="tk-c">// let\'s work together ↓</span>';

  // ---------- Skills ----------
  $("skills-grid").innerHTML = (P.skills || []).map(function (g) {
    return '<div class="card skill-card reveal"><h3>' + esc(g.group) + '</h3><div class="chips">' +
      g.items.map(function (s) { return '<span class="chip">' + esc(s) + "</span>"; }).join("") + "</div></div>";
  }).join("");

  // ---------- Projects ----------
  var projects = P.projects || [];
  $("projects-grid").innerHTML = projects.map(function (p) {
    var repo = safeUrl(p.repo), live = safeUrl(p.live);
    return '<article class="card project reveal' + (p.featured ? " featured" : "") + '" data-tags="' + esc((p.tags || []).join("|")) + '">' +
      '<div class="project-top"><span class="folder">' + ICONS.folder + '</span><span class="project-links">' +
      (repo ? '<a href="' + esc(repo) + '" target="_blank" rel="noopener" aria-label="Source code">' + ICONS.github + "</a>" : "") +
      (live ? '<a href="' + esc(live) + '" target="_blank" rel="noopener" aria-label="Live site">' + ICONS.external + "</a>" : "") +
      "</span></div>" +
      (p.featured ? '<div class="star">Featured</div>' : "") +
      "<h3>" + esc(p.title) + "</h3><p>" + esc(p.description) + "</p>" +
      '<div class="chips">' + (p.tags || []).map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div></article>";
  }).join("");

  // Filter buttons built from the most common tags
  var counts = {};
  projects.forEach(function (p) { (p.tags || []).forEach(function (t) { counts[t] = (counts[t] || 0) + 1; }); });
  var topTags = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).slice(0, 5);
  $("filters").innerHTML = ["All"].concat(topTags).map(function (t, i) {
    return '<button class="filter' + (i === 0 ? " active" : "") + '" data-tag="' + esc(t) + '">' + esc(t) + "</button>";
  }).join("");
  $("filters").addEventListener("click", function (e) {
    var btn = e.target.closest(".filter");
    if (!btn) return;
    document.querySelectorAll(".filter").forEach(function (b) { b.classList.toggle("active", b === btn); });
    var tag = btn.getAttribute("data-tag");
    document.querySelectorAll(".project").forEach(function (card) {
      var tags = card.getAttribute("data-tags").split("|");
      card.classList.toggle("hide", tag !== "All" && tags.indexOf(tag) === -1);
    });
  });

  // Spotlight that follows the cursor on project cards
  document.addEventListener("pointermove", function (e) {
    var card = e.target.closest && e.target.closest(".project");
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  });

  // ---------- Experience ----------
  $("timeline").innerHTML = (P.experience || []).map(function (x) {
    return '<li class="card tl-item reveal"><div class="tl-head"><div><h3>' + esc(x.role) + '</h3><span class="company">' + esc(x.company) +
      "</span></div><time>" + esc(x.period) + "</time></div><ul>" +
      (x.points || []).map(function (pt) { return "<li>" + esc(pt) + "</li>"; }).join("") + "</ul></li>";
  }).join("");
  if (!(P.experience || []).length) $("experience").style.display = "none";

  // ---------- Contact ----------
  var c = P.contact || {};
  if (c.email) $("contact-email").href = "mailto:" + c.email;
  var socials = [
    ["github", c.github, "GitHub"],
    ["linkedin", c.linkedin, "LinkedIn"],
    ["twitter", c.twitter, "X"],
    ["mail", c.email ? "mailto:" + c.email : "", "Email"],
  ];
  $("socials").innerHTML = socials.filter(function (s) { return safeUrl(s[1]); }).map(function (s) {
    return '<a href="' + esc(safeUrl(s[1])) + '" target="_blank" rel="noopener" aria-label="' + s[2] + '">' + ICONS[s[0]] + "</a>";
  }).join("");

  // ---------- Theme ----------
  $("theme-toggle").addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // ---------- Nav ----------
  var nav = document.querySelector(".nav"), links = $("nav-links");
  $("menu-btn").addEventListener("click", function () { links.classList.toggle("open"); });
  links.addEventListener("click", function () { links.classList.remove("open"); });
  window.addEventListener("scroll", function () { nav.classList.toggle("scrolled", window.scrollY > 20); }, { passive: true });

  // Highlight the nav link of the section in view
  var navMap = {};
  links.querySelectorAll("a").forEach(function (a) { navMap[a.getAttribute("href").slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting && navMap[en.target.id]) {
        Object.keys(navMap).forEach(function (k) { navMap[k].classList.toggle("active", k === en.target.id); });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach(function (s) { spy.observe(s); });

  // ---------- Reveal on scroll ----------
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el, i) {
    el.style.transitionDelay = Math.min((i % 6) * 70, 350) + "ms";
    io.observe(el);
  });
})();
