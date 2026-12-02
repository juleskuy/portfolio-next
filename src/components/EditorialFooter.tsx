'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import type { Locale, Messages } from '@/lib/i18n-types';
import { PROFILE } from '@/content/profile';
import { STUDIO_URL } from '@/lib/request-security';
import { BrandMark } from './BrandMark';
import { OdometerText } from './OdometerText';
import { SeamTransition } from './SeamTransition';

export function EditorialFooter({
  locale,
  copy,
  aboveSurface = 'light',
}: {
  locale: Locale;
  copy: Messages['footer'];
  aboveSurface?: 'dark' | 'light';
}) {
  useEffect(() => {
    console.log(
      '%c Designed & Engineered by Zulfan Nurrahman - https://juleskuy.cloud ',
      'border:1px solid #9285ff;padding:6px 10px;border-radius:4px;font-size:12px;'
    );
  }, []);

  const navLinks = [
    { href: `/${locale}#about`, label: locale === 'id' ? 'Tentang' : 'About' },
    { href: `/${locale}#experience`, label: locale === 'id' ? 'Pengalaman' : 'Experience' },
    { href: `/${locale}#toolkit`, label: locale === 'id' ? 'Keahlian' : 'Toolkit' },
    { href: `/${locale}/portfolio`, label: locale === 'id' ? 'Semua Proyek' : 'All Projects' },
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
    <footer
      className={`${
        aboveSurface === 'light' ? 'border-t border-[#09090b]/12 ' : ''
      }bg-[#f4f4f7] text-[#09090b]`}
    >
      {aboveSurface === 'dark' ? (
        <div className="pointer-events-none relative z-20 -mt-[140px] -mb-px lg:-mt-[220px]">
          <SeamTransition from="transparent" to="light" />
        </div>
      ) : null}

      <div className="flex flex-col gap-[56px] px-[16px] pt-[56px] pb-[108px] lg:gap-[72px] lg:px-[80px] lg:pt-[72px] lg:pb-[128px]">
        <div className="grid grid-cols-1 gap-x-[16px] gap-y-[40px] lg:grid-cols-12">
          <div className="flex flex-col items-start gap-[24px] lg:col-span-5">
            <Link
              href={`/${locale}`}
              aria-label="Zulfan Nurrahman Home"
              className="inline-flex items-center gap-[12px] font-mono text-[22px] font-semibold tracking-tight text-[#09090b] uppercase lg:text-[26px]"
            >
              <BrandMark tone="light" className="h-[36px] w-[36px] lg:h-[42px] lg:w-[42px]" />
              <span>Zulfan Nurrahman</span>
            </Link>

            <p className="text-body-10 max-w-[420px] text-[#575a6b]">{PROFILE.about[locale]}</p>

            <div className="space-y-[4px] font-mono text-caption-10 text-[#09090b] uppercase">
              <p>
                {PROFILE.coords} · {PROFILE.location}
              </p>
              <p className="text-[#4e3bc9]">{PROFILE.email}</p>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-[16px] gap-y-[36px] font-mono text-caption-20 uppercase sm:grid-cols-3 lg:col-span-5 lg:col-start-8"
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

        <div className="flex flex-col gap-[8px] border-t border-[#09090b]/15 pt-[24px] font-mono text-caption-20 uppercase lg:flex-row lg:items-center lg:justify-between">
          <p>
            ©{' '}
            <span suppressHydrationWarning className="inline-block w-[4ch] tabular-nums">
              {new Date().getFullYear()}
            </span>{' '}
            Zulfan Nurrahman - Bandung, ID · {copy.replySla}
          </p>
          <a
            href={STUDIO_URL}
            target="_blank"
            rel="noreferrer"
            className="w-fit text-[#575a6b] transition-colors hover:text-[#09090b]"
          >
            {copy.builtNote}
          </a>
        </div>
      </div>
    </footer>
  );
}
