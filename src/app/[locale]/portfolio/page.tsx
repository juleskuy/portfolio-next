import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/lib/i18n-types';
import { getDictionary } from '@/content/i18n';
import { buildLocaleMetadata } from '@/lib/metadata';
import { PageMinimapHud } from '@/components/PageMinimapHud';
import { FloatingNavDock } from '@/components/FloatingNavDock';
import { PortfolioSection } from '@/components/PortfolioSection';
import { ProfileReadmeModal } from '@/components/ProfileReadmeModal';
import { EditorialFooter } from '@/components/EditorialFooter';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  return buildLocaleMetadata({
    locale,
    path: '/portfolio',
    title: locale === 'id' ? 'Arsip Portofolio (12 Proyek)' : 'Portfolio Archive (12 Projects)',
    description:
      locale === 'id'
        ? 'Seluruh 12 proyek aplikasi web, landing page, CMS, bot AI, dan aplikasi browser oleh Zulfan Nurrahman (juleskuy).'
        : 'All 12 shipped web applications, landing pages, CMS platforms, AI bots, and browser projects by Zulfan Nurrahman (juleskuy).',
  });
}

export default async function PortfolioArchivePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const m = getDictionary(locale);

  return (
    <div className="min-h-svh bg-[#111116] text-white">
      <FloatingNavDock locale={locale} labels={m.nav} statusTicker={m.brand.statusTicker} />
      <main id="main-content">
        <PortfolioSection locale={locale} copy={m.showcase} headingAs="h1" />
      </main>
      <PageMinimapHud />
      <ProfileReadmeModal
        locale={locale}
        triggerLabel={m.readmeModal.trigger}
        title={m.readmeModal.title}
        subtitle={m.readmeModal.subtitle}
      />
      <EditorialFooter locale={locale} copy={m.footer} aboveSurface="dark" />
    </div>
  );
}
