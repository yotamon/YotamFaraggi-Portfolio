/**
 * Central hosting configuration.
 *
 * Supported configurations (config-specific rebuild is acceptable):
 *  A) Independent domain: NEXT_PUBLIC_SITE_URL=https://yotamfaraggi.com
 *     NEXT_PUBLIC_BASE_PATH=            (empty)
 *  B) Reverse proxy under CartShift: NEXT_PUBLIC_SITE_URL=https://cart-shift.com
 *     NEXT_PUBLIC_BASE_PATH=/yotam
 *
 * Defaults preserve the current production URLs (cart-shift.com, no base
 * path) so canonicals, the printed CV portfolio URL and OG artwork stay
 * byte-identical until the owner activates a new hosting configuration.
 */
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const basePath =
  rawBasePath === '/' ? '' : rawBasePath.replace(/\/$/, '');

export const siteOrigin = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://cart-shift.com'
).replace(/\/$/, '');

/** Absolute URL prefix for canonicals/metadata: origin + basePath. */
export const siteUrl = `${siteOrigin}${basePath}`;

/** Prefix a root-relative path with the configured basePath. */
export function withBasePath(path: string): string {
  if (!basePath) return path;
  if (/^(https?:|data:|mailto:|tel:|#)/.test(path)) return path;
  return `${basePath}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Host + basePath display string, e.g. "cart-shift.com" or "cart-shift.com/yotam". */
/**
 * Search indexing stays OFF until the owner activates the personal domain
 * (Phase 11) by setting NEXT_PUBLIC_ALLOW_INDEXING=true. This keeps the
 * temporary Vercel deployment out of search indexes in every environment.
 */
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';

export const siteDisplayHost = `${siteOrigin.replace(/^https?:\/\//, '')}${basePath}`;
