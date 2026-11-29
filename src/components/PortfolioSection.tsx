'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import projectsRaw from '@/content/projects.json';
import type { Locale, Messages } from '@/lib/i18n-types';
import { safeHref } from '@/lib/request-security';
import { AmbientDarkBackdrop } from './AmbientDarkBackdrop';
import { CheckerFrame } from './CheckerFrame';
import { ShowcaseMotionCard, SplitLineReveal } from './ScrollChoreography';

export interface ProjectRecord {
  id: string;
  name: string;
  category: string;
  categoryLabel: Record<Locale, string>;
  stack: string[];
  metric: Record<Locale, string>;
  image: string | null;
  url: string | null;
  github: string | null;
  challenge: Record<Locale, string>;
  result: Record<Locale, string>;
  description: Record<Locale, string>;
}

const PROJECTS = projectsRaw.projects as ProjectRecord[];

const OUTCOME_SLIDES = [
  {
    project: 'SpendSense',
    role: { en: 'Next.js · Firebase · AI Budget Advisor', id: 'Next.js · Firebase · Penasihat Budget AI' },
    metric: '1,200+ MAU · 90+ PageSpeed',
    initials: 'SS',
    quote: {
      en: 'Replaced manual spreadsheet budgeting with real-time Firebase sync (<500ms) and AI budget guidance — scaling cleanly past 1,200 monthly active users.',
      id: 'Menggantikan pelacakan spreadsheet manual dengan sinkronisasi Firebase real-time (<500ms) dan saran budget AI — melayani lebih dari 1.200 pengguna aktif bulanan.',
    },
  },
  {
    project: 'Apotikita',
    role: { en: 'Laravel · MySQL · Pharmacy Operations', id: 'Laravel · MySQL · Operasional Apotek' },
    metric: '65% Load-Time Win · 3.2s → 1.1s',
    initials: 'AP',
    quote: {
      en: 'Targeted query profiling, composite MySQL indexes, and eager loading cut pharmacy dashboard wait times from 3.2 seconds to 1.1 seconds without a risky rewrite.',
      id: 'Profiling query terarah, indeks komposit MySQL, dan eager loading memangkas waktu muat dashboard apotek dari 3,2 detik menjadi 1,1 detik tanpa rewrite berisiko.',
    },
  },
  {
    project: 'Rensa ID',
    role: { en: 'Laravel · Vue (Vuex) · REST API & CMS', id: 'Laravel · Vue (Vuex) · REST API & CMS' },
    metric: '12–15 REST APIs · 100% Uptime',
    initials: 'RN',
    quote: {
      en: 'Delivered an 8-module catalog CMS and 12–15 REST endpoints supporting web and mobile apps alongside a 1,500+ visitors/month landing page at 100% production uptime.',
      id: 'Menghadirkan CMS katalog 8 modul dan 12–15 endpoint REST untuk aplikasi web dan mobile bersama landing page 1.500+ pengunjung/bulan dengan 100% uptime produksi.',
    },
  },
];

const ASCII_RAMP = ' .:-=+*#%@';

function seedHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function AsciiShowcaseOverlay({
  imageSrc,
  seedId,
}: {
  imageSrc: string | null;
  seedId: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cancelled = false;
    let raf = 0;
    const cols = 54;
    const rows = 30;

    const renderLumGrid = (grid: Float32Array) => {
      if (cancelled) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      canvas.width = w;
      canvas.height = h;

      const cellW = w / cols;
      const cellH = h / rows;

      ctx.fillStyle = '#181818';
      ctx.fillRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `500 ${Math.max(8, Math.round(cellH * 0.92))}px ui-monospace, SFMono-Regular, Menlo, monospace`;

      const drawRow = (r: number) => {
        const cy = (r + 0.5) * cellH;
        for (let c = 0; c < cols; c++) {
          const lum = grid[r * cols + c] ?? 0;
          const idx = Math.min(
            ASCII_RAMP.length - 1,
            Math.max(0, Math.round(lum * (ASCII_RAMP.length - 1)))
          );
          const ch = ASCII_RAMP[idx];
          if (!ch || ch === ' ') continue;
          const alpha = 0.14 + Math.pow(lum, 0.85) * 0.78;
          ctx.fillStyle = `rgba(241, 238, 231, ${alpha.toFixed(3)})`;
          ctx.fillText(ch, (c + 0.5) * cellW, cy);
        }
      };

      if (reduced) {
        for (let r = 0; r < rows; r++) drawRow(r);
        return;
      }

      let curRow = 0;
      const step = () => {
        if (cancelled) return;
        for (let k = 0; k < 3 && curRow < rows; k++, curRow++) {
          drawRow(curRow);
        }
        if (curRow < rows) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const buildSyntheticGrid = () => {
      const seed = seedHash(seedId);
      const phaseA = (seed % 100) * 0.0628;
      const phaseB = ((seed >> 4) % 100) * 0.0628;
      const grid = new Float32Array(cols * rows);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = c / cols;
          const ny = r / rows;
          const wave =
            Math.sin(nx * 9 + phaseA) * 0.34 +
            Math.cos(ny * 7 - phaseB) * 0.32 +
            Math.sin((nx + ny) * 11 + phaseA * 0.5) * 0.2;
          const frame = r === 2 || r === rows - 3 || c === 3 || c === cols - 4 ? 0.32 : 0;
          const badge = r > rows - 10 && r < rows - 5 && c > 5 && c < 30 ? 0.25 : 0;
          grid[r * cols + c] = Math.min(1, Math.max(0.06, 0.38 + wave * 0.42 + frame + badge));
        }
      }
      renderLumGrid(grid);
    };

    if (imageSrc) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (cancelled) return;
        try {
          const off = document.createElement('canvas');
          off.width = cols;
          off.height = rows;
          const octx = off.getContext('2d');
          if (!octx) {
            buildSyntheticGrid();
            return;
          }
          octx.drawImage(img, 0, 0, cols, rows);
          const data = octx.getImageData(0, 0, cols, rows).data;
          const grid = new Float32Array(cols * rows);
          for (let i = 0; i < cols * rows; i++) {
            const p = i * 4;
            grid[i] = (0.2126 * (data[p] ?? 0) + 0.7152 * (data[p + 1] ?? 0) + 0.0722 * (data[p + 2] ?? 0)) / 255;
          }
          renderLumGrid(grid);
        } catch {
          buildSyntheticGrid();
        }
      };
      img.onerror = buildSyntheticGrid;
      img.src = imageSrc;
    } else {
      buildSyntheticGrid();
    }

    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
    };
  }, [imageSrc, seedId]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 size-full transition-opacity duration-500 ease-out group-hover:opacity-0 group-focus-within:opacity-0 motion-reduce:transition-none"
    />
  );
}

