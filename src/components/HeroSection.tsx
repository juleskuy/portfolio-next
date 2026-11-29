import type { CSSProperties } from 'react';
import type { Locale, Messages } from '@/lib/i18n-types';
import { PROFILE } from '@/content/profile';
import { CheckerFrame } from './CheckerFrame';
import { HeroResumeAction } from './HeroResumeAction';
import { MotionReveal, SplitLineReveal } from './ScrollChoreography';

export function HeroSection({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Messages['hero'];
}) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[88svh] flex-col items-center justify-center bg-[#f4f4f7] px-[16px] pt-[124px] pb-[64px] text-center text-[#111116] lg:px-[80px] lg:pt-[144px] lg:pb-[84px]"
    >
      <div className="mx-auto flex w-full max-w-[760px] flex-col items-center">
        <MotionReveal delay={0.02} y={14}>
          <div className="relative mb-[28px]">
            <CheckerFrame
              className="rounded-[18px]"
              innerClassName="rounded-[14px] bg-[#111116] p-[4px]"
            >
              <img
                src={PROFILE.profileImage}
                alt={PROFILE.name}
                width={144}
                height={144}
                className="block h-[120px] w-[120px] rounded-[10px] object-cover object-top sm:h-[140px] sm:w-[140px]"
              />
            </CheckerFrame>
            <span
              className="absolute -right-[6px] -bottom-[6px] flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 border-[#f4f4f7] bg-[#111116]"
            >
              <span aria-hidden="true" className="h-[8px] w-[8px] rounded-full bg-[#4ade80]" />
              <span className="sr-only">{copy.greeting}</span>
            </span>
          </div>
        </MotionReveal>

        <p className="mb-[12px] inline-flex items-center gap-[8px] rounded-[4px] border border-[#111116]/15 bg-white px-[10px] py-[4px] font-mono text-caption-10 text-[#575a6b] uppercase">
          <span className="h-[6px] w-[6px] rounded-full bg-[#4e3bc9]" aria-hidden="true" />
          <span>{copy.eyebrow}</span>
        </p>

        <SplitLineReveal
          as="h1"
          text={copy.headline}
          className="text-headline-20 font-medium tracking-tight text-balance text-[#111116]"
        />

        <p className="mt-[12px] font-mono text-caption-20 font-medium text-[#4e3bc9] uppercase">
          {PROFILE.title[locale]}
        </p>

        <p className="text-body-20 mt-[16px] max-w-[580px] text-[#575a6b]">{copy.subcopy}</p>

        <HeroResumeAction locale={locale} copy={copy} centered />

        <a
          href="#about"
          className="group mt-[48px] inline-flex items-center gap-[10px] py-[8px] font-mono text-caption-10 whitespace-nowrap text-[#575a6b] uppercase"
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
                } as CSSProperties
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
                } as CSSProperties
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
                } as CSSProperties
              }
            />
            <span className="absolute top-1/2 left-1/2 h-[2px] w-[2px] -translate-x-1/2 -translate-y-1/2 bg-current" />
          </span>
          <span className="transition-colors group-hover:text-[#111116]">{copy.scrollHint}</span>
        </a>
      </div>
    </section>
  );
}
