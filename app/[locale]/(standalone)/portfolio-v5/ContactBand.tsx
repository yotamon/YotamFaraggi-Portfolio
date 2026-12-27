import { Download } from 'lucide-react';
import { withBasePath } from '@/config/site';
import { CV_STATIC_DOWNLOAD_PATH } from '@/lib/cv/cv-static';
import CopyEmail from './CopyEmail';
import { translations, type PortfolioV5Locale } from './v5-copy';

type Props = { locale: PortfolioV5Locale; email: string; heading?: 'h1' | 'h2' };

/** The one contact block, shared by every page so the ways to reach Yotam never differ. */
export default function ContactBand({ locale, email, heading: Heading = 'h2' }: Props) {
  const t = translations[locale];
  return (
    <section className="yf-contact" aria-labelledby="yf-contact-title">
      <div className="yf-wrap">
        <Heading id="yf-contact-title" className="yf-display">{t.contactTitle}</Heading>
        <p className="yf-contact-lead">{t.contactLead}</p>
        <a className="yf-contact-email" href={'mailto:' + email} dir="ltr">{email}</a>
        <div className="yf-actions">
          <CopyEmail email={email} label={t.copyEmail} copiedLabel={t.copiedEmail} />
          <a className="yf-button yf-button--quiet" href={withBasePath(CV_STATIC_DOWNLOAD_PATH)} download>
            <Download size={17} aria-hidden="true" /> {t.downloadCv}
          </a>
          <a className="yf-button yf-button--quiet" href="https://www.linkedin.com/in/yotam-faraggi" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="yf-button yf-button--quiet" href="https://github.com/yotamon" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        <footer className="yf-footer">
          <span>© {new Date().getFullYear()} {t.name}</span>
          <span>{t.location}</span>
          <span>{t.copyright}</span>
        </footer>
      </div>
    </section>
  );
}
