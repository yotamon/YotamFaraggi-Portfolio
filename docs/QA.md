# QA / validation record

Validation performed locally on 2026-12-23 (Node 24.22.1, pnpm 10.28.0)
against source commit `568260a2bf6296d6ad55dabb86998aed7bb0c587`.
Production baseline: `https://cart-shift.com` (same commit deployed).

## Commands and results

| Check | Command | Result |
| --- | --- | --- |
| Install | `pnpm install --prefer-offline --ignore-scripts` | OK (see note on Chromium package below) |
| Translations | `pnpm i18n:merge && pnpm i18n:validate` | OK, 243 leaf keys, en/he parity |
| Typecheck | `pnpm typecheck` (`tsc6 --noEmit`) | Clean |
| Lint | `pnpm lint` | 0 errors, 4 pre-existing warnings |
| Unit tests | `pnpm test:run` | 9 files, 45/45 tests pass |
| CV generation | `pnpm cv:build` | Both static PDFs generated, 238,189 bytes |
| Production build (default config) | `pnpm build` | OK, all routes listed below |
| Production build (basePath `/yotam`) | `NEXT_PUBLIC_BASE_PATH=/yotam pnpm build` | OK |
| Production build (origin `yotamfaraggi.com`) | `NEXT_PUBLIC_SITE_URL=https://yotamfaraggi.com pnpm build` | OK, canonicals/sitemap on new origin |

## Route smoke tests (local production server)

200: `/en/yotam`, `/he/yotam`, `/en/yotam/work`, `/he/yotam/work`,
`/en/yotam/work/starlinker`, `/en/yotam/experience`, `/he/yotam/experience`,
`/en/yotam/about`, `/en/yotam/contact`, `/en/portfolio/starlinker`,
`/sitemap.xml`, `/robots.txt`, `/manifest.json`, `/favicon.ico`,
both static CV PDFs (attachment/inline disposition + cache headers verified).
Redirects: `/` → `/en` → `/en/yotam`; `/he` → `/he/yotam`;
`/en/cv` → 308 `/en/yotam/experience`; `/en/cv-v2` → 308 `/en/cv`;
`/en/portfolio` → 308 `/en/yotam#work`; `/en/portfolio-v2` → 308
`/en/portfolio`; `/en/portfolio-v5` (+work/about/experience/contact) → 308
`/en/yotam…`; `/de/yotam` → 307 `/en/yotam`; unknown route → 404.

BasePath build served under `/yotam`: `/yotam/en/yotam` 200, canonical
`https://cart-shift.com/yotam/en/yotam`, CV download href and PDF
disposition correct under basePath, ALIVE API answers under
`/yotam/api/yotam/alive`, unprefixed `/en/yotam` 404.

## CV verification

- Local master PDF: 1 page, A4 (594.96×841.92 pt), text content matches
  production PDF (diff only in extraction order/glyphs), StarLinker /
  RightFlow / PILEHEADS logos embedded, side-by-side render visually
  identical. Local font fallback (Liberation Sans vs production Open Sans)
  is an environment difference; layout geometry is unchanged.
- `/api/cv/render?variant=default&inline=1` → 307 to static inline PDF.
- Unknown variant → 404. Editorial named variants → 500 overflow in both
  local and production (pre-existing). `design=classic` variant → 200,
  1 page, local and production.

## ALIVE verification (no credentials configured)

- `GET /api/yotam/alive` → `{"ai":false,"voice":false,…}`.
- `POST /api/yotam/alive` (en/he questions) → guided fallback answers with
  correct project grounding, `mode:"guided"`, `voiceToken:null`.
- `POST /api/yotam/alive/voice` → 503 "Voice unavailable".
- AI/voice with real keys were **not** tested (no paid API calls, per plan).

## Visual comparison

Sandbox Chromium cannot reach the network/localhost, so screenshots were
rendered from fetched SSR HTML with inlined CSS (scripts stripped; no
hydration/animation/ALIVE widget) at desktop 1440×900, tablet 834×1112 and
mobile 390×844 for `/en/yotam`, `/he/yotam` (RTL verified), plus desktop
work/experience/project pages. Production vs local: 4 of 9 screenshots
byte-identical, the rest differ by <0.1% file size (animation timing).
Full interactive browser testing still needs a network-capable browser
(Phase 10 parity check).

## Environment limitations (honest list)

- `@sparticuz/chromium` could not be downloaded in the validation
  environment (registry policy blocks Chromium downloads). It remains a
  pinned dependency with lockfile entries merged from the source lockfile;
  local builds used a stub in `node_modules` (not committed) plus
  `PUPPETEER_EXECUTABLE_PATH` sandbox Chromium for CV rendering. First
  Vercel build must confirm the package installs and traces correctly.
- Screenshot method above cannot verify animations, hydration, ALIVE
  widget interaction or console errors in a real browser session.
- AI/voice paths untested without credentials (by design).