function InnerParallaxFrame({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div
      ref={frameRef}
      className="relative mb-[12px] aspect-video w-full overflow-hidden rounded-[4px] border border-white/10 bg-[#181818]"
    >
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className="h-full w-full scale-[1.09] will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function PortfolioSection({
  locale,
  copy,
  showLimit,
  headingAs = 'h2',
}: {
  locale: Locale;
  copy: Messages['showcase'];
  showLimit?: number;
  headingAs?: 'h1' | 'h2';
}) {
  const prefersReduced = useReducedMotion();
  const [category, setCategory] = useState<string>('all');
  const [slide, setSlide] = useState(0);
  const [hoveredProject, setHoveredProject] = useState<ProjectRecord | null>(null);
  const [isDraggingCarousel, setIsDraggingCarousel] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);
  const rubberRef = useRef(0);
  const [rubberOffset, setRubberOffset] = useState(0);
  const dragStateRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startScrollLeft: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    moved: false,
    startSlide: 0,
  });
  const glideRafRef = useRef(0);
  const settleTimerRef = useRef(0);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const springX = useSpring(rawX, { stiffness: 520, damping: 42, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 520, damping: 42, mass: 0.45 });

  const categories = [
    { id: 'all', label: copy.allFilter },
    { id: 'web-app', label: 'Web Apps' },
    { id: 'landing-page', label: 'Landing Pages' },
    { id: 'bot', label: 'Bots' },
    { id: 'game', label: 'Games' },
  ];

  const filtered = category === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === category);
  const visible = showLimit ? filtered.slice(0, showLimit) : filtered;

  function getSlideCenterScrollLeft(track: HTMLDivElement, idx: number): number {
    const nodes = track.querySelectorAll<HTMLElement>('[data-blossom-slide]');
    const node = nodes[idx];
    if (!node) return 0;
    const trackRect = track.getBoundingClientRect();
    const nodeRect = node.getBoundingClientRect();
    const nodeLeftInTrack = nodeRect.left - trackRect.left + track.scrollLeft;
    const raw = nodeLeftInTrack - (track.clientWidth - nodeRect.width) / 2;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    return Math.min(maxScroll, Math.max(0, raw));
  }

  function animateCarouselTo(targetIdx: number) {
    const clamped = Math.max(0, Math.min(OUTCOME_SLIDES.length - 1, targetIdx));
    const track = carouselRef.current;
    setSlide(clamped);
    if (rubberRef.current !== 0) {
      rubberRef.current = 0;
      setRubberOffset(0);
    }
    if (!track) return;

    if (glideRafRef.current) {
      cancelAnimationFrame(glideRafRef.current);
      glideRafRef.current = 0;
    }

    const targetLeft = getSlideCenterScrollLeft(track, clamped);
    if (prefersReduced) {
      track.scrollLeft = targetLeft;
      return;
    }

    const startLeft = track.scrollLeft;
    const distance = targetLeft - startLeft;
    if (Math.abs(distance) < 0.5) {
      track.scrollLeft = targetLeft;
      return;
    }

    const duration = Math.min(520, Math.max(260, 260 + Math.abs(distance) * 0.25));
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      track.scrollLeft = startLeft + distance * eased;
      if (t < 1) glideRafRef.current = requestAnimationFrame(step);
      else glideRafRef.current = 0;
    };
    glideRafRef.current = requestAnimationFrame(step);
  }

  useEffect(() => {
    const track = carouselRef.current;
    if (!track) return;
    let raf = 0;

    const findNearestIndex = () => {
      const nodes = track.querySelectorAll<HTMLElement>('[data-blossom-slide]');
      if (!nodes.length) return 0;
      const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
      let bestIdx = 0;
      let bestDist = Infinity;
      nodes.forEach((node, idx) => {
        const r = node.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - trackCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      return bestIdx;
    };

    const onScroll = () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          const bestIdx = findNearestIndex();
          setSlide((prev) => (prev === bestIdx ? prev : bestIdx));
        });
      }
      if (dragStateRef.current.active || glideRafRef.current) return;
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = window.setTimeout(() => {
        if (!dragStateRef.current.active && !glideRafRef.current) {
          animateCarouselTo(findNearestIndex());
        }
      }, 150);
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
      if (glideRafRef.current) cancelAnimationFrame(glideRafRef.current);
      window.clearTimeout(settleTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced]);

  function updateTooltipCoords(clientX: number, clientY: number, snap = false) {
    const maxX = Math.max(16, window.innerWidth - 312);
    const maxY = Math.max(16, window.innerHeight - 168);
    const tx = Math.min(maxX, clientX + 20);
    const ty = Math.min(maxY, clientY + 20);
    rawX.set(tx);
    rawY.set(ty);
    if (snap) {
      springX.jump(tx);
      springY.jump(ty);
    }
  }

  return (
    <section
      id="showcase"
      className="relative isolate overflow-x-clip bg-[#111116] px-[16px] pt-[180px] pb-[180px] text-white lg:px-[80px] lg:pt-[260px] lg:pb-[260px]"
    >
      <AmbientDarkBackdrop />

      <div className="mx-auto flex max-w-[1440px] flex-col gap-[80px]">
        <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end">
          <div className="flex max-w-[640px] flex-col gap-[16px]">
            <p className="font-mono text-caption-10 text-white/60 uppercase">{copy.eyebrow}</p>
            <SplitLineReveal
              as={headingAs}
              text={copy.heading}
              className="text-headline-10 font-medium text-balance"
            />
            <p className="text-body-20 text-[#d8dae3]">{copy.subcopy}</p>
          </div>

          <div className="flex flex-wrap gap-[6px]" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat.id)}
                  className={`relative cursor-pointer overflow-hidden rounded-[5px] border px-[12px] py-[6px] font-mono text-ui uppercase transition-colors ${
                    active
                      ? 'border-[#f4f4f7] font-semibold text-[#111116]'
                      : 'border-white/20 bg-transparent text-[#d8dae3] hover:border-white/55 hover:text-white'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="portfolio-cat-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#f4f4f7]"
                    />
                  ) : null}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-[24px] gap-y-[40px] lg:grid-cols-2 lg:gap-y-[64px]">
          {visible.map((project, idx) => {
            const liveUrl = safeHref(project.url);
            const repoUrl = safeHref(project.github);
            const targetHref = liveUrl || repoUrl;

            const pointerHandlers = {
              onPointerEnter: (e: React.PointerEvent) => {
                if (e.pointerType !== 'mouse') return;
                updateTooltipCoords(e.clientX, e.clientY, !hoveredProject);
                setHoveredProject(project);
              },
              onPointerMove: (e: React.PointerEvent) => {
                if (e.pointerType !== 'mouse') return;
                updateTooltipCoords(e.clientX, e.clientY);
              },
              onPointerLeave: () => {
                setHoveredProject((cur) => (cur?.id === project.id ? null : cur));
              },
            };

            const cardBody = (
              <>
                <InnerParallaxFrame>
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.name}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  ) : (
                    <div
                      className="relative flex h-full w-full flex-col justify-between bg-[#1a1a22] p-[24px] font-mono transition-colors duration-300 group-hover:bg-[#111116]"
                      style={{
                        backgroundImage: 'radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)',
                        backgroundSize: '14px 14px',
                      }}
                    >
                      <div className="flex items-center justify-between text-ui text-white/60 uppercase">
                        <span>
                          {String(idx + 1).padStart(3, '0')} / {project.categoryLabel[locale]}
                        </span>
                        <span>{project.stack.slice(0, 2).join(' · ')}</span>
                      </div>
                      <div>
                        <p className="text-headline-10 font-medium tracking-tight text-white">
                          {project.name}
                        </p>
                        <p className="mt-[6px] font-mono text-caption-10 text-[#a5b4fc]">
                          {project.metric[locale]}
                        </p>
                      </div>
                    </div>
                  )}
                  <AsciiShowcaseOverlay imageSrc={project.image} seedId={project.id} />
                </InnerParallaxFrame>

                <div className="flex flex-wrap items-baseline justify-between gap-[8px]">
                  <h3 className="font-mono text-caption-20 text-white uppercase">{project.name}</h3>
                  <span className="font-mono text-caption-10 text-white/60 uppercase">
                    {project.metric[locale]}
                  </span>
                </div>
                <p className="mt-[6px] text-body-10 text-[#d8dae3]/75">{project.result[locale]}</p>
                <div className="mt-[10px] flex flex-wrap gap-[14px] font-mono text-ui uppercase">
                  {liveUrl ? (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#9285ff] underline decoration-dashed underline-offset-4 hover:text-white"
                    >
                      Live Demo ↗
                    </a>
                  ) : null}
                  {repoUrl ? (
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white/60 underline decoration-dashed underline-offset-4 hover:text-white"
                    >
                      GitHub ↗
                    </a>
                  ) : null}
                  {!targetHref ? (
                    <span className="text-white/60">
                      {locale === 'id' ? 'Sistem Privat Produksi' : 'Private Production System'}
                    </span>
                  ) : null}
                </div>
              </>
            );

            return (
              <ShowcaseMotionCard key={project.id} index={idx}>
                <article
                  data-showcase-credits={project.id}
                  className="group block"
                  {...pointerHandlers}
                >
                  {cardBody}
                </article>
              </ShowcaseMotionCard>
            );
          })}
        </div>

        {showLimit && filtered.length > showLimit ? (
          <div className="flex justify-center">
            <Link
              href={`/${locale}/portfolio`}
              className="font-mono text-caption-20 text-[#d8dae3] uppercase underline decoration-dashed underline-offset-4 transition-colors hover:text-white"
            >
              {copy.viewAll} ({PROJECTS.length}) →
            </Link>
          </div>
        ) : !showLimit ? (
          <div className="flex justify-center">
            <Link
              href={`/${locale}`}
              className="font-mono text-caption-20 text-[#d8dae3] uppercase underline decoration-dashed underline-offset-4 transition-colors hover:text-white"
            >
              ← {copy.backHome}
            </Link>
          </div>
        ) : null}

        <div
          className="mx-auto w-full max-w-[1120px] pt-[32px]"
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              animateCarouselTo(slide - 1);
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              animateCarouselTo(slide + 1);
            }
          }}
        >
          <p className="mb-[16px] text-center font-mono text-caption-10 text-white/60 uppercase">
            {copy.outcomesTitle}
          </p>

          <div
            ref={carouselRef}
            role="region"
            aria-roledescription="carousel"
            aria-label={copy.outcomesTitle}
            tabIndex={0}
            onDragStart={(e) => e.preventDefault()}
            onPointerDown={(e) => {
              if (e.pointerType !== 'mouse' || e.button !== 0 || !carouselRef.current) return;
              if (glideRafRef.current) {
                cancelAnimationFrame(glideRafRef.current);
                glideRafRef.current = 0;
              }
              window.clearTimeout(settleTimerRef.current);
              e.currentTarget.setPointerCapture(e.pointerId);
              dragStateRef.current = {
                active: true,
                pointerId: e.pointerId,
                startX: e.clientX,
                startScrollLeft: carouselRef.current.scrollLeft,
                lastX: e.clientX,
                lastTime: performance.now(),
                velocity: 0,
                moved: false,
                startSlide: slide,
              };
              setIsDraggingCarousel(true);
            }}
            onPointerMove={(e) => {
              const d = dragStateRef.current;
              const track = carouselRef.current;
              if (!d.active || !track) return;
              const now = performance.now();
              const dt = Math.max(1, now - d.lastTime);
              d.velocity = d.velocity * 0.55 + ((e.clientX - d.lastX) / dt) * 0.45;
              d.lastX = e.clientX;
              d.lastTime = now;
              const dx = e.clientX - d.startX;
              if (Math.abs(dx) > 4) d.moved = true;

              const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
              const rawTarget = d.startScrollLeft - dx;
              if (rawTarget < 0) {
                track.scrollLeft = 0;
                const nextRubber = Math.min(54, Math.sqrt(-rawTarget) * 4.2);
                rubberRef.current = nextRubber;
                setRubberOffset(nextRubber);
              } else if (rawTarget > maxScroll) {
                track.scrollLeft = maxScroll;
                const nextRubber = -Math.min(54, Math.sqrt(rawTarget - maxScroll) * 4.2);
                rubberRef.current = nextRubber;
                setRubberOffset(nextRubber);
              } else {
                track.scrollLeft = rawTarget;
                if (rubberRef.current !== 0) {
                  rubberRef.current = 0;
                  setRubberOffset(0);
                }
              }
            }}
            onPointerUp={(e) => {
              const d = dragStateRef.current;
              const track = carouselRef.current;
              if (!d.active || !track) return;
              d.active = false;
              setIsDraggingCarousel(false);
              if (e.currentTarget.hasPointerCapture(d.pointerId)) {
                e.currentTarget.releasePointerCapture(d.pointerId);
              }
              const totalDx = e.clientX - d.startX;
              const firstSlide = track.querySelector<HTMLElement>('[data-blossom-slide]');
              const cardSpan = firstSlide ? firstSlide.offsetWidth : track.clientWidth * 0.8;
              const projected = track.scrollLeft - d.velocity * 220;
              let targetIdx = d.startSlide;
              let bestDist = Infinity;
              OUTCOME_SLIDES.forEach((_, idx) => {
                const dist = Math.abs(getSlideCenterScrollLeft(track, idx) - projected);
                if (dist < bestDist) {
                  bestDist = dist;
                  targetIdx = idx;
                }
              });
              if (targetIdx === d.startSlide) {
                if (d.velocity < -0.25 || totalDx < -cardSpan * 0.14) {
                  targetIdx = Math.min(OUTCOME_SLIDES.length - 1, d.startSlide + 1);
                } else if (d.velocity > 0.25 || totalDx > cardSpan * 0.14) {
                  targetIdx = Math.max(0, d.startSlide - 1);
                }
              }
              animateCarouselTo(targetIdx);
            }}
            onPointerCancel={(e) => {
              const d = dragStateRef.current;
              if (!d.active) return;
              d.active = false;
              setIsDraggingCarousel(false);
              if (e.currentTarget.hasPointerCapture(d.pointerId)) {
                e.currentTarget.releasePointerCapture(d.pointerId);
              }
              animateCarouselTo(slide);
            }}
            className={`no-scrollbar relative flex touch-pan-y gap-[16px] overflow-x-auto rounded-[8px] py-[8px] outline-none select-none before:w-[4%] before:shrink-0 after:w-[4%] after:shrink-0 focus-visible:outline-1 focus-visible:outline-white/25 lg:gap-[24px] lg:before:w-[9%] lg:after:w-[9%] ${
              isDraggingCarousel ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {OUTCOME_SLIDES.map((item, idx) => (
              <div
                key={item.project}
                data-blossom-slide=""
                aria-hidden={idx !== slide}
                onClick={() => {
                  if (!dragStateRef.current.moved && idx !== slide) animateCarouselTo(idx);
                }}
                style={{
                  transform:
                    rubberOffset !== 0
                      ? `translate3d(${rubberOffset}px, 0, 0) scale(${idx === slide ? 1 : 0.975})`
                      : `scale(${idx === slide ? 1 : 0.975})`,
                  transition: isDraggingCarousel
                    ? 'opacity 240ms ease-out'
                    : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease-out',
                }}
                className={`w-[92%] shrink-0 will-change-transform lg:w-[82%] ${
                  idx === slide ? 'opacity-100' : 'opacity-45 hover:opacity-70'
                }`}
              >
                <CheckerFrame innerClassName="flex min-h-[300px] flex-col justify-between gap-[24px] p-[24px] lg:min-h-[400px] lg:gap-[48px] lg:p-[48px]">
                  <blockquote>
                    <p className="text-body-30 lg:text-headline-10 font-normal text-white">
                      “{item.quote[locale]}”
                    </p>
                  </blockquote>
                  <div className="flex items-center gap-[16px]">
                    <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-caption-20 font-semibold text-[#f4f4f7] ring-1 ring-white/15">
                      {item.initials}
                    </div>
                    <div className="min-w-0 flex-1 font-mono text-caption-10 uppercase">
                      <p className="truncate text-white">
                        {item.project} — {item.metric}
                      </p>
                      <p className="truncate text-[#c4c7d4]/65">{item.role[locale]}</p>
                    </div>
                  </div>
                </CheckerFrame>
              </div>
            ))}
          </div>

          <div className="mt-[36px] flex items-center justify-center gap-[16px] lg:mt-[48px]">
            <button
              type="button"
              aria-label="Previous slide"
              disabled={slide === 0}
              onClick={() => animateCarouselTo(slide - 1)}
              className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center font-mono text-body-20 leading-none text-white/50 transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
            >
              [&lt;]
            </button>
            <p className="min-w-[56px] text-center font-mono text-caption-10 text-[#d8dae3] tabular-nums">
              <span className="text-white">{String(slide + 1).padStart(2, '0')}</span>
              <span className="px-[4px] text-white/30">/</span>
              {String(OUTCOME_SLIDES.length).padStart(2, '0')}
            </p>
            <button
              type="button"
              aria-label="Next slide"
              disabled={slide === OUTCOME_SLIDES.length - 1}
              onClick={() => animateCarouselTo(slide + 1)}
              className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center font-mono text-body-20 leading-none text-white/50 transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
            >
              [&gt;]
            </button>
          </div>
          <p aria-live="polite" className="sr-only">
            Slide {slide + 1} of {OUTCOME_SLIDES.length}
          </p>
        </div>
      </div>

      <AnimatePresence>
        {hoveredProject ? (
          <motion.div
            key="showcase-credits-tooltip"
            aria-hidden="true"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            style={{ x: springX, y: springY }}
            className="pointer-events-none fixed top-0 left-0 z-50 hidden w-[292px] will-change-transform lg:block"
          >
            <CheckerFrame innerClassName="bg-[#1a1a22]/95 p-[12px] backdrop-blur-sm">
              <div className="flex items-center justify-between gap-[8px] border-b border-white/10 pb-[6px] font-mono text-[10px] text-white/60 uppercase">
                <span>{hoveredProject.categoryLabel[locale]}</span>
                <span className="text-[#9285ff]">{hoveredProject.metric[locale]}</span>
              </div>
              <p className="mt-[8px] font-mono text-caption-10 font-semibold text-white uppercase">
                {hoveredProject.name}
              </p>
              <div className="mt-[6px] flex flex-wrap gap-[4px]">
                {hoveredProject.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[2px] bg-white/10 px-[5px] py-[2px] font-mono text-[10px] text-[#d8dae3] uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="mt-[8px] line-clamp-2 font-mono text-[11px] leading-snug text-white/65">
                {hoveredProject.challenge[locale]}
              </p>
            </CheckerFrame>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
