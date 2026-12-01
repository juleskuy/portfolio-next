'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Locale, Messages } from '@/lib/i18n-types';
import { STUDIO_URL } from '@/lib/request-security';
import { BrandMark } from './BrandMark';
import { OdometerText } from './OdometerText';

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

/**
 * Precision 3px 11deg Slash-Hatch Micro-Bezel Shell with 4 Electric Iris corner L-brackets.
 */
function IslandBezel({
  children,
  className = '',
  innerClassName = '',
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <div
      className={`checker-frame-glass relative rounded-[9px] p-[3px] shadow-[0_14px_34px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.14)] ring-1 ring-[#9285ff]/45 ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px z-20 h-[9px] w-[9px] rounded-tl-[9px] border-t-2 border-l-2 border-[#a99dff]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -right-px z-20 h-[9px] w-[9px] rounded-tr-[9px] border-t-2 border-r-2 border-[#9285ff]/85"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px z-20 h-[9px] w-[9px] rounded-bl-[9px] border-b-2 border-l-2 border-[#9285ff]/85"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-px -bottom-px z-20 h-[9px] w-[9px] rounded-br-[9px] border-r-2 border-b-2 border-[#a99dff]"
      />
      <div
        className={`relative overflow-hidden rounded-[6px] bg-[#09090b]/78 bg-[linear-gradient(180deg,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.015)_45%,transparent_100%)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] ring-1 ring-inset ring-white/15 ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Floating Split-Island Navigation adapted for Zulfan Nurrahman (juleskuy.cloud).
 */
export function FloatingNavDock({ locale, labels, statusTicker }: FloatingNavDockProps) {
  const [menuOpen, setMenuOpen] = useState(false);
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
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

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

  const links = [
    { label: labels.about, href: `/${locale}#about`, anchor: '#about' },
    { label: labels.experience, href: `/${locale}#experience`, anchor: '#experience' },
    { label: labels.toolkit, href: `/${locale}#toolkit`, anchor: '#toolkit' },
    { label: labels.work, href: `/${locale}#showcase`, anchor: '#showcase' },
  ];

  const onPortfolioRoute = pathname.startsWith(`/${locale}/portfolio`);
  const compactCta = labels.connect;
  const slotShort = locale === 'id' ? 'Terbuka' : 'Open';

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-[12px] pt-[12px] transition-all duration-300 lg:px-[24px] lg:pt-[16px]">
      <nav aria-label="Primary" className="mx-auto flex max-w-[1440px] flex-col">
        <div className="flex items-center justify-between gap-[12px]">
          {/* LEFT ISLAND: //J Emblem Bay + juleskuy + Live Bandung WIB Telemetry */}
          <IslandBezel
            className="pointer-events-auto"
            innerClassName="inline-flex h-[42px] items-center"
          >
            <Link
              href={`/${locale}`}
              aria-label="Zulfan Nurrahman Home"
              className="group inline-flex h-full shrink-0 items-center"
            >
              <span
                style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 7px) 100%, 0 100%)' }}
                className="inline-flex h-full items-center bg-white/[0.06] pr-[13px] pl-[10px] transition-colors group-hover:bg-white/[0.11] sm:pr-[15px] sm:pl-[12px]"
              >
                <BrandMark className="h-[20px] w-[20px] sm:h-[22px] sm:w-[22px]" />
              </span>
              <span className="pr-[10px] pl-[5px] font-mono text-[11px] font-bold tracking-[0.06em] text-white uppercase sm:pr-[12px] sm:pl-[6px] sm:text-[13px] sm:tracking-[0.08em]">
                <span className="sm:hidden">Zulfan N.</span>
                <span className="hidden sm:inline">Zulfan Nurrahman</span>
              </span>
            </Link>

            <span
              aria-hidden="true"
              className="hidden h-[16px] w-[2px] rotate-[11deg] bg-[#9285ff]/75 sm:inline-block"
            />

            <div
              title={statusTicker}
              className="hidden items-center gap-[7px] px-[12px] font-mono text-[11px] font-semibold tracking-[0.05em] text-[#e6e8f4] uppercase sm:inline-flex"
            >
              <span className="relative flex h-[7px] w-[7px]" aria-hidden="true">
                <span className="animate-status-ping absolute inline-flex h-full w-full rounded-full bg-[#34d399]" />
                <span className="relative inline-flex h-[7px] w-[7px] rounded-full bg-[#34d399]" />
              </span>
              <span className="text-white">{slotShort}</span>
              <span aria-hidden="true" className="hidden text-white/35 xl:inline">
                ·
              </span>
              <span className="hidden text-[#c8cbe0] xl:inline">
                BDG {wibTime ? `${wibTime} WIB` : 'WIB'}
              </span>
            </div>
          </IslandBezel>

          {/* RIGHT ISLAND (Desktop): Route Links + JuleProd Cross-Link + ID/EN + Slanted 11deg Contact Blade */}
          <IslandBezel
            className="pointer-events-auto hidden lg:block"
            innerClassName="inline-flex h-[42px] items-center pl-[6px] font-mono text-[11px] font-semibold tracking-[0.06em] uppercase xl:text-[12px]"
          >
            <ul className="relative flex items-center gap-[2px]">
              {links.map((item) => {
                const isActive =
                  activeAnchor === item.anchor ||
                  (onPortfolioRoute && item.anchor === '#showcase');
                return (
                  <li key={item.href} className="relative shrink-0">
                    {isActive ? (
                      <motion.span
                        layoutId="nav-island-active"
                        transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-[5px] bg-white/[0.10] ring-1 ring-inset ring-[#9285ff]/75"
                      />
                    ) : null}
                    <Link
                      href={item.href}
                      aria-label={item.label}
                      className={`odometer-trigger relative z-10 flex h-[30px] items-center gap-[4px] px-[8px] whitespace-nowrap transition-colors duration-200 xl:px-[11px] ${
                        isActive ? 'text-white' : 'text-[#e2e4f2] hover:text-white'
                      }`}
                    >
                      {isActive ? (
                        <span aria-hidden="true" className="font-bold text-[#c4b5fd]">
                          {'//'}
                        </span>
                      ) : null}
                      <OdometerText text={item.label} />
                    </Link>
                  </li>
                );
              })}

              <li className="relative shrink-0">
                <a
                  href={STUDIO_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={labels.studio}
                  className="odometer-trigger relative z-10 flex h-[30px] items-center gap-[3px] px-[8px] whitespace-nowrap text-[#c4b5fd] transition-colors duration-200 hover:text-white xl:px-[10px]"
                >
                  <OdometerText text={labels.studio} />
                  <ArrowUpRight className="h-[12px] w-[12px] shrink-0" aria-hidden="true" />
                </a>
              </li>
            </ul>

            <span
              aria-hidden="true"
              className="mx-[5px] h-[16px] w-[2px] rotate-[11deg] bg-[#9285ff]/60"
            />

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
              className="mr-[4px] inline-flex h-[30px] items-center gap-[4px] rounded-[5px] border border-white/20 bg-white/[0.06] px-[9px] text-[11px] font-bold tracking-wider text-white transition-colors hover:border-[#9285ff] hover:bg-white/[0.12]"
            >
              <span className={locale === 'id' ? 'text-[#c4b5fd]' : 'text-white/50'}>ID</span>
              <span aria-hidden="true" className="text-white/30">
                /
              </span>
              <span className={locale === 'en' ? 'text-[#c4b5fd]' : 'text-white/50'}>EN</span>
            </Link>

            <Link
              href={`/${locale}#connect`}
              aria-label={compactCta}
              style={{ clipPath: 'polygon(9px 0, 100% 0, 100% 100%, 0 100%)' }}
              className="odometer-trigger inline-flex h-full items-center gap-[5px] bg-[#9285ff] pr-[14px] pl-[18px] text-[11px] font-extrabold tracking-wider text-[#09090b] transition-colors hover:bg-[#f4f4f7]"
            >
              <OdometerText text={compactCta} />
              <ArrowUpRight className="h-[14px] w-[14px] shrink-0 stroke-[2.6]" aria-hidden="true" />
            </Link>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/10"
            >
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-[#c4b5fd] shadow-[0_0_8px_#9285ff] will-change-transform"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </IslandBezel>

          {/* RIGHT ISLAND (Mobile / Tablet < lg): Locale + Slanted Electric Iris Menu Blade */}
          <IslandBezel
            className="pointer-events-auto lg:hidden"
            innerClassName="inline-flex h-[42px] items-center pl-[5px] font-mono text-[11px] font-bold uppercase"
          >
            <Link
              href={switchedPath}
              onClick={() => {
                document.cookie = `NEXT_LOCALE=${otherLocale}; path=/; max-age=31536000; samesite=lax`;
              }}
              aria-label={
                locale === 'en'
                  ? 'EN→ID · Switch language to Indonesian'
                  : 'ID→EN · Ganti bahasa ke Inggris'
              }
              className="mr-[4px] inline-flex h-[30px] items-center rounded-[5px] px-[8px] text-[11px] text-[#e6e8f4] hover:bg-white/10"
            >
              {locale.toUpperCase()}→{otherLocale.toUpperCase()}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? labels.close : labels.menu}
              style={{ clipPath: 'polygon(8px 0, 100% 0, 100% 100%, 0 100%)' }}
              className="inline-flex h-full cursor-pointer items-center gap-[8px] bg-[#9285ff] pr-[12px] pl-[16px] text-[11px] font-extrabold text-[#09090b]"
            >
              <span>{menuOpen ? labels.close : labels.menu}</span>
              <span className="relative grid h-[12px] w-[12px] place-items-center text-[#09090b]">
                <span className="h-[2px] w-[10px] bg-current" />
                <span
                  className="absolute h-[10px] w-[2px] bg-current transition-transform duration-200"
                  style={{ transform: menuOpen ? 'rotate(90deg)' : 'none' }}
                />
              </span>
            </button>
          </IslandBezel>
        </div>

        {/* Floating Mobile Drawer Panel */}
        <AnimatePresence initial={false}>
          {menuOpen ? (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ height: 0, opacity: 0, y: -4 }}
              animate={{ height: 'auto', opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto mt-[8px] lg:hidden"
            >
              <IslandBezel innerClassName="p-[14px] font-mono text-[12px] font-semibold uppercase">
                <div className="flex flex-col gap-[10px]">
                  <div className="flex items-center justify-between rounded-[5px] border border-white/14 bg-white/[0.05] px-[10px] py-[8px] text-[11px] text-[#e2e4f0]">
                    <span className="inline-flex items-center gap-[6px]">
                      <span className="h-[7px] w-[7px] rounded-full bg-[#34d399]" aria-hidden="true" />
                      <span className="text-white">{slotShort}</span>
                    </span>
                    <span>BANDUNG · {wibTime ? `${wibTime} WIB` : 'WIB'}</span>
                  </div>

                  <ul className="flex flex-col divide-y divide-white/10">
                    {links.map((item, idx) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center justify-between py-[12px] text-white hover:text-[#b7adff]"
                        >
                          <span className="inline-flex items-center gap-[8px]">
                            <span className="text-[#9285ff]">
                              {`//${String(idx + 1).padStart(2, '0')}`}
                            </span>
                            <span>{item.label}</span>
                          </span>
                          <ArrowUpRight className="h-[14px] w-[14px] text-[#9285ff]" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                    <li>
                      <a
                        href={STUDIO_URL}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between py-[12px] text-[#c4b5fd] hover:text-white"
                      >
                        <span className="inline-flex items-center gap-[8px]">
                          <span className="text-[#9285ff]">
                            {`//${String(links.length + 1).padStart(2, '0')}`}
                          </span>
                          <span>{labels.studio} (juleprod.cloud)</span>
                        </span>
                        <ArrowUpRight className="h-[14px] w-[14px] text-[#9285ff]" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>

                  <Link
                    href={`/${locale}#connect`}
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex h-[42px] items-center justify-center gap-[8px] rounded-[6px] bg-[#9285ff] px-[14px] font-extrabold text-[#09090b]"
                  >
                    <span>{labels.connect}</span>
                    <ArrowUpRight className="h-[15px] w-[15px] stroke-[2.5]" aria-hidden="true" />
                  </Link>
                </div>
              </IslandBezel>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </nav>
    </header>
  );
}
