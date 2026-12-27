# manuelcanavari.dev

Personal portfolio of Manuel Canavari: a static, trilingual (ES / IT / EN) one-page site built with Astro. No client framework, no external fonts, no trackers by default. The only JavaScript is the theme toggle.

## Quick path

Requires Node `>=22.23.4` (Astro 7). The repo pins Node 24 in `.nvmrc`.

```bash
nvm use 24        # or any Node >= 22.23.4
npm install
npm run dev       # dev server at http://localhost:4321/es/
npm run build     # static output in dist/
npm run preview   # serve dist/ locally
npx astro check   # type and template diagnostics
```

## Where things live

| What | File |
|------|------|
| Profile mode, name, headline, bio, location | `src/config/profile.ts` |
| Contact data, CV link | `src/config/site.ts` |
| UI strings (all locales, type-checked) | `src/i18n/ui.ts` |
| i18n helpers (switcher, hreflang, dates) | `src/i18n/utils.ts` |
| Experience | `src/data/experience.ts` |
| Projects | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Education and languages | `src/data/education.ts` |
| Page sections | `src/components/sections/*.astro` |
| Layout, SEO, theme init, analytics slot | `src/layouts/BaseLayout.astro` |
| Design tokens and global styles | `src/styles/global.css` |

Content rule: every fact comes from `../cv/master-cv.md`. Do not add anything that is not verified there.

## Common changes

### Switch profile mode

In `src/config/profile.ts`, set:

```ts
export const mode: ProfileMode = 'founder'; // default: 'employee'
```

The founder copy is a placeholder. Rewrite it before switching.

### Change the accent color

In `src/styles/global.css`, edit `--accent` (and `--focus`) in **both** theme blocks:

| Theme | Current | Rule |
|-------|---------|------|
| Light | `#0E7490` | At least 4.5:1 contrast on `#ffffff` |
| Dark | `#22D3EE` | At least 4.5:1 contrast on `#0b1120` |

The dark values appear twice (OS preference and manual toggle). Keep them in sync.

### Add a UI string or locale field

Add the key to the `es` object in `src/i18n/ui.ts`. TypeScript then requires it in `it` and `en`. Data files use `{ es, it, en }` objects for the same reason.

### Enable analytics (Umami, self-hosted)

Off by default. Set both variables at build time:

```bash
PUBLIC_UMAMI_SRC=https://analytics.example.com/script.js
PUBLIC_UMAMI_WEBSITE_ID=<website-id>
```

With either missing, no script is rendered.

## Routing

| URL | Content |
|-----|---------|
| `/` | Redirects to `/es/` (meta refresh) |
| `/es/`, `/it/`, `/en/` | Home page per locale |
| `/es/404/`, `/it/404/`, `/en/404/` | Localized 404 pages |
| `/404.html` | Root fallback 404 (Spanish) |
| `/sitemap-index.xml` | Sitemap with hreflang alternates |

For production, add a real redirect and per-locale 404s in Nginx:

```nginx
location = / { return 301 /es/; }
location /it/ { error_page 404 /it/404/index.html; }
location /en/ { error_page 404 /en/404/index.html; }
location /    { error_page 404 /es/404/index.html; }
```

## Before going live

- [ ] Real email and GitHub username in `src/config/site.ts` (rendered highlighted until then)
- [ ] CV file and its link in `src/config/site.ts` (`cvHref`, currently `/cv/`)
- [ ] Italian level in `src/data/education.ts` (left out until verified)
- [ ] `npm run build` and `npx astro check` pass
