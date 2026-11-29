'use client';

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, ArrowUpRight, FileDown } from 'lucide-react';
import type { Locale } from '@/lib/i18n-types';
import { PROFILE } from '@/content/profile';
import { STUDIO_URL } from '@/lib/request-security';
import { generateResumePDF } from '@/lib/resume-generator';
import { CheckerFrame } from './CheckerFrame';
import { OdometerText } from './OdometerText';
import { VerticalConnector } from './SplitConnectorButton';

export function openProfileReadme(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('jule:open-readme'));
  }
}

export function ProfileReadmeModal({
  locale,
  triggerLabel,
  title,
  subtitle,
}: {
  locale: Locale;
  triggerLabel: string;
  title: string;
  subtitle: string;
}) {
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'001' | '002' | '003'>('001');
  const [repoBleed, setRepoBleed] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onBleed = (e: Event) => {
      setRepoBleed(Boolean((e as CustomEvent<boolean>).detail));
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('jule:repo-bleed', onBleed);
    window.addEventListener('jule:open-readme', onOpen);
    return () => {
      window.removeEventListener('jule:repo-bleed', onBleed);
      window.removeEventListener('jule:open-readme', onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      wasOpenRef.current = true;
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const raf = requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
      return () => cancelAnimationFrame(raf);
    }

    if (!open && wasOpenRef.current) {
      wasOpenRef.current = false;
      const prev = previousFocusRef.current;
      previousFocusRef.current = null;
      if (prev?.isConnected) {
        prev.focus();
      }
    }
  }, [open]);

  const sections = [
    {
      id: '001' as const,
      nav: locale === 'id' ? '001 / SIAPA ZULFAN' : '001 / WHO IS ZULFAN',
      heading: locale === 'id' ? '001 / PROFIL PERSONAL' : '001 / PERSONAL PROFILE',
      body:
        locale === 'id'
          ? 'Saya Zulfan Nurrahman (juleskuy) — Full-Stack & Front-End Web Developer di Bandung (S.Kom., UNIKOM; alumni RPL SMKN 4 Bandung). Berpengalaman sejak 2020 merancang aplikasi web interaktif, sistem backend PHP/Laravel, REST API, serta arsitektur Next.js + TypeScript yang cepat dan terawat.'
          : 'I am Zulfan Nurrahman (juleskuy) — a Bandung-based Full-Stack & Front-End Web Developer (S.Kom., UNIKOM; SMKN 4 Bandung Software Engineering). Building responsive Next.js + TypeScript front-ends, Laravel/PHP backends, and REST APIs since 2020.',
    },
    {
      id: '002' as const,
      nav: locale === 'id' ? '002 / PENGALAMAN' : '002 / TRACK RECORD',
      heading: locale === 'id' ? '002 / REKAM JEJAK NYATA' : '002 / PRODUCTION TRACK RECORD',
      body:
        locale === 'id'
          ? 'Telah merilis 35+ proyek dan 12+ sistem produksi: 12–15 REST API & CMS 8+ modul untuk Rensa ID (100% uptime), platform PHP MVC 16 cabang untuk Pancaran Kasih Abadi, optimasi dashboard Apotikita (-65% load: 3,2 dtk → 1,1 dtk), SpendSense (1.200+ MAU), dan peta PLN Kota Bandung (-50% waktu muat).'
          : 'Delivered 35+ projects and 12+ production systems: 12–15 REST APIs & an 8+ module CMS for Rensa ID (100% uptime), a 16-branch PHP MVC platform for Pancaran Kasih Abadi, Apotikita optimization (-65% load: 3.2s → 1.1s), SpendSense (1,200+ MAU), and PLN Kota Bandung Maps (-50% load).',
    },
    {
      id: '003' as const,
      nav: locale === 'id' ? '003 / JULEPROD STUDIO' : '003 / JULEPROD STUDIO',
      heading: locale === 'id' ? '003 / JEMBATAN KE STUDIO' : '003 / HIRING & STUDIO BRIDGE',
      body:
        locale === 'id'
          ? 'Terbuka untuk posisi full-time maupun kolaborasi teknis. Jika Anda ingin memesan pembuatan aplikasi web dengan paket terstruktur, kalkulator estimasi IDR transparan, atau retainer bulanan, silakan kunjungi studio saya di juleprod.cloud atau hubungi info@juleprod.cloud.'
          : 'Open to full-time engineering roles and select technical collaborations. For scoped web builds, transparent IDR project packages, interactive estimators, or monthly retainers, visit my founder-led studio at juleprod.cloud or email info@juleprod.cloud.',
    },
  ];

  const current = sections.find((s) => s.id === activeSection) || sections[0];

  return (
    <>
      <div
        className={`fixed right-[16px] bottom-[16px] z-40 hidden transition-all duration-300 lg:block ${
          repoBleed && !open
            ? 'invisible pointer-events-none translate-y-[120%] opacity-0'
            : 'translate-y-0 opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="odometer-trigger inline-flex cursor-pointer flex-col items-end font-mono text-caption-10 whitespace-nowrap uppercase [&_[data-connector]]:text-[#d8dae3] [&_[data-icon]]:bg-[#d8dae3] [&_[data-icon]]:text-[#111116] [&_[data-label]]:bg-[#d8dae3] [&_[data-label]]:text-[#111116] hover:[&_[data-connector]]:text-white hover:[&_[data-icon]]:bg-white hover:[&_[data-label]]:bg-white"
        >
          <span
            data-label=""
            className="inline-flex h-[22px] items-center justify-center rounded-[4px] px-[8px] transition-colors"
          >
            <OdometerText text={triggerLabel} />
          </span>
          <span className="flex w-[48px] justify-center">
            <VerticalConnector width={28} />
          </span>
          <span
            data-icon=""
            aria-hidden="true"
            className="inline-flex h-[48px] w-[48px] items-center justify-center rounded-[4px] text-[20px] leading-none transition-colors"
          >
            +
          </span>
        </button>
      </div>

      {typeof document !== 'undefined'
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <motion.div
                  ref={dialogRef}
                  role="dialog"
                  aria-modal="true"
                  aria-label={title}
                  initial={prefersReduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-[16px] backdrop-blur-[2px]"
                  onClick={(e) => {
                    if (e.target === e.currentTarget) setOpen(false);
                  }}
                >
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-[780px]"
                  >
                    <CheckerFrame innerClassName="bg-[#111116] text-white">
                      <div className="flex items-center justify-between border-b border-white/10 px-[20px] py-[14px]">
                        <div>
                          <p className="font-mono text-caption-10 font-semibold text-white uppercase">
                            {title}
                          </p>
                          <p className="font-mono text-ui text-white/45">{subtitle}</p>
                        </div>
                        <button
                          ref={closeButtonRef}
                          type="button"
                          aria-label="Close README dialog"
                          onClick={() => setOpen(false)}
                          className="flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded-[4px] bg-white/10 text-white transition-colors hover:bg-white/20"
                        >
                          <X className="h-[15px] w-[15px]" />
                        </button>
                      </div>

                      <div
                        data-lenis-prevent
                        className="grid max-h-[76svh] overflow-y-auto md:grid-cols-12"
                      >
                        <div className="flex flex-col gap-[8px] border-b border-white/10 p-[16px] md:col-span-4 md:border-r md:border-b-0">
                          <img
                            src={PROFILE.profileImage}
                            alt={PROFILE.name}
                            className="mb-[8px] aspect-square w-full max-w-[140px] rounded-[4px] border border-white/15 object-cover object-top"
                          />
                          {sections.map((s) => {
                            const active = activeSection === s.id;
                            return (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => setActiveSection(s.id)}
                                className={`relative cursor-pointer overflow-hidden rounded-[4px] px-[10px] py-[8px] text-left font-mono text-ui uppercase transition-colors ${
                                  active
                                    ? 'font-semibold text-[#111116]'
                                    : 'text-[#d8dae3] hover:bg-white/10 hover:text-white'
                                }`}
                              >
                                {active ? (
                                  <motion.span
                                    layoutId="readme-tab-pill"
                                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                                    aria-hidden="true"
                                    className="absolute inset-0 bg-[#f4f4f7]"
                                  />
                                ) : null}
                                <span className="relative z-10">{s.nav}</span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex flex-col justify-between gap-[24px] p-[24px] md:col-span-8">
                          <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                              key={current.id}
                              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                              className="space-y-[16px]"
                            >
                              <h3 className="font-mono text-caption-20 font-semibold text-[#9285ff] uppercase">
                                {current.heading}
                              </h3>
                              <p className="text-body-20 leading-relaxed text-[#d8dae3]">
                                {current.body}
                              </p>
                            </motion.div>
                          </AnimatePresence>

                          <div className="flex flex-wrap items-center justify-between gap-[12px] border-t border-white/10 pt-[16px] font-mono text-caption-10 uppercase">
                            <a
                              href={STUDIO_URL}
                              target="_blank"
                              rel="noreferrer"
                              aria-label="juleprod.cloud"
                              className="odometer-trigger inline-flex items-center gap-[6px] text-white underline decoration-dashed underline-offset-4"
                            >
                              <OdometerText text="juleprod.cloud" />
                              <ArrowUpRight className="h-[13px] w-[13px]" aria-hidden="true" />
                            </a>
                            <button
                              type="button"
                              disabled={downloading}
                              aria-label={
                                downloading
                                  ? locale === 'id'
                                    ? 'Membuat PDF...'
                                    : 'Generating...'
                                  : locale === 'id'
                                    ? 'Unduh CV PDF'
                                    : 'Download CV PDF'
                              }
                              onClick={() => void generateResumePDF(locale, setDownloading)}
                              className="odometer-trigger inline-flex cursor-pointer items-center gap-[8px] rounded-[4px] bg-[#d8dae3] px-[14px] py-[8px] font-semibold text-[#111116] transition-colors hover:bg-white disabled:opacity-60"
                            >
                              <FileDown className="h-[14px] w-[14px]" aria-hidden="true" />
                              <OdometerText
                                animate={!downloading}
                                text={
                                  downloading
                                    ? locale === 'id'
                                      ? 'Membuat PDF...'
                                      : 'Generating...'
                                    : locale === 'id'
                                      ? 'Unduh CV PDF'
                                      : 'Download CV PDF'
                                }
                              />
                            </button>
                          </div>
                        </div>
                      </div>
                    </CheckerFrame>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </>
  );
}
