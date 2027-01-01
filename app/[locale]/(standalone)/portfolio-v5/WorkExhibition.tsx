import Link from 'next/link';
import type { PortfolioShowcaseProject } from '@/lib/portfolio-showcase';
import ProjectVisual from './ProjectVisual';
import { translations, type PortfolioV5Locale } from './v5-copy';

type Props = { projects: PortfolioShowcaseProject[]; locale: PortfolioV5Locale };

const editorialCopy: Record<string, { en: string; he: string }> = {
  starlinker: { en: 'Lists keep the items. This keeps the reasons.', he: 'רשימות שומרות את הפריטים. כאן נשמרות הסיבות.' },
  pileheads: { en: 'Good cards. Bad decisions.', he: 'קלפים טובים. החלטות רעות.' },
  rightflow: { en: 'Is your employer paying you correctly?', he: 'המעסיק שלך משלם לך נכון?' },
  wakemyway: { en: 'Hearing the alarm is the easy part.', he: 'לשמוע את השעון זה החלק הקל.' },
  'cartshift-studio': { en: 'The studio runs on software I built for it.', he: 'הסטודיו עובד על התוכנה שבניתי לו.' },
  ensemblis: { en: 'The song is finished. Now comes the work.', he: 'השיר גמור. עכשיו מתחילה העבודה.' },
  'faraggi-family': { en: 'Eight generations you can fly through.', he: 'שמונה דורות שאפשר לטוס בהם.' },
};

function Exhibit({ project, locale }: { project: PortfolioShowcaseProject; locale: PortfolioV5Locale }) {
  const t = translations[locale];
  const href = `${locale === 'he' ? '/he' : ''}/work/${project.slug}`;

  return (
    <article className="yf-exhibit" data-work-project={project.slug}>
      <Link href={href} className="yf-exhibit-visual" aria-label={`${t.caseStudy}: ${project.title}`}>
        <ProjectVisual project={project} sizes="(max-width: 860px) 94vw, 56vw" />
      </Link>
      <div className="yf-exhibit-story">
        <h2><Link href={href}>{project.title}</Link></h2>
        <p className="yf-exhibit-headline">{editorialCopy[project.slug]?.[locale] ?? project.descriptor}</p>
        <p className="yf-exhibit-body">{project.summary}</p>
        <ul className="yf-points">
          {project.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
        </ul>
        <p className="yf-exhibit-stack"><span className="sr-only">{t.technologies}: </span>{project.technologies.join(', ')}</p>
        <div className="yf-actions">
          <Link className="yf-button" href={href}>{t.caseStudy}</Link>
          {project.liveUrl && (
            <a className="yf-button yf-button--quiet" href={project.liveUrl} target="_blank" rel="noreferrer">
              {project.slug === 'pileheads' ? t.play : t.live}
            </a>
          )}
          {project.repositoryUrl && (
            <a className="yf-button yf-button--quiet" href={project.repositoryUrl} target="_blank" rel="noreferrer">{t.source}</a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function WorkExhibition({ projects, locale }: Props) {
  const t = translations[locale];
  return (
    <section className="yf-wrap yf-exhibition" aria-labelledby="yf-exhibition-title">
      <div className="yf-section-head">
        <h1 id="yf-exhibition-title" className="yf-display">{t.workTitle}</h1>
        <p className="yf-lead">{t.workLead}</p>
      </div>
      {projects.map(project => <Exhibit key={project.slug} project={project} locale={locale} />)}
    </section>
  );
}
