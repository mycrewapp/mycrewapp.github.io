// Ripped paper between the parts of the page, and the phone that changes as you scroll through "how it goes".
(function () {
  document.documentElement.classList.add("js");
  document.querySelectorAll("[data-edge]").forEach(function (s, n) {
    var seed = 11 + n * 37, d = "M0 24", x;
    function r() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (x = 0; x <= 1200; x += 14) d += " L" + x + " " + (4 + r() * 13).toFixed(1);
    s.insertAdjacentHTML("afterbegin", '<svg class="edge" viewBox="0 0 1200 24" preserveAspectRatio="' + (innerWidth < 1100 ? 'xMidYMin slice' : 'none') + '" aria-hidden="true"><path fill="' + s.dataset.edge + '" d="' + d + ' L1200 24 Z"/></svg>');
    // the same rip, upside down, where the paper ends
    var e = s.querySelector(".edge").cloneNode(true); e.classList.add("under"); s.appendChild(e);
  });
  var pics = document.querySelectorAll(".follow img"), steps = document.querySelectorAll(".step");
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var i = Array.prototype.indexOf.call(steps, e.target);
      pics.forEach(function (p, k) { p.classList.toggle("on", k === i); });
    });
  }, { rootMargin: "-49% 0px -49% 0px" });
  steps.forEach(function (s) { io.observe(s); });
})();
