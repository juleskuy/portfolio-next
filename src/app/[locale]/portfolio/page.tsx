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
    title: locale === 'id' ? 'Arsip Portofolio (10 Proyek)' : 'Portfolio Archive (10 Projects)',
    description:
      locale === 'id'
        ? 'Seluruh 10 proyek aplikasi web, portal institusi, toko online, dan sistem operasional oleh Zulfan Nurrahman (juleskuy).'
        : 'All 10 shipped web applications, institutional portals, storefronts, and operations systems by Zulfan Nurrahman (juleskuy).',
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
    <div className="min-h-svh overflow-x-clip bg-[#111116] text-white">
      <FloatingNavDock locale={locale} labels={m.nav} statusTicker={m.brand.statusTicker} />
      <main id="main-content">
        <PortfolioSection locale={locale} copy={m.showcase} headingAs="h1" bottomSeam />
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
