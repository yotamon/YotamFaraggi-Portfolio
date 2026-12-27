import { MetadataRoute } from 'next';
import { siteOrigin, siteUrl, basePath } from '@/config/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // /_next/ stays crawlable: search engines need its styles and images to render pages.
        disallow: [`${basePath}/api/`],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteOrigin,
  };
}
