# CrossFit Indefinite (CFI) — Website

A premium, responsive website for **CrossFit Indefinite (CFI)**, a community-driven
CrossFit box in **eMalahleni (Witbank), South Africa** (est. 2017). Built with clean,
modular, production-ready HTML, CSS and vanilla JavaScript — no build step, deployable
straight to **GitHub Pages**. Pricing in **ZAR**; icons via **Lucide**.

Brand direction: carbon black + electric/performance blue, glass morphism, premium
animations. Fast, accessible and mobile-first.

Real business details are wired in: phone/WhatsApp **082 834 9200**, address
**7 Corridor Hill Crossing, Langa Cres, Ben Fleur, eMalahleni, 1035**, Instagram
**@_cfi__**, opening hours (Mon–Thu 5–9am & 4–7pm, Fri 5–9am, Sat 8–9am), drop-in **R50**.

## Dropping in real assets (logo & photos)

Placeholders are `<div class="media-placeholder" data-label="…">` tiles. To use a
real photo, replace the tile with an `<img>` (keep `loading="lazy"`):

```html
<!-- before -->
<div class="media-placeholder" data-label="Gym Floor"></div>
<!-- after -->
<img src="assets/images/gallery/gym-floor.jpg" alt="CFI gym floor" loading="lazy">
```

**Official logo** — two spots:
- Nav (compact) & footer: swap the `.brand__mark` infinity `<i>` for
  `<img class="brand__img" src="assets/images/logo/cfi-logo.png" alt="CFI">`.
- Hero: swap `<div class="hero__logo"><i data-lucide="infinity"></i></div>` for
  `<div class="hero__logo"><img src="assets/images/logo/cfi-logo.png" alt="CrossFit Indefinite"></div>`.

**Suggested filenames by placeholder label** (drop into `assets/images/…`):

| Placeholder label        | Suggested file                               |
| ------------------------ | -------------------------------------------- |
| Gym Floor / Workout Area | `gallery/gym-floor.jpg`                      |
| Strength Zone            | `gallery/strength-zone.jpg`                  |
| Cardio Equipment         | `gallery/cardio.jpg`                         |
| CrossFit Class           | `classes/crossfit.jpg`                       |
| HIIT Class               | `classes/hiit.jpg`                           |
| Hyrox Training           | `classes/hyrox.jpg`                          |
| Competition Training     | `classes/competition.jpg`                    |
| Reception                | `gallery/reception.jpg`                      |
| Coach Deborah / Portrait | `coaches/deborah.jpg`, `coaches/coach-*.jpg` |
| Community Event          | `community/event-*.jpg`                      |
| Transformation           | `transformations/member-*.jpg`               |
| Member (review)          | `community/member-*.jpg`                     |
| Hero video / poster      | `assets/videos/cfi-hero.mp4`, `assets/images/hero/hero-poster.jpg` |

Compress photos before adding (JPⒼ/WebP, ~1600px longest edge). Gallery images
lazy-load automatically via the masonry + lightbox.

---

## 🧱 Tech stack

- **HTML5** — semantic, SEO-ready templates (Open Graph, Twitter Cards, JSON-LD)
- **CSS3** — design-token architecture, mobile-first, glass morphism & motion
- **Vanilla JS** — modular ES5-safe modules, no dependencies, no bundler
- **PWA-ready** — web manifest, theme colours, favicons
- **GitHub Pages** — static hosting with custom-domain support

---

## 📁 Project structure

```
cfi-fitness-website/
├── index.html            # Home — the CFI journey (video hero → 11 sections)
├── about.html            # Story / mission / vision / community philosophy
├── memberships.html      # 6 membership plans, each its own section (ZAR)
├── classes.html          # Classes & timetable (filter + search)
├── gallery.html          # Masonry gallery (category filter + lightbox)
├── events.html           # Community, events, challenges & competitions
├── coaches.html          # Meet the coaches
├── reviews.html          # Review carousel + transformations
├── join.html             # Multi-step membership enquiry (WhatsApp/email)
├── contact.html          # Contact cards + map + enquiry form
├── privacy.html          # Privacy policy
├── terms.html            # Terms of service
├── robots.txt            # Crawler rules
├── sitemap.xml           # XML sitemap
├── manifest.json         # PWA manifest
├── browserconfig.xml     # Windows tile config
├── CNAME                 # Custom domain (blank until connected)
├── README.md
│
├── assets/
│   ├── css/
│   │   ├── variables.css   # Design tokens (colours, type, spacing, motion)
│   │   ├── styles.css      # Reset + base globals
│   │   ├── components.css  # Buttons, cards, forms, nav, footer, sections
│   │   ├── animations.css  # Reveal, fade, glow, loading, parallax
│   │   └── responsive.css  # Mobile-first breakpoints (load LAST)
│   ├── js/
│   │   ├── utils.js        # Shared helpers + window.CFI namespace/config
│   │   ├── navigation.js   # Floating nav, shrink-on-scroll, mobile menu
│   │   ├── animations.js   # IntersectionObserver reveals, counters, parallax
│   │   ├── classes.js      # Class cards + category filtering
│   │   ├── search.js       # Class search box
│   │   ├── gallery.js      # Masonry filtering + lightbox
│   │   ├── carousel.js     # Review carousel + before/after slider
│   │   ├── forms.js        # Multi-step membership enquiry (WhatsApp/email)
│   │   └── main.js         # Init: Lucide icons, particles, config links (LAST)
│   │   # Lucide icons load via CDN (unpkg) and init in main.js
│   ├── images/             # logo, hero, classes, gallery, coaches, community…
│   ├── videos/
│   └── fonts/
└── favicon/                # Favicons + PWA icons (placeholders — see its README)
```

