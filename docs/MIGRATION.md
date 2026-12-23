# Migration record

## Source

- Repository: `CartShift/CartShift-Studio`
- Commit: `568260a2bf6296d6ad55dabb86998aed7bb0c587`
  ("Polish CV product logo sizing and PILEHEADS URL (#147)", 2026-12-23)
- Destination: `yotamon/YotamFaraggi-Portfolio` (treated as public)
- Scope executed: Phases 1–8 of the Independent Migration Master Plan.
  Phases 9–13 (Vercel project, parity acceptance, domain, redirects,
  cleanup) require separate owner approval and were **not** performed.
- The original CartShift repository and production site were not modified,
  and no code was removed from them. Removal is considered only after the
  new repository is verified working in production, with explicit approval.

## What was extracted

Transitive dependency closure of the portfolio routes
(`/{en,he}/yotam/**`, legacy `portfolio`/`portfolio-v5`/`portfolio-v2`,
`cv`/`cv-v2`), CV APIs and ALIVE APIs: components, hooks, CSS (original
import order), i18n sources (common + cv + two portal toast strings),
project data, official logos/screenshots, fonts/icons, scripts and the
relevant Vitest suites. Dependency versions are pinned to the exact
versions resolved in the source lockfile.

Excluded as agency infrastructure (after confirming no portfolio
dependency): CRM, client portal, proposals/payments, store analyzer,
marketing automation, Firebase client/admin, agency routes/translations,
blog/case-study content, unrelated CI and dependencies. Shared modules
that leaked agency dependencies were replaced with portfolio-only
equivalents — see `docs/ARCHITECTURE.md` ("Isolation decisions").

No secrets, credentials, private client data or original Git history were
copied. CV variants in `lib/cv/cv-variants.ts` were already publicly
reachable via the unauthenticated render endpoint in CartShift; they are
preserved as-is. The owner may choose to gate or rename variants (e.g.
`ashby-product`) before public launch — that is a product decision, not a
migration change.

## Known pre-existing behavior preserved

- Editorial on-demand CV variants currently return HTTP 500
  ("Editorial CV overflows: .hero: vertical") in production as well as
  locally; `design=classic` renders correctly (1 page) in both. The static
  master CV builds and serves correctly. This was not introduced by the
  migration and was left unchanged.
- `/api/cv/render` GET lists variant metadata and accepts tailored
  payloads without auth (rate-limited per instance), as in the original.

## Rollback

Until Phase 13, CartShift retains the full original implementation.
Rollback is a DNS/proxy change back to CartShift; no data migration is
involved. This repository can be redeployed independently at any time
from the recorded source commit lineage.
