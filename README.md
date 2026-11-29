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
