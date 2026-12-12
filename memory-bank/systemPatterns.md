# System Patterns

## Layering
- `src/app/*` — routes and metadata; server components fetch through the API layer.
- `src/components/*` — presentational blocks; client components only where interactivity is required.
- `src/lib/*` — domain and content: `content.ts` (copy/contacts/nav), `site.ts` (URLs, SEO, JSON-LD), `projects.ts` (types, formatters, specs).
- `src/lib/api/*` — data access: `projects.ts` (facade), `mock-projects.ts` (raw->typed mapping + validation), `projects.json` (data).

Rule: pages/components never import `mock-projects.ts` or `projects.json`; they call `getProjects`, `getProjectBySlug`, `getAllProjectSlugs`.

## Projects API / mock mode (`src/lib/api/projects.ts`)
- `USE_MOCK_DATA = process.env.USE_MOCK_DATA === "true" || !API_URL` — one switch selects mock vs real HTTP.
- Real mode: `fetch` with `Accept: application/json`, `AbortController` timeout 8000 ms, `ApiError` (with optional `status`); 404 on a single project -> `null`, other failures propagate to the route error boundary.
- Mock mode: filter by `isPublished` (with fallback, see below), optional `technology` filter, sort `id` desc, pagination only when `page` is requested (`MOCK_PAGE_SIZE = 12`).
- Mock publication fallback: if no record has `isPublished: true`, all records are treated as visible and a warning is logged. Currently 0 of 120 are published, so the fallback is active.
- Data mapping in `mock-projects.ts`: nullable JSON fields -> `0` / `""` / `[]`; `technology` null becomes `"sip"` with `technologyIsKnown: false` (badge/spec hidden); `coverImage` falls back to the first gallery image; module-load validation logs duplicate slug/id, missing text, bad numbers, all-unpublished (warnings only, no throw).

## Data model (`src/lib/projects.ts`)
- `Technology = "sip" | "gazobeton"`; `Project` includes id, slug, title, technology, `technologyIsKnown`, area, floors, optional bedrooms, price, shortDescription, description, coverImage, gallery, floorPlans, isPublished, createdAt.
- Helpers: `formatPrice`, `hasPrice`, `formatPriceOrRequest` ("Стоимость по запросу" when price <= 0), `formatArea`, `floorsLabel` (RU pluralization), `getProjectSpecs` (array of `{name,value}`, hides unknown/empty values), `absoluteImage` (site-absolute URL for OG/JSON-LD).

## Routing / rendering patterns
- Static export: every route is prerendered. `/projects/[slug]` declares `dynamicParams = false` and `generateStaticParams()`; if there are no slugs it returns a dummy `__unpublished__` slug so the build does not fail (page then calls `notFound()`).
- `revalidate = 600` is present but inert under `output: "export"`; keep it for the future server mode.
- Catalog filter is client-side only (`ProjectsCatalog`): initial state `"all"` so static HTML contains all cards for SEO; after hydration it reads `?technology=` and syncs the URL with `history.replaceState`.
- Pages assemble `<Header />` + `<main>` + `<Footer />` themselves; shared chrome is not in a route-group layout.

## SEO patterns
- `Next` Metadata API per page (`title`, `description`, `alternates.canonical`, Open Graph); root layout defines `metadataBase`, title template `%s | Домоцентр`, Twitter card, verification.
- JSON-LD rendered through `JsonLd` (escapes `<`): global Organization/Service graph in `layout.tsx`, ItemList on `/projects`, Product (+Offer only when price > 0) on project pages.
- `sitemap.ts` / `robots.ts` use `dynamic = "force-static"`; sitemap lists `/`, `/projects/`, and one URL per project slug (trailing slashes, matching `trailingSlash: true`).

## UI / styling patterns
- Tailwind v4 tokens in `globals.css`: `--color-forest #1f2e27`, `--color-cream #f6f4ef`, `--color-wood #b85c1e`, `--color-ink #1f2a24`, `--color-muted #4b5750`; custom breakpoints 480/820/1024/1440.
- Repeated layout idioms: max width 1200 px container, section padding `py-14 md:py-[88px]`, cards `rounded-[12px] border border-ink/10 bg-white`, primary CTA `bg-wood text-white`, alt CTA outlined `border-wood`.
- Images via `next/image`; `fill` + `sizes` for cards, `unoptimized` globally for export.
- Accessibility: semantic landmarks, `aria-label`/`aria-pressed` on filters, focus-visible outline token, `min-h-[44px]` targets, honeypot hidden from AT.

## Forms / analytics
- `LeadForm` (client): phone mask, client validation, consent, honeypot `_gotcha`, localStorage daily limit (10/day), POST JSON to `NEXT_PUBLIC_FORM_ENDPOINT` (Formspree), success/error states.
- Yandex Metrika injected once in the root layout via `next/script` (`afterInteractive`) with a `<noscript>` pixel.

## Decisions and trade-offs
- Static export chosen for cheap hosting; API/mock switch prepared in advance so the VDS migration does not touch components.
- `projects.json` is the single source of truth for project data; API shape mirrors `Project` to keep the future backend contract simple.
- `isPublished` fallback exists to avoid an empty catalog while imported data has no published flags; remove/disable once real flags are set.