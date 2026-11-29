# Portfolio

Personal site for Vikrant Chauhan. Angular 17 (standalone components), plain CSS on top of Tailwind's reset.

## Run

```bash
npm install
npm start        # http://localhost:4200
npm run build    # dist/portfolio-app/browser
```

## Editing content

All text (experience, projects, skills, education, links) is in `src/app/data/portfolio.ts`.
Components only render it, so most updates are a one-file change.

Remote calls that remain:

- `ConfigService`: resume URL from the portfolio server (falls back to `PROFILE.resumeFallback`).
- `AiService`: the "Ask about my work" chat, served by the portfolio server.
- `MessageService`: contact form, posted to Formspree.
- Live LeetCode and GitHub counts in the Skills section (fall back to last known numbers).

Design tokens (colours, fonts, spacing) are CSS variables at the top of `src/styles.css`.

## Pages

- `/`: home (`src/app/pages/home`).
- `/caresync`: CareSync case study (`src/app/pages/caresync`, content in `src/app/data/caresync.ts`).
  A new page needs a route in `src/app/app.routes.ts` and a line in `src/sitemap.xml`; prerender picks it up.

## Link previews and SEO

- `ng build` prerenders `index.html` (`prerender: true` in `angular.json`, entry `src/main.server.ts`), so crawlers and
  link-preview bots get the full page. Browser-only code (timers, live stats, `window`) is guarded with
  `isPlatformBrowser`; keep doing that for anything new.
- Preview card tags (Open Graph, Twitter) and Person structured data are in `src/index.html`.
  The card image is `src/assets/og-image.png` (1200×630, keep it under 300 KB for WhatsApp).
- If the domain changes, update it in `src/index.html`, `src/robots.txt` and `src/sitemap.xml`.
