'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import type { Locale, Messages } from '@/lib/i18n-types';
import { PROFILE } from '@/content/profile';
import { STUDIO_URL } from '@/lib/request-security';
import { generateResumePDF } from '@/lib/resume-generator';
import { DiscordIcon } from './Icons';
import { OdometerText } from './OdometerText';
import { MotionReveal, SplitLineReveal } from './ScrollChoreography';
import { SplitConnectorButton } from './SplitConnectorButton';

export function ConnectTicketSection({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Messages['connect'];
}) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        copyTimerRef.current = null;
        setCopied(false);
      }, 2500);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  const socialGrid = [
    { icon: Github, label: 'GitHub', value: '@juleskuy', href: PROFILE.github },
    { icon: Linkedin, label: 'LinkedIn', value: 'in/juleskuy', href: PROFILE.linkedin },
    { icon: Instagram, label: 'Instagram', value: '@zulfann22', href: PROFILE.instagram },
    { icon: DiscordIcon, label: 'Discord', value: 'juleskuy', href: PROFILE.discord },
  ];

  const resumeParts = (
    downloading ? (locale === 'id' ? 'Membuat PDF' : 'Generating PDF') : copy.downloadResume
  ).split(' ');
  const resumeLeft = resumeParts[0] || 'Download';
  const resumeRight = resumeParts.slice(1).join(' ') || 'Resume PDF';

  const studioParts = copy.visitStudio.split(' ');
  const studioLeft = studioParts[0] || 'Visit';
  const studioRight = studioParts.slice(1).join(' ') || 'juleprod.cloud';

  return (
    <section
      id="connect"
      className="relative z-10 bg-[#f4f4f7] px-[16px] pt-[96px] pb-[96px] text-[#111116] lg:px-[80px] lg:pt-[140px] lg:pb-[160px]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[48px]">
        <div className="flex flex-col gap-[16px] lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[660px]">
            <p className="mb-[12px] font-mono text-caption-10 text-[#575a6b] uppercase">
              {copy.eyebrow}
            </p>
            <SplitLineReveal
              as="h2"
              text={copy.heading}
              className="text-headline-10 font-medium text-balance text-[#111116]"
            />
          </div>
          <p className="text-body-20 max-w-[440px] text-[#575a6b]">{copy.subcopy}</p>
        </div>

        <MotionReveal>
          <div className="grid text-white lg:grid-cols-2 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            {/* Left Perforated Half: Direct Channels & Social Grid */}
            <div className="ticket-notches ticket-notch-left flex flex-col justify-between gap-[28px] rounded-t-[12px] bg-[#111116] px-[20px] pt-[24px] pb-[28px] lg:rounded-l-[12px] lg:rounded-tr-none lg:p-[40px]">
              <div className="flex flex-wrap items-center justify-between gap-[12px] border-b border-dashed border-white/20 pb-[14px] font-mono text-caption-10 uppercase">
                <span className="text-[#f4f4f7]">{copy.leftHeader}</span>
                <span className="text-[#9285ff]">{copy.leftTag}</span>
              </div>

              <div className="space-y-[16px]">
                <div className="flex flex-wrap items-center justify-between gap-[12px] rounded-[8px] border border-white/12 bg-white/[0.03] p-[16px]">
                  <div className="flex items-center gap-[14px]">
                    <Mail className="h-[18px] w-[18px] shrink-0 text-[#9285ff]" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-ui text-white/60 uppercase">Email</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="font-mono text-body-10 text-white hover:text-[#9285ff]"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleCopyEmail()}
                    className="inline-flex cursor-pointer items-center gap-[6px] rounded-[4px] border border-white/15 px-[10px] py-[6px] font-mono text-ui text-[#d8dae3] uppercase transition-colors hover:border-white/50 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-[13px] w-[13px] text-[#4ade80]" aria-hidden="true" />
                        <span className="text-[#4ade80]">{copy.copiedEmail}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-[13px] w-[13px]" aria-hidden="true" />
                        <span>{copy.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-[14px] rounded-[8px] border border-white/12 bg-white/[0.03] p-[16px] transition-colors hover:border-[#9285ff]/50"
                  >
                    <Phone className="h-[18px] w-[18px] shrink-0 text-[#9285ff]" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-ui text-white/60 uppercase">{copy.whatsappLabel}</p>
                      <p className="font-mono text-caption-20 text-white">{PROFILE.phone}</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-[14px] rounded-[8px] border border-white/12 bg-white/[0.03] p-[16px]">
                    <MapPin className="h-[18px] w-[18px] shrink-0 text-[#9285ff]" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-ui text-white/60 uppercase">{copy.locationLabel}</p>
                      <p className="font-mono text-caption-20 text-white">{PROFILE.location}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-[10px] sm:grid-cols-4">
                  {socialGrid.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex flex-col justify-between gap-[14px] rounded-[8px] border border-white/12 bg-black/30 p-[14px] transition-colors hover:border-white/45"
                    >
                      <div className="flex items-center justify-between">
                        <item.icon className="h-[16px] w-[16px] text-white/75 group-hover:text-[#9285ff]" />
                        <ArrowUpRight className="h-[13px] w-[13px] text-white/30 group-hover:text-white" aria-hidden="true" />
                      </div>
                      <div className="font-mono uppercase">
                        <p className="text-[10px] text-white/60">{item.label}</p>
                        <p className="truncate text-ui text-white">{item.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-[10px] border-t border-dashed border-white/15 pt-[16px] font-mono text-ui text-white/75 uppercase">
                <span className="relative flex h-[8px] w-[8px]" aria-hidden="true">
                  <span className="animate-status-ping absolute inline-flex h-full w-full rounded-full bg-[#4ade80]" />
                  <span className="relative inline-flex h-[8px] w-[8px] rounded-full bg-[#4ade80]" />
                </span>
                <span>
                  {copy.availabilityLabel}: {copy.availabilityValue}
                </span>
              </div>
            </div>

            {/* Right Perforated Half: Resume PDF + Studio Bridge */}
            <div className="ticket-notches ticket-notch-right relative -mt-px flex flex-col justify-between gap-[28px] rounded-b-[12px] bg-[#111116] px-[20px] pt-[28px] pb-[24px] lg:mt-0 lg:-ml-px lg:rounded-r-[12px] lg:rounded-bl-none lg:p-[40px]">
              <span
                aria-hidden="true"
                className="ticket-perforation pointer-events-none absolute inset-x-[24px] top-0 h-px text-white/25 lg:inset-x-auto lg:inset-y-[24px] lg:left-0 lg:h-auto lg:w-px"
              />

              <div className="space-y-[24px]">
                <div className="flex flex-wrap items-center justify-between gap-x-[12px] gap-y-[4px] border-b border-dashed border-white/20 pb-[14px] font-mono text-caption-10 uppercase">
                  <span className="text-[#9285ff]">{copy.rightHeader}</span>
                  <span className="shrink-0 text-white/60">{copy.rightTag}</span>
                </div>

                <div className="space-y-[12px] rounded-[8px] border border-white/12 bg-white/[0.03] p-[18px]">
                  <div className="flex items-center gap-[8px] font-mono text-caption-10 text-[#f4f4f7] uppercase">
                    <FileDown className="h-[15px] w-[15px] text-[#9285ff]" aria-hidden="true" />
                    <h3>{copy.resumeTitle}</h3>
                  </div>
                  <p className="text-body-10 text-[#d8dae3]/80">{copy.resumeBody}</p>
                  <div className="pt-[6px]">
                    <SplitConnectorButton
                      type="button"
                      disabled={downloading}
                      onClick={() => void generateResumePDF(locale, setDownloading)}
                      leftText={resumeLeft}
                      rightText={resumeRight}
                      variant="light"
                      pulseDot
                      fullWidth
                    />
                  </div>
                </div>

                <div className="space-y-[12px] rounded-[8px] border border-dashed border-[#9285ff]/35 bg-[#9285ff]/[0.06] p-[18px]">
                  <h3 className="font-mono text-caption-10 font-semibold text-white uppercase">
                    {copy.studioTitle}
                  </h3>
                  <p className="text-body-10 text-[#d8dae3]/80">{copy.studioBody}</p>
                  <div className="pt-[4px]">
                    <SplitConnectorButton
                      href={STUDIO_URL}
                      external
                      leftText={studioLeft}
                      rightText={studioRight}
                      variant="light"
                      fullWidth
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-dashed border-white/15 pt-[16px] font-mono text-ui text-white/60 uppercase">
                <Link
                  href={`/${locale}/portfolio`}
                  aria-label={
                    locale === 'id' ? 'Lihat arsip 12 proyek' : 'Inspect all 12 projects'
                  }
                  className="odometer-trigger inline-flex items-center gap-[6px] text-white underline decoration-dashed underline-offset-4 hover:text-[#9285ff]"
                >
                  <OdometerText
                    text={locale === 'id' ? 'Lihat arsip 12 proyek →' : 'Inspect all 12 projects →'}
                  />
                </Link>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
