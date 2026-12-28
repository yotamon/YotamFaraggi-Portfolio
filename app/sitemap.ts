import { MetadataRoute } from 'next';
import { getPortfolioShowcases } from '@/lib/portfolio-showcase';
import { siteUrl } from '@/config/site';

export const dynamic = 'force-static';

const locales = ['en', 'he'] as const;

function localized(path: string, priority: number): MetadataRoute.Sitemap {
  return locales.map(locale => ({
    url: `${siteUrl}${locale === 'he' ? '/he' : ''}${path}`,
    changeFrequency: 'monthly' as const,
    priority,
    alternates: {
      languages: {
        en: `${siteUrl}${path}`,
        he: `${siteUrl}/he${path}`,
        'x-default': `${siteUrl}${path}`,
      },
    },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getPortfolioShowcases('en');
  return [
    ...localized('', 1),
    ...localized('/work', 0.9),
    ...localized('/experience', 0.9),
    ...localized('/about', 0.8),
    ...localized('/contact', 0.8),
    ...projects.flatMap(project => localized(`/work/${project.slug}`, 0.8)),
    { url: `${siteUrl}/faraggi-family`, changeFrequency: 'monthly', priority: 0.6 },
  ];
}
