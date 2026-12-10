# beauharnais

Source code of the beauharnais.fr site, migrated from the original static HTML site to Angular. Now runs solely on Angular.

## Development

```bash
npm start        # dev server on http://localhost:4200
npm run build    # production build in dist/angular-beauharnais/browser
npm test         # unit tests (every route is rendered once)
```

## Structure

- `src/app/layout/` – shared header, footer and image modal (previously `files/header.html`, `files/footer.html`, `files/js_wiki.js`)
- `src/app/core/language.ts` – FR/EN detection: everything under `/en` is English
- `src/app/pages/` – one component per page, mirroring the URL (`/wiki/c/amau` → `pages/wiki/c/amau.*`)
- `src/app/app.routes.ts` – routes; legacy `*.html` URLs redirect to the clean URL
- `public/` – images, favicon and `sitemap.xml`

To add a wiki page: create `pages/wiki/c/<name>.html` + `.ts` (copy an existing one), then add its route in `app.routes.ts` and `public/sitemap.xml`.

## Hosting

This is a single-page app: the web server must serve `index.html` for any unknown path (SPA fallback) so URLs like `/wiki/redy` work on reload.

© 2026 House of the Beauharnais - All rights reserved
