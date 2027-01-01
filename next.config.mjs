import createNextIntlPlugin from 'next-intl/plugin';
import path from 'path';
import { fileURLToPath } from 'url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)));
const withNextIntl = createNextIntlPlugin();

// Hosting configuration (see config/site.ts and docs/HOSTING.md):
//  A) NEXT_PUBLIC_BASE_PATH=          -> yotamfaraggi.com root
//  B) NEXT_PUBLIC_BASE_PATH=/yotam    -> reverse proxy under cart-shift.com
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const basePath = rawBasePath === '/' ? '' : rawBasePath.replace(/\/$/, '');

// Ensemblis is a separate app (yotamon/Atlas-Irwin) shown here under /ensemblis.
// /ensemblis-static carries its build files. See docs/HOSTING.md.
const ensemblisOrigin = (process.env.ENSEMBLIS_ORIGIN || 'https://atlasirwin.com').replace(/\/$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(basePath ? { basePath } : {}),
  outputFileTracingRoot: projectRoot,
  // Keep serverless Chromium outside the Turbopack server bundle so its
  // package-relative binary lookup remains valid at runtime.
  serverExternalPackages: ['@sparticuz/chromium', 'puppeteer-core'],
  // Chromium resolves its Brotli-packed binaries dynamically, so Next's
  // static tracer cannot reliably discover them. Explicitly include the
  // package for the CV renderer function, including pnpm's virtual-store path.
  outputFileTracingIncludes: {
    '/api/cv/render': [
      './node_modules/@sparticuz/chromium/**/*',
      './node_modules/.pnpm/@sparticuz+chromium@*/node_modules/@sparticuz/chromium/**/*',
    ],
  },
  turbopack: {
    root: projectRoot,
  },
  experimental: {
    optimizePackageImports: ['framer-motion'],
    staticGenerationMaxConcurrency: 4,
  },
  images: {
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    localPatterns: [
      {
        pathname: '/images/**',
      },
    ],
  },
  poweredByHeader: false,

  // Clean canonical URLs (2026-12-23): no /yotam segment, English
  // unprefixed, Hebrew under /he. Legacy paths redirect permanently.
  async redirects() {
    return [
      { source: '/yotam', destination: '/', permanent: true },
      { source: '/yotam/:path*', destination: '/:path*', permanent: true },
      { source: '/en/yotam', destination: '/', permanent: true },
      { source: '/en/yotam/:path*', destination: '/:path*', permanent: true },
      { source: '/he/yotam', destination: '/he', permanent: true },
      { source: '/he/yotam/:path*', destination: '/he/:path*', permanent: true },
      { source: '/en/portfolio/:slug', destination: '/work/:slug', permanent: true },
      { source: '/he/portfolio/:slug', destination: '/he/work/:slug', permanent: true },
      { source: '/portfolio/:slug', destination: '/work/:slug', permanent: true },
    ];
  },

  async rewrites() {
    return ['ensemblis', 'ensemblis-static'].flatMap(prefix => [
      { source: `/${prefix}`, destination: `${ensemblisOrigin}/${prefix}` },
      { source: `/${prefix}/:path*`, destination: `${ensemblisOrigin}/${prefix}/:path*` },
    ]);
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
        ],
      },
      // Static master CV: attachment vs inline disposition. Mirrored in
      // vercel.json so behavior is identical on Vercel and elsewhere.
      {
        source: '/cv/yotam-faraggi-senior-full-stack-product-engineer-cv.pdf',
        headers: [
          { key: 'Content-Type', value: 'application/pdf' },
          {
            key: 'Content-Disposition',
            value:
              'attachment; filename="yotam-faraggi-senior-full-stack-product-engineer-cv.pdf"',
          },
          { key: 'Cache-Control', value: 'public, max-age=0, s-maxage=3600' },
        ],
      },
      {
        source: '/cv/yotam-faraggi-senior-full-stack-product-engineer-cv-inline.pdf',
        headers: [
          { key: 'Content-Type', value: 'application/pdf' },
          {
            key: 'Content-Disposition',
            value:
              'inline; filename="yotam-faraggi-senior-full-stack-product-engineer-cv.pdf"',
          },
          { key: 'Cache-Control', value: 'public, max-age=0, s-maxage=3600' },
        ],
      },
    ];
  },
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: false,
    tsconfigPath: process.env.NODE_ENV === 'production' ? 'tsconfig.build.json' : 'tsconfig.json',
  },
};

export default withNextIntl(nextConfig);
