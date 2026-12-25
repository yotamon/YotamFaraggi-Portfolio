import type { Metadata, Viewport } from 'next';
import './globals.css';
import { withBasePath } from '@/config/site';

export const metadata: Metadata = {
  title: 'Yotam Faraggi | Senior Product Engineer in Berlin',
  description:
    'Professional profile of Yotam Faraggi, a Berlin-based Senior Product Engineer with 10+ years in production software across full-stack products, commerce, APIs, integrations, cloud and product engineering.',
  verification: {
    other: {
      'msvalidate.01': 'ABE3021B8B0BEA931E2D80B778A32F80',
    },
  },
  icons: {
    icon: withBasePath('/favicon.ico'),
    apple: [
      { url: withBasePath('/apple-touch-icon.png'), sizes: '180x180' },
      { url: withBasePath('/apple-touch-icon-ipad-76x76.png'), sizes: '76x76' },
      { url: withBasePath('/apple-touch-icon-ipad-retina-152x152.png'), sizes: '152x152' },
      { url: withBasePath('/apple-touch-icon-iphone-60x60.png'), sizes: '60x60' },
      { url: withBasePath('/apple-touch-icon-iphone-retina-120x120.png'), sizes: '120x120' },
    ],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: '#0f172a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
