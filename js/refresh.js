document.documentElement.classList.add("js");

(function () {
  var header = document.getElementById("siteHeader");
  if (header) {
    function measure() {
      document.documentElement.style.setProperty("--header", header.offsetHeight + "px");
    }
    function onScroll() {
      var y = window.scrollY || 0;
      if (y > 72) header.classList.add("is-scrolled");
      else if (y < 32) header.classList.remove("is-scrolled");
      measure();
    }
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var timelineBtn = document.getElementById("timelineBtn");
  var timeline = document.getElementById("timeline");
  if (timelineBtn && timeline) {
    timelineBtn.addEventListener("click", function () {
      var open = timelineBtn.getAttribute("aria-expanded") === "true";
      timelineBtn.setAttribute("aria-expanded", open ? "false" : "true");
      timeline.hidden = open;
    });
  }

  var nodes = document.querySelectorAll(".reveal");
  if (!nodes.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    nodes.forEach(function (n) { n.classList.add("visible"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.14 });
  nodes.forEach(function (n) { io.observe(n); });
})();
