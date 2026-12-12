# Active Context

## Current focus (2026-12-12)
Catalog `/projects` rework (3 tasks). Task 1 — fixed the auto-scroll-to-bottom bug. Task 2 — canonical sorting (`lib/api/sort-projects.ts`). Task 3 — pagination of 20 items per page over static routes (the user explicitly chose route-based pagination instead of `?page=N`, because static export cannot read `searchParams`).
Validation: `npx tsc --noEmit` = 0, `npm run build` = 0 (prerenders `/projects`, `/projects/page/1..6`, `/projects/technology/sip(/page/2..4)`, `/projects/technology/gazobeton`), plus a headless-Chrome CDP check of scroll behaviour.

## Root cause of the scroll bug (Task 1, do not regress)
`globals.css` sets `scroll-behavior: smooth` on `<html>`. Since Next 16, Next no longer overrides it during SPA navigation unless `<html>` carries `data-scroll-behavior="smooth"` (documented breaking change, see `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md` and `dist/shared/lib/router/utils/disable-smooth-scroll.js`). Without the attribute, the router's scroll-to-top becomes a smooth animation that gets dragged to the bottom by late layout shifts (unoptimized remote images). Fix: `data-scroll-behavior="smooth"` on `<html>` in `src/app/layout.tsx`. A/B verified: attribute removed at runtime -> scrollY drifts to the page bottom; attribute present -> stays 0.

## Working tree state (verify with `git status` before acting)
- Branch `dev`, remote `origin/dev`; last commits: `version1.002`, `version1.001`, `first commit`.
- Modified: `next.config.ts` (remotePattern domocentr.pro), `src/app/layout.tsx` (data-scroll-behavior), `src/app/projects/page.tsx` (rewritten), `src/app/sitemap.ts` (catalog pages), `src/app/projects/[slug]/page.tsx`, `src/components/ProjectCard.tsx`, `src/components/ProjectsCatalog.tsx` (rewritten), `src/lib/api/{mock-projects,projects}.ts`, `src/lib/projects.ts`, `src/components/Header.tsx`.
- New: `src/app/projects/page/[page]/page.tsx`, `src/app/projects/technology/[technology]/page.tsx`, `.../page/[page]/page.tsx`, `src/components/{Pagination,ProjectsPageView}.tsx`, `src/lib/{projects-catalog.ts,api/pagination.ts,api/sort-projects.ts}`.
- Untracked: `src/lib/api/projects.json` (120 projects), `.clinerules`, `memory-bank/`. Do not revert/stash without an explicit request.

## Recent decisions
- Task 2: `sortProjects` (pure, memo-free, non-mutating) — groups 0/1/2 by trimmed title (leading digit / Latin letters / rest), then `localeCompare("ru", { numeric: true })`. Applied inside the API layer only (`getProjectsPage`, `getProjects`), never in components.
- Task 3: pagination lives in `getProjectsPage({ technology, page })` -> `{ items, total, page, pageSize, totalPages }`; single place for mock/real switching. `PROJECTS_PAGE_SIZE = 20` in `lib/api/pagination.ts`.
- Route-based pagination URLs (`/projects/page/N/`, `/projects/technology/<tech>/(page/N/)`); `page/1/` canonicalises to `/projects/`. Out-of-range/invalid page -> 404 (`dynamicParams = false`) — chosen over redirect because static export has no server redirects and 404 avoids duplicate content.
- Technology filter is now server-side via URL (was client-side with `?technology=`); changing the filter always lands on page 1 of that scope.
- Pagination/filter links are plain `next/link`; page changes scroll to `#projects-list` (anchor, `scroll-padding-top: 5rem`), so the list starts 80px below the viewport top instead of at the very top.
- Catalog data: 120 projects -> 6 pages; `sip` (known) 62 -> 4 pages; `gazobeton` 6 -> 1 page (pagination hidden).
- Mock data has no title starting with a digit, so group 0 is empty with the current dataset (verified by A/B sorting test with synthetic titles).

## Open questions / risks
- Old shared links with `?page=N` / `?technology=sip` are no longer honoured (routes are canonical instead). Consider a client-side redirect shim if needed.
- Real projects API endpoint/shape not finalized; assumed envelope `{ items, total }` with `page`/`pageSize`/`technology` params.
- VDS + Nginx migration not started; once server mode lands, `getProjectsPage` could serve real pagination from the backend unchanged.
- All project data is `isPublished: false`; the "show all" fallback in `lib/api/projects.ts` still applies.
- Project images are hot-linked from `domocentr.pro` (allowed via `remotePatterns`); layout shifts on image load are still possible — do not remove `data-scroll-behavior`.
- Stray `public/images/Git-2.56.1.2-64-bit.exe` ships with the build; remove only with approval.

## Next likely tasks
- Smoke-check `out/` on a real static host and commit the catalog/pagination work on `dev`.
- Decide whether to keep route-based pagination when moving to server mode (then `?page=N` becomes possible).
- Prepare the API contract or a CMS for projects; set real `isPublished` flags.
- Plan the VDS + Nginx migration (server mode, ISR, optimized images).