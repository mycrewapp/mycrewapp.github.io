// Gives every [data-torn] element ripped paper edges (seeded, so it looks the same every visit).
// Also reveals .reveal items as you scroll to them.
(function () {
  function rng(seed) { return function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }; }
  function torn(el) {
    var r = rng(+el.dataset.torn || 7), jag = 1.6, step = 4, pts = [], x, y;
    for (x = 0; x <= 100; x += step) pts.push(x + "% " + (r() * jag) + "%");
    for (y = 0; y <= 100; y += step * 1.4) pts.push((100 - r() * jag) + "% " + y + "%");
    for (x = 100; x >= 0; x -= step) pts.push(x + "% " + (100 - r() * jag) + "%");
    for (y = 100; y >= 0; y -= step * 1.4) pts.push((r() * jag) + "% " + y + "%");
    el.style.clipPath = "polygon(" + pts.join(",") + ")";
  }
  document.querySelectorAll("[data-torn]").forEach(torn);
  var io = "IntersectionObserver" in window && new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } });
  }, { threshold: .25 });
  document.querySelectorAll(".reveal").forEach(function (el, i) {
    el.style.transitionDelay = (i % 3) * 0.12 + "s";
    if (io) io.observe(el); else el.classList.add("on");
  });
})();
