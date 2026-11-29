'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import type { Locale, Messages } from '@/lib/i18n-types';
import { PROFILE } from '@/content/profile';
import { STUDIO_URL } from '@/lib/request-security';
import { BrandMark } from './BrandMark';
import { OdometerText } from './OdometerText';
import { SeamTransition } from './SeamTransition';
import { FooterResurfaceStage } from './ScrollChoreography';

export function EditorialFooter({
  locale,
  copy,
  showFinalCta = true,
  aboveSurface = 'dark',
}: {
  locale: Locale;
  copy: Messages['footer'];
  showFinalCta?: boolean;
  aboveSurface?: 'dark' | 'light';
}) {
  useEffect(() => {
    console.log(
      '%c Designed & Engineered by Zulfan Nurrahman — https://juleskuy.cloud ',
      'border:1px solid #9285ff;padding:6px 10px;border-radius:4px;font-size:12px;'
    );
  }, []);

  const ctaParts = copy.finalCta.split(' ');
  const ctaLeft = ctaParts[0] || (locale === 'id' ? 'Hubungi' : 'Connect');
  const ctaRight = ctaParts.slice(1).join(' ') || (locale === 'id' ? 'Jule' : 'with Jule');

  const navLinks = [
    { href: `/${locale}#impact`, label: locale === 'id' ? 'Dampak' : 'Impact' },
    { href: `/${locale}#experience`, label: locale === 'id' ? 'Pengalaman' : 'Experience' },
    { href: `/${locale}#the-repo`, label: 'IDE Shell' },
    { href: `/${locale}/portfolio`, label: locale === 'id' ? '12 Proyek' : '12 Projects' },
    { href: `/${locale}#connect`, label: locale === 'id' ? 'Kontak & CV' : 'Contact & CV' },
  ];

  const directLinks = [
    { href: `mailto:${PROFILE.email}`, label: 'Email' },
    { href: PROFILE.whatsappUrl, label: 'WhatsApp', external: true },
    { href: PROFILE.github, label: 'GitHub', external: true },
    { href: PROFILE.linkedin, label: 'LinkedIn', external: true },
  ];

  const ecosystemLinks = [
    { href: STUDIO_URL, label: 'JuleProd Studio' },
    { href: `${STUDIO_URL}/${locale}/services`, label: locale === 'id' ? 'Layanan Studio' : 'Studio Services' },
    { href: `${STUDIO_URL}/${locale}/pricing`, label: locale === 'id' ? 'Daftar Harga IDR' : 'IDR Pricing' },
    { href: PROFILE.instagram, label: 'Instagram' },
  ];

  return (
    <footer className="bg-[#f4f4f7] text-[#111116]">
      {showFinalCta ? (
        <div className="relative isolate bg-[#111116]">
          <FooterResurfaceStage
            locale={locale}
            eyebrow={copy.finalEyebrow}
            headline={copy.finalHeadline}
            ctaLeft={ctaLeft}
            ctaRight={ctaRight}
            aboveSurface={aboveSurface}
          />
          <div className="pointer-events-none relative z-20 -mt-[140px] -mb-px lg:-mt-[220px]">
            <SeamTransition from="transparent" to="light" />
          </div>
        </div>
      ) : aboveSurface === 'dark' ? (
        <div className="pointer-events-none relative z-20 -mt-[140px] -mb-px lg:-mt-[220px]">
          <SeamTransition from="transparent" to="light" />
        </div>
      ) : null}

      <div className="flex flex-col gap-[64px] px-[16px] pt-[40px] pb-[84px] lg:gap-[96px] lg:px-[80px] lg:pb-[112px]">
        <div className="grid grid-cols-1 gap-x-[16px] gap-y-[48px] lg:grid-cols-12">
          <div className="flex flex-col items-start gap-[28px] lg:col-span-5">
            <Link
              href={`/${locale}`}
              aria-label="juleskuy Home"
              className="inline-flex items-center gap-[12px] font-mono text-[22px] font-semibold tracking-tight text-[#111116] uppercase lg:text-[26px]"
            >
              <BrandMark tone="light" className="h-[36px] w-[36px] lg:h-[42px] lg:w-[42px]" />
              <span>juleskuy</span>
            </Link>

            <p className="text-body-10 max-w-[400px] text-[#575a6b]">
              {PROFILE.about[locale]}
            </p>

            <div className="space-y-[4px] font-mono text-caption-10 text-[#111116] uppercase">
              <p>{PROFILE.coords} · {PROFILE.location}</p>
              <p className="text-[#4e3bc9]">{PROFILE.email}</p>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-[16px] gap-y-[40px] font-mono text-caption-20 uppercase sm:grid-cols-3 lg:col-span-5 lg:col-start-8"
          >
            <div className="flex flex-col gap-[16px]">
              <p className="text-[#575a6b] normal-case">{copy.navigationLabel}</p>
              <ul className="flex flex-col gap-[8px]">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-label={item.label}
                      className="odometer-trigger inline-flex items-center gap-[8px]"
                    >
                      <OdometerText text={item.label} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-[16px]">
              <p className="text-[#575a6b] normal-case">{copy.directLabel}</p>
              <ul className="flex flex-col gap-[8px]">
                {directLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      aria-label={item.label}
                      className="odometer-trigger inline-flex items-center"
                    >
                      <OdometerText text={item.label} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-[16px]">
              <p className="text-[#575a6b] normal-case">{copy.ecosystemLabel}</p>
              <ul className="flex flex-col gap-[8px]">
                {ecosystemLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.label}
                      className="odometer-trigger inline-flex items-center"
                    >
                      <OdometerText text={item.label} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="flex flex-col gap-[8px] border-t border-[#111116]/15 pt-[24px] font-mono text-caption-20 uppercase lg:flex-row lg:items-center lg:justify-between">
          <p>
            ©{' '}
            <span suppressHydrationWarning className="inline-block w-[4ch] tabular-nums">
              {new Date().getFullYear()}
            </span>{' '}
            Zulfan Nurrahman (juleskuy) — Bandung, ID · {copy.replySla}
          </p>
          <a
            href={STUDIO_URL}
            target="_blank"
            rel="noreferrer"
            className="w-fit text-[#575a6b] transition-colors hover:text-[#111116]"
          >
            {copy.builtNote}
          </a>
        </div>
      </div>
    </footer>
  );
}
