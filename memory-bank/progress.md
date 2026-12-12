# Progress

## Done
- Landing page `/` with hero, SIP/gazobeton technologies, advantages, process, lead form, footer; responsive header with mobile menu and messenger links.
- Lead form: Formspree integration, phone mask/validation, consent, honeypot, 10/day localStorage limit, success/error states.
- SEO foundation: metadata + canonical per page, Open Graph/Twitter, Organization/Service JSON-LD, per-project Product JSON-LD, `sitemap.xml`, `robots.txt`, 404 page.
- Yandex Metrika integrated in the root layout.
- Projects catalog `/projects`: tech filter, skeleton (`loading.tsx`), error boundary (`error.tsx`), CTA block.
- Catalog rework: canonical sorting (`lib/api/sort-projects.ts`), pagination 20/page (`lib/api/pagination.ts`, `PROJECTS_PAGE_SIZE`), route-based pages `/projects/page/N/` + `/projects/technology/<tech>/(page/N/)`, `Pagination` + `ProjectsPageView` components, per-page canonical/prev/next/title, `#projects-list` anchor scrolling, sitemap entries for all catalog pages.
- Project detail `/projects/[slug]`: gallery with lightbox/keyboard/swipe, specs table, price, floor plans, related projects, `generateMetadata`, `generateStaticParams`, `notFound()`.
- API layer with mock/real switch (`USE_MOCK_DATA`, `API_URL`), timeout, `ApiError`, 404 -> `null`.
- Mock data pipeline: 120 projects in `projects.json` -> normalized in `mock-projects.ts` -> consumed via `projects.ts` facade; schema warnings logged at module load.
- Static export configured; `npm run build` succeeds and writes to `out/`.

## In progress
- Persistent context: `.clinerules` and `memory-bank/` created in this session.
- Uncommitted work on the projects catalog/data layer (see `activeContext.md`); build passes, commit pending.

## Next / planned
1. Smoke-check `out/` in a browser (catalog cards, project pages, sitemap URLs) and commit the projects catalog + data changes on `dev`.
2. Define the real projects API (endpoint `/projects`, `/projects/:slug`, pagination/technology params) and set `API_URL`, `USE_MOCK_DATA=false`.
3. Set real `isPublished` flags, then remove the mock publication fallback.
4. VDS + Nginx migration: switch off static export, run `next build`/`next start` (or PM2/systemd), Nginx reverse proxy + TLS, enable ISR and `next/image` optimization.
5. Asset cleanup (`public/images`), verification meta tags, final SEO/analytics audit.

## Known issues / limitations
- Static export -> no ISR, no server image optimization; `images.unoptimized: true` degrades image delivery.
- All 120 projects are `isPublished: false`; mock fallback shows everything (warning in console by design).
- Many imported records lack `area` and `technology`, so cards/specs hide those fields.
- Remote cover/gallery images depend on `domocentr.pro` availability and hotlink permissions.
- `revalidate = 600` has no effect until server mode.
- No tests, lint or CI; validation relies on `npx tsc --noEmit` and `npm run build`.
- `npm start` is unusable while `output: "export"` is set.
- Stray `.exe` installer in `public/images` is included in the build output.

## Changelog
- 2026-12-12 — added `.clinerules` and `memory-bank/` (project brief, tech context, system patterns, active context, progress).
- 2026-12-12 — verified `npx tsc --noEmit` and `npm run build` (exit 0, 128 prerendered pages incl. 120 projects).
- 2026-12-12 — `/projects` rework: fixed auto-scroll to bottom (`data-scroll-behavior="smooth"` on `<html>`), canonical title sorting, route-based pagination (20/page) with `aria-current`, per-page SEO metadata and sitemap entries; CDP check: menu link opens at y=0, pager lands 80px above the list, Back restores position.