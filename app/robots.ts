import { MetadataRoute } from 'next';
import { siteOrigin, siteUrl, basePath } from '@/config/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  // Temporary deployments must not be indexed before the owner activates
  // the personal domain (Phase 9/11). Set NEXT_PUBLIC_ALLOW_INDEXING=true
  // only at domain activation.
  const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';
  if (!allowIndexing && process.env.VERCEL_ENV === 'preview') {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [`${basePath}/api/`, `${basePath}/_next/`],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteOrigin,
  };
}
