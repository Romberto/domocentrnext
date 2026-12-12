# Project Brief — Domocentr

## What it is
Marketing website for **Домоцентр** (Domocentr), a house-building company in Saratov and the Saratov region (RU). Two product lines:
- houses from SIP panels (`sip`), "от 35 000 ₽/м²";
- houses from aerated concrete / газобетон (`gazobeton`), "от 55 000 ₽/м²".

Repo name: `next-tutorial`; branch under active work: `dev`.

## Goals
- Generate leads: phone, MAX/Telegram messengers, and a Formspree lead form.
- Showcase the project catalog (catalog + project detail pages) as the main SEO content.
- Rank locally for "строительство домов под ключ в Саратове" (Yandex/Google).
- Keep the site cheap to host: currently a fully static export.

## Pages
- `/` — landing: hero with stats, technologies (SIP / gazobeton), advantages, process steps, lead form (`#form` anchor), footer.
- `/projects` — catalog with client-side technology filter (`?technology=sip|gazobeton`), skeleton via `loading.tsx`, error boundary.
- `/projects/[slug]` — project detail: gallery with lightbox, specs, price, description, floor plans, other projects of the same technology; `notFound()` for unknown slugs.
- `/sitemap.xml`, `/robots.txt` generated from `src/app/sitemap.ts` / `robots.ts`; 404 page in `src/app/not-found.tsx`.

## Key requirements
- Russian UI copy, `ru-RU` number formatting, mobile-first, touch targets >= 44px.
- SEO: per-page metadata + canonical, Open Graph, JSON-LD (Organization/HomeAndConstructionBusiness, Service, ItemList, Product/Offer).
- Analytics: Yandex Metrika counter `114850582` (`src/components/YandexMetrika.tsx`).
- Legal/UX: honeypot + localStorage daily limit on the lead form; consent checkbox.

## Data / content
- Static marketing copy, contacts, nav: `src/lib/content.ts`.
- Projects: `src/lib/api/projects.json` (120 records, imported mock data) -> `src/lib/api/mock-projects.ts` -> `src/lib/api/projects.ts`.
- Site constants and structured data: `src/lib/site.ts` (`siteUrl = https://domocentrsar.ru`).

## Current strategy / constraints
- Static export (`output: "export"`) for cheap hosting now.
- **Planned:** move to a VDS with Nginx (and a Node server for Next) so ISR, real image optimization and a real projects API become possible.
- No CMS and no backend yet; the API layer already supports switching from mock data to a real API via env vars.

## Success criteria
- `npm run build` produces a working static site in `out/`.
- Catalog and project pages are indexable, with valid structured data and canonical URLs.
- Leads reach Formspree; switching to the real API requires only env/config changes, not component rewrites.