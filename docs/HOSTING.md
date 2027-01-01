# Hosting

One repository, one Vercel project, two supported configurations. Switching
requires a rebuild with different environment variables — never a rewrite
or a merge back into CartShift.

## Configuration A — independent domain

```
NEXT_PUBLIC_SITE_URL=https://yotamfaraggi.com
NEXT_PUBLIC_BASE_PATH=
```

URLs: `https://yotamfaraggi.com/en/yotam`, `/he/yotam`, `/en/cv`,
`/cv/yotam-faraggi-senior-full-stack-product-engineer-cv.pdf`, …

## Configuration B — reverse proxy under CartShift

```
NEXT_PUBLIC_SITE_URL=https://cart-shift.com
NEXT_PUBLIC_BASE_PATH=/yotam
```

The app is built with Next.js `basePath: /yotam` and served by a CartShift
rewrite/proxy. App URLs become `https://cart-shift.com/yotam/en/yotam`,
`/yotam/he/yotam`, `/yotam/cv/…pdf`, `/yotam/api/yotam/alive`, … The proxy
layer decides how public URLs map onto these (e.g. `/en/yotam` →
`/yotam/en/yotam`); that mapping is a Phase 12 decision and is **not**
activated by this repository.

## How configuration flows

`config/site.ts` is the single source: `siteOrigin`, `basePath`, `siteUrl`
(origin + basePath), `withBasePath(path)`, `siteDisplayHost`. It drives
canonicals/hreflang/OG URLs, sitemap, robots, manifest/icon URLs, CV
portfolio URL printed in PDFs, plain `<a href>` links, ALIVE `fetch()`
calls and the CV download link. Next.js `Link`, `redirect()` and static
assets respect `basePath` automatically; `next.config.mjs` reads the same
env var for `basePath` and CV PDF headers.

Defaults (both unset) preserve today's production URLs
(`https://cart-shift.com`, no base path), so a first deployment is
canonical-identical to the current site.

## Ensemblis under /ensemblis

`/ensemblis` and `/ensemblis-static` are rewritten to the Ensemblis app, which
is deployed from `yotamon/Atlas-Irwin` and answers on `https://atlasirwin.com`.
Set `ENSEMBLIS_ORIGIN` to proxy another instance, such as a local one. The
value is read at build time. Studio stays on its own host behind its login:
`/ensemblis/studio/*` redirects there.

## Deployment notes (Phase 9+, owner approval required)

- Create a dedicated Vercel project from this repo; no plan upgrade.
- Set only the env vars in `.env.example` that are needed. AI/voice stay
  off unless explicitly configured.
- Pages are always indexable. Vercel marks preview deployments `noindex`, and
  canonicals point search engines at `NEXT_PUBLIC_SITE_URL`.
- The build generates the static CV PDFs (`prebuild`), so the deployment
  needs no manual PDF step. `@sparticuz/chromium` is traced into the
  `/api/cv/render` function via `outputFileTracingIncludes`.
- Rollback: CartShift still contains the original implementation; pointing
  DNS/proxy back restores the old routes with no data migration.
