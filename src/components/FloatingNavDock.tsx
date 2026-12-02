'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Briefcase, Globe, Layers, LayoutGrid, Mail, User } from 'lucide-react';
import type { Locale, Messages } from '@/lib/i18n-types';
import { STUDIO_URL } from '@/lib/request-security';
import { BrandMark } from './BrandMark';

interface FloatingNavDockProps {
  locale: Locale;
  labels: Messages['nav'];
  statusTicker: string;
}

function formatBandungWib(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '';
  }
}

function DockTooltip({ label }: { label: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-full left-1/2 mb-[10px] hidden -translate-x-1/2 translate-y-[4px] rounded-[6px] border border-[#9285ff]/55 bg-[#09090b]/94 px-[8px] py-[4px] font-mono text-[10px] font-bold tracking-[0.08em] whitespace-nowrap text-white uppercase opacity-0 shadow-[0_8px_20px_rgba(0,0,0,0.45)] transition-all duration-150 group-focus-visible/tile:block group-focus-visible/tile:translate-y-0 group-focus-visible/tile:opacity-100 [@media(hover:hover)]:block [@media(hover:hover)]:group-hover/tile:translate-y-0 [@media(hover:hover)]:group-hover/tile:opacity-100"
    >
      {label}
    </span>
  );
}

/**
 * Apple macOS-inspired Concept 05 Squircle Glass Dock + Minimal Top Corner Telemetry.
 */
export function FloatingNavDock({ locale, labels, statusTicker }: FloatingNavDockProps) {
  const [activeAnchor, setActiveAnchor] = useState<string | null>(null);
  const [wibTime, setWibTime] = useState<string>('');
  const progressBarRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname() || `/${locale}`;

  const otherLocale: Locale = locale === 'en' ? 'id' : 'en';
  const switchedPath =
    pathname.replace(/^\/(en|id)(?=\/|$)/, `/${otherLocale}`) || `/${otherLocale}`;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const syncClock = () => setWibTime(formatBandungWib());
    syncClock();
    const timer = window.setInterval(syncClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const isHome = pathname === `/${locale}` || pathname === `/${locale}/` || pathname === '/';
    const sectionIds = ['about', 'experience', 'toolkit', 'showcase', 'connect'];
    const sections = isHome
      ? sectionIds.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el))
      : [];

    let raf = 0;
    let cachedOffsets: Array<{ id: string; top: number }> = [];
    let cachedMaxScroll = 1;

    const measureSections = () => {
      cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      cachedOffsets = sections.map((sec) => ({
        id: `#${sec.id}`,
        top: sec.getBoundingClientRect().top + window.scrollY,
      }));
    };

    const updateActive = () => {
      raf = 0;
      const pct = Math.min(1, Math.max(0, window.scrollY / cachedMaxScroll));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${pct.toFixed(4)})`;
      }

      if (cachedOffsets.length === 0) {
        setActiveAnchor(null);
        return;
      }
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current: string | null = null;
      for (let i = 0; i < cachedOffsets.length; i++) {
        if (marker >= cachedOffsets[i].top) {
          current = cachedOffsets[i].id;
        }
      }
      setActiveAnchor((prev) => (prev === current ? prev : current));
    };

    const scheduleUpdate = () => {
      if (!raf) raf = requestAnimationFrame(updateActive);
    };

    const onResize = () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          measureSections();
          updateActive();
        });
      }
    };

    const initRaf = requestAnimationFrame(() => {
      measureSections();
      updateActive();
    });

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      cancelAnimationFrame(initRaf);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', onResize);
    };
  }, [locale, pathname]);

  const isHomeRoute = pathname === `/${locale}` || pathname === `/${locale}/` || pathname === '/';
  const onPortfolioRoute = pathname.startsWith(`/${locale}/portfolio`);
  const onHomeTop = isHomeRoute && activeAnchor === null;
  const slotShort = locale === 'id' ? 'Terbuka' : 'Open';
  const homeLabel = locale === 'id' ? 'Beranda' : 'Home';
  const studioTip = `${labels.studio} (juleprod.cloud)`;

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isHomeRoute) return;
    e.preventDefault();
    if (window.location.hash) {
      window.history.replaceState(null, '', `/${locale}`);
    }
    const lenis = window.__juleLenis;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
    setActiveAnchor(null);
  };

  const navTiles = [
    { label: labels.about, href: `/${locale}#about`, anchor: '#about', Icon: User },
    { label: labels.experience, href: `/${locale}#experience`, anchor: '#experience', Icon: Briefcase },
    { label: labels.toolkit, href: `/${locale}#toolkit`, anchor: '#toolkit', Icon: Layers },
    { label: labels.work, href: `/${locale}#showcase`, anchor: '#showcase', Icon: LayoutGrid },
  ];

  const tileBaseClass =
    'group/tile relative flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9285ff] sm:h-[44px] sm:w-[44px] sm:rounded-[12px] [@media(hover:hover)]:motion-safe:hover:-translate-y-[5px] [@media(hover:hover)]:motion-safe:hover:scale-[1.12]';

  return (
    <header aria-label="Primary Header">
      {/* Minimal Top Smoked Glass Corner Pills */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 px-[12px] pt-[12px] lg:px-[24px] lg:pt-[16px]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-[8px]">
          <Link
            href={`/${locale}`}
            onClick={handleHomeClick}
            title={statusTicker}
            aria-label="Zulfan Nurrahman Home"
            className="pointer-events-auto inline-flex h-[34px] items-center gap-[8px] rounded-full border border-white/16 bg-[#09090b]/80 px-[11px] font-mono text-[10px] font-bold tracking-[0.06em] text-white uppercase shadow-[0_10px_26px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl backdrop-saturate-150 transition-colors hover:border-[#9285ff]/60 sm:h-[38px] sm:gap-[10px] sm:px-[14px] sm:text-[11px]"
          >
            <BrandMark className="h-[17px] w-[17px] shrink-0 sm:h-[19px] sm:w-[19px]" />
            <span className="sm:hidden">Zulfan N.</span>
            <span className="hidden sm:inline">Zulfan Nurrahman</span>
            <span
              aria-hidden="true"
              className="h-[12px] w-[1.5px] rotate-[11deg] bg-[#9285ff]/75"
            />
            <span className="inline-flex items-center gap-[6px] font-semibold">
              <span className="relative flex h-[6px] w-[6px] sm:h-[7px] sm:w-[7px]" aria-hidden="true">
                <span className="animate-status-ping absolute inline-flex h-full w-full rounded-full bg-[#34d399]" />
                <span className="relative inline-flex h-full w-full rounded-full bg-[#34d399]" />
              </span>
              <span>{slotShort}</span>
              <span aria-hidden="true" className="hidden text-white/35 md:inline">
                ·
              </span>
              <span className="hidden text-[#d4d4d8] md:inline">
                BDG {wibTime ? `${wibTime} WIB` : 'WIB'}
              </span>
            </span>
          </Link>

          <Link
            href={switchedPath}
            onClick={() => {
              document.cookie = `NEXT_LOCALE=${otherLocale}; path=/; max-age=31536000; samesite=lax`;
            }}
            aria-label={
              locale === 'en'
                ? 'ID EN · Switch language to Indonesian'
                : 'ID EN · Ganti bahasa ke Inggris'
            }
            className="pointer-events-auto inline-flex h-[34px] items-center gap-[5px] rounded-full border border-white/16 bg-[#09090b]/80 px-[11px] font-mono text-[10px] font-bold tracking-wider text-white uppercase shadow-[0_10px_26px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl backdrop-saturate-150 transition-colors hover:border-[#9285ff] sm:h-[38px] sm:px-[14px] sm:text-[11px]"
          >
            <span className={locale === 'id' ? 'text-[#c4b5fd]' : 'text-white/45'}>ID</span>
            <span aria-hidden="true" className="text-white/30">
              /
            </span>
            <span className={locale === 'en' ? 'text-[#c4b5fd]' : 'text-white/45'}>EN</span>
          </Link>
        </div>
      </div>

      {/* Bottom Floating macOS Squircle Glass Dock */}
      <nav
        aria-label="Primary"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-[10px] pb-[12px] sm:pb-[16px]"
      >
        <div className="pointer-events-auto relative inline-flex items-center gap-[5px] rounded-[18px] border border-white/16 bg-[#09090b]/80 px-[8px] pt-[7px] pb-[9px] text-white shadow-[0_20px_42px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl backdrop-saturate-150 sm:gap-[8px] sm:rounded-[20px] sm:px-[12px] sm:pt-[8px] sm:pb-[11px]">
          {/* Home Tile (BrandMark //J) */}
          <Link
            href={`/${locale}`}
            onClick={handleHomeClick}
            aria-label={homeLabel}
            className={`${tileBaseClass} ${
              onHomeTop
                ? 'border-[#9285ff]/85 bg-[#16161c] text-white shadow-[0_8px_18px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.20)]'
                : 'border-white/12 bg-[#121216] text-white hover:border-[#9285ff]/60'
            }`}
          >
            <DockTooltip label={homeLabel} />
            <BrandMark className="h-[18px] w-[18px] sm:h-[21px] sm:w-[21px]" />
            {onHomeTop ? (
              <span
                aria-hidden="true"
                className="absolute -bottom-[6px] left-1/2 h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-[#9285ff] shadow-[0_0_8px_#9285ff] sm:-bottom-[7px] sm:h-[5px] sm:w-[5px]"
              />
            ) : null}
          </Link>

          <span aria-hidden="true" className="mx-[1px] h-[24px] w-px bg-white/15 sm:mx-[2px] sm:h-[28px]" />

          {/* Section Destination Tiles */}
          {navTiles.map(({ label, href, anchor, Icon }) => {
            const isActive =
              activeAnchor === anchor || (onPortfolioRoute && anchor === '#showcase');
            return (
              <Link
                key={href}
                href={href}
                aria-label={label}
                aria-current={isActive ? 'page' : undefined}
                className={`${tileBaseClass} ${
                  isActive
                    ? 'border-[#9285ff]/85 bg-white/[0.15] text-white shadow-[0_8px_18px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.22)] [@media(hover:hover)]:-translate-y-[3px]'
                    : 'border-white/12 bg-white/[0.07] text-[#e4e4e7] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] hover:border-white/30 hover:bg-white/[0.13] hover:text-white'
                }`}
              >
                <DockTooltip label={label} />
                <Icon className="h-[16px] w-[16px] sm:h-[19px] sm:w-[19px]" aria-hidden="true" />
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-[6px] left-1/2 h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-[#9285ff] shadow-[0_0_8px_#9285ff] sm:-bottom-[7px] sm:h-[5px] sm:w-[5px]"
                  />
                ) : null}
              </Link>
            );
          })}

          <span aria-hidden="true" className="mx-[1px] h-[24px] w-px bg-white/15 sm:mx-[2px] sm:h-[28px]" />

          {/* Studio Cross-Link Tile */}
          <a
            href={STUDIO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={studioTip}
            className={`${tileBaseClass} border-white/12 bg-white/[0.07] text-[#c4b5fd] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] hover:border-[#9285ff]/70 hover:bg-white/[0.13] hover:text-white`}
          >
            <DockTooltip label={studioTip} />
            <Globe className="h-[15px] w-[15px] sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
            <ArrowUpRight
              className="absolute top-[3px] right-[3px] h-[9px] w-[9px] text-[#9285ff] sm:top-[4px] sm:right-[4px] sm:h-[10px] sm:w-[10px]"
              aria-hidden="true"
            />
          </a>

          {/* Primary Contact CTA Tile */}
          <Link
            href={`/${locale}#connect`}
            aria-label={labels.connect}
            className={`${tileBaseClass} ${
              activeAnchor === '#connect'
                ? 'border-white bg-[#a99dff] text-[#09090b] shadow-[0_8px_20px_rgba(146,133,255,0.42)]'
                : 'border-[#a99dff] bg-[#9285ff] text-[#09090b] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] hover:bg-[#a99dff]'
            }`}
          >
            <DockTooltip label={labels.connect} />
            <Mail className="h-[16px] w-[16px] stroke-[2.1] sm:h-[19px] sm:w-[19px]" aria-hidden="true" />
            {activeAnchor === '#connect' ? (
              <span
                aria-hidden="true"
                className="absolute -bottom-[6px] left-1/2 h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-white shadow-[0_0_8px_#ffffff] sm:-bottom-[7px] sm:h-[5px] sm:w-[5px]"
              />
            ) : null}
          </Link>

          {/* Subtle Dock Inner Scroll Progress Bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[14px] bottom-[2px] h-[1.5px] overflow-hidden rounded-full bg-white/10"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[#c4b5fd] shadow-[0_0_6px_#9285ff] will-change-transform"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </nav>
    </header>
  );
}
