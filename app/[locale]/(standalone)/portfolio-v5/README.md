# Portfolio pages

The shared pieces behind Home, Work, Experience, About, Contact and the case studies.

- `PortfolioV5.tsx` is the home page and `PortfolioV5Detail.tsx` is Work, About and Contact. All are Server Components.
- `v5-copy.ts` holds the page copy in both languages. Roles, dates and skills come from `messages/src/{en,he}/cv.json`
  and projects from `lib/portfolio-showcase.ts`, so facts are never written twice.
- `V5Navigation.tsx` and `ContactBand.tsx` appear on every page, including case studies.
- `ProjectVisual.tsx` composes a project's screenshots on a stage in its own color.
- `HeroScene.tsx` wraps `FluidField.tsx`, the WebGL2 sculptures, with the pause control. The scene is drawn in front of
  the portrait and mirrors in Hebrew. A CSS version shows when WebGL is unavailable.
- `PortfolioMotion.tsx` runs the page transition and reading progress.
- `site.css` is the design system (tokens at the top, everything prefixed `yf-`). `motion.css` holds the page transition
  and the hero entrance. The `yotam-alive*.css` files belong to the assistant.

## Rules worth keeping

- Content must be readable in the server HTML: entrances move elements and never start them hidden, except the hero.
- Everything respects `prefers-reduced-motion`.
- The renderer caps its frame rate and pixel count, and stops when paused, hidden or off screen.

## Browser checks

`PORTFOLIO_V5_BASE_URL=http://localhost:3000 pnpm qa:portfolio-v5` runs on demand against a running server.

Case studies live in `portfolio/[slug]/stories/`: one server component and one stylesheet per
project, with small client components for the demos. `parts.tsx` and `story.css` hold what they
share. Each demo sets `data-interactive-proof` and `data-proof-state`, which the browser QA reads.
