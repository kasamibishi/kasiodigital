/* Language switch (SQ default, EN) and WhatsApp message links. Writes text with textContent only. */
(() => {
  "use strict";

  const STORAGE_KEY = "kd-lang";
  const WHATSAPP = "https://wa.me/38975221452?text=";
  const ATTRIBUTES = new Set(["alt", "aria-label", "content"]);

  const MESSAGES = {
    sq: "Përshëndetje, dua provën falas me 10 artikuj. Po ju dërgoj foton e menysë.",
    en: "Hello, I would like the free 10-item preview. I am sending a photo of my menu.",
  };

  // Opened from the chat's last chip: the owner types the question after the colon.
  const OTHER_MESSAGES = {
    sq: "Përshëndetje, kam një pyetje për menynë QR: ",
    en: "Hello, I have a question about the QR menu: ",
  };

  // Albanian lives in the HTML. English is the only dictionary.
  const EN = {
    "meta.title": "QR menus for restaurants and locals in Skopje | Kasio Digital",
    "meta.description": "QR menus for restaurants and locals in Skopje. Change prices yourself from your phone, 0 MKD a month. Free preview with 10 items from your menu.",
    "a11y.skip": "Skip to content",
    "a11y.language": "Language",

    "hero.title": "QR menus for Skopje cafés and bars.",
    "hero.lead": "Guests scan the code at the table and read your menu on their phone. You change prices yourself, from your own phone. No monthly fee.",
    "hero.note": "We build a free preview with 10 items from your menu within 5 days. You pay only if you go ahead.",
    "cta.send": "Send a photo of your menu",
    "cta.demo": "Open the demo menu",
    "cta.whatsapp": "Message on WhatsApp",
    "cta.bar": "Free preview on WhatsApp",

    "shot.link": "Open Kafe Demo",
    "shot.alt": "Kafe Demo on a 390 pixel wide phone: the Coffee category with espresso 80, macchiato 80, cappuccino 110, Turkish coffee 70, frappé 120 and iced coffee 140 denars.",
    "shot.caption": "Kafe Demo, as your guests see it.",

    "preview.title": "Free preview with 10 items from your menu",
    "preview.lead": "You see your own menu on your phone before you pay anything.",
    "preview.s1.title": "Send us a photo of your menu on WhatsApp.",
    "preview.s1.text": "One clear photo of the paper menu or the wall board is enough.",
    "preview.s2.title": "Within 5 days you get a link with 10 of your items.",
    "preview.s2.text": "Open it on your phone and show it to your staff.",
    "preview.s3.title": "If you like it, we build the full menu in 10 days.",
    "preview.s3.text": "50% deposit to start, 50% when you approve. If you don’t like it, you pay nothing.",

    "edit.title": "You change the prices yourself",
    "edit.lead": "The menu reads from a protected Google Sheet. Open it on your phone, change a price or mark an item as sold out, and the menu updates without calling us.",
    "edit.text": "Columns and formatting are locked, so a typo cannot break the menu.",
    "sheet.alt": "The Kafe Demo Google Sheet on a phone, with the price and available columns: prices from 50 to 190 denars, every item TRUE.",
    "sheet.caption": "The Kafe Demo sheet on a phone. You only change the price and available columns.",
    "edit.you.title": "You, free, as often as you like",
    "edit.you.1": "Change prices",
    "edit.you.2": "Mark items as sold out",
    "edit.us.title": "If you want us to change them",
    "edit.us.price": "600 MKD (€10)",
    "edit.us.unit": "each time",

    "scope.title": "What you get, and what you don’t",
    "scope.in.title": "Included",
    "scope.in.1": "A menu with up to 60 items, text only",
    "scope.in.2": "2 languages of your choice: Albanian, Macedonian or English",
    "scope.in.3": "The QR code as a file, ready to print",
    "scope.in.4": "2 rounds of small edits before launch",
    "scope.in.5": "30 days of free technical bug fixes after launch",
    "scope.in.6": "Hosting with no monthly fee",
    "scope.out.title": "Not included",
    "scope.out.1": "Item photos",
    "scope.out.2": "Online or WhatsApp ordering",
    "scope.out.3": "Till (POS) connection or card payments",
    "scope.out.4": "Printing QR codes or table stands",
    "scope.out.note": "Guests see the menu and prices. Orders still go through your waiter, as they do today.",

    "price.title": "Price",
    "price.founding.mkd": "3,700 MKD",
    "price.founding.eur": "€60, paid once",
    "price.founding.who": "Founding price for the first 3 clients.",
    "price.standard.name": "Standard price",
    "price.standard.desc": "From the 4th client, paid once",
    "price.standard.mkd": "6,200 MKD",
    "price.standard.eur": "€100",
    "price.hosting.name": "Hosting",
    "price.hosting.desc": "Every month",
    "price.hosting.mkd": "0 MKD",
    "price.domain.name": "Your own domain, optional",
    "price.domain.desc": "In your name, paid to the registrar every year",
    "price.domain.mkd": "650–1,000 MKD",
    "price.domain.eur": "€10.50–€16",
    "price.terms.name": "Payment",
    "price.terms.value": "50% upfront, 50% on approval",

    "faq.title": "Questions we get",
    "faq.1.q": "How long does it take?",
    "faq.1.a": "The 10-item preview arrives within 5 days. The full menu is ready 10 days after you approve the text.",
    "faq.2.q": "Do I pay anything monthly?",
    "faq.2.a": "No. Hosting costs 0 MKD. You only pay for a domain if you want an address with your venue’s name: 650–1,000 MKD (€10.50–€16) a year. Without one, the menu opens on a free address like kafe-demo-7wc.pages.dev.",
    "faq.3.q": "Which languages can the menu have?",
    "faq.3.a": "Pick 2: Albanian, Macedonian or English. You check the Macedonian text before launch.",
    "faq.4.q": "Can guests order from the menu?",
    "faq.4.a": "No. The menu shows items and prices. There is no online ordering, card payment or item photos.",
    "faq.5.q": "Who do I talk to?",
    "faq.5.a": "Me, Kasam Ibishi, a web developer in Skopje. I build every menu myself. Message me on WhatsApp or Instagram.",

    "chat.log": "Conversation with questions and answers",
    "chat.chips": "Questions",
    "chat.intro": "These are the most common questions. Pick one.",
    "chat.other": "I have another question",

    "closing.title": "Send us a photo of your menu.",
    "closing.text": "I reply myself, on WhatsApp.",
    "footer.who": "Kasam Ibishi, Skopje, North Macedonia",
  };

  const root = document.documentElement;
  const textNodes = [...document.querySelectorAll("[data-i18n]")];
  const attrNodes = [...document.querySelectorAll("[data-i18n-attr]")];
  const langButtons = [...document.querySelectorAll("[data-lang]")];
  const waLinks = [...document.querySelectorAll("[data-wa]")];

  // Snapshot the Albanian originals so switching back needs no second dictionary.
  const SQ = {};
  textNodes.forEach((el) => {
    SQ[el.dataset.i18n] = el.textContent;
  });
  const parseAttrs = (el) => el.dataset.i18nAttr.split(";").map((pair) => pair.split(":"));
  attrNodes.forEach((el) => {
    parseAttrs(el).forEach(([attr, key]) => {
      if (ATTRIBUTES.has(attr)) SQ[key] = el.getAttribute(attr);
    });
  });

  const DICTS = { sq: SQ, en: EN };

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

    const href = WHATSAPP + encodeURIComponent(MESSAGES[lang]);
    const otherHref = WHATSAPP + encodeURIComponent(OTHER_MESSAGES[lang]);
    waLinks.forEach((link) => {
      link.href = link.dataset.wa === "other" ? otherHref : href;
    });

    chat.refresh();
  };

  /*
   * FAQ as a chat thread. Questions and answers are read from the <details> list,
   * so both languages and the no-JS fallback share one source of text.
   * No typing indicator, no free-text input: these answers are pre-written.
   */
  const chat = (() => {
    const box = document.querySelector(".chat");
    const items = [...document.querySelectorAll(".faq__item")];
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
  const anchors = [...document.querySelectorAll(".hero__actions, .closing__actions")];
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

  const setLang = (lang) => {
    if (!DICTS[lang]) return;
    store(lang);
    const url = new URL(window.location.href);
    if (lang === "sq") url.searchParams.delete("lang");
    else url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", url);
    render(lang);
  };

  langButtons.forEach((button) => {
    button.addEventListener("click", () => setLang(button.dataset.lang));
  });

  const fromUrl = new URL(window.location.href).searchParams.get("lang");
  const initial = [fromUrl, readStored()].find((lang) => lang && DICTS[lang]) || "sq";
  render(initial);
})();
