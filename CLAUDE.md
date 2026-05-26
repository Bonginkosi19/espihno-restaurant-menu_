# Espinho Restaurant & Bar — Web App

Launch-ready site for Espinho Restaurant & Bar (Siteki, Eswatini): digital menu,
WhatsApp reservations + ordering, promo pop-up, photo gallery, events, multi-language,
PWA/offline, and SEO. No backend — reservations/orders are sent via WhatsApp deep links;
an optional Google Sheets endpoint logs them.

## Stack
- Create React App (react-scripts 5) + React 18, plain JS/JSX.
- Tailwind CSS (real build dependency via PostCSS — not the CDN). Brand theme is black + `amber-400` gold.
- lucide-react for icons.
- Deployed to GitHub Pages via `.github/workflows/deploy.yml`. `homepage` is `"."` (relative assets).

## Commands
- `npm start` — dev server.
- `npm run build` — production build. Use `CI=true npm run build` to mirror CI (lint warnings become errors).
- `npx eslint <file>` — standalone lint. No test suite (intentionally deferred).

## Where things live
- `src/config/restaurant.js` — **single source of truth**: name, WhatsApp number, address, hours, socials, Google review URL, promo content, events. Edit here, not in components.
- `src/data/menu.js` — menu categories/items; each item may have `tags` (`vegetarian`/`spicy`) and the dietary filter reads them. Items priced "Market Price" aren't add-to-cart-able.
- `src/lib/whatsapp.js` — `waLink()`, `buildReservationMsg()`, `buildOrderMsg()`, `parsePrice()`. Always render WhatsApp links as `<a href target="_blank">` (never `window.open` after async — iOS/popup blockers).
- `src/lib/sheets.js` — optional fire-and-forget logging to a Google Apps Script web app (`REACT_APP_SHEETS_URL`). No-ops if unset; never block the user.
- `src/context/CartContext.jsx` — cart state (add/qty/remove/total).
- `src/i18n/` — lightweight language context; `strings.js` holds `en` (complete) + `pt`. Missing keys fall back to English. Add siSwati by copying the `en` block to `ss` and adding it to `languages`.
- `src/components/` — `Header`, `Menu/`, `Gallery/`, `Events/`, `Reservation/`, `Cart/`, `Promo/`, `Footer`.
- `public/` — `index.html` (SEO meta, Open Graph, JSON-LD Restaurant schema — keep in sync with config), `manifest.json`, `sw.js` (hand-written service worker, bump `CACHE` to invalidate), `icon.svg`, `robots.txt`, `sitemap.xml`.

## Conventions
- All user-facing strings go through `useT()` from `src/i18n`. Restaurant facts come from `config/restaurant.js`.
- Keep the JSON-LD in `public/index.html` consistent with `config/restaurant.js` (address, hours, phone).

## Dev environment (Claude Code on the web)
`.claude/hooks/session-start.sh` runs `npm install` on web session start (registered in `.claude/settings.json`).
