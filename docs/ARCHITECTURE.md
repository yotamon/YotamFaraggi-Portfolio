# Architecture

Standalone Next.js 16 App Router application containing only the personal
portfolio, CV system and ALIVE assistant extracted from CartShift Studio.
Internal route structure is intentionally identical to the original
(`app/[locale]/(standalone)/yotam`, `portfolio-v5`, `portfolio`, `cv`, …)
so URLs, links and behavior are preserved byte-for-byte where possible.

## Layout

```
app/
  [locale]/            en/he routing (next-intl, localePrefix: always)
    (standalone)/
      yotam/           canonical portfolio pages + OG/Twitter images
      portfolio-v5/    portfolio implementation + ALIVE UI + legacy redirects
      portfolio/       legacy project showcase route
      portfolio-v2/    legacy redirect (component kept, unrouted)
      cv/ cv-v2/ cv-v3/  CV redirect, render delegate, legacy CV UI
  api/cv/render/       on-demand CV PDF rendering
  api/yotam/alive/     ALIVE chat + voice endpoints
  layout.tsx, [locale]/layout.tsx, sitemap.ts, robots.ts, not-found.tsx
components/            providers, analytics, ui (Button, Toast, …)
config/site.ts         origin + basePath configuration (see HOSTING.md)
i18n/                  next-intl routing/pathnames/navigation/request
lib/
  portfolio-showcase.ts  project data (en/he)
  yotam-alive.ts         ALIVE knowledge + guided answers
  yotam-alive-challenge.ts
  cv/                    CV data, variants, tailoring, print HTML, media
  services/puppeteer-launch.ts   Chromium launcher (serverless/local)
  services/server-rate-limiter.ts in-memory rate limiter
messages/src/{en,he}/  translation sources (common, cv, portal-toast subset)
public/                images (incl. official product logos), fonts, icons
scripts/               build-public-cv, merge/validate translations, QA
tests/                 Vitest: CV, ALIVE, showcase
```

## Isolation decisions (deviations from a pure copy)

The portfolio's transitive closure in CartShift reached agency
infrastructure through a few shared modules. Each was replaced with a
portfolio-only equivalent preserving the public interface and behavior:

| Original dependency | Replacement |
| --- | --- |
| `BaseClientProviders` mounted portal `BrandingProvider` (Firestore) + `QueryProvider` (Firebase Auth) | Same provider stack minus branding/react-query; no portfolio component consumed either |
| ALIVE rate limiting via Firestore (`server-rate-limiter`) | In-memory per-instance limiter, same interface/limits (12/15 min AI, voice limits unchanged). Weaker across instances; documented tradeoff, same approach as the existing CV render limiter |
| `useLanguageSync` synced portal users' language to Firestore | No-op hook (only ever acted for signed-in portal users) |
| `AnalyticsProvider` captured store-analyzer attribution | Attribution capture removed; GA scroll/outbound/error tracking unchanged |
| `Logger` beaconed errors to `/api/portal/telemetry` | Console-only safe error event |
| German (`de`) locale for agency marketing | Locales are en/he; `/de/*` redirects to `/en/*` exactly as production did for portfolio paths |
| Agency sitemap/robots/metadata/manifest | Portfolio-only equivalents; canonical defaults unchanged |
| `proxy.ts` portal-subdomain + blog + German gating | next-intl routing + `/de` redirect only |

Everything else is copied as-is, including legacy/unrouted components
(PortfolioV2–V4, CVV2/CVV3, CVPageContent + react-pdf download, YotamProfile)
and their tests, to preserve the full CV/portfolio system.

## CV system

- Master CV: `prebuild` runs `scripts/build-public-cv.ts`
  (English `messages/src/en/cv.json` → editorial print HTML → headless
  Chromium) and writes identical PDFs to
  `public/cv/yotam-faraggi-senior-full-stack-product-engineer-cv.pdf` and
  `...-cv-inline.pdf` (gitignored, generated per build). Attachment vs
  inline disposition is set in both `next.config.mjs` headers and
  `vercel.json`. Single A4 page, overflow-asserted at build.
- Variants (`lib/cv/cv-variants.ts`): `default`, `product-frontend`,
  `fullstack-healthcare`, `product-ai`, `ashby-product`, `defense-tech`,
  rendered on demand by `/api/cv/render?variant=…` (plus `design=classic`
  rollback and zod-bounded tailored payloads via GET/POST). Default
  editorial requests redirect to the static PDFs. Per-instance rate limit
  12/min, `noindex` headers. These variants were already publicly reachable
  in CartShift; nothing previously private was exposed.
- Official logos vendored in `public/images/cv/` (StarLinker SVG,
  RightFlow PNG, PILEHEADS PNG) and embedded as data URIs.
- Chromium: `@sparticuz/chromium` + `puppeteer-core` on Vercel/Lambda
  (tracing config in `next.config.mjs`), full `puppeteer` locally, or
  `PUPPETEER_EXECUTABLE_PATH` (+ `PUPPETEER_PIPE=true`) for sandbox/CI.

## ALIVE

- UI: `AliveExperience`/`AliveLab` mounted by the yotam layout with project
  grounding from `lib/portfolio-showcase.ts`; knowledge + deterministic
  guided answers in `lib/yotam-alive.ts`.
- `POST /api/yotam/alive`: same-origin check, payload limits, zod schema.
  Without `YOTAM_ALIVE_AI_ENABLED=true` + `OPENAI_API_KEY` it always
  returns the guided fallback. With AI configured it calls the OpenAI
  Responses API (`YOTAM_ALIVE_MODEL`, default `gpt-4.1-mini`, structured
  output, no store) behind the rate limiter; any failure falls back to
  guided mode. No streaming (request/response), as in the original.
- Voice: `POST /api/yotam/alive/voice` requires ElevenLabs credentials and
  an HMAC-signed, 90-second token (`YOTAM_ALIVE_VOICE_SIGNING_KEY`) issued
  only with AI answers. Without configuration it returns 503 and the UI
  hides voice. No credentials are stored in this repo.

## Analytics/privacy

Google Analytics loads only with `NEXT_PUBLIC_GA_ID` and existing consent
behavior (`components/analytics`, `lib/analytics-consent.ts`) is preserved.
Pages are always indexable; there is no switch. Vercel itself marks preview
deployments `noindex`.
