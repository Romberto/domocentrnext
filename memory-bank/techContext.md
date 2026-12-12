# Tech Context

## Stack (pinned in `package.json`)
- Next.js `16.4.6` — App Router, React Server Components, Turbopack by default, React Compiler enabled (`reactCompiler: true` in `next.config.ts`).
- React / React DOM `19.3.0`.
- TypeScript `^5`, strict mode; path alias `@/*` -> `src/*`; `resolveJsonModule: true`.
- Tailwind CSS `4.3.3` + `@tailwindcss/turbopack` (CSS-first config in `src/app/globals.css`, no `tailwind.config.js`).
- Fonts: `next/font/google` Manrope (`subsets: latin, cyrillic`).
- No ESLint config, no test framework, no UI/state libraries. Scripts: `dev`, `build`, `start` only.

## Next.js 16 specifics that matter here
- `params` / `searchParams` are Promises — `await params`.
- Typed route props are generated: `LayoutProps<"/">` is used in `src/app/layout.tsx`.
- Turbopack config lives under `turbopack.rules` in `next.config.ts` (CSS loader rule).
- `next lint` is gone; linting is not part of this project.
- Docs for this exact version are in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Config — `next.config.ts`
- `output: "export"` (static export to `out/`), `trailingSlash: true`.
- `images.unoptimized: true` because static export has no image optimizer; `remotePatterns` for `domocentrsar.ru`, `api.domocentrsar.ru`, `domocentr.pro` are only meaningful after switching to server mode.
- `experimental.agentFeedback: true`.
- `reactCompiler: true`.

## Environment variables (`.env.example`, `.env.local`)
- `NEXT_PUBLIC_FORM_ENDPOINT` — Formspree endpoint, inlined at build time; must rebuild after change. Currently set in `.env.local` to a real Formspree form.
- `NEXT_PUBLIC_YANDEX_VERIFICATION`, `NEXT_PUBLIC_GOOGLE_VERIFICATION` — optional meta verification.
- `API_URL` — server-only base URL of the future projects API (no `NEXT_PUBLIC_` prefix on purpose).
- `USE_MOCK_DATA` — server-only flag; `true` or a missing `API_URL` selects mock data (`src/lib/api/projects.ts`).
- `.env*` is gitignored except `.env.example`.

## Commands
- `npm run dev` — Turbopack dev server, http://localhost:3000.
- `npm run build` — static export into `out/` (gitignored). `next dev` also re-creates the agent-rules block in `AGENTS.md`.
- `npm start` — not usable with `output: "export"`.
- Type check: `npx tsc --noEmit`.

## Deployment
- Current: static export, files in `out/` are the deployable artifact (host TBD, cheap static hosting).
- Planned: VDS + Nginx as reverse proxy/serving layer; implies removing/adjusting `output: "export"` to run a Node Next server, enabling ISR (`revalidate`) and `next/image` optimization.

## Environment / tooling notes
- Windows dev machine (PowerShell), project root `e:\CODE\Next\next-tutorial`.
- Git: branch `dev` (remote `origin/dev`); tags/commits `version1.001`, `version1.002`.
- `public/images/Git-2.56.1.2-64-bit.exe` is a stray installer that gets copied into the static build — candidate for removal (needs approval).