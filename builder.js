/* Website brief: fixed choices become a WhatsApp message. Nothing is stored; nothing leaves until the visitor opens WhatsApp. */
(() => {
  "use strict";

  const DICTS = window.KD_I18N;
  const section = document.getElementById("brief");
  const waLink = document.querySelector("a[data-wa]");
  if (!DICTS || !section || !waLink) return;

  // Only these values can reach the message, whatever the DOM is edited to say.
  const ALLOWED = {
    business: ["cafe", "pizzeria", "restaurant", "shop", "other"],
    extras: ["catalogue", "order", "multilang", "domain"],
  };
  const NOTE_MAX = 200;

  const form = section.querySelector("form");
  const steps = [...form.querySelectorAll("[data-step]")];
  const error = form.querySelector(".brief__error");
  const domain = form.querySelector(".brief__domain");
  const output = form.querySelector(".brief__message");
  const send = form.querySelector(".brief__send");
  const wa = new URL(waLink.href);
  let current = 1;

  const picked = (name) =>
    [...form.querySelectorAll(`input[name="${name}"]:checked`)]
      .map((input) => input.value)
      .filter((value) => ALLOWED[name].includes(value));

  // Drops lone surrogates (encodeURIComponent throws on them) and line breaks, then caps by code point.
  const cleanNote = (value) =>
    Array.from(value.replace(/\p{Cs}/gu, "").replace(/[\p{Cc}\s]+/gu, " ").trim()).slice(0, NOTE_MAX).join("");

  const renderPreview = () => {
    const dict = DICTS[document.documentElement.lang] || DICTS.sq;
    const business = picked("business")[0];
    const extras = picked("extras");
    const note = cleanNote(form.elements.note.value);
    const row = (label, value) => `${dict[`brief.msg.${label}`]}: ${value}`;

    const lines = [dict["brief.msg.hello"]];
    if (business) lines.push(row("business", dict[`brief.business.${business}`]));
    if (extras.length) lines.push(row("extras", extras.map((v) => dict[`brief.extras.${v}`]).join(", ")));
    if (note) lines.push(row("note", note));
    const message = lines.join("\n");

    domain.hidden = !extras.includes("domain");
    output.textContent = message;
    send.href = `${wa.origin}${wa.pathname}?text=${encodeURIComponent(message)}`;
  };

  const show = (number) => {
    current = number;
    error.hidden = true;
    steps.forEach((step) => {
      step.hidden = Number(step.dataset.step) !== number;
    });
    if (number === 2) renderPreview();

    // Keep keyboard and screen reader users where the new content is.
    const step = steps[number - 1];
    const target =
      number === 2 ? step.querySelector("h3") : step.querySelector("input:checked") || step.querySelector("input");
    target.focus({ preventScroll: true });
    form.scrollIntoView({ block: "nearest" });
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (current !== 1) return;
    if (!picked("business").length) {
      error.hidden = false;
      form.querySelector('input[name="business"]').focus();
      return;
    }
    show(2);
  });

  form.addEventListener("change", (event) => {
    if (event.target.name === "business") error.hidden = true;
  });

  form.querySelector("[data-back]").addEventListener("click", () => show(1));

  document.addEventListener("kd:lang", () => {
    if (current === 2) renderPreview();
  });

  section.hidden = false;
})();
