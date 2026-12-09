/* LAK Wedding Collection — navigation, progress, lazy slides, video playback, reveals. No libraries. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Mobile menu */
  var burger = $("#burger"), menu = $("#menu");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  burger.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* Scroll progress + active link */
  var bar = $("#progress"), links = $$(".links a", menu);
  var targets = ["home", "collection", "customisation", "contact"].map(function (id) { return document.getElementById(id); });
  var ticking = false;
  function onScroll() {
    ticking = false;
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, scrollY / max) : 0) + ")";
    var cur = 0, probe = scrollY + innerHeight * 0.4;
    targets.forEach(function (t, i) { if (t && t.offsetTop <= probe) cur = i; });
    if (max > 0 && scrollY >= max - 4) cur = targets.length - 1; /* page bottom = Contact */
    links.forEach(function (a, i) { a.classList.toggle("on", i === cur); if (i === cur) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* Slide 02 plays from its first frame only when it comes into view */
  var lazy = $$("iframe[data-src]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.src = e.target.getAttribute("data-src"); e.target.removeAttribute("data-src"); io.unobserve(e.target); }
      });
    }, { threshold: 0.35 });
    lazy.forEach(function (f) { io.observe(f); });
  } else { lazy.forEach(function (f) { f.src = f.getAttribute("data-src"); }); }

  /* Section reveals */
  var rev = $$(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } });
    }, { threshold: 0.12 });
    rev.forEach(function (r) { ro.observe(r); });
  } else { rev.forEach(function (r) { r.classList.add("in"); }); }

  /* Videos: muted, play while visible, pause when off-screen; manual control always available */
  var vids = $$("video");
  vids.forEach(function (v) { v.muted = true; v.setAttribute("playsinline", ""); v.dataset.user = ""; if (reduce && !v.parentNode.querySelector(".pp")) v.controls = true; });
  function label(v) { var b = v.parentNode.querySelector(".pp"); if (b) { b.textContent = v.paused ? "Play" : "Pause"; b.setAttribute("aria-label", (v.paused ? "Play " : "Pause ") + (v.getAttribute("aria-label") || "video")); } }
  vids.forEach(function (v) {
    v.addEventListener("play", function () { label(v); });
    v.addEventListener("pause", function () { label(v); });
    var b = v.parentNode.querySelector(".pp");
    if (b) b.addEventListener("click", function () {
      if (v.paused) { v.dataset.user = ""; v.play().catch(function () {}); } else { v.dataset.user = "paused"; v.pause(); }
    });
    label(v);
  });
  if ("IntersectionObserver" in window) {
    var vo = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          if (v.preload === "none") v.preload = "auto";
          if (!reduce && v.dataset.user !== "paused") v.play().catch(function () {});
        } else { v.pause(); }
      });
    }, { threshold: 0.5 });
    vids.forEach(function (v) { vo.observe(v); });
  }
})();
