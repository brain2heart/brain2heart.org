// Minimal progressive enhancement: mobile navigation, header state,
// scroll reveals and the current year.
(function () {
  var header = document.querySelector("[data-header]");
  var toggle = document.querySelector("[data-nav-toggle]");
  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var nav = document.getElementById("site-nav");
  var backdrop = document.querySelector("[data-nav-backdrop]");

  function setNav(open, restoreFocus) {
    if (!header || !toggle) return;
    header.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

    if (open) {
      var firstLink = nav && nav.querySelector("a");
      if (firstLink) firstLink.focus({ preventScroll: true });
    } else if (restoreFocus) {
      toggle.focus({ preventScroll: true });
    }
  }

  function closeNav(restoreFocus) {
    setNav(false, restoreFocus);
  }

  if (toggle && header) {
    toggle.addEventListener("click", function () {
      setNav(!header.classList.contains("is-open"), false);
    });

    document.querySelectorAll(".nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeNav(false);
      });
    });

    if (backdrop) {
      backdrop.addEventListener("click", function () {
        closeNav(true);
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.classList.contains("is-open")) {
        closeNav(true);
      }
    });

    if (window.matchMedia) {
      var desktop = window.matchMedia("(min-width: 901px)");
      desktop.addEventListener("change", function (event) {
        if (event.matches) closeNav(false);
      });
    }
  }

  if (header) {
    var setHeaderState = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    var scrollTick = false;
    var onScroll = function () {
      if (scrollTick) return;
      scrollTick = true;
      window.requestAnimationFrame(function () {
        setHeaderState();
        scrollTick = false;
      });
    };
    setHeaderState();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Event dates are date-only values compared against UTC midnight, matching
  // the build-time logic. Re-check in the browser so a static deployment does
  // not keep saying "Upcoming" after the event date has passed.
  function eventToday() {
    return new Date().toISOString().slice(0, 10);
  }

  var eventDetail = document.querySelector("[data-event-detail]");
  if (eventDetail) {
    var detailPast =
      (eventDetail.getAttribute("data-event-end") || "") < eventToday();
    var eventStatus = eventDetail.querySelector("[data-event-status]");
    if (eventStatus) {
      eventStatus.textContent = detailPast ? "Past event" : "Upcoming event";
      eventStatus.classList.toggle("event-status--past", detailPast);
    }
    var detailRegister = eventDetail.querySelector("[data-event-register]");
    if (detailRegister) detailRegister.hidden = detailPast;
    var detailPastNote = eventDetail.querySelector("[data-event-past-note]");
    if (detailPastNote) detailPastNote.hidden = !detailPast;
  }

  var upcomingList = document.querySelector('[data-events-list="upcoming"]');
  var pastList = document.querySelector('[data-events-list="past"]');
  if (upcomingList && pastList) {
    var listToday = eventToday();
    var upcomingCards = [];
    var pastCards = [];
    document.querySelectorAll("[data-event-card]").forEach(function (card) {
      var cardPast =
        (card.getAttribute("data-event-end") || "") < listToday;
      var register = card.querySelector(".event-register");
      if (register) register.hidden = cardPast;
      (cardPast ? pastCards : upcomingCards).push(card);
    });
    upcomingCards.sort(function (a, b) {
      return (a.getAttribute("data-event-start") || "").localeCompare(
        b.getAttribute("data-event-start") || ""
      );
    });
    pastCards.sort(function (a, b) {
      return (b.getAttribute("data-event-start") || "").localeCompare(
        a.getAttribute("data-event-start") || ""
      );
    });
    upcomingCards.forEach(function (card) {
      upcomingList.appendChild(card);
    });
    pastCards.forEach(function (card) {
      pastList.appendChild(card);
    });
    upcomingList.hidden = upcomingCards.length === 0;
    pastList.hidden = pastCards.length === 0;
    var emptyState = document.querySelector("[data-events-empty]");
    if (emptyState) emptyState.hidden = upcomingCards.length > 0;
    var pastSection = document.getElementById("past-events");
    if (pastSection) pastSection.hidden = pastCards.length === 0;
  }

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

    var seen = new Set();
    var targets = [];
    selectors.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (node) {
        if (!seen.has(node)) {
          seen.add(node);
          targets.push(node);
        }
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
