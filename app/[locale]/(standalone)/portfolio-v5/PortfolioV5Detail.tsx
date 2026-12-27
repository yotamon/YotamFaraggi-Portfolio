import Image from 'next/image';
import Link from 'next/link';
import { getPortfolioShowcases } from '@/lib/portfolio-showcase';
import ContactBand from './ContactBand';
import { translations, type PortfolioV5Locale } from './v5-copy';
import V5Navigation from './V5Navigation';
import WorkExhibition from './WorkExhibition';

type Kind = 'work' | 'about' | 'contact';
type Props = { locale: PortfolioV5Locale; kind: Kind; email: string };

export default function PortfolioV5Detail({ locale, kind, email }: Props) {
  const t = translations[locale];
  const isHebrew = locale === 'he';
  const home = isHebrew ? '/he' : '';

  return (
    <main className={`yf-page yf-page--${kind}`} dir={isHebrew ? 'rtl' : 'ltr'}>
      <a className="yf-skip" href="#yf-content">{t.skip}</a>
      <V5Navigation locale={locale} section={kind} />
      <div id="yf-content" tabIndex={-1}>
        {kind === 'work' && <WorkExhibition projects={getPortfolioShowcases(locale)} locale={locale} />}

        {kind === 'about' && (
          <>
            <section className="yf-wrap yf-about">
              <div className="yf-about-copy">
                <h1 className="yf-display">{t.aboutTitle}</h1>
                {t.aboutBody.map(paragraph => <p className="yf-lead" key={paragraph}>{paragraph}</p>)}
                <Link className="yf-link" href={`${home}/experience`}>{t.aboutExperience}</Link>
              </div>
              <div className="yf-about-portrait">
                <Image src="/images/cv/yotam-studio-cv.png" alt={t.portraitAlt} width={889} height={1024} priority
                  sizes="(max-width: 860px) 92vw, 42vw" />
              </div>
            </section>
            <section className="yf-values" aria-labelledby="yf-values-title">
              <div className="yf-wrap">
                <h2 id="yf-values-title" className="yf-heading">{t.valuesTitle}</h2>
                <ul>
                  {t.values.map(value => (
                    <li key={value.title}>
                      <h3>{value.title}</h3>
                      <p>{value.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </>
        )}
      </div>
      <ContactBand locale={locale} email={email} heading={kind === 'contact' ? 'h1' : 'h2'} />
    </main>
  );
}
