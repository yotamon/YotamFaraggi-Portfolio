'use client';

import type { ComponentProps, ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { LocaleAttributes } from '@/components/providers/LocaleAttributes';
import { ToastProvider } from '@/components/ui/Toast';
import { MotionConfig, MotionProvider } from '@/lib/motion';

/**
 * Portfolio-only provider stack.
 *
 * The CartShift original also mounted BrandingProvider (portal branding via
 * Firestore) and QueryProvider (TanStack Query wired to Firebase Auth).
 * No portfolio/CV/ALIVE component consumes branding or react-query, so both
 * are intentionally omitted to keep the app independent of agency infra.
 */
type Messages = NonNullable<ComponentProps<typeof NextIntlClientProvider>['messages']>;

interface BaseClientProvidersProps {
  children: ReactNode;
  locale: 'en' | 'he';
  messages: Messages;
}

export function BaseClientProviders({
  children,
  locale,
  messages,
}: BaseClientProvidersProps) {
  const isRtl = locale === 'he';

  return (
    <ThemeProvider>
      <MotionProvider>
        <MotionConfig
          reducedMotion="user"
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
            mass: 0.8,
          }}
        >
          <NextIntlClientProvider messages={messages} locale={locale} timeZone="UTC">
            <ToastProvider position={isRtl ? 'bottom-left' : 'bottom-right'} maxToasts={5}>
              <LocaleAttributes />
              {children}
            </ToastProvider>
          </NextIntlClientProvider>
        </MotionConfig>
      </MotionProvider>
    </ThemeProvider>
  );
}
