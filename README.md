# Kasio Digital

Static site for [kasiodigital.com](https://kasiodigital.com), hosted on Cloudflare Pages. One page, two views: **QR menus** for cafés and venues in Skopje (the main offer), and **custom websites** (a second service, priced after a short chat). Albanian is the default language, with an English toggle.

Plain HTML, CSS and JavaScript. No framework, no build step, no npm dependencies, no external scripts.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole page. Holds the Albanian text as the fallback for no-JS, search and link previews. |
| `i18n.js` | All copy in both languages, keyed by the `data-i18n` attributes in `index.html`. |
| `app.js` | Language choice, view switching, WhatsApp links, FAQ chat, mobile WhatsApp bar. |
| `builder.js` | The website brief on the websites view: fixed choices become a WhatsApp message. |
| `ui.js` | Scroll reveal. Decoration only. |
| `styles.css`, `design-tokens.css` | Styles and design tokens (colours, type, spacing, motion). |
| `404.html` | Self-contained error page with its own inline styles. |
| `_headers` | Cloudflare Pages security headers, including the CSP. |
| `assets/` | Images (WebP, plus the Open Graph image and touch icon). |

## How it works

- **Language.** `?lang=sq|en` in the address wins, then the choice saved in `localStorage` (`kd-lang`), then the browser language: `sq*` gives Albanian, any other language gives English, and an unknown language gives Albanian. The address bar always shows `?lang=`, so a link shared in a DM opens the same way.
- **Views.** The QR menu is the default. `#websites` shows the websites view. The header switch links to `#menu` and `#websites`. Without JavaScript both views show one after the other, and the switch works as jump links.
- **WhatsApp.** The number is written once, in the page's first `a[data-wa]` link. Every other link and the builder take it from there. A link's `data-wa` value picks its prefilled message: none gives `wa.preview`, `other` gives `wa.other`, `quote` gives `wa.quote`.
- **Brief builder.** Business type and extras come from fixed lists in `builder.js`. Anything else is dropped. The optional note is capped at 200 characters. It builds the message with `textContent` and opens `wa.me` through a normal link. Nothing is stored or sent from the page.
- **No analytics.** No cookies and no trackers. If you add measurement, keep it cookieless. Cloudflare Web Analytics has no custom events, and its beacon is an external script that the CSP would need to allow.

## Editing the copy

1. Change the text in `i18n.js` (both languages).
2. Change the same Albanian text in `index.html`. The two must match, because the HTML is what loads without JavaScript and what search engines and link previews read.
3. Search for `TODO-REVIEW` in `i18n.js`. Those Albanian strings still need a proofread. Remove the comment once checked.

Content rules for this site:

- Prices are always shown as MKD and EUR together.
- Custom websites never show a numeric price.
- No invented scarcity, testimonials, stats or client names. Only real projects appear, and only with the client's permission.

### Changing prices

The QR menu prices appear in several places. Search for `3.700`, `6.200`, `650` and `600 MKD` in both `index.html` and `i18n.js`. When the three founding places are taken, the price section needs to lead with the standard price, and the FAQ answers should be checked too.

## Running locally

Any static file server works. For example, from this folder:

```
npx serve .
```

The `_headers` file is applied only by Cloudflare Pages, so a local server will not enforce the CSP. Check the console after deploying.

## Security

- `_headers` sets a strict CSP (`script-src 'self'`, no inline scripts or event handlers), `X-Content-Type-Options`, `Referrer-Policy` and `frame-ancestors 'none'`.
- Page text is written with `textContent`, never `innerHTML`.
- The `<style>` block in `404.html` is allowed by a hash in the CSP. If you edit that block, recompute the hash and update `_headers`:

```
node -e "const c=require('crypto'),fs=require('fs');const s=fs.readFileSync('404.html','utf8').replace(/\r\n/g,'\n').match(/<style>([\s\S]*?)<\/style>/)[1];console.log('sha256-'+c.createHash('sha256').update(s).digest('base64'))"
```

- Google Fonts is the only external origin allowed (styles and font files).

## Deploying to Cloudflare Pages

- Build command: none. Output directory: the project root.
- Upload `_headers` with the rest. Leave out `.git`.
- Keep Rocket Loader and automatic Web Analytics switched off. Scripts Cloudflare injects are blocked by the CSP.
- Client sites on `business-name.kasiodigital.com` are separate Pages projects. Each subdomain is added as a custom domain on its own project.

## Performance and accessibility

- Target: about 10 KB of gzipped JavaScript. The total is currently above that, mostly the two-language dictionary in `i18n.js`.
- No render-blocking scripts (all use `defer`). Images have width and height set.
- Radio and checkbox chips use native inputs, so keyboard operation and focus rings work without extra code.
- Scroll reveal is off under `prefers-reduced-motion`. The header switch is a plain sticky bar and does not animate.
- Contrast values for the colour tokens are listed at the top of `design-tokens.css`.

## Before launch

- Proofread the `TODO-REVIEW` strings.
- Confirm the Burger Zone client agreed to be named, and that the "as extras" wording is accurate.
- Confirm the websites commitments: the price is given before work starts, the site is shown before it goes live, and your own domain is recommended.
- Test on a real phone and in Instagram's in-app browser.
