import type { Pathnames } from 'next-intl/routing';

/**
 * Portfolio-only routing table.
 *
 * Locales are en/he: every portfolio page already coerced non-Hebrew
 * locales to English in CartShift, and German existed only for agency
 * marketing pages. Legacy /de/* portfolio URLs redirect to /en/* in
 * proxy.ts, matching previous production behavior.
 */
export const appLocales = ['en', 'he'] as const;

const portfolioPathnames = [
  '/',
  '/cv',
  '/cv-v2',
  '/portfolio',
  '/portfolio-v2',
  '/portfolio-v5',
  '/portfolio-v5/work',
  '/portfolio-v5/experience',
  '/portfolio-v5/about',
  '/portfolio-v5/contact',
  '/yotam',
  '/yotam/work',
  '/yotam/work/[slug]',
  '/yotam/experience',
  '/yotam/about',
  '/yotam/contact',
  '/portfolio/[slug]',
] as const;

export type AppPathname = (typeof portfolioPathnames)[number];

export const pathnames: Pathnames<typeof appLocales> = Object.fromEntries(
  portfolioPathnames.map(pathname => [pathname, pathname])
) as Pathnames<typeof appLocales>;
