'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import type { Locale, Messages } from '@/lib/i18n-types';
import { STUDIO_URL } from '@/lib/request-security';
import { BrandMark } from './BrandMark';
import { CheckerFrame } from './CheckerFrame';
import { OdometerText } from './OdometerText';

interface FloatingNavDockProps {
  locale: Locale;
  labels: Messages['nav'];
  statusTicker: string;
}

export function FloatingNavDock({ locale, labels, statusTicker }: FloatingNavDockProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState<string | null>(null);
  const [repoBleed, setRepoBleed] = useState(false);
  const pathname = usePathname() || `/${locale}`;

  const otherLocale: Locale = locale === 'en' ? 'id' : 'en';
  const switchedPath =
    pathname.replace(/^\/(en|id)(?=\/|$)/, `/${otherLocale}`) || `/${otherLocale}`;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const onBleed = (e: Event) => {
      setRepoBleed(Boolean((e as CustomEvent<boolean>).detail));
    };
    window.addEventListener('jule:repo-bleed', onBleed);
    return () => window.removeEventListener('jule:repo-bleed', onBleed);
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
    const sectionIds = ['experience', 'the-repo', 'showcase', 'connect'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) {
      const clearId = requestAnimationFrame(() => setActiveAnchor(null));
      return () => cancelAnimationFrame(clearId);
    }

    let raf = 0;
    let cachedOffsets: Array<{ id: string; top: number }> = [];

    const measureSections = () => {
      cachedOffsets = sections.map((sec) => ({
        id: `#${sec.id}`,
        top: sec.getBoundingClientRect().top + window.scrollY,
      }));
    };

    const updateActive = () => {
      raf = 0;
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
      measureSections();
      scheduleUpdate();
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
  }, [pathname]);

  const links = [
    { label: labels.experience, href: `/${locale}#experience`, anchor: '#experience' },
    { label: labels.repo, href: `/${locale}#the-repo`, anchor: '#the-repo' },
    { label: labels.work, href: `/${locale}#showcase`, anchor: '#showcase' },
    { label: labels.connect, href: `/${locale}#connect`, anchor: '#connect' },
    { label: labels.archive, href: `/${locale}/portfolio`, anchor: null },
  ];

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-start p-[8px] transition-all duration-300 lg:justify-center lg:p-[16px] ${
        repoBleed && !menuOpen
          ? 'invisible -translate-y-[120%] opacity-0'
          : 'translate-y-0 opacity-100'
      }`}
    >
      <nav aria-label="Primary" className={repoBleed && !menuOpen ? 'pointer-events-none' : 'pointer-events-auto'}>
        <CheckerFrame innerClassName="p-[4px]">
          <div className="hidden flex-col gap-[4px] lg:flex">
            <ul className="relative flex items-center font-mono text-caption-10 uppercase">
              <li className="mr-[4px]">
                <Link
                  href={`/${locale}`}
                  aria-label="juleskuy Home"
                  className="flex h-[30px] w-[30px] items-center justify-center text-white transition-opacity hover:opacity-80"
                >
                  <BrandMark className="h-[22px] w-[22px]" />
                </Link>
              </li>

              {links.map((item) => {
                const isActive =
                  (item.anchor && activeAnchor === item.anchor) ||
                  (!item.anchor && pathname.startsWith(item.href));
                return (
                  <li key={item.href} className="relative shrink-0">
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-[3px] bg-white/12"
                      />
                    ) : null}
                    <Link
                      href={item.href}
                      aria-label={item.label}
                      className={`odometer-trigger relative z-10 flex h-[30px] items-center px-[12px] whitespace-nowrap transition-colors duration-300 ${
                        isActive ? 'text-white' : 'text-white/60 hover:text-white'
                      }`}
                    >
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
                  className="odometer-trigger relative z-10 flex h-[30px] items-center px-[12px] whitespace-nowrap text-[#9285ff] transition-colors duration-300 hover:text-white"
                >
                  <OdometerText text={`${labels.studio} ↗`} />
                </a>
              </li>

              <li className="ml-[4px] shrink-0 border-l border-white/10 pl-[6px]">
                <Link
                  href={switchedPath}
                  onClick={() => {
                    document.cookie = `NEXT_LOCALE=${otherLocale}; path=/; max-age=31536000; samesite=lax`;
                  }}
                  aria-label={
                    locale === 'en' ? 'Switch language to Indonesian' : 'Ganti bahasa ke Inggris'
                  }
                  className="flex h-[26px] items-center rounded-[2px] border border-white/15 px-[8px] font-mono text-ui text-white/75 uppercase transition-colors hover:border-white/45 hover:text-white"
                >
                  {locale.toUpperCase()}→{otherLocale.toUpperCase()}
                </Link>
              </li>
            </ul>

            <div className="relative h-[18px] overflow-hidden rounded-[2px] bg-[#d8dae3] font-mono text-ui text-[#111116] uppercase">
              <div className="absolute inset-0 flex items-center">
                <div className="animate-marquee flex w-max items-center gap-[32px] px-[12px] whitespace-nowrap">
                  <span className="inline-flex items-center gap-[8px]">
                    <span className="h-[5px] w-[5px] rounded-full bg-[#4e3bc9]" aria-hidden="true" />
                    {statusTicker}
                  </span>
                  <span aria-hidden="true" className="inline-flex items-center gap-[8px]">
                    <span className="h-[5px] w-[5px] rounded-full bg-[#4e3bc9]" />
                    {statusTicker}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative font-mono text-caption-10 uppercase lg:hidden">
            <div className="flex w-fit min-w-[176px] flex-col">
              <div className="flex items-center">
                <Link
                  href={`/${locale}`}
                  aria-label="juleskuy Home"
                  className="flex h-[24px] w-[24px] items-center justify-center text-white"
                >
                  <BrandMark className="h-[20px] w-[20px]" />
                </Link>

                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-nav-drawer"
                  aria-label={menuOpen ? labels.close : labels.menu}
                  className="group flex flex-1 cursor-pointer items-center justify-between gap-[20px] pl-[12px] text-white"
                >
                  <span>{menuOpen ? labels.close : labels.menu}</span>
                  <span className="relative grid h-[24px] w-[24px] shrink-0 place-items-center rounded-[2px] bg-white/10 transition-colors group-hover:bg-white/20">
                    <span className="h-px w-[10px] bg-current" />
                    <span
                      className="absolute h-[10px] w-px bg-current transition-transform duration-200"
                      style={{ transform: menuOpen ? 'rotate(90deg)' : 'none' }}
                    />
                  </span>
                </button>
              </div>

              <div className="relative mt-[4px] h-[18px] overflow-hidden rounded-[2px] bg-[#d8dae3] font-mono text-ui text-[#111116] uppercase">
                <div className="absolute inset-0 flex items-center">
                  <div className="animate-marquee flex w-max items-center gap-[24px] px-[8px] whitespace-nowrap">
                    <span>{statusTicker}</span>
                    <span aria-hidden="true">{statusTicker}</span>
                  </div>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {menuOpen ? (
                  <motion.div
                    id="mobile-nav-drawer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-[6px] overflow-hidden border-t border-white/10 pt-[8px] pb-[4px]"
                  >
                    <ul className="flex flex-col gap-[2px]">
                      {links.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setMenuOpen(false)}
                            className="block rounded-[2px] px-[8px] py-[8px] text-white/80 hover:bg-white/10 hover:text-white"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <a
                          href={STUDIO_URL}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => setMenuOpen(false)}
                          className="block rounded-[2px] px-[8px] py-[8px] text-[#9285ff] hover:bg-white/10 hover:text-white"
                        >
                          {labels.studio} ↗
                        </a>
                      </li>
                      <li className="mt-[4px] flex items-center gap-[6px] border-t border-white/10 pt-[8px]">
                        <Link
                          href={switchedPath}
                          onClick={() => {
                            document.cookie = `NEXT_LOCALE=${otherLocale}; path=/; max-age=31536000; samesite=lax`;
                            setMenuOpen(false);
                          }}
                          aria-label={
                            locale === 'en'
                              ? 'Switch language to Indonesian'
                              : 'Ganti bahasa ke Inggris'
                          }
                          className="rounded-[2px] border border-white/20 px-[10px] py-[6px] text-white/80"
                        >
                          {locale.toUpperCase()}→{otherLocale.toUpperCase()}
                        </Link>
                        <Link
                          href={`/${locale}#connect`}
                          onClick={() => setMenuOpen(false)}
                          className="flex-1 rounded-[2px] bg-[#d8dae3] px-[10px] py-[6px] text-center font-semibold text-[#111116]"
                        >
                          {labels.connect}
                        </Link>
                      </li>
                    </ul>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </CheckerFrame>
      </nav>
    </header>
  );
}
