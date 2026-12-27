import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Download } from 'lucide-react';
import { withBasePath } from '@/config/site';
import { buildCVData, type CVExperienceKey } from '@/lib/cv/cv-data';
import { CV_STATIC_DOWNLOAD_PATH } from '@/lib/cv/cv-static';
import { getPortfolioShowcases, type PortfolioShowcaseProject } from '@/lib/portfolio-showcase';
import englishCv from '@/messages/src/en/cv.json';
import hebrewCv from '@/messages/src/he/cv.json';
import ContactBand from './ContactBand';
import HeroScene from './HeroScene';
import ProjectVisual from './ProjectVisual';
import V5Navigation from './V5Navigation';
import { companyLogos, yearRange } from './career';
import { translations, type PortfolioV5Locale } from './v5-copy';

type Props = { locale: PortfolioV5Locale };

const FEATURED_COUNT = 3;
const homeCareer: CVExperienceKey[] = ['cartshift', 'curalife', 'paragonex', 'hot', 'leumi', 'elbit', 'airforce'];

export default function PortfolioV5({ locale }: Props) {
  const t = translations[locale];
  const he = locale === 'he';
  const home = he ? '/he' : '';
  const projects = getPortfolioShowcases(locale);
  const featured = projects.slice(0, FEATURED_COUNT);
  const others = projects.slice(FEATURED_COUNT);
  const cv = buildCVData(he ? hebrewCv.cv : englishCv.cv);
  const jobs = [...cv.recentExperiences, ...cv.earlierExperiences].filter(job => homeCareer.includes(job.key));
  const projectHref = (project: Pick<PortfolioShowcaseProject, 'slug'>) => `${home}/work/${project.slug}`;

  return (
    <main className="yf-page yf-home" dir={he ? 'rtl' : 'ltr'}>
      <a className="yf-skip" href="#yf-title">{t.skip}</a>
      <V5Navigation locale={locale} />

      <section className="yf-hero" aria-labelledby="yf-title">
        <div className="yf-hero-portrait">
          <Image src="/images/cv/yotam-studio-cv.png" alt={t.portraitAlt} width={889} height={1024} priority
            sizes="(max-width: 860px) 92vw, 46vw" />
        </div>
        <HeroScene pauseLabel={t.motionOn} playLabel={t.motionOff} />
        <div className="yf-wrap yf-hero-content">
          <h1 id="yf-title" tabIndex={-1}>
            <span>{t.firstName} </span><span>{t.lastName}</span>
          </h1>
          <div className="yf-hero-text">
            <p className="yf-hero-role">{t.role}</p>
            <p className="yf-hero-intro">{t.intro}</p>
            <div className="yf-actions">
              <a className="yf-button" href="#work">{t.seeWork}</a>
              <a className="yf-button yf-button--quiet" href={withBasePath(CV_STATIC_DOWNLOAD_PATH)} download>
                <Download size={17} aria-hidden="true" /> {t.downloadCv}
              </a>
            </div>
          </div>
        </div>
      </section>

      <ul className="yf-facts yf-wrap">
        {t.facts.map(fact => <li key={fact}>{fact}</li>)}
      </ul>

      <section className="yf-career" aria-labelledby="yf-career-title">
        <div className="yf-wrap yf-career-grid">
          <div className="yf-career-story">
            <h2 id="yf-career-title" className="yf-heading">{t.careerTitle}</h2>
            <p className="yf-lead">{t.careerBody}</p>
            <ul className="yf-points">
              {t.careerPoints.map(point => <li key={point}>{point}</li>)}
            </ul>
          </div>
          <div className="yf-career-list">
            <h3>{t.careerListTitle}</h3>
            <ol>
              {jobs.map(job => (
                <li key={job.key}>
                  <Image src={companyLogos[job.key]!} alt="" width={44} height={44} />
                  <div>
                    <strong dir="auto">{job.company}</strong>
                    <span dir="auto">{job.title}</span>
                  </div>
                  <span className="yf-years">{yearRange(job.duration, locale)}</span>
                </li>
              ))}
            </ol>
            <Link className="yf-link" href={`${home}/experience`}>{t.careerLink}</Link>
          </div>
        </div>
      </section>

      <section id="work" className="yf-work" aria-labelledby="yf-work-title">
        <div className="yf-wrap">
          <div className="yf-section-head">
            <h2 id="yf-work-title" className="yf-display">{t.workTitle}</h2>
            <p className="yf-lead">{t.workLead}</p>
          </div>
          <div className="yf-featured">
            {featured.map((project, index) => (
              <article key={project.slug} className="yf-project">
                <Link href={projectHref(project)} className="yf-project-link">
                  <ProjectVisual project={project}
                    sizes={index === 0 ? '(max-width: 860px) 94vw, 90vw' : '(max-width: 860px) 94vw, 56vw'} />
                  <div className="yf-project-text">
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <span className="yf-link">{t.caseStudy}</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
          <ul className="yf-more">
            {others.map(project => (
              <li key={project.slug}>
                <Link href={projectHref(project)}>
                  <h3>{project.title}</h3>
                  <p>{project.descriptor}</p>
                  <span className="yf-more-status">{project.status}</span>
                  <ArrowUpRight className="yf-flip" size={24} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="yf-decisions" aria-labelledby="yf-decisions-title">
        <div className="yf-wrap yf-decisions-grid">
          <h2 id="yf-decisions-title" className="yf-heading">{t.decisionsTitle}</h2>
          <ul>
            {t.decisions.map(decision => (
              <li key={decision.slug}>
                <h3>{decision.title}</h3>
                <p>{decision.body}</p>
                <Link className="yf-link" href={projectHref(decision)}>
                  {projects.find(project => project.slug === decision.slug)?.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand locale={locale} email={cv.email} />
    </main>
  );
}
