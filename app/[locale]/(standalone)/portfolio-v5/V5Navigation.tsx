'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { withBasePath } from '@/config/site';
import { CV_STATIC_DOWNLOAD_PATH } from '@/lib/cv/cv-static';
import { translations, type PortfolioV5Locale } from './v5-copy';

type Section = 'work' | 'experience' | 'about' | 'contact';
type Props = {
  locale: PortfolioV5Locale;
  section?: Section;
  /** Locale-free path of the current page when it is deeper than its section. */
  path?: string;
};

const sections: Section[] = ['work', 'experience', 'about', 'contact'];

export default function V5Navigation({ locale, section, path = section ? '/' + section : '' }: Props) {
  const t = translations[locale];
  const isHebrew = locale === 'he';
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const homeHref = isHebrew ? '/he' : '';
  const otherLocale = isHebrew ? 'en' : 'he';
  // English links keep the /en prefix here: the proxy then saves the new preference. An
  // unprefixed link would be sent straight back to Hebrew by the saved one.
  const languageHref = `/${otherLocale}${path}`;
  const cvHref = withBasePath(CV_STATIC_DOWNLOAD_PATH);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    // Native modal dialogs contain focus, close on Escape and restore focus to the opener.
    if (menuOpen && !dialog.open) dialog.showModal();
    else if (!menuOpen && dialog.open) dialog.close();
  }, [menuOpen]);

  const links = sections.map(item => (
    <Link key={item} href={`${homeHref}/${item}`} prefetch={false}
      onClick={() => setMenuOpen(false)}
      aria-current={section === item ? 'page' : undefined}>
      {t[item]}
    </Link>
  ));

  return (
    <header className="yf-header">
      <div className="yf-wrap yf-header-bar">
        <Link className="yf-brand" href={homeHref || '/'} prefetch={false} aria-current={section ? undefined : 'page'}>
          {t.name}
        </Link>
        <nav className="yf-nav" aria-label={t.menuNav}>{links}</nav>
        <div className="yf-header-end">
          <Link className="yf-language" href={languageHref} prefetch={false}
            hrefLang={otherLocale} lang={otherLocale} aria-label={t.switchLanguage}>
            {isHebrew ? 'EN' : 'עב'}
          </Link>
          <a className="yf-button yf-button--small" href={cvHref} download>{t.downloadCv}</a>
          <button className="yf-menu-toggle" type="button" aria-label={t.menu} aria-expanded={menuOpen}
            aria-haspopup="dialog" aria-controls="yf-menu" onClick={() => setMenuOpen(true)}>
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog id="yf-menu" className="yf-menu" ref={dialogRef} aria-label={t.menuNav} onClose={() => setMenuOpen(false)}>
        <button className="yf-menu-close" type="button" aria-label={t.close} onClick={() => setMenuOpen(false)}>
          <X size={26} aria-hidden="true" />
        </button>
        <nav aria-label={t.menuNav}>
          <Link href={homeHref || '/'} prefetch={false} onClick={() => setMenuOpen(false)}
            aria-current={section ? undefined : 'page'}>{t.home}</Link>
          {links}
        </nav>
        <a className="yf-button yf-button--light" href={cvHref} download>{t.downloadCv}</a>
      </dialog>
    </header>
  );
}
