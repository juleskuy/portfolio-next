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
  const [hoveredProject, setHoveredProject] = useState<ProjectRecord | null>(null);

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

  const CardHeading = headingAs === 'h1' ? 'h2' : 'h3';

  return (
    <section
      id="showcase"
      className={`relative isolate scroll-mt-[84px] overflow-x-clip bg-[#111116] px-[16px] text-white lg:px-[80px] ${
        headingAs === 'h1'
          ? 'pt-[136px] pb-[180px] lg:pt-[160px] lg:pb-[260px]'
          : 'pt-[72px] pb-[180px] lg:pt-[96px] lg:pb-[260px]'
      }`}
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
                  <CardHeading className="font-mono text-caption-20 text-white uppercase">
                    {project.name}
                  </CardHeading>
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
