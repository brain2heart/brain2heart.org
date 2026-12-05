// Minimal progressive enhancement: mobile navigation, header state,
// scroll reveals and the current year.
(function () {
  var header = document.querySelector("[data-header]");
  var toggle = document.querySelector("[data-nav-toggle]");
  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function closeNav() {
    if (!header || !toggle) return;
    header.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    document.querySelectorAll(".nav a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });
  }

  if (header) {
    var setHeaderState = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    setHeaderState();
    window.addEventListener("scroll", setHeaderState, { passive: true });
  }

  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });

  // Fade and lift blocks into view as the page scrolls.
  if (!reduceMotion && "IntersectionObserver" in window) {
    var selectors = [
      ".section-head",
      ".cards > *",
      ".columns > *",
      ".steps > *",
      ".units > *",
      ".stat",
      ".chapter-card",
      ".team-card",
      ".event-card",
      ".faq details",
      ".split",
      ".quote-inner > *",
      ".feature",
      ".cta-inner > *",
      ".empty-state",
      ".brand-plaque img",
      ".section > .wrap > .prose",
      ".section > .wrap > .form-card",
    ];

    var targets = [];
    selectors.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (node) {
        if (targets.indexOf(node) === -1) targets.push(node);
      });
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 }
    );

    targets.forEach(function (node) {
      var index = Array.prototype.indexOf.call(node.parentNode.children, node);
      node.style.setProperty("--reveal-delay", Math.min(index, 5) * 70 + "ms");
      node.classList.add("reveal");
      observer.observe(node);
    });
  }
})();
