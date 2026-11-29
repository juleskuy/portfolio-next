import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/lib/i18n-types';
import { getDictionary } from '@/content/i18n';
import { getCareerReceiptPhases, PROFILE } from '@/content/profile';
import { buildLocaleMetadata } from '@/lib/metadata';
import { SITE_URL, STUDIO_URL } from '@/lib/request-security';
import { PageMinimapHud } from '@/components/PageMinimapHud';
import { SeamTransition } from '@/components/SeamTransition';
import { HeroDiveTrack, ImpactScrollLedger, SplitLineReveal } from '@/components/ScrollChoreography';
import { FloatingNavDock } from '@/components/FloatingNavDock';
import { HeroResumeAction } from '@/components/HeroResumeAction';
import { ProfileReadmeModal } from '@/components/ProfileReadmeModal';
import { ExperienceToolkitSection } from '@/components/ExperienceToolkitSection';
import { RepoExplorerIDE } from '@/components/RepoExplorerIDE';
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
    title:
      locale === 'id'
        ? `${PROFILE.name} (${PROFILE.handle}) — Full-Stack & Front-End Web Developer`
        : `${PROFILE.name} (${PROFILE.handle}) — Full-Stack & Front-End Web Developer`,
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
  const ledgerRows = getCareerReceiptPhases(locale);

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
        name: `${PROFILE.name} (${PROFILE.handle})`,
        inLanguage: locale,
        author: { '@id': `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <div className="flex min-h-svh flex-col bg-[#111116]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <FloatingNavDock
        locale={locale}
        labels={m.nav}
        statusTicker={m.brand.statusTicker}
      />

      <main id="main-content" className="relative z-10 flex flex-1 flex-col bg-[#111116]">
        <HeroDiveTrack
          locale={locale}
          leftColumn={
            <div className="my-auto">
              <p className="mb-[20px] font-mono text-caption-20 text-[#111116] uppercase">
                {m.hero.eyebrow}
              </p>
              <SplitLineReveal
                as="h1"
                text={m.hero.headline}
                className="text-headline-20 mb-[24px] font-medium text-balance whitespace-pre-line text-[#111116]"
              />
              <p className="text-body-20 max-w-[480px] text-[#575a6b]">{m.hero.subcopy}</p>
              <HeroResumeAction locale={locale} copy={m.hero} />
            </div>
          }
          scrollCue={
            <a
              href="#impact"
              className="group inline-flex items-center gap-[10px] py-[12px] font-mono text-caption-10 whitespace-nowrap text-[#575a6b] uppercase"
            >
              <span className="relative block h-[20px] w-[20px] text-[#111116]" aria-hidden="true">
                <span
                  className="animate-hero-scroll-cue absolute rounded-full border border-dotted border-current"
                  style={
                    {
                      '--ring-from': '8px',
                      '--ring-to': '4.5px',
                      '--ring-from-opacity': 0,
                      '--ring-to-opacity': 0.8,
                    } as React.CSSProperties
                  }
                />
                <span
                  className="animate-hero-scroll-cue absolute rounded-full border border-dotted border-current"
                  style={
                    {
                      '--ring-from': '4.5px',
                      '--ring-to': '1px',
                      '--ring-from-opacity': 0.8,
                      '--ring-to-opacity': 0.8,
                    } as React.CSSProperties
                  }
                />
                <span
                  className="animate-hero-scroll-cue absolute rounded-full border border-dotted border-current"
                  style={
                    {
                      '--ring-from': '1px',
                      '--ring-to': '-2.5px',
                      '--ring-from-opacity': 0.8,
                      '--ring-to-opacity': 0,
                    } as React.CSSProperties
                  }
                />
                <span className="absolute top-1/2 left-1/2 h-[2px] w-[2px] -translate-x-1/2 -translate-y-1/2 bg-current" />
              </span>
              <span className="transition-colors group-hover:text-[#111116]">{m.hero.scrollHint}</span>
            </a>
          }
        />

        <ImpactScrollLedger
          eyebrow={m.impact.eyebrow}
          heading={m.impact.heading}
          subcopy={m.impact.subcopy}
          odometerLabel={m.impact.odometerLabel}
          receiptTitle={m.impact.receiptTitle}
          receiptFooterLeft={m.impact.receiptFooterLeft}
          receiptFooterRight={m.impact.receiptFooterRight}
          ledgerRows={ledgerRows}
        />

        <div className="pointer-events-none relative z-20 -mt-px -mb-[140px] lg:-mb-[220px]">
          <SeamTransition from="light" to="transparent" />
        </div>

        <ExperienceToolkitSection locale={locale} copy={m.experience} />

        <div className="pointer-events-none relative z-20 -mt-[140px] -mb-px lg:-mt-[220px]">
          <SeamTransition from="transparent" to="light" />
        </div>

        <RepoExplorerIDE locale={locale} copy={m.repo} />

        <div className="pointer-events-none relative z-20 -mt-px -mb-[140px] lg:-mb-[220px]">
          <SeamTransition from="light" to="transparent" />
        </div>

        <PortfolioSection locale={locale} copy={m.showcase} showLimit={6} />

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
