import type { Locale, Messages } from '@/lib/i18n-types';
import { ABOUT_STATS, PROFILE } from '@/content/profile';
import { CheckerFrame } from './CheckerFrame';
import { MotionReveal, SplitLineReveal } from './ScrollChoreography';

export function AboutSection({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Messages['about'];
}) {
  return (
    <section
      id="about"
      className="scroll-mt-[84px] bg-[#f4f4f7] px-[16px] pt-[72px] pb-[88px] text-[#111116] lg:px-[80px] lg:pt-[96px] lg:pb-[120px]"
    >
      <div className="mx-auto max-w-[1040px]">
        <MotionReveal>
          <CheckerFrame innerClassName="bg-[#111116] p-[24px] text-white sm:p-[36px] lg:p-[48px]">
            <div className="flex flex-wrap items-center justify-between gap-[12px] border-b border-dashed border-white/15 pb-[16px] font-mono text-caption-10 uppercase">
              <span className="text-[#9285ff]">{copy.eyebrow}</span>
              <span className="text-white/60">{copy.credentialTag}</span>
            </div>

            <div className="mt-[28px] grid grid-cols-1 gap-[28px] lg:grid-cols-12 lg:items-start">
              <div className="space-y-[16px] lg:col-span-7">
                <SplitLineReveal
                  as="h2"
                  text={copy.heading}
                  className="text-headline-10 font-medium text-balance text-white"
                />
                <p className="text-body-20 leading-relaxed text-[#d8dae3]">
                  {PROFILE.about[locale]}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-3 sm:gap-[12px] lg:col-span-5">
                {ABOUT_STATS.map((stat) => (
                  <div
                    key={stat.key}
                    className="flex items-center justify-between gap-[12px] rounded-[6px] border border-white/12 bg-white/[0.03] px-[18px] py-[14px] sm:flex-col sm:justify-between sm:p-[18px] sm:text-center"
                  >
                    <p className="font-mono text-[28px] font-semibold leading-none tracking-tight text-white tabular-nums sm:text-[34px]">
                      {stat.value}
                    </p>
                    <p className="font-mono text-ui leading-snug text-white/60 uppercase sm:text-[11px]">
                      {stat.label[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </CheckerFrame>
        </MotionReveal>
      </div>
    </section>
  );
}
