/* Al-Athar Studio — Shared Interaction Layer
 * Handles bilingual AR/EN + RTL/LTR, Light/Dark theme, hub filtering,
 * mobile drawer, and subtle intersection-observer reveals.
 */
(function () {
  "use strict";

  var html = document.documentElement;
  var LANG_KEY = "elsersylabs_lang";
  var THEME_KEY = "elsersylabs_theme";

  function applyLang(lang, persist) {
    var safe = lang === "en" ? "en" : "ar";
    html.setAttribute("lang", safe);
    html.setAttribute("dir", safe === "ar" ? "rtl" : "ltr");

    var titleAttr = safe === "ar" ? "data-title-ar" : "data-title-en";
    var pageTitle = document.body && document.body.getAttribute(titleAttr);
    if (pageTitle) {
      document.title = pageTitle;
    }

    var toggleBtns = document.querySelectorAll("[data-lang-toggle]");
    toggleBtns.forEach(function (btn) {
      btn.textContent = safe === "ar" ? "EN" : "العربية";
      btn.setAttribute(
        "aria-label",
        safe === "ar" ? "Switch language to English" : "التبديل إلى اللغة العربية"
      );
    });

    if (persist) {
      try {
        localStorage.setItem(LANG_KEY, safe);
      } catch (e) {}
    }
  }

  function applyTheme(theme, persist) {
    var safe = theme === "dark" ? "dark" : "light";
    html.setAttribute("data-theme", safe);
    var btns = document.querySelectorAll("[data-theme-toggle]");
    btns.forEach(function (btn) {
      var isDark = safe === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      var moon = btn.querySelector("[data-icon-moon]");
      var sun = btn.querySelector("[data-icon-sun]");
      if (moon) moon.style.display = isDark ? "none" : "block";
      if (sun) sun.style.display = isDark ? "block" : "none";
    });

    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, safe);
      } catch (e) {}
    }
  }

  function initPreferences() {
    var savedTheme = html.getAttribute("data-theme") || "light";
    var savedLang = html.getAttribute("lang") || "ar";
    applyLang(savedLang, false);
    applyTheme(savedTheme, false);

    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = html.getAttribute("lang") === "ar" ? "en" : "ar";
        applyLang(next, true);
      });
    });

    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next, true);
      });
    });
  }

  function initMobileMenu() {
    var toggle = document.querySelector("[data-menu-toggle]");
    var drawer = document.querySelector("[data-mobile-drawer]");
    if (!toggle || !drawer) return;

    toggle.addEventListener("click", function () {
      var open = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        drawer.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initFilters() {
    var tabs = document.querySelectorAll("[data-filter]");
    if (!tabs.length) return;
    var wings = document.querySelectorAll("[data-wing]");
    var cards = document.querySelectorAll("[data-category]");

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var filter = tab.getAttribute("data-filter");
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });

        cards.forEach(function (card) {
          var cat = card.getAttribute("data-category");
          var show = filter === "all" || cat === filter;
          card.hidden = !show;
        });

        wings.forEach(function (wing) {
          var visible = wing.querySelectorAll("[data-category]:not([hidden])").length;
          wing.hidden = visible === 0;
        });
      });
    });
  }

  function initInteractivePreviews() {
    document.querySelectorAll("[data-preview-group]").forEach(function (group) {
      var buttons = group.querySelectorAll("[data-preview-target]");
      var panels = group.querySelectorAll("[data-preview-panel]");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var target = btn.getAttribute("data-preview-target");
          buttons.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });
          panels.forEach(function (panel) {
            panel.hidden = panel.getAttribute("data-preview-panel") !== target;
          });
        });
      });
    });
  }

  function initReveals() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!nodes.length) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach(function (n) {
        n.classList.add("is-visible");
      });
      return;
    }

    function revealVisibleOrPassed() {
      var thresholdY = window.innerHeight + 120;
      nodes.forEach(function (n) {
        if (n.classList.contains("is-visible")) return;
        var rect = n.getBoundingClientRect();
        if (rect.top <= thresholdY) {
          n.classList.add("is-visible");
        }
      });
    }

    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.04, rootMargin: "0px 0px -16px 0px" }
      );

      nodes.forEach(function (n) {
        obs.observe(n);
      });
    }

    revealVisibleOrPassed();
    window.addEventListener("hashchange", function () {
      setTimeout(revealVisibleOrPassed, 60);
    });
    window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
    // Safety sweep in case of programmatic anchor jump
    setTimeout(revealVisibleOrPassed, 250);
  }

  function initLightboxAndGallery() {
    var dialog = document.getElementById("shot-lightbox");
    var rail = document.querySelector("[data-gallery-rail]");

    // Gallery horizontal scroll arrows
    document.querySelectorAll("[data-gallery-scroll]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!rail) return;
        var dir = btn.getAttribute("data-gallery-scroll") === "next" ? 1 : -1;
        var isRtl = html.getAttribute("dir") === "rtl";
        var delta = dir * (isRtl ? -1 : 1) * 290;
        rail.scrollBy({ left: delta, behavior: "smooth" });
      });
    });

    if (!dialog) return;

    var imgEl = dialog.querySelector("[data-lb-img]");
    var titleEl = dialog.querySelector("[data-lb-title]");
    var countEl = dialog.querySelector("[data-lb-count]");
    var closeBtn = dialog.querySelector("[data-lb-close]");
    var prevBtn = dialog.querySelector("[data-lb-prev]");
    var nextBtn = dialog.querySelector("[data-lb-next]");

    var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-shot-index]"));
    if (!triggers.length) return;

    var current = 0;

    function getActiveItems() {
      var lang = html.getAttribute("lang") === "en" ? "en" : "ar";
      var seen = {};
      var items = [];
      triggers.forEach(function (el) {
        var idx = parseInt(el.getAttribute("data-shot-index"), 10);
        var src = el.getAttribute(lang === "en" ? "data-src-en" : "data-src-ar");
        var cap = el.getAttribute(lang === "en" ? "data-cap-en" : "data-cap-ar");
        if (src && !seen[idx]) {
          seen[idx] = true;
          items.push({ index: idx, src: src, cap: cap || "" });
        }
      });
      items.sort(function (a, b) { return a.index - b.index; });
      return items;
    }

    function renderAt(idx) {
      var items = getActiveItems();
      if (!items.length) return;
      if (idx < 0) idx = items.length - 1;
      if (idx >= items.length) idx = 0;
      current = idx;
      var item = items[current];
      imgEl.src = item.src;
      imgEl.alt = item.cap;
      titleEl.textContent = item.cap;
      countEl.textContent = (current + 1) + " / " + items.length;
    }

    triggers.forEach(function (el) {
      el.addEventListener("click", function () {
        var idx = parseInt(el.getAttribute("data-shot-index"), 10) || 0;
        renderAt(idx);
        if (typeof dialog.showModal === "function") {
          dialog.showModal();
        } else {
          dialog.setAttribute("open", "");
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", function () { dialog.close(); });
    if (prevBtn) prevBtn.addEventListener("click", function () { renderAt(current - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { renderAt(current + 1); });

    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });

    dialog.addEventListener("keydown", function (e) {
      var isRtl = html.getAttribute("dir") === "rtl";
      if (e.key === "ArrowRight") renderAt(current + (isRtl ? -1 : 1));
      if (e.key === "ArrowLeft") renderAt(current + (isRtl ? 1 : -1));
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPreferences();
    initMobileMenu();
    initFilters();
    initInteractivePreviews();
    initLightboxAndGallery();
    initReveals();
  });
})();
