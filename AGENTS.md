# AGENTS.md

Independent Yotam Faraggi portfolio/CV app, extracted from CartShift Studio
at commit `568260a2bf6296d6ad55dabb86998aed7bb0c587`. This is a migration,
not a redesign: preserve visual appearance, content, animations, routes,
localization and behavior unless the owner explicitly asks otherwise.

## Rules

- Node 24, pnpm 10.28.0 (pinned). Install with `pnpm install --frozen-lockfile`.
- Translations: NEVER edit `messages/en.json` / `messages/he.json` (generated).
  Edit `messages/src/{en,he}/*.json`, then run `pnpm i18n:merge`.
- RTL: use logical CSS properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`,
  `end-`, `text-start/end`), never physical `ml-`/`mr-`/`left-`/`right-`.
- Hosting is config-driven (`config/site.ts`, `docs/HOSTING.md`). Never
  hardcode an origin or root-relative API/asset path; use `siteUrl` /
  `withBasePath`. Next `Link` and `redirect()` handle basePath themselves;
  plain `<a href>`, `fetch()` and metadata do not.
- CV: the static master PDF is generated at build time by
  `scripts/build-public-cv.ts` into `public/cv/` (gitignored). Do not commit
  generated PDFs. Keep the master CV to a single A4 page; the build asserts
  layout overflow.
- ALIVE: no credentials in the repo. AI/voice must stay disabled when env
  vars are absent; the guided fallback must always work.
- No agency infrastructure: no Firebase, portal, CRM, payments or store
  analyzer code/dependencies. Rate limiting is in-memory by design.
- Validate locally before pushing: typecheck, lint, tests, production
  build, route smoke checks (see `docs/QA.md`). Batch changes; avoid
  unnecessary CI/deployments.
- Do not deploy, attach domains or add redirects without explicit owner
  approval.
