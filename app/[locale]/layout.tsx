import type { Metadata } from 'next';
import { Outfit, Rubik } from 'next/font/google';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { RadixProvider } from '@/components/providers/RadixProvider';
import { siteUrl, withBasePath, allowIndexing } from '@/config/site';
import { GoogleAnalytics } from '@next/third-parties/google';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });
const rubik = Rubik({ subsets: ['hebrew', 'latin'], variable: '--font-rubik', display: 'swap' });

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isHebrew = locale === 'he';
  const title = isHebrew
    ? "יותם פרג'י | Senior Product Engineer בברלין"
    : 'Yotam Faraggi | Senior Product Engineer in Berlin';
  const description = isHebrew
    ? 'פרופיל מקצועי של יותם פרג׳י, Senior Product Engineer בברלין עם 10+ שנות ניסיון בתוכנה לפרודקשן, Full-Stack, מסחר, APIs, אינטגרציות, cloud ומוצר.'
    : 'Professional profile of Yotam Faraggi, a Berlin-based Senior Product Engineer with 10+ years in production software across full-stack products, commerce, APIs, integrations, cloud and product engineering.';
  const canonicalUrl = `${siteUrl}${locale === 'he' ? '/he' : ''}`;

  return {
    title: {
      default: title,
      template: '%s | Yotam Faraggi',
    },
    description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: siteUrl,
        he: `${siteUrl}/he`,
        'x-default': siteUrl,
      },
    },
    openGraph: {
      type: 'profile',
      siteName: 'Yotam Faraggi',
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: `${siteUrl}/images/portfolio-v2/hero-art.webp`,
          alt: 'Yotam Faraggi',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${siteUrl}/images/portfolio-v2/hero-art.webp`],
    },
    robots: {
      index: allowIndexing,
      follow: allowIndexing,
      googleBot: {
        index: allowIndexing,
        follow: allowIndexing,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: [
        ...(process.env.GOOGLE_SITE_VERIFICATION
          ? [process.env.GOOGLE_SITE_VERIFICATION]
          : []),
        'Z1E9nl9mVTSIYX0-F75FVFxkO7dagIG86I_oZuEufzg',
      ],
      // Must live here, not only in app/layout.tsx: this generateMetadata
      // defines `verification`, which replaces the root layout's object,
      // so a root-only msvalidate.01 never reaches the homepage head.
      other: {
        'msvalidate.01': 'ABE3021B8B0BEA931E2D80B778A32F80',
      },
    },
    other: {
      'og:locale:alternate': isHebrew ? 'en_US' : 'he_IL',
    },
    category: 'technology',
  };
}

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Reject invalid route segments before configuring next-intl. Requests such as
  // /xmlrpc.php or /icon-512.png must become 404s, not malformed locales.
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const direction = locale === 'he' ? 'rtl' : 'ltr';
  const isRtl = locale === 'he';

  return (
    <html
      lang={locale}
      dir={direction}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${outfit.variable} ${rubik.variable} ${isRtl ? 'rtl-ready' : ''}`}
    >
      <head>
        <link rel="manifest" href={withBasePath('/manifest.json')} />
        {process.env.GOOGLE_SITE_VERIFICATION && (
          <meta name="google-site-verification" content={process.env.GOOGLE_SITE_VERIFICATION} />
        )}
      </head>
      <body className={`font-sans ${isRtl ? 'lang-he' : ''}`} suppressHydrationWarning>
        <RadixProvider dir={direction}>{children}</RadixProvider>
        <GoogleAnalytics gaId="G-NH899JM9NQ" />
      </body>
    </html>
  );
}
