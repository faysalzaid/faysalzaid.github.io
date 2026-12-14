(function () {
  "use strict";
  var P = window.PORTFOLIO || {};
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safeUrl(u) {
    u = String(u || "").trim();
    return /^(https?:|mailto:|#|\/)/i.test(u) ? u : "";
  }
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  var ICON = {
    repo: '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.71 1.71.75.75 0 0 1-1.07 1.05A2.5 2.5 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.71A2.5 2.5 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.09a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/></svg>',
    code: '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><path d="m11.28 3.22 4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L13.94 8l-3.72-3.72a.75.75 0 0 1 1.06-1.06Zm-6.56 0a.75.75 0 0 1 1.06 1.06L2.06 8l3.72 3.72a.75.75 0 0 1-1.06 1.06L.47 8.53a.75.75 0 0 1 0-1.06Z"/></svg>',
    live: '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><path d="M3.75 2h3.5a.75.75 0 0 1 0 1.5h-3.5a.25.25 0 0 0-.25.25v8.5c0 .14.11.25.25.25h8.5a.25.25 0 0 0 .25-.25v-3.5a.75.75 0 0 1 1.5 0v3.5A1.75 1.75 0 0 1 12.25 14h-8.5A1.75 1.75 0 0 1 2 12.25v-8.5C2 2.78 2.78 2 3.75 2Zm6.85-.5h3.65a.25.25 0 0 1 .25.25v3.65a.25.25 0 0 1-.43.18L12.78 4.3 9.28 7.78a.75.75 0 0 1-1.06-1.06l3.5-3.5-1.29-1.29a.25.25 0 0 1 .18-.43Z"/></svg>',
  };
  var LANG = {
    "javascript": "#f1e05a", "node.js": "#f1e05a", "express": "#f1e05a", "typescript": "#3178c6",
    "python": "#3572a5", "django": "#3572a5", "flask": "#3572a5", "odoo": "#714b67", "go": "#00add8",
    "react": "#61dafb", "next.js": "#8b949e", "html": "#e34c26", "css": "#563d7c", "tailwind css": "#38bdf8",
    "mysql": "#4479a1", "postgresql": "#336791", "php": "#4f5d95", "java": "#b07219", "streamlit": "#ff4b4b",
  };
  function langColor(t) {
    var k = String(t || "").toLowerCase();
    return LANG[k] || "hsl(" + (hash(k) % 360) + " 60% 55%)";
  }

  var first = ((P.name || "dev").split(" ")[0] || "dev");
  var user = first.toLowerCase().replace(/[^a-z0-9]/g, "") || "dev";

  // ---------- Basics ----------
  document.title = (P.name ? P.name + " · " : "") + (P.role || "Portfolio");
  $("brand-name").textContent = user;
  $("hero-name").textContent = P.name || "";
  $("hero-role").textContent = '"' + (P.role || "") + '"';
  $("hero-tagline").textContent = P.tagline || "";
  $("footer-name").textContent = P.name || "";
  $("year").textContent = new Date().getFullYear();
  if (!P.available) $("status").style.display = "none";
  var resume = safeUrl(P.resumeUrl);
  if (!resume || resume === "#") $("resume-btn").style.display = "none";
  else $("resume-btn").href = resume;

  // ---------- Terminal ----------
  var stack = [];
  (P.skills || []).forEach(function (g) { stack = stack.concat(g.items || []); });
  var ps1 = '<span class="ps1">' + esc(user) + "@dev<b>:~</b>$</span> ";
  var script = [
    { cmd: "whoami", out: '<span class="c-str">' + esc(P.name) + "</span>" },
    { cmd: "cat role.txt", out: esc(P.role) },
    { cmd: "ls ~/stack", out: '<span class="c-blue">' + stack.slice(0, 8).map(esc).join("  ") + "</span>" },
    { cmd: "git status", out: P.available
        ? 'On branch <span class="c-green">main</span>\n<span class="c-green">✔ open to work</span>, ready to ship.'
        : 'On branch <span class="c-green">main</span>\nnothing to commit, working tree clean' },
    { cmd: "echo $LOCATION", out: '<span class="c-orange">' + esc(P.location) + "</span>" },
  ];
  var term = $("term-body");
  function finalPrompt() {
    var p = document.createElement("p");
    p.innerHTML = ps1 + '<span class="tcur"></span>';
    term.appendChild(p);
  }
  if (reduce) {
    term.innerHTML = script.map(function (s) {
      return "<p>" + ps1 + esc(s.cmd) + "</p><p>" + s.out + "</p>";
    }).join("");
    finalPrompt();
  } else {
    (function run(i) {
      if (i >= script.length) return finalPrompt();
      var line = document.createElement("p");
      line.innerHTML = ps1 + '<span class="typed"></span><span class="tcur"></span>';
      term.appendChild(line);
      var typed = line.querySelector(".typed"), cmd = script[i].cmd, n = 0;
      (function type() {
        typed.textContent = cmd.slice(0, ++n);
        if (n < cmd.length) return setTimeout(type, 45 + Math.random() * 50);
        setTimeout(function () {
          line.querySelector(".tcur").remove();
          var out = document.createElement("p");
          out.innerHTML = script[i].out;
          term.appendChild(out);
          setTimeout(function () { run(i + 1); }, 380);
        }, 260);
      })();
    })(0);
  }

  // ---------- Decorative commit grid ----------
  (function () {
    var seed = hash(P.name || "dev");
    function rnd() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }
    var cells = [];
    for (var i = 0; i < 53 * 7; i++) {
      var r = rnd(), lvl = r < 0.35 ? 0 : r < 0.6 ? 1 : r < 0.8 ? 2 : r < 0.93 ? 3 : 4;
      cells.push('<i class="l' + lvl + '"></i>');
    }
    $("contrib").innerHTML = cells.join("");
  })();

  // ---------- About ----------
  $("about-text").innerHTML =
    "<h3># " + esc(P.name) + "</h3>" +
    (P.about || []).map(function (p, i) { return "<p" + (i === 0 ? ' class="lead"' : "") + ">" + esc(p) + "</p>"; }).join("") +
    '<div class="meta"><span><span class="c-dim">location:</span> ' + esc(P.location) + "</span>" +
    (P.available ? '<span><span class="c-dim">status:</span> <span class="c-green">open to work</span></span>' : "") + "</div>";
  $("stats").innerHTML = (P.stats || []).map(function (s) {
    return '<div class="stat reveal"><strong>' + esc(s.value) + "</strong><span>" + esc(s.label) + "</span></div>";
  }).join("");

  // ---------- Skills as JSON ----------
  (function () {
    var groups = P.skills || [];
    var lines = ['<span class="c-dim">{</span>'];
    groups.forEach(function (g, gi) {
      var key = String(g.group || "").toLowerCase().replace(/[^a-z0-9]+/g, "_");
      var items = (g.items || []).map(function (s) { return '<span class="c-str">"' + esc(s) + '"</span>'; });
      lines.push('  <span class="c-key">"' + esc(key) + '"</span>: [' + items.join(", ") + "]" + (gi < groups.length - 1 ? "," : ""));
    });
    lines.push('<span class="c-dim">}</span>');
    $("skills-code").innerHTML = lines.map(function (l) { return '<span class="ln">' + l + "</span>"; }).join("");
  })();

  // ---------- Projects ----------
  var projects = P.projects || [];
  $("repos").innerHTML = projects.map(function (p) {
    var repo = safeUrl(p.repo), live = safeUrl(p.live), tags = p.tags || [];
    var name = esc(p.title);
    return '<article class="repo reveal" data-tags="' + esc(tags.join("|")) + '">' +
      '<div class="repo-top">' + ICON.repo +
      (repo ? '<a class="repo-name" href="' + esc(repo) + '" target="_blank" rel="noopener">' + name + "</a>" : '<span class="repo-name">' + name + "</span>") +
      (p.featured ? '<span class="pill star">★ featured</span>' : '<span class="pill">Public</span>') + "</div>" +
      "<p>" + esc(p.description) + "</p>" +
      '<div class="repo-foot">' +
      tags.map(function (t) { return '<span class="lang"><i style="background:' + langColor(t) + '"></i>' + esc(t) + "</span>"; }).join("") +
      (repo ? '<a href="' + esc(repo) + '" target="_blank" rel="noopener">' + ICON.code + "source</a>" : "") +
      (live ? '<a href="' + esc(live) + '" target="_blank" rel="noopener">' + ICON.live + "live</a>" : "") +
      "</div></article>";
  }).join("");

  var counts = {};
  projects.forEach(function (p) { (p.tags || []).forEach(function (t) { counts[t] = (counts[t] || 0) + 1; }); });
  var top = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).slice(0, 5);
  $("filters").innerHTML = ["all"].concat(top).map(function (t, i) {
    return '<button class="filter' + (i === 0 ? " active" : "") + '" data-tag="' + esc(t) + '">--' + esc(t === "all" ? "all" : "lang=" + t) + "</button>";
  }).join("");
  $("filters").addEventListener("click", function (e) {
    var btn = e.target.closest(".filter");
    if (!btn) return;
    var tag = btn.getAttribute("data-tag");
    document.querySelectorAll(".filter").forEach(function (b) { b.classList.toggle("active", b === btn); });
    document.querySelectorAll(".repo").forEach(function (card) {
      var tags = card.getAttribute("data-tags").split("|");
      card.classList.toggle("hide", tag !== "all" && tags.indexOf(tag) === -1);
    });
  });

  // ---------- Experience as git log ----------
  var exp = P.experience || [];
  if (!exp.length) $("experience").style.display = "none";
  $("gitlog").innerHTML = exp.map(function (x, i) {
    var h = hash((x.role || "") + (x.company || "") + (x.period || "")).toString(16);
    while (h.length < 7) h = "0" + h;
    return '<div class="commit">' +
      '<span class="hash">commit ' + h.slice(0, 7) + "</span>" +
      (i === 0 ? ' <span class="head">(<b>HEAD -&gt; main</b>)</span>' : "") +
      "<h3>" + esc(x.role) + ' <span class="at">@ ' + esc(x.company) + "</span></h3>" +
      '<div class="date">Date: ' + esc(x.period) + "</div>" +
      "<ul>" + (x.points || []).map(function (pt) { return "<li>" + esc(pt) + "</li>"; }).join("") + "</ul></div>";
  }).join("");

  // ---------- Contact ----------
  var c = P.contact || {};
  if (c.email) $("contact-email").href = "mailto:" + c.email;
  var rows = [
    ["email", c.email, c.email ? "mailto:" + c.email : ""],
    ["github", c.github, c.github],
    ["linkedin", c.linkedin, c.linkedin],
    ["twitter", c.twitter, c.twitter],
  ];
  $("contact-list").innerHTML = rows.filter(function (r) { return r[1]; }).map(function (r) {
    var url = safeUrl(r[2]);
    var label = String(r[1]).replace(/^https?:\/\/(www\.)?/, "");
    return '<li><span class="k">' + r[0] + ":</span>" +
      (url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) + "</a>" : '<span class="v">' + esc(label) + "</span>") + "</li>";
  }).join("");

  // ---------- Theme ----------
  $("theme-toggle").addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme-choice", next); } catch (e) {}
  });

  // ---------- Nav ----------
  var tabs = $("tabs");
  $("menu-btn").addEventListener("click", function () { tabs.classList.toggle("open"); });
  tabs.addEventListener("click", function () { tabs.classList.remove("open"); });
  var tabMap = {};
  tabs.querySelectorAll("a").forEach(function (a) { tabMap[a.getAttribute("href").slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting && tabMap[en.target.id]) {
        Object.keys(tabMap).forEach(function (k) { tabMap[k].classList.toggle("active", k === en.target.id); });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("section[id]").forEach(function (s) { spy.observe(s); });

  // ---------- Reveal ----------
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(function (el, i) {
    el.style.transitionDelay = Math.min((i % 4) * 60, 180) + "ms";
    io.observe(el);
  });
})();
