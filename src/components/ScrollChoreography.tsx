'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { Locale } from '@/lib/i18n-types';
import type { CareerReceiptPhase } from '@/content/profile';
import { SeamTransition } from './SeamTransition';
import { SplitConnectorButton } from './SplitConnectorButton';
import { TypographyVortexCanvas } from './TypographyVortexCanvas';

function useDesktopMotion() {
  const framerReduced = useReducedMotion();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setAllowed(desktopMq.matches && !reducedMq.matches);
    sync();
    desktopMq.addEventListener('change', sync);
    reducedMq.addEventListener('change', sync);
    return () => {
      desktopMq.removeEventListener('change', sync);
      reducedMq.removeEventListener('change', sync);
    };
  }, []);

  return allowed && !framerReduced;
}

export function MotionReveal({
  children,
  className = '',
  delay = 0,
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.56,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SplitLineReveal({
  text,
  as = 'h2',
  className = '',
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();
  const lines = text.split('\n');

  const content = lines.map((line, idx) => (
    <span
      key={`${idx}-${line}`}
      className="block overflow-hidden py-[0.18em] -my-[0.18em]"
      style={{ clipPath: 'inset(-0.18em 0px)' }}
    >
      <motion.span
        className="block will-change-transform"
        initial={prefersReduced ? false : { y: '108%', opacity: 0.001 }}
        animate={inView || prefersReduced ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0.001 }}
        transition={{
          duration: 0.72,
          delay: idx * 0.09,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {line}
      </motion.span>
    </span>
  ));

  if (as === 'h1') {
    return (
      <h1 ref={ref} className={className}>
        {content}
      </h1>
    );
  }
  if (as === 'h3') {
    return (
      <h3 ref={ref} className={className}>
        {content}
      </h3>
    );
  }
  return (
    <h2 ref={ref} className={className}>
      {content}
    </h2>
  );
}

export function HeroDiveTrack({
  locale,
  leftColumn,
  scrollCue,
}: {
  locale: Locale;
  leftColumn: ReactNode;
  scrollCue: ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const desktopMotion = useDesktopMotion();
  const takeoverRef = useRef(0);
  const diveRef = useRef(0);
  const [lit, setLit] = useState(false);
  const [done, setDone] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    mass: 0.22,
  });

  const leftX = useTransform(smoothProgress, [0, 0.36], [0, -96]);
  const leftOpacity = useTransform(smoothProgress, [0, 0.28], [1, 0]);
  const cueOpacity = useTransform(smoothProgress, [0, 0.09], [1, 0]);
  const cueX = useTransform(smoothProgress, [0, 0.09], [0, -24]);
  const cueY = useTransform(smoothProgress, [0, 0.09], [0, 12]);
  const vortexClip = useTransform(
    smoothProgress,
    [0, 0.38],
    ['inset(0% 0% 0% 50%)', 'inset(0% 0% 0% 0%)']
  );

  const spanRef = useRef(0);

  useEffect(() => {
    const syncSpan = () => {
      if (!desktopMotion || !trackRef.current) {
        spanRef.current = 0;
        takeoverRef.current = 0;
        diveRef.current = 0;
        setLit(false);
        setDone(false);
        return;
      }
      const rect = trackRef.current.getBoundingClientRect();
      const span = Math.max(0, rect.height - window.innerHeight);
      spanRef.current = span;
      const realP = span > 20 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      takeoverRef.current = Math.min(1, realP / 0.38);
      diveRef.current = Math.min(1, Math.max(0, (realP - 0.38) / 0.56));
      setLit(realP >= 0.4);
      setDone(realP >= 0.96);
    };
    const raf = requestAnimationFrame(syncSpan);
    window.addEventListener('resize', syncSpan, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', syncSpan);
    };
  }, [desktopMotion]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (!desktopMotion || !trackRef.current) {
      takeoverRef.current = 0;
      diveRef.current = 0;
      return;
    }
    const span = spanRef.current;
    if (span <= 20) return;
    const clamped = window.scrollY <= 2 ? 0 : Math.min(1, Math.max(0, latest));
    const takeover = Math.min(1, clamped / 0.38);
    const dive = Math.min(1, Math.max(0, (clamped - 0.38) / 0.56));
    takeoverRef.current = takeover;
    diveRef.current = dive;

    trackRef.current.style.setProperty('--takeover', takeover.toFixed(4));
    trackRef.current.style.setProperty('--dive', dive.toFixed(4));

    const isLit = clamped >= 0.4;
    const isDone = clamped >= 0.96;
    setLit((prev) => (prev === isLit ? prev : isLit));
    setDone((prev) => (prev === isDone ? prev : isDone));
  });

  return (
    <div
      ref={trackRef}
      className="dive-track relative z-20 bg-[#f4f4f7] motion-safe:lg:h-[300svh] motion-safe:lg:-mb-[220svh] motion-safe:lg:bg-transparent"
      style={{ '--takeover': 0, '--dive': 0 } as React.CSSProperties}
    >
      <section
        data-lit={lit ? '' : undefined}
        style={desktopMotion && done ? { visibility: 'hidden' } : undefined}
        className={`relative isolate grid min-h-svh grid-cols-1 grid-rows-[auto_56vh] gap-x-[16px] overflow-x-clip text-[#111116] lg:grid-cols-12 lg:grid-rows-1 motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:h-svh motion-safe:lg:overflow-hidden ${
          desktopMotion && lit ? 'pointer-events-none bg-transparent' : 'bg-[#f4f4f7]'
        }`}
      >
        <motion.div
          style={desktopMotion ? { x: leftX, opacity: leftOpacity } : undefined}
          className={`relative z-10 flex flex-col gap-[40px] px-[16px] pt-[136px] pb-[48px] will-change-transform lg:col-span-5 lg:justify-center lg:pt-[80px] lg:pr-0 lg:pb-[80px] lg:pl-[80px] ${
            desktopMotion && lit ? 'invisible' : ''
          }`}
        >
          {leftColumn}
        </motion.div>

        {!desktopMotion ? (
          <figure className="relative overflow-hidden bg-[#111116] lg:col-span-6 lg:col-start-7">
            <TypographyVortexCanvas mode="hero" locale={locale} interactive />
          </figure>
        ) : (
          <motion.div
            style={{ clipPath: vortexClip }}
            className="absolute inset-0 z-20 will-change-[clip-path]"
          >
            <TypographyVortexCanvas
              mode="hero"
              locale={locale}
              takeoverRef={takeoverRef}
              diveRef={diveRef}
              interactive={!lit}
            />
          </motion.div>
        )}

        <motion.div
          style={desktopMotion ? { opacity: cueOpacity, x: cueX, y: cueY } : undefined}
          className={`pointer-events-auto z-10 hidden will-change-transform lg:absolute lg:bottom-[76px] lg:left-[80px] lg:block ${
            desktopMotion && lit ? 'invisible' : ''
          }`}
        >
          {scrollCue}
        </motion.div>
      </section>
    </div>
  );
}

interface FlatLedgerRow {
  kind: 'phase' | 'item';
  left: string;
  right: string;
}

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function ImpactScrollLedger({
  eyebrow,
  heading,
  subcopy,
  odometerLabel,
  receiptTitle,
  receiptFooterLeft,
  receiptFooterRight,
  ledgerRows,
}: {
  eyebrow: string;
  heading: string;
  subcopy: string;
  odometerLabel: string;
  receiptTitle: string;
  receiptFooterLeft: string;
  receiptFooterRight: string;
  ledgerRows: CareerReceiptPhase[];
}) {
  const trackRef = useRef<HTMLElement>(null);
  const desktopMotion = useDesktopMotion();

  const flatRows: FlatLedgerRow[] = [];
  for (const phase of ledgerRows) {
    flatRows.push({ kind: 'phase', left: phase.group, right: phase.metric });
    for (const [label, tag] of phase.items) {
      flatRows.push({ kind: 'item', left: label, right: tag });
    }
  }
  const totalRows = flatRows.length;
  const leadRows = 3;

  const [ledgerStep, setLedgerStep] = useState({
    activeRowIdx: leadRows,
    numericValue: 8,
    finished: false,
  });

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
    mass: 0.25,
  });

  const arrivalScale = useTransform(smoothProgress, [0, 0.34], [0.86, 1]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (!desktopMotion) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const printP = Math.min(1, Math.max(0, (clamped - 0.3) / 0.64));
    const rowFloat = leadRows + printP * Math.max(1, totalRows - leadRows);
    const nextRow = Math.min(totalRows - 1, Math.floor(rowFloat));
    const nextNum = Math.round(8 + printP * 57);
    const nextFin = printP >= 0.99;

    const mod2 = rowFloat % 2;
    const sweepPos = mod2 <= 1 ? mod2 : 2 - mod2;
    if (trackRef.current) {
      trackRef.current.style.setProperty('--sweep', sweepPos.toFixed(4));
      trackRef.current.style.setProperty('--p', printP.toFixed(3));
    }

    setLedgerStep((prev) =>
      prev.activeRowIdx === nextRow &&
      prev.numericValue === nextNum &&
      prev.finished === nextFin
        ? prev
        : { activeRowIdx: nextRow, numericValue: nextNum, finished: nextFin }
    );
  });

  const activeRowIdx = desktopMotion ? ledgerStep.activeRowIdx : totalRows;
  const numericValue = desktopMotion ? ledgerStep.numericValue : 65;
  const tensDigit = Math.floor(numericValue / 10);
  const onesDigit = numericValue % 10;
  const finished = !desktopMotion || ledgerStep.finished;

  return (
    <section
      ref={trackRef}
      id="impact"
      data-dive-arrival=""
      className="relative z-10 bg-[#f4f4f7] px-[16px] py-[72px] text-[#111116] lg:px-[80px] lg:py-[160px] motion-safe:lg:h-[420svh] motion-safe:lg:py-0"
      style={{ '--p': '0', '--sweep': '0', '--rows': totalRows } as React.CSSProperties}
    >
      <div className="mx-auto max-w-[1440px] motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:flex motion-safe:lg:min-h-svh motion-safe:lg:items-center motion-safe:lg:py-[96px]">
        <div className="grid w-full grid-cols-1 items-start gap-x-[16px] gap-y-[48px] lg:grid-cols-12">
          <motion.div
            data-dive-scale=""
            style={desktopMotion ? { scale: arrivalScale } : undefined}
            className="flex flex-col gap-[36px] will-change-transform lg:col-span-5 lg:origin-[calc(120%+11px)_50%] lg:gap-[56px]"
          >
            <div className="flex flex-col gap-[20px]">
              <p className="font-mono text-caption-10 text-[#575a6b] uppercase">{eyebrow}</p>
              <SplitLineReveal
                as="h2"
                text={heading}
                className="text-headline-10 font-medium text-balance text-[#111116]"
              />
              <p className="text-body-20 max-w-[440px] text-[#575a6b]">{subcopy}</p>
            </div>

            <div>
              <div
                className="text-display-10 -ml-[6px] flex items-baseline font-medium text-[#111116] tabular-nums lg:-ml-[10px]"
                role="img"
                aria-label={odometerLabel}
              >
                <span>~</span>
                <span
                  aria-hidden="true"
                  className="relative inline-block overflow-hidden align-baseline"
                  style={{ height: '1.08em', lineHeight: '1.08em', width: '0.64em' }}
                >
                  <span
                    className="absolute inset-x-0 top-0 flex flex-col items-center transition-transform duration-200 ease-out will-change-transform"
                    style={{ transform: `translateY(-${tensDigit * 10}%)` }}
                  >
                    {DIGITS.map((d) => (
                      <span
                        key={d}
                        className="block"
                        style={{ height: '1.08em', lineHeight: '1.08em' }}
                      >
                        {d}
                      </span>
                    ))}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="relative inline-block overflow-hidden align-baseline"
                  style={{ height: '1.08em', lineHeight: '1.08em', width: '0.64em' }}
                >
                  <span
                    className="absolute inset-x-0 top-0 flex flex-col items-center transition-transform duration-150 ease-out will-change-transform"
                    style={{ transform: `translateY(-${onesDigit * 10}%)` }}
                  >
                    {DIGITS.map((d) => (
                      <span
                        key={d}
                        className="block"
                        style={{ height: '1.08em', lineHeight: '1.08em' }}
                      >
                        {d}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="ml-[4px] font-mono text-[0.42em] text-[#575a6b]">%</span>
              </div>

              <p className="mt-[12px] font-mono text-caption-10 text-[#575a6b] uppercase">
                {odometerLabel} · 35+ PROJECTS · 8+ CLIENTS · SINCE 2020
              </p>
            </div>
          </motion.div>

          <motion.div
            data-dive-scale=""
            style={desktopMotion ? { scale: arrivalScale } : undefined}
            className="relative min-h-[430px] font-mono text-body-10 will-change-transform lg:col-span-6 lg:col-start-7 lg:origin-[-8px_50%]"
          >
            <div className="relative border border-dashed border-[#111116]/45 bg-[#f4f4f7] p-[16px] lg:p-[24px]">
              <div className="mb-[14px] flex items-center justify-between border-b border-dashed border-[#111116]/40 pb-[10px] text-caption-10 text-[#575a6b] uppercase">
                <span>{receiptTitle}</span>
                <span>JULESKUY · SPEC</span>
              </div>

              <div className="space-y-[4px]">
                {flatRows.map((row, idx) => {
                  const isActiveHead = desktopMotion && !finished && idx === activeRowIdx;
                  const isUnprinted = desktopMotion && !finished && idx > activeRowIdx;
                  if (isUnprinted) return null;

                  if (row.kind === 'phase') {
                    return (
                      <div
                        key={`p-${idx}-${row.left}`}
                        className={`relative flex items-center justify-between px-[6px] pt-[12px] pb-[4px] text-caption-10 font-semibold uppercase first:pt-[2px] ${
                          isActiveHead ? 'bg-[#111116] text-white' : 'text-[#575a6b]'
                        }`}
                      >
                        <span className="min-w-0 truncate">{row.left}</span>
                        <span className="shrink-0">{row.right}</span>
                        {isActiveHead ? (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 h-[3px] w-[28px] bg-white"
                            style={{ left: 'calc(4% + var(--sweep, 0) * 82%)' }}
                          />
                        ) : null}
                      </div>
                    );
                  }

                  return (
                    <div
                      key={`i-${idx}-${row.left}`}
                      className={`relative flex items-baseline gap-[8px] px-[6px] py-[4px] text-caption-10 ${
                        isActiveHead ? 'bg-[#111116] text-white' : 'text-[#111116]'
                      }`}
                    >
                      <span className="min-w-0">{row.left}</span>
                      <span
                        aria-hidden="true"
                        className={`min-w-[12px] flex-1 overflow-hidden border-b border-dotted ${
                          isActiveHead ? 'border-white/45' : 'border-[#111116]/35'
                        }`}
                      />
                      <span className="shrink-0 font-semibold">{row.right}</span>
                      {isActiveHead ? (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 h-[3px] w-[28px] bg-white"
                          style={{ left: 'calc(4% + var(--sweep, 0) * 82%)' }}
                        />
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {finished ? (
                <div className="mt-[16px] flex items-center justify-between border-t border-dashed border-[#111116]/40 pt-[10px] text-caption-10 text-[#575a6b] uppercase">
                  <span>{receiptFooterLeft}</span>
                  <span>{receiptFooterRight}</span>
                </div>
              ) : null}
            </div>

            <div aria-hidden="true" className="relative -mt-px h-[2px] w-full bg-[#111116]">
              {desktopMotion && !finished ? (
                <span
                  className="absolute -top-[2px] h-[7px] w-[3ch] bg-[#111116]"
                  style={{ left: 'calc(var(--sweep, 0) * 92%)' }}
                />
              ) : !desktopMotion ? (
                <span className="animate-ledger-sweep absolute -top-[2px] h-[7px] w-[3ch] bg-[#111116]" />
              ) : null}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function StaircaseRevealItem({
  children,
  className = '',
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.li
      initial={prefersReduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.58,
        delay: Math.min((index % 3) * 0.08, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.li>
  );
}

export function RepoScrollScaleStage({
  header,
  children,
}: {
  header: ReactNode;
  children: (bleed: boolean) => ReactNode;
}) {
  const trackRef = useRef<HTMLElement>(null);
  const desktopMotion = useDesktopMotion();
  const [bleed, setBleed] = useState(false);
  const [origin, setOrigin] = useState<'50% 0%' | '50% 100%'>('50% 0%');

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 30,
    mass: 0.25,
  });

  const scale = useTransform(smoothProgress, [0.06, 0.34, 0.66, 0.94], [0.92, 1, 1, 0.9]);
  const y = useTransform(smoothProgress, [0.06, 0.34, 0.66, 0.94], [24, 0, 0, -18]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (!desktopMotion) {
      setBleed(false);
      return;
    }
    const isBleed = latest >= 0.32 && latest <= 0.68;
    setBleed((prev) => (prev === isBleed ? prev : isBleed));
    const nextOrigin = latest < 0.5 ? '50% 0%' : '50% 100%';
    setOrigin((prev) => (prev === nextOrigin ? prev : nextOrigin));
  });

  useEffect(() => {
    const active = desktopMotion && bleed;
    window.dispatchEvent(new CustomEvent<boolean>('jule:repo-bleed', { detail: active }));
    return () => {
      window.dispatchEvent(new CustomEvent<boolean>('jule:repo-bleed', { detail: false }));
    };
  }, [desktopMotion, bleed]);

  return (
    <section
      ref={trackRef}
      id="the-repo"
      className="bg-[#f4f4f7] px-[12px] py-[72px] text-[#111116] motion-safe:lg:min-h-[185svh] motion-safe:lg:px-0 motion-safe:lg:pt-[80px] motion-safe:lg:pb-[80px]"
      style={{ '--repo-distance': '60svh' } as React.CSSProperties}
    >
      <div className="mx-auto max-w-[1440px] px-[12px] lg:px-[40px]">{header}</div>

      <div
        data-bleed={bleed ? '' : undefined}
        className={`w-full transition-[padding] duration-300 ${
          desktopMotion
            ? bleed
              ? 'lg:sticky lg:top-0 lg:px-0'
              : 'lg:sticky lg:top-0 lg:px-[24px]'
            : ''
        }`}
      >
        <motion.div
          style={
            desktopMotion
              ? {
                  scale,
                  y,
                  transformOrigin: origin,
                }
              : undefined
          }
          className="w-full will-change-transform"
        >
          {children(desktopMotion && bleed)}
        </motion.div>
      </div>
    </section>
  );
}

export function ShowcaseMotionCard({
  children,
  index,
}: {
  children: ReactNode;
  index: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.62,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export function FooterResurfaceStage({
  locale,
  eyebrow,
  headline,
  ctaLeft,
  ctaRight,
  aboveSurface = 'dark',
}: {
  locale: Locale;
  eyebrow: string;
  headline: string;
  ctaLeft: string;
  ctaRight: string;
  aboveSurface?: 'dark' | 'light';
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const desktopMotion = useDesktopMotion();
  const eyeProgressRef = useRef(1);
  const [hasWebgl2, setHasWebgl2] = useState(true);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const canvas = document.createElement('canvas');
      setHasWebgl2(Boolean(canvas.getContext('webgl2')));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.75', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
    mass: 0.25,
  });

  const contentOpacity = useTransform(smoothProgress, [0.58, 0.92], [0, 1]);
  const contentScale = useTransform(smoothProgress, [0.58, 0.96], [0.94, 1]);

  useEffect(() => {
    eyeProgressRef.current = desktopMotion ? Math.min(1, Math.max(0, smoothProgress.get())) : 1;
  }, [desktopMotion, smoothProgress]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    eyeProgressRef.current = desktopMotion ? Math.min(1, Math.max(0, latest)) : 1;
  });

  return (
    <div ref={trackRef} className="relative bg-[#111116] motion-safe:lg:h-[180svh]">
      <div className="pointer-events-none absolute inset-x-0 -top-px z-20">
        <SeamTransition from={aboveSurface} to="transparent" />
      </div>

      <div
        className="relative flex min-h-[64svh] items-center justify-center overflow-hidden bg-[#111116] motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:h-svh"
        style={{ '--eye': '472px' } as React.CSSProperties}
      >
        <div className="pointer-events-none absolute inset-0 z-0">
          <TypographyVortexCanvas
            mode="footer"
            locale={locale}
            eyeProgressRef={eyeProgressRef}
          />
        </div>

        {!hasWebgl2 ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 z-[1] h-[min(472px,88vw)] w-[min(472px,88vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f4f4f7]"
          />
        ) : null}

        <motion.div
          style={
            desktopMotion
              ? {
                  opacity: contentOpacity,
                  scale: contentScale,
                }
              : undefined
          }
          className="relative z-10 flex w-[min(316px,78vw)] flex-col items-center gap-[18px] px-[16px] py-[44px] text-center text-[#111116] will-change-transform lg:w-[min(376px,78vw)] lg:gap-[26px] lg:px-[20px] lg:py-[48px]"
        >
          <p className="font-mono text-caption-10 text-[#575a6b] uppercase">{eyebrow}</p>
          <h2 className="text-headline-10 font-medium text-balance">{headline}</h2>
          <SplitConnectorButton
            href={`/${locale}#connect`}
            leftText={ctaLeft}
            rightText={ctaRight}
            variant="dark"
            pulseDot
          />
        </motion.div>
      </div>
    </div>
  );
}
