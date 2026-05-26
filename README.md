# Espinho Restaurant & Bar

Launch-ready website for Espinho Restaurant & Bar — Siteki, Eswatini.
Digital menu, WhatsApp reservations & ordering, promotional pop-up, photo gallery,
events, multi-language (EN/PT), PWA with offline support, and SEO. No backend required.

## Features
- **Digital menu** — 6 categories (seafood, pasta & curry, meat, wines, cocktails, whiskey) with a dietary filter (vegetarian / spicy).
- **Reservations via WhatsApp** — booking form composes a prefilled WhatsApp message.
- **Ordering via WhatsApp** — add dishes to a cart, choose dine-in / takeaway / delivery, send an itemized order. No online payment.
- **Promo pop-up** — timed, once-per-session, content from config.
- **Gallery & Events** — signature-dish gallery and a what's-on section.
- **Multi-language** — English + Portuguese (siSwati easy to add).
- **PWA** — installable, works offline.
- **SEO** — meta, Open Graph, JSON-LD Restaurant schema, robots.txt, sitemap.xml.

## Run locally
```bash
npm install
npm start          # dev server
npm run build      # production build
```

## Configure (start here)
Almost everything lives in **`src/config/restaurant.js`**:
- `whatsapp` — the restaurant's number in international, digits-only format (e.g. `268XXXXXXXX`). **Confirm this is correct.**
- `googleReviewUrl` — paste your Google "write a review" link to show the review button.
- `promo` / `events` — edit the pop-up and events content.
- `hours`, address, socials.

Menu items live in `src/data/menu.js`.

### Optional: log reservations/orders to Google Sheets
Create a Google Apps Script web app that appends a row from the POSTed JSON, deploy it,
and set the URL via `REACT_APP_SHEETS_URL` (or in `src/config/restaurant.js`).
If unset, logging is skipped and WhatsApp still works.

## Deploy (GitHub Pages)
Pushing to `main` runs `.github/workflows/deploy.yml` (build + deploy).
**One-time:** in the repo, go to **Settings → Pages → Source: GitHub Actions**.

## Contact
**Espinho Restaurant & Bar** — Plot 136/180, Flame Tree Park, Siteki, Eswatini ·
[@espinho_restaurant_bar](https://www.instagram.com/espinho_restaurant_bar/)
