# FinEdge Corporate Website

Plain HTML / CSS / vanilla JS. No build tools, no frameworks.

## Folder structure

```
finedge-website/
├── index.html                  (Home — built next)
├── about.html
├── services.html
├── industries.html
├── why-choose-us.html
├── process.html
├── pricing.html                (optional — see note below)
├── contact.html
├── book-consultation.html
├── privacy-policy.html
├── terms-conditions.html
├── blog/
│   ├── index.html               (blog listing)
│   └── post-template.html       (single post template, duplicate per post)
├── css/
│   ├── variables.css            (colors, type, spacing tokens — edit values ONLY here)
│   ├── base.css                 (resets, element defaults, layout utilities, scroll reveal)
│   └── components.css           (buttons, header, footer, cards, forms)
├── js/
│   ├── main.js                  (mobile nav, scroll reveal, footer year — every page loads this)
│   ├── includes.js              (optional header/footer auto-injector — see limitation below)
│   └── form-validation.js       (added when we build Contact / Book a Consultation)
├── includes/
│   ├── header.html              (source of truth for the nav — copy or auto-inject)
│   └── footer.html              (source of truth for the footer — copy or auto-inject)
└── assets/
    ├── images/
    └── icons/
```

Every HTML page loads CSS in this order:
```html
<link rel="stylesheet" href="css/variables.css">
<link rel="stylesheet" href="css/base.css">
<link rel="stylesheet" href="css/components.css">
```
and JS at the end of `<body>`:
```html
<script src="js/main.js"></script>
```
(plus `js/includes.js` first if you choose the auto-inject approach, and any page-specific script last).

## Design system summary

- **Colors** — all six brand colors plus a handful of derived neutrals live in `css/variables.css` as CSS custom properties. Never hardcode a hex value in a page or component file.
- **Type** — `Fraunces` (display, headings only), `Inter` (body/UI), `IBM Plex Mono` (numbers only — stats, prices, dates). Loaded via Google Fonts `<link>` tags, added at the top of each page's `<head>` when we build it.
- **Spacing** — an 8px-based scale (`--space-2xs` through `--space-3xl`). Section vertical padding is centralized in `.section` — don't add extra margin to `<section>` elements, it'll double up with `.section`'s padding.
- **Gold usage rule** — gold (`--color-gold` / `--color-gold-rich`) is reserved for: primary CTA buttons (`.btn--primary`), the eyebrow label above section headings, and mono stat numbers (`.stat-highlight`). Nowhere else. This keeps it feeling premium instead of decorative.
- **Motion** — CSS transitions on hover states (buttons, nav links, cards) plus a one-time scroll-reveal (`.reveal` class + `main.js`'s IntersectionObserver). Respects `prefers-reduced-motion`.

## Assumptions flagged so far

1. **No native HTML "include" mechanism exists in plain HTML/JS.** `includes/header.html` and `includes/footer.html` are the source of truth. You have two options:
   - **Copy-paste** them into each page directly (guaranteed to work everywhere, including opening the file directly by double-click).
   - **Auto-inject** via `js/includes.js`, using `<div data-include="header"></div>` — but this only works when the site is served over `http(s)` (e.g. VS Code "Live Server", `npx live-server`, GitHub Pages). It will silently fail if you just double-click an HTML file (`file://` URLs block `fetch()` by browser CORS rules).
   - **Decision needed:** confirm with your project lead which approach to use before we build page 2 onward, so all pages stay consistent.
2. **Footer contact details are placeholders** (`hello@finedge-placeholder.com`, phone, address). Swap for real details before launch.
3. **Contact form and Book a Consultation form have no backend yet.** Per your brief these aren't specified — when we build those pages, JS will validate fields client-side and simulate a submission (e.g. show a success message) but won't actually send data anywhere until you tell me what backend/service to wire up (e.g. Formspree, a REST endpoint, email API).
4. **Pricing page is being built as a toggleable section**, per your flag — I'll structure it so it can be unlinked from the nav and excluded from the sitemap without breaking anything, in case it's cut later.
5. **Blog has no CMS.** `blog/post-template.html` is a static template you duplicate and hand-edit per post; `blog/index.html` links to each post file manually.

## Fonts (add to `<head>` of every page)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
```

## Status

- [x] Folder structure
- [x] Design tokens (`variables.css`)
- [x] Base styles + layout utilities (`base.css`)
- [x] Shared components: buttons, header, footer, cards, forms (`components.css`)
- [x] Header/footer partials (`includes/`)
- [x] Core JS: mobile nav, scroll reveal, footer year (`main.js`)
- [ ] Home page — next up, pending your confirmation
- [ ] All other pages
