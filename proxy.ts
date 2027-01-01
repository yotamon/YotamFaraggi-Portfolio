import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { basePath } from './config/site';

const handleI18nRouting = createMiddleware({
  ...routing,
  alternateLinks: false,
});

/**
 * Portfolio-only proxy (Next.js 16 middleware).
 *
 * The CartShift original also handled the portal subdomain, German
 * marketing gating and unlocalized blog redirects. None of that belongs to
 * the independent portfolio. Preserved behavior: /de/* portfolio URLs
 * redirect to their /en/* equivalents (German was never served for the
 * portfolio), and next-intl locale routing is unchanged.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const unbased =
    basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`))
      ? pathname.slice(basePath.length) || '/'
      : pathname;

  if (unbased === '/de' || unbased.startsWith('/de/')) {
    const rest = unbased.slice(3) || '/';
    const target = request.nextUrl.clone();
    target.pathname = `${basePath}${rest}`;
    return NextResponse.redirect(target, 307);
  }

  // The family tree is one bilingual page outside the localized routes.
  if (unbased === '/faraggi-family') {
    return NextResponse.next();
  }

  // Served by the Ensemblis app through the rewrites in next.config.mjs.
  if (unbased === '/ensemblis' || unbased.startsWith('/ensemblis/')) {
    return NextResponse.next();
  }

  // Share images keep their locale segment. Stripping it, as page URLs do, sends link
  // previews into a redirect loop, so LinkedIn and others would show no image.
  if (/^\/(?:en|he)\/(?:.+\/)?(?:opengraph|twitter)-image/.test(unbased)) {
    return NextResponse.next();
  }

  return handleI18nRouting(request);
}

export const config = {
  matcher: ['/((?!api|trpc|_next|_vercel|__|.*\\..*).*)'],
};
