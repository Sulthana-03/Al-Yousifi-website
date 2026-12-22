# Al-Yousifi website

Website for Al-Yousifi General Trading & Contracting Co. (racking and shelving, Kuwait).
Next.js 16 (static export) with the Astryx design system. Hosted on Firebase Hosting.

## Commands

```bash
npm run dev     # local site at http://localhost:3000
npm run lint    # code check
npm run build   # builds the static site into out/
npm start       # previews out/ with the Firebase emulator
```

Pushing to `main` deploys by itself (see `.github/workflows`).

## Where things are

| Folder | What is in it |
| --- | --- |
| `app/` | The pages (one folder per address), page-wide styles, `sitemap.ts`, `robots.ts` |
| `components/home/` | Home page parts (industries list, project gallery, FAQ, product tabs, scroll motion) |
| `components/layout/` | Header, top strip, menus, footer, WhatsApp and back-to-top buttons |
| `components/sections/` | Parts shared by the inner pages (page banner, certificates, product gallery) |
| `components/inner/` | Building blocks of every inner page (sections, cards, filters, questions, closing banner) |
| `components/blog/` | Category links and article body |
| `components/forms/` | Enquiry form (the backend is connected later, see `docs/forms.md`) |
| `components/figures/` | Animated line drawings, generated from `figures-src/` by `scripts/build-figures.mjs` |
| `components/seo/` | JSON-LD (facts for search engines) |
| `content/` | All words and facts: `site.ts` (contact, clients, projects), `products.ts`, `industries.ts`, `services.ts`, `categories.ts`, `faq.ts`, `blog.ts` |
| `lib/` | `seo.ts` (page titles and share cards), `enquiry.ts` (form handling) |
| `theme/` | The colour theme (logo gold and grey only) |
| `public/images/` | Every picture, all in `.webp`: `brand`, `photos`, `products`, `clients`, `certificates`, `home` |

## Rules

- Change words and facts in `content/`, not inside the pages.
- Colours: only the logo gold `#887549`, grey `#8c9192`, black, white and shades of them.
- Pictures are saved as `.webp` (the only exception is `app/icon.png`, the browser tab icon, which Next.js needs as a PNG).
- The public address used for search engines and share cards is `siteUrl` in `content/site.ts`. Change it when the final domain is chosen.
- Old website addresses are redirected in `firebase.json`.
