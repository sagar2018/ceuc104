/* ============================================================================
   CEUC104 — Shared Navigation, Path Helper & Progressive UI Enhancement
   ============================================================================ */

(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  var NAV_ITEMS = [
    { key: "home", label: "Home", href: "index.html" },
    { key: "course", label: "Course", href: "course.html" },
    { key: "theory", label: "Theory", href: "theory.html" },
    { key: "sessions", label: "Sessions", href: "sessions.html" },
    { key: "practicals", label: "Practicals", href: "practicals.html" },
    { key: "lab-manuals", label: "Lab Manuals", href: "lab-manuals.html" },
    { key: "mini-project", label: "Mini Project", href: "mini-project.html" },
    { key: "resources", label: "Resources", href: "resources.html" },
    { key: "evaluation", label: "Evaluation", href: "evaluation.html" }
  ];

  function getSiteRoot() {
    var meta = document.querySelector('meta[name="ceuc104-root"]');
    return (meta && meta.getAttribute("content")) || "./";
  }

  function is404Page() {
    return document.body && document.body.getAttribute("data-page") === "404";
  }

  function get404BasePrefix() {
    var path = window.location.pathname || "/";
    var marker = "/ceuc104/";
    var idx = path.indexOf(marker);
    if (idx !== -1) return path.slice(0, idx + marker.length);
    if (path === "/ceuc104") return "/ceuc104/";
    return "/";
  }

  function resolvePath(relPath) {
    if (!relPath) return "";
    if (/^(https?:|mailto:|#)/i.test(relPath)) return relPath;
    var clean = relPath.replace(/^\.?\//, "");
    if (is404Page() && /^https?:/i.test(window.location.protocol)) {
      return get404BasePrefix() + clean;
    }
    return getSiteRoot() + clean;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function statusClass(status) {
    var s = String(status || "").toLowerCase();
    if (s === "published" || s === "available" || s === "final") return "status-published";
    return "status-unavailable";
  }

  function renderStatus(status) {
    var label = status || "Final";
    return '<span class="status-label ' + statusClass(label) + '">' + esc(label) + "</span>";
  }

  function buildHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var active = (document.body && document.body.getAttribute("data-nav")) || "";

    var navLinks = NAV_ITEMS.map(function (item) {
      var cls = item.key === active ? ' class="active" aria-current="page"' : "";
      return '<li><a href="' + esc(resolvePath(item.href)) + '"' + cls + ">" + esc(item.label) + "</a></li>";
    }).join("");

    header.innerHTML =
      '<div class="container header-inner">' +
        '<a class="brand-link" href="' + esc(resolvePath("index.html")) + '">' +
          '<span class="brand-mark" aria-hidden="true">OOP</span>' +
          '<span class="brand-text">' +
            '<span class="brand-code">CEUC104</span>' +
            '<span class="brand-sub">Object-Oriented Programming &middot; Java 25</span>' +
          "</span>" +
        "</a>" +
        '<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="primary-navigation">' +
          '<span aria-hidden="true">&#9776;</span> Menu' +
        "</button>" +
        '<nav id="primary-navigation" class="primary-nav" aria-label="Primary">' +
          '<ul class="nav-list">' + navLinks + "</ul>" +
        "</nav>" +
      "</div>";

    var toggle = header.querySelector(".nav-toggle");
    var nav = header.querySelector(".primary-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && nav.classList.contains("is-open")) {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.focus();
        }
      });
    }
  }

  function buildFooter() {
    var footer = document.querySelector(".site-footer");
    if (!footer) return;
    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          "<div>" +
            "<h3>CEUC104 &mdash; Object-Oriented Programming</h3>" +
            "<p>Charotar University of Science and Technology (CHARUSAT)</p>" +
            "<p>B.Tech Semester II &middot; Even Semester 2026&ndash;27 &middot; Java 25</p>" +
          "</div>" +
          "<div>" +
            "<h3>Course &amp; Theory</h3>" +
            "<ul>" +
              '<li><a href="' + esc(resolvePath("course.html")) + '">Course Overview</a></li>' +
              '<li><a href="' + esc(resolvePath("theory.html")) + '">Theory Units</a></li>' +
              '<li><a href="' + esc(resolvePath("sessions.html")) + '">Sessions</a></li>' +
            "</ul>" +
          "</div>" +
          "<div>" +
            "<h3>Laboratory &amp; Project</h3>" +
            "<ul>" +
              '<li><a href="' + esc(resolvePath("practicals.html")) + '">Practical Schedule</a></li>' +
              '<li><a href="' + esc(resolvePath("lab-manuals.html")) + '">Lab Manuals</a></li>' +
              '<li><a href="' + esc(resolvePath("mini-project.html")) + '">Mini Project (CECMS)</a></li>' +
            "</ul>" +
          "</div>" +
          "<div>" +
            "<h3>Assessment &amp; References</h3>" +
            "<ul>" +
              '<li><a href="' + esc(resolvePath("evaluation.html")) + '">Evaluation</a></li>' +
              '<li><a href="' + esc(resolvePath("resources.html")) + '">Resources</a></li>' +
              '<li><a href="' + esc(resolvePath("index.html")) + '">Home</a></li>' +
            "</ul>" +
          "</div>" +
        "</div>" +
        '<div class="footer-bottom">' +
          "<span>&copy; 2026&ndash;2027 CHARUSAT</span>" +
          "<span>CEUC104 &middot; Object-Oriented Programming</span>" +
        "</div>" +
      "</div>";
  }

  function rewrite404Links() {
    if (!is404Page() || !/^https?:/i.test(window.location.protocol)) return;
    document.querySelectorAll("main a[data-site-href]").forEach(function (a) {
      a.setAttribute("href", resolvePath(a.getAttribute("data-site-href")));
    });
    document.querySelectorAll("link[data-site-href]").forEach(function (el) {
      el.setAttribute("href", resolvePath(el.getAttribute("data-site-href")));
    });
  }

  function buildToc() {
    var tocNav = document.querySelector("[data-auto-toc]");
    var article = document.querySelector("[data-toc-source]");
    if (!tocNav || !article) return;

    var headings = article.querySelectorAll("h2[id], h3[id]");
    if (!headings.length) {
      tocNav.style.display = "none";
      return;
    }

    var list = document.createElement("ul");
    list.className = "toc-list";
    headings.forEach(function (h) {
      var li = document.createElement("li");
      if (h.tagName === "H3") li.className = "toc-sub";
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent.trim();
      li.appendChild(a);
      list.appendChild(li);
    });
    tocNav.appendChild(list);
  }

  function enhanceCodeBlocks() {
    document.querySelectorAll(".code-wrap pre").forEach(function (pre) {
      var wrap = pre.parentNode;
      if (wrap.querySelector(".copy-code-btn")) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-code-btn";
      btn.textContent = "Copy";
      btn.setAttribute("aria-label", "Copy code snippet");
      btn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(pre.textContent).then(function () {
            btn.textContent = "Copied";
            setTimeout(function () { btn.textContent = "Copy"; }, 1800);
          }).catch(function () {
            btn.textContent = "Failed";
            setTimeout(function () { btn.textContent = "Copy"; }, 1800);
          });
        }
      });
      wrap.appendChild(btn);
    });
  }

  function initScrollTop() {
    if (document.querySelector(".scroll-top-btn")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "scroll-top-btn no-print";
    btn.setAttribute("aria-label", "Back to top");
    btn.innerHTML = "&uarr;";
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.body.appendChild(btn);

    function onScroll() {
      btn.classList.toggle("is-visible", window.pageYOffset > 320);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initPrintButtons() {
    document.querySelectorAll("[data-print-page]").forEach(function (btn) {
      btn.addEventListener("click", function () { window.print(); });
    });
  }

  window.CEUC104_UI = {
    resolvePath: resolvePath,
    esc: esc,
    renderStatus: renderStatus,
    statusClass: statusClass
  };

  function init() {
    rewrite404Links();
    buildHeader();
    buildFooter();
    buildToc();
    enhanceCodeBlocks();
    initScrollTop();
    initPrintButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
