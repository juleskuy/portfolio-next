import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/lib/i18n-types';
import { getDictionary } from '@/content/i18n';
import { PROFILE } from '@/content/profile';
import { buildLocaleMetadata } from '@/lib/metadata';
import { SITE_URL, STUDIO_URL } from '@/lib/request-security';
import { PageMinimapHud } from '@/components/PageMinimapHud';
import { SeamTransition } from '@/components/SeamTransition';
import { AmbientDarkBackdrop } from '@/components/AmbientDarkBackdrop';
import { FloatingNavDock } from '@/components/FloatingNavDock';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ProfileReadmeModal } from '@/components/ProfileReadmeModal';
import { ExperienceToolkitSection } from '@/components/ExperienceToolkitSection';
import { PortfolioSection } from '@/components/PortfolioSection';
import { ConnectTicketSection } from '@/components/ConnectTicketSection';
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
    path: '',
    title: `${PROFILE.name} - Full-Stack Web Developer`,
    absoluteTitle: true,
    description: PROFILE.about[locale],
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const m = getDictionary(locale);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: PROFILE.name,
        alternateName: PROFILE.handle,
        jobTitle: PROFILE.title[locale],
        email: PROFILE.email,
        url: SITE_URL,
        image: `${SITE_URL}${PROFILE.profileImage}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bandung',
          addressRegion: 'West Java',
          addressCountry: 'ID',
        },
        sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.instagram, PROFILE.discord, STUDIO_URL],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/${locale}`,
        name: PROFILE.name,
        inLanguage: locale,
        author: { '@id': `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <div className="flex min-h-svh flex-col overflow-x-clip bg-[#09090b]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <FloatingNavDock
        locale={locale}
        labels={m.nav}
        statusTicker={m.brand.statusTicker}
      />

      <main id="main-content" className="relative z-10 flex flex-1 flex-col bg-[#09090b]">
        <HeroSection locale={locale} copy={m.hero} />
        <AboutSection locale={locale} copy={m.about} />

        <div className="pointer-events-none relative z-20 -mt-px -mb-[140px] lg:-mb-[220px]">
          <SeamTransition from="light" to="transparent" />
        </div>

        <div className="relative isolate overflow-x-clip bg-transparent">
          <AmbientDarkBackdrop interactive centerPiece="logo3d" bottomSeam />

          <ExperienceToolkitSection locale={locale} copy={m.experience} withBackdrop={false} />

          <PortfolioSection
            locale={locale}
            copy={m.showcase}
            showLimit={6}
            bottomSeam
            withBackdrop={false}
          />
        </div>

        <div className="pointer-events-none relative z-20 -mt-[140px] -mb-px lg:-mt-[220px]">
          <SeamTransition from="transparent" to="light" />
        </div>

        <ConnectTicketSection locale={locale} copy={m.connect} />
      </main>

      <PageMinimapHud />

      <ProfileReadmeModal
        locale={locale}
        triggerLabel={m.readmeModal.trigger}
        title={m.readmeModal.title}
        subtitle={m.readmeModal.subtitle}
      />

      <EditorialFooter locale={locale} copy={m.footer} aboveSurface="light" />
    </div>
  );
}
