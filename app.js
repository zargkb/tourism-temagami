/* Tourism Temagami — The Trip Log
   One authored motion grammar: the route line draws with the reader,
   portage stamps ink in as sections are passed, entries settle onto the page. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── Nav height → overlay seam ── */
  var nav = document.querySelector(".nav");
  function setNavH() {
    if (nav) document.documentElement.style.setProperty("--navh", nav.offsetHeight + "px");
  }
  setNavH();
  window.addEventListener("resize", setNavH);

  /* ── Mobile index ── */
  var burger = document.querySelector(".nav-burger");
  var index = document.getElementById("nav-index");
  if (burger && index) {
    burger.addEventListener("click", function () {
      var open = index.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close index" : "Open index");
      document.body.classList.toggle("nav-open", open);
    });
    index.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        index.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      }
    });
  }

  /* ── Entries ink in on arrival ── */
  var inkTargets = document.querySelectorAll(
    ".entry-title, .entry-meta, .entry-body, .ledger-facts, .plate, .plate-lead-text, .register, .embed-slot, .night-title, .night-text, .night-ctas, .hero-manifest, .hero-cta"
  );
  if (!reduceMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("inked");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    inkTargets.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top > window.innerHeight) {
        el.classList.add("pre");
        io.observe(el);
      }
    });
  }

  /* ── The route line: one red path down the whole log ── */
  var gutter = document.querySelector(".route-gutter");
  var svg = document.querySelector(".route-svg");
  var path = document.querySelector(".route-path");
  var sections = Array.prototype.slice.call(
    document.querySelectorAll("#about, #activities, #winter, #places, #events, #plan")
  );
  var stampLabels = {
    about: "P · 01",
    activities: "P · 02",
    winter: "P · 03",
    places: "P · 04",
    events: "P · 05",
    plan: "Take-out"
  };
  var stamps = [];
  var pathLength = 0;

  function buildRoute() {
    if (!svg || !path || !gutter) return;
    var h = document.documentElement.scrollHeight;
    var w = gutter.offsetWidth;
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    var mid = Math.max(w * 0.5, 10);
    var amp = Math.min(w * 0.24, 16);
    var d = "M " + mid + " 0";
    var side = 1;
    sections.forEach(function (sec) {
      var y = sec.offsetTop + 8;
      d += " L " + (mid + side * amp) + " " + Math.max(y - 160, 0);
      d += " L " + mid + " " + y;
      side = -side;
    });
    d += " L " + mid + " " + h;
    path.setAttribute("d", d);
    pathLength = path.getTotalLength();
    if (!reduceMotion) {
      path.style.strokeDasharray = String(pathLength);
    }

    // Portage stamps at each boundary
    stamps.forEach(function (s) { s.el.remove(); });
    stamps = sections.map(function (sec) {
      var el = document.createElement("div");
      el.className = "portage-stamp";
      if (sec.id === "winter" || sec.id === "plan") el.classList.add("on-dark");
      el.textContent = stampLabels[sec.id] || "P";
      el.style.top = sec.offsetTop + 26 + "px";
      gutter.appendChild(el);
      return { el: el, y: sec.offsetTop };
    });
    drawRoute();
  }

  function drawRoute() {
    if (!path || !pathLength) return;
    var doc = document.documentElement;
    var scrollBottom = window.scrollY + window.innerHeight;
    var progress = Math.min(scrollBottom / doc.scrollHeight, 1);
    if (!reduceMotion) {
      path.style.strokeDashoffset = String(pathLength * (1 - progress));
    }
    stamps.forEach(function (s) {
      if (scrollBottom > s.y + 120) s.el.classList.add("stamped");
    });
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () {
        drawRoute();
        ticking = false;
      });
    }
  }, { passive: true });

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(buildRoute, 180);
  });

  /* ── Live registers: clear the loading label once the widget renders ── */
  function watchWidgets() {
    var wells = document.querySelectorAll(".widget-well");
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      var pending = 0;
      wells.forEach(function (well) {
        if (well.classList.contains("loaded")) return;
        var widget = well.firstElementChild;
        var grown = widget && (widget.offsetHeight > 60 || (widget.shadowRoot && widget.shadowRoot.childElementCount > 0));
        if (grown) {
          well.classList.add("loaded");
          buildRoute();
        } else {
          pending += 1;
        }
      });
      if (pending === 0 || tries > 40) {
        clearInterval(timer);
        wells.forEach(function (well) {
          if (!well.classList.contains("loaded")) well.classList.add("failed");
        });
      }
    }, 700);
  }

  window.addEventListener("load", function () {
    buildRoute();
    watchWidgets();
  });
  buildRoute();
})();
