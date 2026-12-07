/* ==========================================================================
   InfoVista Hub — script.js
   Vanilla JavaScript, no dependencies. Everything here runs in the browser;
   there is no backend. Each feature degrades gracefully if JavaScript is off.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     0. Helpers
     --------------------------------------------------------------------- */
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  // Every page declares <body data-root="./"> or "../" so links built in JS work
  // from both the root and the /articles/ + /categories/ sub-folders.
  var ROOT = document.body.getAttribute("data-root") || "./";

  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { /* private mode / storage disabled — ignore */ }
    return null;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------------------------------------------------------------------
     1. Theme (light / dark)
     The initial value is applied by a tiny inline script in <head> so the
     page never flashes the wrong colours; this part handles the toggle.
     --------------------------------------------------------------------- */
  var themeBtn = $("#themeToggle");
  function applyTheme(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    store("infovista-theme", mode);
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
      themeBtn.setAttribute("aria-label", mode === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "dark" ? "#0a0817" : "#7c3aed");
  }
  if (themeBtn) {
    applyTheme(document.documentElement.getAttribute("data-theme") || "light");
    themeBtn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  /* ---------------------------------------------------------------------
     2. Announcement bar
     --------------------------------------------------------------------- */
  var topbar = $("#topbar");
  if (topbar) {
    if (store("infovista-topbar") === "closed") topbar.hidden = true;
    var closeBtn = $("#topbarClose");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        topbar.hidden = true;
        store("infovista-topbar", "closed");
      });
    }
  }

  /* ---------------------------------------------------------------------
     3. Mobile navigation + categories dropdown
     --------------------------------------------------------------------- */
  var nav = $("#primaryNav");
  var menuBtn = $("#menuToggle");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.getAttribute("data-open") === "true";
      nav.setAttribute("data-open", open ? "false" : "true");
      menuBtn.setAttribute("aria-expanded", open ? "false" : "true");
    });
    // close the panel when a link inside it is followed
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.setAttribute("data-open", "false");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  $$(".has-menu").forEach(function (wrap) {
    var btn = $("button.nav-link", wrap);
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var open = wrap.getAttribute("data-open") === "true";
      $$(".has-menu").forEach(function (w) { w.setAttribute("data-open", "false"); });
      wrap.setAttribute("data-open", open ? "false" : "true");
      btn.setAttribute("aria-expanded", open ? "false" : "true");
    });
    // desktop: open on hover for pointer devices
    wrap.addEventListener("mouseenter", function () {
      if (window.matchMedia("(min-width: 961px)").matches) {
        wrap.setAttribute("data-open", "true");
        btn.setAttribute("aria-expanded", "true");
      }
    });
    wrap.addEventListener("mouseleave", function () {
      if (window.matchMedia("(min-width: 961px)").matches) {
        wrap.setAttribute("data-open", "false");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-menu")) {
      $$(".has-menu").forEach(function (w) { w.setAttribute("data-open", "false"); });
    }
  });

  /* ---------------------------------------------------------------------
     4. Search
     Articles come from assets/js/data.js (window.INFOVISTA_ARTICLES) so the
     index is a few kilobytes and searching is instant and offline.
     --------------------------------------------------------------------- */
  var ARTICLES = window.INFOVISTA_ARTICLES || [];

  function searchArticles(query, limit) {
    var q = query.trim().toLowerCase();
    if (!q) return [];
    var terms = q.split(/\s+/).filter(Boolean);
    var scored = [];
    ARTICLES.forEach(function (a) {
      var haystackTitle = a.t.toLowerCase();
      var haystackTags = (a.tags || []).join(" ").toLowerCase();
      var haystackBody = (a.e + " " + a.cn).toLowerCase();
      var score = 0;
      var matchedAll = true;
      terms.forEach(function (term) {
        var hit = 0;
        if (haystackTitle.indexOf(term) > -1) hit += 6;
        if (haystackTags.indexOf(term) > -1) hit += 4;
        if (haystackBody.indexOf(term) > -1) hit += 2;
        if (!hit) matchedAll = false;
        score += hit;
      });
      if (matchedAll && score > 0) scored.push({ a: a, score: score });
    });
    scored.sort(function (x, y) { return y.score - x.score; });
    return scored.slice(0, limit || 8).map(function (s) { return s.a; });
  }

  function resultRow(a) {
    return '<a class="sr-item" href="' + ROOT + a.s + '">' +
      '<img src="' + ROOT + a.i + '" alt="" width="62" height="44" loading="lazy">' +
      '<span><span class="sr-t">' + escapeHtml(a.t) + '</span>' +
      '<span class="sr-m">' + escapeHtml(a.cn) + " &middot; " + escapeHtml(a.r) + " min read</span></span>" +
      "</a>";
  }

  var searchPanel = $("#searchPanel");
  var searchInput = $("#siteSearch");
  var searchResults = $("#searchResults");
  var searchOpeners = $$("[data-search-open]");

  function openSearch() {
    if (!searchPanel) return;
    searchPanel.setAttribute("data-open", "true");
    document.body.style.overflow = "hidden";
    if (searchInput) { searchInput.value = ""; searchInput.focus(); }
    if (searchResults) searchResults.innerHTML = '<p class="search-empty">Start typing to search all ' + ARTICLES.length + " articles.</p>";
  }
  function closeSearch() {
    if (!searchPanel) return;
    searchPanel.setAttribute("data-open", "false");
    document.body.style.overflow = "";
  }
  searchOpeners.forEach(function (b) { b.addEventListener("click", openSearch); });
  $$("[data-search-close]").forEach(function (b) { b.addEventListener("click", closeSearch); });
  if (searchPanel) {
    searchPanel.addEventListener("click", function (e) {
      if (e.target === searchPanel) closeSearch();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeSearch();
      if (nav) nav.setAttribute("data-open", "false");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }
    // "/" focuses search, like most documentation sites
    if (e.key === "/" && document.activeElement.tagName !== "INPUT" &&
        document.activeElement.tagName !== "TEXTAREA") {
      e.preventDefault();
      openSearch();
    }
  });

  if (searchInput && searchResults) {
    searchInput.addEventListener("input", function () {
      var q = searchInput.value;
      if (!q.trim()) {
        searchResults.innerHTML = '<p class="search-empty">Start typing to search all ' + ARTICLES.length + " articles.</p>";
        return;
      }
      var hits = searchArticles(q, 8);
      if (!hits.length) {
        searchResults.innerHTML = '<p class="search-empty">No articles match &ldquo;' + escapeHtml(q) +
          '&rdquo;. Try a broader word such as <em>web</em>, <em>sleep</em> or <em>money</em>.</p>';
        return;
      }
      searchResults.innerHTML = hits.map(resultRow).join("");
    });
  }

  /* ---- search.html: full result list driven by ?q= ---- */
  var searchPageResults = $("#searchPageResults");
  if (searchPageResults) {
    var params = new URLSearchParams(window.location.search);
    var q = (params.get("q") || "").trim();
    var pageInput = $("#searchPageInput");
    var heading = $("#searchPageTitle");
    if (pageInput) pageInput.value = q;
    if (!q) {
      searchPageResults.innerHTML = '<p class="muted">Type a word above, or browse the ' +
        '<a href="index.html#categories">categories</a>.</p>';
    } else {
      var all = searchArticles(q, 50);
      if (heading) heading.textContent = all.length + " result" + (all.length === 1 ? "" : "s") + " for \u201c" + q + "\u201d";
      searchPageResults.innerHTML = all.length
        ? all.map(function (a) {
            return '<article class="card reveal"><a class="card-media" href="' + ROOT + a.s + '">' +
              '<img src="' + ROOT + a.i + '" alt="Cover image for ' + escapeHtml(a.t) + '" width="640" height="360" loading="lazy">' +
              '<span class="chip">' + escapeHtml(a.cn) + "</span></a>" +
              '<div class="card-body"><h3><a href="' + ROOT + a.s + '">' + escapeHtml(a.t) + "</a></h3>" +
              "<p>" + escapeHtml(a.e) + "</p>" +
              '<div class="card-meta"><span>' + escapeHtml(a.d) + '</span><span class="sep"></span>' +
              "<span>" + escapeHtml(a.r) + " min read</span></div></div></article>";
          }).join("")
        : '<p class="muted">Nothing matched. Try one of these: ' +
          '<a href="search.html?q=technology">technology</a>, <a href="search.html?q=sleep">sleep</a>, ' +
          '<a href="search.html?q=interest">interest</a>.</p>';
    }
  }

  /* ---------------------------------------------------------------------
     5. Homepage: category filter + Load More
     All cards are in the HTML (good for SEO and for visitors without JS);
     this only decides which ones are visible.
     --------------------------------------------------------------------- */
  var latestGrid = $("#latestGrid");
  if (latestGrid) {
    var cards = $$(".card", latestGrid);
    var filterBtns = $$("[data-filter]");
    var loadMoreBtn = $("#loadMore");
    var PAGE = 6;
    var activeFilter = "all";
    var shown = PAGE;

    function pool() {
      return cards.filter(function (c) {
        return activeFilter === "all" || c.getAttribute("data-category") === activeFilter;
      });
    }
    function render() {
      var list = pool();
      cards.forEach(function (c) { c.hidden = true; });
      list.slice(0, shown).forEach(function (c) { c.hidden = false; });
      if (loadMoreBtn) {
        var remaining = list.length - Math.min(shown, list.length);
        loadMoreBtn.hidden = remaining <= 0;
        loadMoreBtn.textContent = "Load more articles (" + remaining + " left)";
      }
      var empty = $("#filterEmpty");
      if (empty) empty.hidden = list.length !== 0;
    }
    filterBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        activeFilter = b.getAttribute("data-filter");
        shown = PAGE;
        filterBtns.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
        render();
      });
    });
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", function () { shown += PAGE; render(); });
    }
    render();
  }

  /* ---------------------------------------------------------------------
     6. Reading progress bar
     --------------------------------------------------------------------- */
  var progress = $("#progressBar");
  if (progress) {
    var updateProgress = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      progress.style.width = Math.min(100, Math.max(0, pct)) + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }

  /* ---------------------------------------------------------------------
     7. Table of contents: smooth scroll + active section highlight
     --------------------------------------------------------------------- */
  var toc = $("#tocList");
  if (toc && "IntersectionObserver" in window) {
    var links = $$("a", toc);
    var targets = links.map(function (a) {
      return document.getElementById(a.getAttribute("href").slice(1));
    }).filter(Boolean);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-90px 0px -70% 0px", threshold: 0 });
    targets.forEach(function (t) { io.observe(t); });
  }

  /* ---------------------------------------------------------------------
     8. Back to top
     --------------------------------------------------------------------- */
  var toTop = $("#toTop");
  if (toTop) {
    var toggleTop = function () {
      toTop.setAttribute("data-show", window.scrollY > 600 ? "true" : "false");
    };
    window.addEventListener("scroll", toggleTop, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    toggleTop();
  }

  /* ---------------------------------------------------------------------
     9. Share buttons + copy link
     Uses the real share endpoints; nothing is posted on the user's behalf
     without them clicking through on the destination site.
     --------------------------------------------------------------------- */
  $$("[data-share]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var kind = btn.getAttribute("data-share");
      var url = encodeURIComponent(window.location.href);
      var title = encodeURIComponent(document.title);
      var map = {
        facebook: "https://www.facebook.com/sharer/sharer.php?u=" + url,
        x: "https://twitter.com/intent/tweet?url=" + url + "&text=" + title,
        linkedin: "https://www.linkedin.com/sharing/share-offsite/?url=" + url,
        whatsapp: "https://wa.me/?text=" + title + "%20" + url,
        telegram: "https://t.me/share/url?url=" + url + "&text=" + title,
        email: "mailto:?subject=" + title + "&body=" + url
      };
      if (kind === "copy") {
        var done = function () {
          var original = btn.getAttribute("aria-label");
          btn.setAttribute("aria-label", "Link copied");
          btn.classList.add("is-copied");
          setTimeout(function () {
            btn.setAttribute("aria-label", original);
            btn.classList.remove("is-copied");
          }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(window.location.href).then(done, function () { window.prompt("Copy this link:", window.location.href); });
        } else {
          window.prompt("Copy this link:", window.location.href);
        }
        return;
      }
      if (map[kind]) window.open(map[kind], "_blank", "noopener,noreferrer,width=680,height=560");
    });
  });

  /* ---------------------------------------------------------------------
     10. Forms (frontend only — see README for connecting a real service)
     --------------------------------------------------------------------- */
  $$("form[data-form='newsletter'], form[data-form='contact']").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.parentNode.querySelector(".form-status, .form-inline-status");
      var email = form.querySelector("input[type='email']");
      var name = form.querySelector("input[name='name']");
      var message = form.querySelector("textarea[name='message']");
      var ok = true;

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) ok = false;
      if (form.getAttribute("data-form") === "contact") {
        if (name && name.value.trim().length < 2) ok = false;
        if (message && message.value.trim().length < 10) ok = false;
      }

      if (!status) return;
      status.setAttribute("data-show", "true");
      if (!ok) {
        status.setAttribute("data-tone", "info");
        status.textContent = "Please check the highlighted fields — the email needs to look like name@example.com" +
          (form.getAttribute("data-form") === "contact" ? " and the message needs at least 10 characters." : ".");
        return;
      }
      status.setAttribute("data-tone", "info");
      status.textContent = form.getAttribute("data-form") === "newsletter"
        ? "Thanks! This form is a front-end demo, so nothing was sent. Connect a newsletter service (see README) to collect addresses."
        : "Thanks — this form is a front-end demo and has no server behind it yet. Email us directly at the address on this page, or connect a form service (see README).";
      form.reset();
    });
  });

  /* ---------------------------------------------------------------------
     11. Ad slots
     Two jobs: (a) hide a slot that has no ad code pasted in yet, and
     (b) hide a slot whose ad failed to load (ad blocker, no fill, network
     error) so the page never shows an empty box with a gap.
     --------------------------------------------------------------------- */
  function checkAdSlots() {
    $$(".ad-slot").forEach(function (slot) {
      // Adsterra injects an iframe (banner/native) or an <ins> element. If one
      // of those exists and has real size, the slot is filled: show the frame
      // and the "Advertisement" label. Otherwise leave it invisible.
      // Adsterra Native Banner: the network fills a container <div> of its own.
      // That slot must stay in the layout while it loads, so it is never
      // collapsed — we only add the frame + label once something is inside.
      var nativeBox = slot.querySelector("[id^='container-']");
      if (nativeBox) {
        slot.classList.add("has-native");
        slot.classList.remove("is-collapsed");
        var nh = nativeBox.getBoundingClientRect().height;
        slot.classList.toggle("is-filled", nh > 30);
        return;
      }
      var creative = slot.querySelector("iframe, ins, img");
      var filled = false;
      if (creative) {
        var r = creative.getBoundingClientRect();
        filled = r.height > 20 && r.width > 20;
      }
      slot.classList.toggle("is-filled", filled);
      slot.classList.toggle("is-collapsed", !filled);
      // an empty ad should not leave a bordered widget behind in the sidebar
      var wrap = slot.closest(".ad-widget");
      if (wrap) wrap.classList.toggle("is-collapsed", !filled);
    });
  }
  // Ad scripts load asynchronously, so check a few times after load.
  window.addEventListener("load", function () {
    checkAdSlots();
    setTimeout(checkAdSlots, 1500);
    setTimeout(checkAdSlots, 4000);
  });

  /* ---------------------------------------------------------------------
     12. Reveal-on-scroll (progressive enhancement only)
     --------------------------------------------------------------------- */
  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          ro.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.05 });
    $$(".reveal").forEach(function (el) { ro.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------------------------------------------------------------------
     13. Footer year
     --------------------------------------------------------------------- */
  $$("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
