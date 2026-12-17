/* Language choice (SQ/EN) and WhatsApp message links. Copy lives in i18n.js. Writes text with textContent only. */
(() => {
  "use strict";

  const STORAGE_KEY = "kd-lang";
  const SITE = "https://kasiodigital.com/";
  const ATTRIBUTES = new Set(["alt", "aria-label", "content"]);
  const DICTS = window.KD_I18N;
  if (!DICTS) return; // i18n.js failed to load: the Albanian HTML stays as written.

  /* Own keys only: ?lang=constructor must not pass. */
  const isLang = (value) => value === "sq" || value === "en";

  const root = document.documentElement;
  const textNodes = [...document.querySelectorAll("[data-i18n]")];
  const attrNodes = [...document.querySelectorAll("[data-i18n-attr]")];
  const langButtons = [...document.querySelectorAll("[data-lang]")];
  const waLinks = [...document.querySelectorAll("[data-wa]")];

  const parseAttrs = (el) => el.dataset.i18nAttr.split(";").map((pair) => pair.split(":"));

  // The number is written once, in the page's own WhatsApp links.
  const firstWa = waLinks[0] ? new URL(waLinks[0].href) : null;
  const waBase = firstWa ? firstWa.origin + firstWa.pathname : "";

  /* sq* reads Albanian, any other language reads English, unknown falls back to Albanian. */
  const detect = () => {
    const tag = String(navigator.language || "").toLowerCase();
    if (!/^[a-z]{2,3}(-|$)/.test(tag) || tag.startsWith("und")) return "sq";
    return tag.startsWith("sq") ? "sq" : "en";
  };

  const readStored = () => {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  };

  const store = (lang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* Storage blocked: the choice lasts for this page view only. */
    }
  };

  /* Two views in one document, picked by the address: #websites or anything else. */
  const views = [...document.querySelectorAll("[data-view]")];
  const viewLinks = [...document.querySelectorAll("[data-view-link]")];
  const headerWa = document.querySelector(".header-phone");
  const viewFromHash = () => (window.location.hash === "#websites" ? "websites" : "menu");
  let view = viewFromHash();
  // The ids only serve the no-JS jump links; without them the browser has nothing to scroll to.
  views.forEach((el) => el.removeAttribute("id"));

  const applyView = () => {
    views.forEach((el) => {
      el.hidden = el.dataset.view !== view;
    });
    viewLinks.forEach((link) => {
      if (link.dataset.viewLink === view) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (headerWa) headerWa.dataset.wa = view === "websites" ? "quote" : "preview";
  };

  const render = (lang) => {
    const dict = DICTS[lang];
    root.lang = lang;

    textNodes.forEach((el) => {
      const text = dict[el.dataset.i18n];
      if (text !== undefined) el.textContent = text;
    });

    attrNodes.forEach((el) => {
      parseAttrs(el).forEach(([attr, key]) => {
        const text = dict[key];
        if (ATTRIBUTES.has(attr) && text !== undefined) el.setAttribute(attr, text);
      });
    });

    langButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });

    waLinks.forEach((link) => {
      const message = dict[`wa.${link.dataset.wa || "preview"}`];
      if (waBase && message) link.href = `${waBase}?text=${encodeURIComponent(message)}`;
    });

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = `${SITE}?lang=${lang}`;

    if (view === "websites") document.title = dict["meta.title.web"];

    chat.refresh();
    document.dispatchEvent(new CustomEvent("kd:lang"));
  };

  /*
   * FAQ as a chat thread. Questions and answers are read from the <details> list,
   * so both languages and the no-JS fallback share one source of text.
   * No typing indicator, no free-text input: these answers are pre-written.
   */
  const chat = (() => {
    const box = document.querySelector(".chat");
    const items = box ? [...box.parentElement.children].filter((el) => el.classList.contains("faq__item")) : [];
    if (!box || !items.length) return { refresh() {} };

    const log = box.querySelector(".chat__log");
    const chips = box.querySelector(".chat__chips");
    const handoff = chips.querySelector(".chat__chip--wa");
    const intro = log.firstElementChild;
    const asked = [];

    const question = (i) => items[i].querySelector(".faq__q span").textContent;
    const answer = (i) => items[i].querySelector(".faq__a").textContent;

    const bubble = (text, incoming) => {
      const li = document.createElement("li");
      li.className = `chat__msg chat__msg--${incoming ? "in" : "out"}`;
      if (incoming) {
        const name = document.createElement("span");
        name.className = "chat__name";
        name.textContent = "Kasam";
        li.append(name);
      }
      const p = document.createElement("p");
      p.textContent = text;
      li.append(p);
      return li;
    };

    const renderLog = () => {
      log.replaceChildren(intro);
      asked.forEach((i) => log.append(bubble(question(i), false), bubble(answer(i), true)));
    };

    const renderChips = () => {
      chips.querySelectorAll(".chat__chip--q").forEach((chip) => chip.remove());
      items.forEach((_, i) => {
        if (asked.includes(i)) return;
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "chat__chip chat__chip--q";
        chip.textContent = question(i);
        chip.addEventListener("click", () => ask(i));
        chips.insertBefore(chip, handoff);
      });
    };

    const ask = (i) => {
      asked.push(i);
      log.append(bubble(question(i), false), bubble(answer(i), true));
      renderChips();
      // Keep keyboard users on the chips, and the chips on screen.
      (chips.querySelector(".chat__chip--q") || handoff).focus({ preventScroll: true });
      chips.scrollIntoView({ block: "nearest" });
    };

    items.forEach((item) => {
      item.hidden = true;
    });
    box.hidden = false;

    return {
      refresh() {
        renderLog();
        renderChips();
      },
    };
  })();

  /*
   * Mobile WhatsApp bar: shown only while neither the hero buttons nor the closing
   * buttons are on screen, so the phone never shows two cyan WhatsApp buttons at once.
   * No transition: it appears and disappears instantly. Without JS it is always shown.
   */
  const bar = document.querySelector(".action-bar");
  const anchors = [...document.querySelectorAll(".hero__actions, [data-view=websites], .closing__actions")];
  if (bar && anchors.length && "IntersectionObserver" in window) {
    const onScreen = new Set();
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      });
      bar.hidden = onScreen.size > 0;
    });
    anchors.forEach((anchor) => barObserver.observe(anchor));
  }

  /* The address bar always names the language, so a link copied into a DM opens the same way. */
  const writeUrl = (lang) => {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    try {
      window.history.replaceState(window.history.state, "", url);
    } catch {
      /* Some in-app browsers and file:// refuse; the page still works. */
    }
  };

  const setLang = (lang) => {
    if (!isLang(lang)) return;
    store(lang);
    writeUrl(lang);
    render(lang);
  };

  langButtons.forEach((button) => {
    button.addEventListener("click", () => setLang(button.dataset.lang));
  });

  const showView = (name) => {
    view = name;
    applyView();
    render(root.lang);
  };

  document.addEventListener("click", (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = event.target.closest('a[href="#menu"], a[href="#websites"], .skip-link');
    if (!link) return;
    event.preventDefault();
    if (link.classList.contains("skip-link")) {
      // Jump without touching the address, which names the current view.
      const main = document.getElementById("main");
      main.focus();
      main.scrollIntoView();
      return;
    }
    const hash = link.getAttribute("href");
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    showView(viewFromHash());
    window.scrollTo(0, 0);
    // A link inside the view just hidden would drop keyboard focus.
    if (!link.getClientRects().length) document.querySelector(`[data-view-link="${view}"]`).focus();
  });

  window.addEventListener("popstate", () => showView(viewFromHash()));

  const fromUrl = new URL(window.location.href).searchParams.get("lang");
  const stored = readStored();
  const initial = [fromUrl, stored].find(isLang) || detect();
  // A shared ?lang link must not overwrite a language the visitor already chose.
  if (!isLang(stored)) store(initial);
  writeUrl(initial);
  applyView();
  render(initial);
  if (["#menu", "#websites"].includes(window.location.hash)) window.scrollTo(0, 0);
})();
