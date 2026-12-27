'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { basePath } from '@/config/site';

type Phase = 'idle' | 'cover' | 'reveal';

function motionEnabled() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function belongsToPortfolio(path: string) {
  const unbased = basePath && path.startsWith(`${basePath}/`) ? path.slice(basePath.length) : path;
  return /^\/(?:he(?:\/(?:work|experience|about|contact)(?:\/[^/]+)?)?|work(?:\/[^/]+)?|experience|about|contact)?$/.test(unbased);
}

export default function PortfolioMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('idle');
  const pendingRef = useRef<string | null>(null);
  const timers = useRef<number[]>([]);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  // The English home is prerendered as /en but served at /, so both must count as home
  // or the server and browser markup differ.
  const isHomepage = /^\/(?:he|en)?$/.test(pathname);

  const clearTimers = useCallback(() => {
    for (const id of timers.current) window.clearTimeout(id);
    timers.current = [];
  }, []);

  useEffect(() => {
    if (!pendingRef.current || pathname !== pendingRef.current) return;
    const route = pathname.replace(/^\/he(?=\/|$)/, '').match(/^\/([^/]+)/)?.[1] || '';
    const isProjectStory = /^\/(?:he\/)?work\/[^/]+\/?$/.test(pathname);
    const selector = isProjectStory ? '[data-project]'
      : route === 'work' ? '.yf-page--work'
      : route === 'experience' ? '.yf-page--experience'
      : route === 'about' ? '.yf-page--about'
      : route === 'contact' ? '.yf-page--contact'
      : '.yf-home';
    const direction = pathname.startsWith('/he/') ? 'rtl' : 'ltr';
    let frame = 0;
    let settled = false;
    const revealWhenReady = () => {
      if (settled || pendingRef.current !== pathname) return;
      // usePathname can update before streamed RSC content mounts.
      // Only uncover once the matching page is in the DOM.
      if (!surfaceRef.current?.querySelector('main' + selector + '[dir="' + direction + '"]')) return;
      settled = true;
      clearTimers();
      observer.disconnect();
      frame = window.requestAnimationFrame(() => setPhase('reveal'));
      timers.current.push(window.setTimeout(() => {
        setPhase('idle');
        pendingRef.current = null;
      }, 460));
    };
    const observer = new MutationObserver(revealWhenReady);
    if (surfaceRef.current) observer.observe(surfaceRef.current, { childList: true, subtree: true });
    revealWhenReady();
    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname, clearTimers]);

  useEffect(() => {
    const navigate = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
          pendingRef.current || !motionEnabled()) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>('a[href]');
      if (!link || link.hasAttribute('download') ||
          (link.target && link.target !== '_self')) return;

      const next = new URL(link.href, window.location.href);
      if (next.origin !== window.location.origin || !belongsToPortfolio(next.pathname) ||
          !belongsToPortfolio(window.location.pathname)) return;
      // Browser-native hash jumps, including the Experience timeline, must remain instant.
      if (next.pathname === window.location.pathname && next.search === window.location.search) return;

      event.preventDefault();
      const destination = next.pathname + next.search + next.hash;
      pendingRef.current = next.pathname;
      setPhase('cover');
      timers.current.push(window.setTimeout(() => router.push(destination), 260));
      // Never leave an overlay stuck if the destination fails to resolve.
      timers.current.push(window.setTimeout(() => {
        if (pendingRef.current) {
          pendingRef.current = null;
          setPhase('idle');
        }
      }, 6500));
    };
    document.addEventListener('click', navigate, true);
    return () => {
      document.removeEventListener('click', navigate, true);
      clearTimers();
    };
  }, [router, clearTimers]);

  // A passive, RAF-throttled reading progress indicator on longer inner pages.
  useEffect(() => {
    const node = progressRef.current;
    if (!node || isHomepage) return;
    let frame = 0;
    const render = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      node.style.transform = 'scaleX(' + progress + ')';
    };
    const request = () => { if (!frame) frame = window.requestAnimationFrame(render); };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request, { passive: true });
    request();
    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname, isHomepage]);

  return (
    <div className="v5-motion-root">
      <div className="v5-motion-surface" key={pathname} ref={surfaceRef}>
        {children}
      </div>
      <div className={'v5-transition-wipe v5-transition-wipe--' + phase}
        aria-hidden="true"></div>
      {!isHomepage && <div className={'v5-scroll-progress' + (pathname.startsWith('/he/') ? ' v5-scroll-progress--rtl' : '')}
        ref={progressRef} aria-hidden="true" />}
    </div>
  );
}
