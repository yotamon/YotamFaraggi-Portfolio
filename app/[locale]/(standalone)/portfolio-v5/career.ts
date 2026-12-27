import type { CVExperienceKey } from '@/lib/cv/cv-data';
import type { PortfolioV5Locale } from './v5-copy';

export const companyLogos: Partial<Record<CVExperienceKey, string>> = {
  cartshift: '/images/cv/cart_shift_logo.jpg',
  curalife: '/images/cv/curalife_logo.jpg',
  paragonex: '/images/cv/paragon_ex_logo.jpg',
  hot: '/images/cv/hot_logo.jpg',
  leumi: '/images/cv/bank_leumi_logo.jpg',
  elbit: '/images/cv/elbit_systems_ltd_logo.jpg',
  airforce: '/images/cv/israeli_air_force_logo.jpg',
};

/** "July 2021 - November 2025" becomes "2021–2025"; a role within one year shows that year once. */
export function yearRange(duration: string, locale: PortfolioV5Locale): string {
  const [start, end = start] = duration.match(/\d{4}/g) ?? [];
  if (!start) return duration;
  if (/present/i.test(duration)) return locale === 'he' ? `מאז ${start}` : `Since ${start}`;
  // Isolate the range so right-to-left text keeps the earlier year first.
  return start === end ? start : `\u2066${start}–${end}\u2069`;
}
