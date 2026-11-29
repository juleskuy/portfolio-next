import { notFound } from 'next/navigation';
import { isLocale, LOCALES, type Locale } from '@/lib/i18n-types';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  const loc: Locale = locale;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-dark-bg focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-dark-text"
      >
        {loc === 'id' ? 'Lewati ke konten utama' : 'Skip to main content'}
      </a>
      {children}
    </>
  );
}
