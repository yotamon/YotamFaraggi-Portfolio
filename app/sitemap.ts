import { MetadataRoute } from 'next';
import { getPortfolioShowcases } from '@/lib/portfolio-showcase';
import { siteUrl } from '@/config/site';

export const dynamic = 'force-static';

const locales = ['en', 'he'] as const;

function localized(path: string, priority: number): MetadataRoute.Sitemap {
  return locales.map(locale => ({
    url: `${siteUrl}/${locale}${path}`,
    changeFrequency: 'monthly' as const,
    priority,
    alternates: {
      languages: {
        en: `${siteUrl}/en${path}`,
        he: `${siteUrl}/he${path}`,
        'x-default': `${siteUrl}/en${path}`,
      },
    },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getPortfolioShowcases('en');
  return [
    ...localized('/yotam', 1),
    ...localized('/yotam/work', 0.9),
    ...localized('/yotam/experience', 0.9),
    ...localized('/yotam/about', 0.8),
    ...localized('/yotam/contact', 0.8),
    ...projects.flatMap(project => localized(`/yotam/work/${project.slug}`, 0.8)),
  ];
}
