/* Scroll reveal. Decoration only: the page is complete without this file, and reduced motion turns it off. */
(() => {
  "use strict";

  if (!("IntersectionObserver" in window) || !window.matchMedia) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) return;

  const blocks = document.querySelectorAll(
    "main .split__head, .steps, .shot--sheet, .who, .scope, .pricing__lead, .ledger, .faq, .work"
  );
  const revealer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );

  // Only hide what is not on screen yet, so nothing already painted blinks.
  const below = [...blocks].filter((el) => el.getBoundingClientRect().top > window.innerHeight);
  below.forEach((el) => {
    el.classList.add("reveal");
    revealer.observe(el);
  });

  // The visitor can switch reduced motion on while the page is open.
  reduced.addEventListener?.("change", (event) => {
    if (!event.matches) return;
    revealer.disconnect();
    below.forEach((el) => el.classList.remove("reveal", "is-in"));
  });
})();
