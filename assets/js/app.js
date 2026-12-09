(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data) return;

  var state = {
    lang: getInitialLang(),
    filter: "all",
    lastTrigger: null
  };

  function getInitialLang() {
    try {
      var saved = localStorage.getItem("site-lang");
      if (saved === "en" || saved === "zh") return saved;
    } catch (e) {}
    return data.config.defaultLang || "en";
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function t(val) {
    if (val && typeof val === "object" && !Array.isArray(val)) {
      return val[state.lang] !== undefined ? val[state.lang] : val.en;
    }
    return val;
  }

  function setText(id, text) {
    var node = document.getElementById(id);
    if (node) node.textContent = text;
  }

  function renderHeader() {
    var ui = data.ui[state.lang];
    setText("brand-name", t(data.config.displayName));
    setText("brand-handle", "@" + data.config.handle);

    document.querySelectorAll("[data-nav]").forEach(function (link) {
      var key = link.getAttribute("data-nav");
      if (ui.nav[key]) link.textContent = ui.nav[key];
    });

    document.querySelectorAll("[data-lang-opt]").forEach(function (opt) {
      var isCurrent = opt.getAttribute("data-lang-opt") === state.lang;
      opt.classList.toggle("active", isCurrent);
    });

    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = t(data.config.displayName) + (state.lang === "zh" ? " · 学术与工程主页" : " · Academic & Engineering Portfolio");
  }

  function renderHero() {
    var hero = data.ui[state.lang].hero;
    setText("hero-badge", hero.badge);
    setText("hero-title", hero.title);
    setText("hero-subtitle", hero.subtitle);
    setText("hero-cta-primary", hero.ctaPrimary);
    setText("hero-privacy-note", hero.privacyNote);
    setText("pillars-title", hero.pillarsTitle);

    var linksWrap = document.getElementById("hero-links");
    linksWrap.innerHTML = "";

    var links = data.config.links;
    if (links.github) {
      var gh = el("a", "link-chip");
      gh.href = links.github;
      gh.target = "_blank";
      gh.rel = "noopener noreferrer";
      gh.innerHTML =
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61a3.18 3.18 0 0 0-1.33-1.76c-1.09-.74.08-.73.08-.73a2.52 2.52 0 0 1 1.84 1.24 2.56 2.56 0 0 0 3.5 1 2.56 2.56 0 0 1 .76-1.6c-2.67-.3-5.47-1.33-5.47-5.93a4.64 4.64 0 0 1 1.24-3.22 4.3 4.3 0 0 1 .12-3.17s1-.32 3.3 1.23a11.38 11.38 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23a4.3 4.3 0 0 1 .12 3.17 4.64 4.64 0 0 1 1.24 3.22c0 4.61-2.81 5.62-5.48 5.92a2.86 2.86 0 0 1 .82 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5z"/></svg>';
      gh.appendChild(el("span", "", hero.githubLabel));
      linksWrap.appendChild(gh);
    }

    if (links.email) {
      var mail = el("a", "link-chip");
      mail.href = links.email;
      mail.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
      mail.appendChild(el("span", "", links.email.replace(/^mailto:/, "")));
      linksWrap.appendChild(mail);
    }

    if (links.scholar) {
      var sch = el("a", "link-chip");
      sch.href = links.scholar;
      sch.target = "_blank";
      sch.rel = "noopener noreferrer";
      sch.appendChild(el("span", "", "Scholar"));
      linksWrap.appendChild(sch);
    }

    var pillarsGrid = document.getElementById("pillars-grid");
    pillarsGrid.innerHTML = "";
    hero.pillars.forEach(function (item) {
      var card = el("article", "pillar-card");
      card.appendChild(el("span", "pillar-code", item.code));
      card.appendChild(el("h3", "pillar-title", item.title));
      card.appendChild(el("p", "pillar-desc", item.desc));
      pillarsGrid.appendChild(card);
    });
  }

  function renderProjects() {
    var sec = data.ui[state.lang].sections.projects;
    setText("projects-eyebrow", sec.eyebrow);
    setText("projects-title", sec.title);
    setText("projects-subtitle", sec.subtitle);

    var filterBar = document.getElementById("filter-bar");
    filterBar.innerHTML = "";
    sec.filters.forEach(function (f) {
      var btn = el("button", "filter-btn" + (state.filter === f.id ? " active" : ""), f.label);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", state.filter === f.id ? "true" : "false");
      btn.addEventListener("click", function () {
        state.filter = f.id;
        renderProjects();
      });
      filterBar.appendChild(btn);
    });

    var grid = document.getElementById("projects-grid");
    grid.innerHTML = "";

    var list = data.projects.filter(function (p) {
      return state.filter === "all" || p.category === state.filter;
    });

    list.forEach(function (proj) {
      var card = el("article", "project-card");

      var top = el("div", "project-top");
      top.appendChild(el("span", "project-domain", t(proj.domain)));

      var meta = el("div", "project-period-role");
      meta.appendChild(el("span", "role-badge", t(proj.role)));
      meta.appendChild(el("span", "", t(proj.period)));
      top.appendChild(meta);
      card.appendChild(top);

      card.appendChild(el("h3", "project-title", t(proj.title)));
      card.appendChild(el("p", "project-summary", t(proj.summary)));

      if (proj.metrics && proj.metrics.length) {
        var metricsRow = el("div", "project-metrics");
        proj.metrics.forEach(function (m) {
          var chip = el("div", "metric-chip");
          chip.appendChild(el("span", "metric-label", t(m.label)));
          chip.appendChild(el("span", "metric-val", m.value));
          metricsRow.appendChild(chip);
        });
        card.appendChild(metricsRow);
      }

      var bullets = t(proj.bullets);
      if (bullets && bullets.length) {
        var ul = el("ul", "project-bullets");
        bullets.forEach(function (b) {
          ul.appendChild(el("li", "", b));
        });
        card.appendChild(ul);
      }

      var bottom = el("div", "project-bottom");
      var tags = el("div", "tag-row");
      proj.tags.forEach(function (tag) {
        tags.appendChild(el("span", "tag", tag));
      });
      bottom.appendChild(tags);

      var detailBtn = el("button", "details-btn", sec.viewDetails + " →");
      detailBtn.type = "button";
      detailBtn.addEventListener("click", function () {
        openModal(proj, detailBtn);
      });
      bottom.appendChild(detailBtn);

      card.appendChild(bottom);
      grid.appendChild(card);
    });
  }

  function renderBackground() {
    var sec = data.ui[state.lang].sections.background;
    setText("bg-eyebrow", sec.eyebrow);
    setText("bg-title", sec.title);
    setText("edu-col-title", sec.eduTitle);
    setText("honors-col-title", sec.honorsTitle);

    var eduWrap = document.getElementById("education-list");
    eduWrap.innerHTML = "";
    data.education.forEach(function (edu) {
      var card = el("div", "edu-card");
      card.appendChild(el("span", "edu-period", t(edu.period)));
      card.appendChild(el("h4", "edu-degree", t(edu.degree)));
      card.appendChild(el("p", "edu-secondary", t(edu.secondary)));
      card.appendChild(el("p", "edu-inst", t(edu.institution)));
      card.appendChild(el("p", "edu-focus", t(edu.focus)));
      eduWrap.appendChild(card);
    });

    var honorsWrap = document.getElementById("honors-list");
    honorsWrap.innerHTML = "";
    data.honors.forEach(function (h) {
      var row = el("div", "honor-item");
      row.appendChild(el("div", "honor-year", h.year));

      var body = el("div");
      body.appendChild(el("h4", "honor-title", t(h.title)));

      var sub = el("div", "honor-sub");
      sub.appendChild(el("span", "honor-award", t(h.award)));
      sub.appendChild(el("span", "", "· " + t(h.note)));
      body.appendChild(sub);

      row.appendChild(body);
      honorsWrap.appendChild(row);
    });
  }

  function renderSkills() {
    var sec = data.ui[state.lang].sections.skills;
    setText("skills-eyebrow", sec.eyebrow);
    setText("skills-title", sec.title);

    var grid = document.getElementById("skills-grid");
    grid.innerHTML = "";
    data.skills.forEach(function (group) {
      var card = el("div", "skill-card");
      card.appendChild(el("h3", "skill-cat", t(group.category)));
      var row = el("div", "tag-row");
      group.items.forEach(function (item) {
        row.appendChild(el("span", "tag", item));
      });
      card.appendChild(row);
      grid.appendChild(card);
    });
  }

  function renderFooter() {
    var f = data.ui[state.lang].footer;
    setText("footer-owner", t(data.config.displayName) + " (" + data.config.handle + ")");
    setText("footer-text", f.text);
    setText("footer-privacy", f.privacy);
    setText("back-to-top", f.backToTop + " ↑");
  }

  function openModal(proj, triggerEl) {
    state.lastTrigger = triggerEl || null;
    var labels = data.ui[state.lang].modal;
    var modal = document.getElementById("project-modal");

    setText("modal-domain", t(proj.domain));
    setText("modal-period", t(proj.period));
    setText("modal-title", t(proj.title));
    setText("modal-role-label", labels.role);
    setText("modal-role", t(proj.role));
    setText("modal-summary", t(proj.summary));
    setText("modal-highlights-label", labels.highlights);
    setText("modal-arch-label", labels.architecture);

    var metricsWrap = document.getElementById("modal-metrics");
    metricsWrap.innerHTML = "";
    (proj.metrics || []).forEach(function (m) {
      var chip = el("div", "metric-chip");
      chip.appendChild(el("span", "metric-label", t(m.label)));
      chip.appendChild(el("span", "metric-val", m.value));
      metricsWrap.appendChild(chip);
    });

    var bulletsWrap = document.getElementById("modal-bullets");
    bulletsWrap.innerHTML = "";
    (t(proj.bullets) || []).forEach(function (b) {
      bulletsWrap.appendChild(el("li", "", b));
    });

    var specsWrap = document.getElementById("modal-specs");
    specsWrap.innerHTML = "";
    (t(proj.specs) || []).forEach(function (s) {
      var row = el("div", "spec-row");
      row.appendChild(el("div", "spec-key", s.k));
      row.appendChild(el("div", "spec-val", s.v));
      specsWrap.appendChild(row);
    });

    var tagsWrap = document.getElementById("modal-tags");
    tagsWrap.innerHTML = "";
    (proj.tags || []).forEach(function (tag) {
      tagsWrap.appendChild(el("span", "tag", tag));
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close").focus();
  }

  function closeModal() {
    var modal = document.getElementById("project-modal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (state.lastTrigger && typeof state.lastTrigger.focus === "function") {
      state.lastTrigger.focus();
    }
  }

  function renderAll() {
    renderHeader();
    renderHero();
    renderProjects();
    renderBackground();
    renderSkills();
    renderFooter();
  }

  function bindEvents() {
    document.getElementById("lang-toggle").addEventListener("click", function () {
      state.lang = state.lang === "en" ? "zh" : "en";
      try {
        localStorage.setItem("site-lang", state.lang);
      } catch (e) {}
      renderAll();
    });

    document.getElementById("theme-toggle").addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") || "light";
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("site-theme", next);
      } catch (e) {}
    });

    var menuBtn = document.getElementById("mobile-menu-btn");
    var drawer = document.getElementById("mobile-drawer");
    menuBtn.addEventListener("click", function () {
      var isOpen = !drawer.hidden;
      drawer.hidden = isOpen;
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        drawer.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("project-modal").addEventListener("click", function (e) {
      if (e.target === this) closeModal();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });
  }

  bindEvents();
  renderAll();
})();
