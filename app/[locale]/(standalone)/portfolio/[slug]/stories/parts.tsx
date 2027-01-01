import Link from 'next/link';
import type { ReactNode } from 'react';
import type { PortfolioShowcaseProject } from '@/lib/portfolio-showcase';
import ProjectVisual from '../../../portfolio-v5/ProjectVisual';
import { translations } from '../../../portfolio-v5/v5-copy';

export type StoryProps = { project: PortfolioShowcaseProject; he: boolean };

/** Picks the page's language. English first, everywhere. */
export const pick = (he: boolean) => <T,>(en: T, hebrew: T): T => (he ? hebrew : en);

/** Role, status, stack and links: what a recruiter looks for first, in the same order on every story. */
export function Facts({ project, he, role, status, links }: StoryProps & { role: string; status: string; links?: ReactNode }) {
  const l = pick(he);
  const t = translations[he ? 'he' : 'en'];
  return (
    <section className="st-facts" aria-label={l('Project facts', 'פרטי הפרויקט')}>
      <div className="st-wrap">
        <dl>
          <div><dt>{l('My role', 'התפקיד שלי')}</dt><dd>{role}</dd></div>
          <div><dt>{l('Where it stands', 'איפה זה עומד')}</dt><dd>{status}</dd></div>
          <div><dt>{l('Built with', 'נבנה עם')}</dt><dd>{project.technologies.join(', ')}</dd></div>
        </dl>
        {(links || project.liveUrl || project.repositoryUrl) && (
          <p className="st-links">
            {links}
            {!links && project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">{t.live}</a>}
            {project.repositoryUrl && <a href={project.repositoryUrl} target="_blank" rel="noreferrer">{t.source}</a>}
          </p>
        )}
      </div>
    </section>
  );
}

export type Decision = { title: string; body: string; price: string };

/** Engineering decisions, each with what it cost. */
export function Decisions({ he, title, items, id }: { he: boolean; title: string; items: Decision[]; id?: string }) {
  return (
    <section className="st-decisions" id={id}>
      <div className="st-wrap">
        <h2>{title}</h2>
        <ul>
          {items.map(item => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <div>
                <p>{item.body}</p>
                <p className="st-price"><strong>{he ? 'המחיר:' : 'The price:'}</strong> {item.price}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function NextStory({ project, he, basePath }: StoryProps & { basePath: string }) {
  return (
    <div className="st-next yf-page yf-page--embed" dir={he ? 'rtl' : 'ltr'}>
      <Link href={`${basePath}/${project.slug}`} className="st-wrap">
        <div>
          <p>{he ? 'הפרויקט הבא' : 'Next project'}</p>
          <h2>{project.title}</h2>
          <p className="st-next-summary">{project.summary}</p>
        </div>
        <ProjectVisual project={project} sizes="(max-width: 860px) 92vw, 46vw" />
      </Link>
    </div>
  );
}
