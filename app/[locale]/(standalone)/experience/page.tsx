import type { Metadata } from 'next';
import Image from 'next/image';
import { Download } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import { buildCVData, type CVExperienceItem } from '@/lib/cv/cv-data';
import { CV_STATIC_DOWNLOAD_PATH } from '@/lib/cv/cv-static';
import englishCv from '@/messages/src/en/cv.json';
import hebrewCv from '@/messages/src/he/cv.json';
import ContactBand from '../portfolio-v5/ContactBand';
import V5Navigation from '../portfolio-v5/V5Navigation';
import { companyLogos } from '../portfolio-v5/career';
import { translations } from '../portfolio-v5/v5-copy';
import { personalPageMetadata } from '../seo';
import { withBasePath } from '@/config/site';

type Locale = 'en' | 'he';
type Props = { params: Promise<{ locale: string }> };

const pageCopy = {
  en: {
    title: 'Over a decade of production software.',
    recent: 'Recent roles',
    earlier: 'Earlier roles',
    skills: 'Skills',
    education: 'Education',
    languages: 'Languages',
  },
  he: {
    title: 'יותר מעשור של תוכנה בפרודקשן.',
    recent: 'תפקידים אחרונים',
    earlier: 'תפקידים קודמים',
    skills: 'מיומנויות',
    education: 'השכלה',
    languages: 'שפות',
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const lang: Locale = locale === 'he' ? 'he' : 'en';
  return personalPageMetadata(lang, 'experience');
}

function Job({ job }: { job: CVExperienceItem }) {
  const logo = companyLogos[job.key];
  return (
    <li className="yf-job">
      <div className="yf-job-meta">
        {logo && <Image src={logo} alt="" width={56} height={56} />}
        <div>
          <strong dir="auto">{job.company}</strong>
          <span dir="ltr">{job.duration}</span>
          {job.location && <span dir="auto">{job.location}</span>}
        </div>
      </div>
      <div className="yf-job-body">
        <h3 dir="auto">{job.title}</h3>
        {job.description && <p className="yf-lead">{job.description}</p>}
        <ul className="yf-points">
          {job.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
        </ul>
      </div>
    </li>
  );
}

export default async function V5ExperiencePage({ params }: Props) {
  const { locale } = await params;
  const lang: Locale = locale === 'he' ? 'he' : 'en';
  setRequestLocale(lang);

  // Reuse the same translated, reviewed professional data as the public master CV.
  // Editing the CV records updates this page without duplicating employers or dates.
  const cv = buildCVData(lang === 'he' ? hebrewCv.cv : englishCv.cv);
  const copy = pageCopy[lang];
  const t = translations[lang];

  return (
    <main className="yf-page yf-page--experience" dir={lang === 'he' ? 'rtl' : 'ltr'}>
      <a className="yf-skip" href="#yf-experience-title">{t.skip}</a>
      <V5Navigation locale={lang} section="experience" />

      <section className="yf-wrap yf-exp-intro" aria-labelledby="yf-experience-title">
        <h1 id="yf-experience-title" className="yf-display" tabIndex={-1}>{copy.title}</h1>
        <div>
          <p className="yf-lead">{cv.summary.text}</p>
          <div className="yf-actions">
            <a className="yf-button" href={withBasePath(CV_STATIC_DOWNLOAD_PATH)} download>
              <Download size={17} aria-hidden="true" /> {t.downloadCv}
            </a>
          </div>
        </div>
      </section>

      <section className="yf-wrap yf-jobs" aria-labelledby="yf-recent-title">
        <h2 id="yf-recent-title" className="yf-heading">{copy.recent}</h2>
        <ol>{cv.recentExperiences.map(job => <Job key={job.key} job={job} />)}</ol>
      </section>

      <section className="yf-jobs yf-jobs--earlier" aria-labelledby="yf-earlier-title">
        <div className="yf-wrap">
          <h2 id="yf-earlier-title" className="yf-heading">{copy.earlier}</h2>
          <ol>{cv.earlierExperiences.map(job => <Job key={job.key} job={job} />)}</ol>
        </div>
      </section>

      <section className="yf-skills" aria-labelledby="yf-skills-title">
        <div className="yf-wrap">
          <h2 id="yf-skills-title" className="yf-heading">{copy.skills}</h2>
          <dl className="yf-skill-list">
            {cv.skills.map(group => (
              <div key={group.key}>
                <dt>{group.category}</dt>
                <dd>{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
          <div className="yf-skill-extra">
            <div>
              <h3>{copy.education}</h3>
              {cv.education.map(item => (
                <p key={item.institution}>
                  <strong>{item.institution}</strong> <span>{item.program}{item.years ? `, ${item.years}` : ''}</span>
                </p>
              ))}
            </div>
            <div>
              <h3>{copy.languages}</h3>
              {cv.languages.map(item => <p key={item.key}><strong>{item.name}</strong> <span>{item.level}</span></p>)}
            </div>
          </div>
        </div>
      </section>

      <ContactBand locale={lang} email={cv.email} />
    </main>
  );
}