### CSS load order (important)
`variables.css → styles.css → components.css → animations.css → responsive.css`

### JS load order (important)
`utils.js → navigation.js → animations.js → classes.js → search.js → forms.js → main.js`
(all `defer`red). `utils.js` must load first — it defines the shared `window.CFI`
namespace the other modules use.

---

## 🚀 Running locally

No build step required. Because pages use root-relative asset paths
(`/assets/...`), serve from a local web server rather than opening files
directly:

```bash
# Python 3
python3 -m http.server 8080
# then open http://localhost:8080
```

or use the VS Code **Live Server** extension.

---

## 🌐 Deploying to GitHub Pages

1. Create a GitHub repository and push this folder's contents to the default
   branch (e.g. `main`).
2. In **Settings → Pages**, set **Source** to `Deploy from a branch`,
   branch `main`, folder `/ (root)`.
3. Your site will publish at `https://<user>.github.io/<repo>/`.

### Custom domain
1. Add your domain to the `CNAME` file (a single line, e.g. `www.cfifitness.co.za`).
2. In **Settings → Pages → Custom domain**, enter the same domain.
3. Add the DNS records at your registrar (CNAME → `<user>.github.io`, plus
   apex `A`/`ALIAS` records per GitHub's docs) and enable **Enforce HTTPS**.
4. Update the domain in `sitemap.xml`, `robots.txt`, and the canonical/OG URLs
   in each page's `<head>` (currently `https://www.cfifitness.co.za`).

---

## ⚙️ Configuration before launch

Edit **`assets/js/utils.js` → `CFI.config`** to connect the forms and socials:

```js
CFI.config = {
  phoneNumber:    '27130000000',  // international digits only → Call button
  whatsappNumber: '27130000000',  // international digits only → WhatsApp button/form
  enquiryEmail:   'info@cfifitness.co.za',
  facebookUrl:    'https://facebook.com/yourpage',
  instagramUrl:   'https://instagram.com/yourpage',
  mapEmbedUrl:    ''              // paste a Google Maps embed URL to activate the map
};
```

Buttons/links pick this up automatically via `data-action="whatsapp|call|email"`,
`data-social="facebook|instagram"` and `data-map`. Membership prices are shown as
`R XXX` placeholders (ZAR) — swap in real figures.

The membership enquiry form (`contact.html`) collects Full Name, Phone, Email,
Age, Fitness Goal, Fitness Level, Preferred Membership, Preferred Training Time,
Medical Conditions (optional) and Notes, shows a **review screen**, then sends
the enquiry via **WhatsApp** or **Email** using the config above.

### Other launch checklist
- [ ] Add the cinematic hero video at `assets/videos/cfi-hero.mp4` and a poster
      image at `assets/images/hero/hero-poster.jpg`
- [ ] Replace favicon placeholders in `favicon/` (see `favicon/README.md`)
- [ ] Add social share images: `assets/images/social/og-default.jpg` (1200×630)
      and `twitter-default.jpg`
- [ ] Replace `[Add …]` placeholders (address, phone, hours) across pages
- [ ] Fill in real membership prices (currently `$XX`)
- [ ] Add real photography into `assets/images/*` (placeholders show labels)
- [ ] Review `privacy.html` / `terms.html` legal copy
- [ ] Update the domain everywhere (see Custom domain step 4)

---

## ♿ Accessibility & performance

- Skip link, semantic landmarks, `aria` states on nav & forms
- Respects `prefers-reduced-motion`
- Fluid type, responsive grids, off-canvas mobile nav
- Lazy-load hook (`img[data-src]`) and throttled scroll handlers

---

© CFI Fitness. Built for scalability — add pages by following the existing
template (`<head>` SEO block + shared header/footer + section components).
