import type { Metadata } from 'next';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import cvMessages from '@/messages/src/en/cv.json';
import {
  getPortfolioShowcase,
  getNextPortfolioShowcase,
  portfolioShowcaseSlugs,
} from '@/lib/portfolio-showcase';
import ProjectShowcase from '../../portfolio/[slug]/ProjectShowcase';
import '../../portfolio/[slug]/project-showcase.css';
import { siteUrl as configuredSiteUrl, allowIndexing } from '@/config/site';

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return portfolioShowcaseSlugs.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const language = locale === 'he' ? 'he' : 'en';
  const project = getPortfolioShowcase(slug, language);
  if (!project) return { title: 'Project not found', robots: { index: false } };
  const site = configuredSiteUrl;
  const url = site + (language === 'he' ? '/he' : '') + '/work/' + slug;
  return {
    title: { absolute: project.title + ' — ' + project.descriptor + ' | Yotam Faraggi' },
    description: project.summary,
    alternates: {
      canonical: url,
      languages: {
        en: site + '/work/' + slug,
        he: site + '/he/work/' + slug,
        'x-default': site + '/work/' + slug,
      },
    },
    robots: { index: allowIndexing, follow: allowIndexing },
    openGraph: {
      title: project.title + ' | Yotam Faraggi',
      description: project.summary,
      url,
      type: 'article',
    },
  };
}

/**
 * Reuse the FIVE ORIGINAL bespoke visual stories rather than rendering the same
 * generic case-study template for every project. Shared data and behavior stay
 * consistent; each project's layout, narrative, media and color direction don't.
 */
export default async function PersonalProjectCaseStudy({ params }: Props) {
  const { locale, slug } = await params;
  const language = locale === 'he' ? 'he' : 'en';
  setRequestLocale(language);

  const project = getPortfolioShowcase(slug, language);
  if (!project) notFound();
  const nextProject = getNextPortfolioShowcase(slug, language);
  const site = configuredSiteUrl;
  const url = site + (language === 'he' ? '/he' : '') + '/work/' + slug;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    description: project.summary,
    url: project.liveUrl ?? url,
    dateModified: project.updatedAt,
    creator: {
      '@type': 'Person',
      name: 'Yotam Faraggi',
      url: site + (language === 'he' ? '/he' : ''),
    },
    applicationCategory: project.descriptor,
    sameAs: [project.liveUrl, project.repositoryUrl].filter(Boolean),
  };

  return (
    <>
      <Script
        id={'personal-project-' + project.slug + '-jsonld'}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectShowcase
        project={project}
        nextProject={nextProject}
        locale={language} email={cvMessages.cv.email}
        projectBasePath={(language === 'he' ? '/he' : '') + '/work'}
      />
    </>
  );
}
