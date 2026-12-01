import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { PROFILE } from '@/content/profile';
import { SITE_URL } from '@/lib/request-security';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#09090b',
};

const DEFAULT_TITLE = `${PROFILE.name} - ${PROFILE.title.en}`;
const DEFAULT_OG_IMAGE = `${SITE_URL}/og/default-en.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.about.en,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title: DEFAULT_TITLE,
    description: PROFILE.about.en,
    url: SITE_URL,
    siteName: PROFILE.name,
    locale: 'en_US',
    alternateLocale: ['id_ID'],
    type: 'website',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: DEFAULT_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@juleskuy',
    creator: '@juleskuy',
    title: DEFAULT_TITLE,
    description: PROFILE.about.en,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-screen bg-bg text-text antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
