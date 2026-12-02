import { GraduationCap } from 'lucide-react';
import type { Locale, Messages } from '@/lib/i18n-types';
import { EDUCATION, EXPERIENCES, TOOLKIT_LAYERS } from '@/content/profile';
import { AmbientDarkBackdrop } from './AmbientDarkBackdrop';
import { CheckerFrame } from './CheckerFrame';
import { MotionReveal, SplitLineReveal, StaircaseRevealItem } from './ScrollChoreography';

export function ExperienceToolkitSection({
  locale,
  copy,
  withBackdrop = true,
}: {
  locale: Locale;
  copy: Messages['experience'];
  withBackdrop?: boolean;
}) {
  const staircaseOffsets = ['lg:ml-0', 'lg:ml-[10%]', 'lg:ml-[20%]'];

  return (
    <section
      id="experience"
      className={`relative scroll-mt-[72px] px-[16px] pt-[180px] text-white lg:px-[80px] lg:pt-[260px] ${
        withBackdrop
          ? 'isolate overflow-x-clip bg-[#09090b] pb-[72px] lg:pb-[96px]'
          : 'bg-transparent pb-[64px] lg:pb-[80px]'
      }`}
    >
      {withBackdrop ? <AmbientDarkBackdrop interactive centerPiece="logo3d" /> : null}

      <div className="pointer-events-none mx-auto grid max-w-[1440px] grid-cols-1 gap-[16px] lg:grid-cols-12">
        <div
          data-ascii-quiet=""
          className="pointer-events-auto flex flex-col gap-[24px] lg:col-span-5"
        >
          <p className="font-mono text-caption-10 text-white/60 uppercase">{copy.eyebrow}</p>
          <SplitLineReveal
            as="h2"
            text={copy.heading}
            className="text-headline-10 font-medium text-balance text-white"
          />
          <p className="text-body-20 text-[#d8dae3]">{copy.subcopy}</p>
        </div>

        {/* Dedicated right-column ASCII 3D //J stage */}
        <div
          data-ascii-stage=""
          aria-hidden="true"
          className="hidden lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:block"
        />

        {/* Left-half staircase work & education list (right half open for interactive 3D ASCII //J) */}
        <ol className="col-span-1 mt-[56px] flex flex-col gap-[48px] lg:col-span-6 lg:col-start-1 lg:mt-[80px] lg:gap-[56px]">
          {EXPERIENCES.map((exp, idx) => (
            <StaircaseRevealItem
              key={exp.id}
              index={idx}
              className={`pointer-events-auto flex flex-col gap-[10px] rounded-[8px] border border-white/12 bg-[#09090b]/85 p-[20px] backdrop-blur-[2px] lg:max-w-[460px] ${
                staircaseOffsets[idx % staircaseOffsets.length]
              }`}
            >
              <div data-ascii-quiet="" className="flex flex-col gap-[10px]">
              <div className="flex flex-wrap items-baseline justify-between gap-[8px] border-b border-dashed border-white/15 pb-[10px]">
                <h3 className="font-mono text-caption-20 font-medium text-white uppercase">
                  <span className="text-white/60">{String(idx + 1).padStart(3, '0')} / </span>
                  {exp.role[locale]}
                </h3>
                <span className="font-mono text-ui text-[#9285ff] uppercase">
                  {exp.period[locale]}
                </span>
              </div>
              <p className="font-mono text-caption-10 text-[#d8dae3]/75 uppercase">
                {exp.company} · {exp.location}
              </p>
              <p className="text-body-10 text-[#d8dae3]/85">{exp.summary[locale]}</p>
              <ul className="space-y-[4px] border-l border-white/15 pl-[12px] text-caption-10 text-[#d8dae3]/75">
                {exp.deliverables[locale].map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-[6px] pt-[4px]">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[4px] border border-white/15 bg-black/35 px-[8px] py-[3px] font-mono text-[11px] text-[#d8dae3]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              </div>
            </StaircaseRevealItem>
          ))}
        </ol>

        {/* Education credentials strip */}
        <div
          data-ascii-quiet=""
          className="pointer-events-auto col-span-1 mt-[64px] space-y-[20px] border-t border-white/15 pt-[48px] lg:col-span-12"
        >
          <div className="flex items-center gap-[10px]">
            <GraduationCap className="h-[18px] w-[18px] text-[#9285ff]" aria-hidden="true" />
            <h3 className="font-mono text-caption-20 font-semibold text-white uppercase">
              {copy.educationTitle}
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
            {EDUCATION.map((edu, idx) => (
              <MotionReveal key={edu.school} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between gap-[12px] rounded-[8px] border border-white/15 bg-[#09090b]/90 p-[22px]">
                  <div className="flex flex-wrap items-baseline justify-between gap-[8px]">
                    <h4 className="text-body-20 font-medium text-white">{edu.degree[locale]}</h4>
                    <span className="font-mono text-ui text-[#9285ff] uppercase">{edu.period}</span>
                  </div>
                  <p className="font-mono text-caption-10 text-[#d8dae3]/75 uppercase">{edu.school}</p>
                  <p className="text-body-10 text-[#d8dae3]/80">{edu.focus[locale]}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>

        {/* 4-column Technical Toolkit Matrix inside CheckerFrame */}
        <div
          id="toolkit"
          data-ascii-quiet=""
          className="pointer-events-auto col-span-1 mt-[64px] scroll-mt-[88px] space-y-[28px] border-t border-white/15 pt-[48px] lg:col-span-12"
        >
          <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="mb-[10px] font-mono text-caption-10 text-white/60 uppercase">
                {copy.toolkitEyebrow}
              </p>
              <SplitLineReveal
                as="h3"
                text={copy.toolkitHeading}
                className="text-headline-10 font-medium text-balance text-white"
              />
            </div>
            <p className="rounded-[8px] border border-dashed border-white/15 bg-[#09090b]/80 p-[16px] text-body-20 text-[#d8dae3] lg:col-span-5 lg:col-start-8">
              {copy.toolkitSubcopy}
            </p>
          </div>

          <MotionReveal>
            <CheckerFrame innerClassName="bg-[#121215] p-0 text-white">
              <div className="grid grid-cols-1 divide-y divide-white/15 md:grid-cols-2 md:divide-x lg:grid-cols-4 lg:divide-y-0">
                {TOOLKIT_LAYERS.map((layer) => (
                  <div
                    key={layer.index}
                    className="flex flex-col justify-between gap-[24px] p-[24px] transition-colors duration-300 hover:bg-[#09090b] lg:p-[28px]"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-caption-10 uppercase">
                        <span className="text-[#9285ff]">{layer.group}</span>
                        <span className="text-white/60 tabular-nums">{layer.index}</span>
                      </div>
                      <p className="mt-[8px] text-caption-10 text-[#d8dae3]/65">
                        {layer.role[locale]}
                      </p>
                    </div>

                    <ul className="flex flex-wrap gap-[6px]">
                      {layer.items.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-[4px] border border-white/15 bg-black/35 px-[10px] py-[5px] font-mono text-ui text-[#f4f4f7] transition-colors hover:border-[#9285ff]/60 hover:text-white"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CheckerFrame>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
