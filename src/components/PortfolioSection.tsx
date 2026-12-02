'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, ExternalLink, Film, Globe, Lock, Play, Smartphone, X } from 'lucide-react';
import projectsRaw from '@/content/projects.json';
import type { Locale, Messages } from '@/lib/i18n-types';
import { safeHref } from '@/lib/request-security';
import { AmbientDarkBackdrop } from './AmbientDarkBackdrop';
import { CheckerFrame } from './CheckerFrame';
import { ShowcaseMotionCard, SplitLineReveal } from './ScrollChoreography';
import { SplitConnectorButton } from './SplitConnectorButton';

export type ProjectLinkType = 'client' | 'live' | 'app-store' | 'demo' | 'internal';

export interface ProjectRecord {
  id: string;
  name: string;
  category: string;
  categoryLabel: Record<Locale, string>;
  linkType: ProjectLinkType;
  stack: string[];
  metric: Record<Locale, string>;
  image: string | null;
  video?: string | null;
  url: string | null;
  github: string | null;
  challenge: Record<Locale, string>;
  result: Record<Locale, string>;
  description: Record<Locale, string>;
}

const PROJECTS = projectsRaw.projects as ProjectRecord[];

function getLinkBadgeMeta(linkType: ProjectLinkType, locale: Locale) {
  switch (linkType) {
    case 'client':
      return {
        label: locale === 'id' ? 'Website Resmi Klien' : 'Live Client Site',
        cta: locale === 'id' ? 'Buka Website Klien' : 'Visit Client Site',
        notice:
          locale === 'id'
            ? 'Tautan ini menuju website produksi resmi yang digunakan aktif oleh klien.'
            : 'This opens the live production website actively serving the client.',
        tone: 'border-[#34d399]/35 bg-[#34d399]/12 text-[#6ee7b7]',
        Icon: Globe,
      };
    case 'live':
      return {
        label: locale === 'id' ? 'Platform Live' : 'Live Platform',
        cta: locale === 'id' ? 'Buka Website Live' : 'Open Live Platform',
        notice:
          locale === 'id'
            ? 'Tautan ini menuju platform web produksi yang aktif berjalan di cloud.'
            : 'This opens the live production web platform actively running on edge infrastructure.',
        tone: 'border-[#34d399]/35 bg-[#34d399]/12 text-[#6ee7b7]',
        Icon: Globe,
      };
    case 'app-store':
      return {
        label: locale === 'id' ? 'Aplikasi Google Play' : 'Google Play App',
        cta: locale === 'id' ? 'Lihat di Google Play' : 'View on Google Play',
        notice:
          locale === 'id'
            ? 'Saya merancang sistem backend API & admin CMS yang melayani aplikasi resmi ini.'
            : 'I built the centralized backend API & admin CMS powering this official store release.',
        tone: 'border-[#60a5fa]/35 bg-[#60a5fa]/12 text-[#93c5fd]',
        Icon: Smartphone,
      };
    case 'demo':
      return {
        label: locale === 'id' ? 'Demo Interaktif' : 'Interactive Demo',
        cta: locale === 'id' ? 'Buka Pratinjau Demo' : 'Open Interactive Demo',
        notice:
          locale === 'id'
            ? 'Tautan demo interaktif yang dapat Anda coba langsung di browser.'
            : 'Interactive demo build you can explore directly in your browser.',
        tone: 'border-[#9285ff]/35 bg-[#121215] text-[#c4b5fd]',
        Icon: ExternalLink,
      };
    default:
      return {
        label: locale === 'id' ? 'Sistem Internal' : 'Internal System',
        cta: null,
        notice:
          locale === 'id'
            ? 'Sistem operasional internal yang tidak dibuka untuk umum. Anda dapat melihat tampilan dan alurnya lewat pratinjau di atas.'
            : 'Closed internal operations platform. Inspect the interface and workflow using the preview above.',
        tone: 'border-white/20 bg-white/8 text-[#c4c7d4]',
        Icon: Lock,
      };
  }
}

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
        if (curRow < rows) {
          raf = requestAnimationFrame(step);
        }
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
          const frame =
            r === 2 || r === rows - 3 || c === 3 || c === cols - 4 ? 0.32 : 0;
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
            const lum = (0.2126 * data[p] + 0.7152 * data[p + 1] + 0.0722 * data[p + 2]) / 255;
            grid[i] = Math.min(1, Math.pow(lum * 1.18, 0.92));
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
      className="pointer-events-none absolute inset-0 z-10 size-full transition-opacity duration-500 ease-out group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none"
    />
  );
}

/**
 * Full-frame 16:9 showcase frame displaying every screenshot uncropped edge-to-edge.
 */
function InnerParallaxFrame({
  children,
  overlay,
}: {
  children: ReactNode;
  overlay?: ReactNode;
}) {
  return (
    <div className="relative mb-[14px] aspect-video w-full overflow-hidden rounded-[4px] border border-white/12 bg-[#09090b] transition-[border-color,transform] duration-300 group-hover:-translate-y-[2px] group-hover:border-white/35 motion-reduce:group-hover:translate-y-0">
      <div className="h-full w-full">{children}</div>
      {overlay}
    </div>
  );
}

export function PortfolioSection({
  locale,
  copy,
  showLimit,
  headingAs = 'h2',
  bottomSeam = false,
  withBackdrop = true,
}: {
  locale: Locale;
  copy: Messages['showcase'];
  showLimit?: number;
  headingAs?: 'h1' | 'h2';
  bottomSeam?: boolean;
  withBackdrop?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const [category, setCategory] = useState<string>('all');
  const [hoveredProject, setHoveredProject] = useState<ProjectRecord | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const springX = useSpring(rawX, { stiffness: 520, damping: 42, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 520, damping: 42, mass: 0.45 });

  const categories = [
    { id: 'all', label: copy.allFilter },
    { id: 'landing-page', label: locale === 'id' ? 'Website & Profil' : 'Websites & Profiles' },
    { id: 'web-app', label: locale === 'id' ? 'Aplikasi & Toko Online' : 'Web Apps & Stores' },
  ];

  const filtered =
    category === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === category);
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

  return (
    <section
      id="showcase"
      className={`relative scroll-mt-[84px] px-[16px] text-white lg:px-[80px] ${
        headingAs === 'h1'
          ? 'pt-[136px] lg:pt-[160px]'
          : withBackdrop
            ? 'pt-[72px] lg:pt-[96px]'
            : 'pt-[64px] lg:pt-[80px]'
      } ${
        withBackdrop ? 'isolate overflow-x-clip' : ''
      } ${
        bottomSeam
          ? 'bg-transparent pb-[220px] lg:pb-[300px]'
          : withBackdrop
            ? 'bg-[#09090b] pb-[180px] lg:pb-[260px]'
            : 'bg-transparent pb-[180px] lg:pb-[260px]'
      }`}
    >
      {withBackdrop ? (
        <AmbientDarkBackdrop
          interactive
          centerPiece="orb"
          logoOpacity={0}
          bottomSeam={bottomSeam}
        />
      ) : null}

      <div className="mx-auto flex max-w-[1440px] flex-col gap-[80px]">
        <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end">
          <div data-ascii-quiet="" className="flex max-w-[640px] flex-col gap-[16px]">
            <p className="font-mono text-caption-10 text-[#9285ff] uppercase">{copy.eyebrow}</p>
            <SplitLineReveal
              as={headingAs}
              text={copy.heading}
              className="text-headline-10 font-medium text-balance text-white"
            />
            <p className="text-body-20 text-[#d8dae3]">{copy.subcopy}</p>
          </div>

          <div
            data-ascii-quiet=""
            className="flex flex-wrap items-center gap-[4px] self-start rounded-[4px] border border-white/14 bg-[#09090b]/90 p-[4px] lg:self-auto"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat.id)}
                  className={`relative cursor-pointer rounded-[3px] px-[12px] py-[6px] font-mono text-ui uppercase transition-colors ${
                    active
                      ? 'font-semibold text-[#09090b]'
                      : 'text-[#c4c7d4] hover:text-white'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="portfolio-cat-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[3px] bg-[#f4f4f7]"
                    />
                  ) : null}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column 16:9 Showcase Grid */}
        <div className="grid grid-cols-1 gap-x-[28px] gap-y-[44px] lg:grid-cols-2 lg:gap-y-[64px]">
          {visible.map((project, idx) => {
            const badge = getLinkBadgeMeta(project.linkType, locale);
            const BadgeIcon = badge.Icon;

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
                <InnerParallaxFrame
                  overlay={
                    <>
                      <span className="pointer-events-none absolute top-[10px] left-[10px] z-20 rounded-[3px] bg-[#09090b]/92 px-[7px] py-[2px] font-mono text-[10px] font-medium tracking-wider text-white/85">
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      {project.video ? (
                        <span className="pointer-events-none absolute right-[10px] bottom-[10px] z-20 inline-flex items-center gap-[5px] rounded-[3px] border border-white/18 bg-[#09090b]/94 px-[9px] py-[4px] font-mono text-[10px] text-white">
                          <Play
                            className="h-[10px] w-[10px] fill-current text-[#9285ff]"
                            aria-hidden="true"
                          />
                          <span>{locale === 'id' ? 'VIDEO DEMO' : 'VIDEO PREVIEW'}</span>
                        </span>
                      ) : null}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-[#09090b]/50 via-transparent to-transparent"
                      />
                    </>
                  }
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      srcSet={
                        project.image.endsWith('.webp')
                          ? `${project.image.replace(/\.webp$/, '-sm.webp')} 768w, ${project.image} 1280w`
                          : undefined
                      }
                      sizes="(max-width: 768px) 94vw, (max-width: 1280px) 46vw, 640px"
                      width={1280}
                      height={720}
                      alt={project.name}
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      className="block h-full w-full bg-[#09090b] object-contain"
                    />
                  ) : null}
                  <AsciiShowcaseOverlay
                    imageSrc={
                      project.image?.endsWith('.webp')
                        ? project.image.replace(/\.webp$/, '-sm.webp')
                        : project.image
                    }
                    seedId={project.id}
                  />
                </InnerParallaxFrame>

                <div data-ascii-quiet="" className="flex flex-col gap-[6px]">
                  <div className="flex flex-wrap items-center justify-between gap-[8px]">
                    <div className="flex items-center gap-[6px]">
                      <h3 className="font-mono text-caption-20 font-medium text-white uppercase transition-colors group-hover:text-[#c6beff]">
                        {project.name}
                      </h3>
                      <ArrowUpRight
                        className="h-[13px] w-[13px] text-white/35 transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:text-[#9285ff]"
                        aria-hidden="true"
                      />
                    </div>
                    <span
                      className={`inline-flex items-center gap-[5px] rounded-full border px-[9px] py-[2.5px] font-mono text-[10px] uppercase ${badge.tone}`}
                    >
                      <BadgeIcon className="h-[10px] w-[10px]" aria-hidden="true" />
                      <span>{badge.label}</span>
                    </span>
                  </div>
                  <p className="text-body-10 text-[#d8dae3]/88">{project.result[locale]}</p>
                </div>
              </>
            );

            return (
              <ShowcaseMotionCard key={project.id} index={idx}>
                <button
                  type="button"
                  onClick={() => {
                    setHoveredProject(null);
                    setSelectedProject(project);
                  }}
                  data-showcase-credits={project.id}
                  aria-haspopup="dialog"
                  className="group block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9285ff] focus-visible:ring-offset-4 focus-visible:ring-offset-[#09090b]"
                  {...pointerHandlers}
                >
                  {cardBody}
                </button>
              </ShowcaseMotionCard>
            );
          })}
        </div>

        {showLimit && filtered.length > showLimit ? (
          <div className="flex justify-center">
            <Link
              data-ascii-quiet=""
              href={`/${locale}/portfolio`}
              className="font-mono text-caption-20 text-[#d8dae3] uppercase underline decoration-dashed underline-offset-4 transition-colors hover:text-white"
            >
              {copy.viewAll} →
            </Link>
          </div>
        ) : !showLimit ? (
          <div className="flex justify-center">
            <Link
              data-ascii-quiet=""
              href={`/${locale}`}
              className="font-mono text-caption-20 text-[#d8dae3] uppercase underline decoration-dashed underline-offset-4 transition-colors hover:text-white"
            >
              ← {copy.backHome}
            </Link>
          </div>
        ) : null}
      </div>

      {/* Desktop Hover Spring Credits Tooltip */}
      <AnimatePresence>
        {hoveredProject ? (
          <motion.div
            key="showcase-credits-tooltip"
            data-credits-tooltip=""
            aria-hidden="true"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            style={{ x: springX, y: springY }}
            className="pointer-events-none fixed top-0 left-0 z-50 hidden w-[292px] will-change-transform lg:block"
          >
            <CheckerFrame innerClassName="bg-[#121215]/95 p-[12px] backdrop-blur-sm">
              <div className="flex items-center justify-between gap-[8px] border-b border-white/10 pb-[6px] font-mono text-[10px] text-white/45 uppercase">
                <span>{getLinkBadgeMeta(hoveredProject.linkType, locale).label}</span>
                <span className="text-[#9285ff]">
                  {hoveredProject.video
                    ? locale === 'id'
                      ? 'KLIK · VIDEO'
                      : 'CLICK · VIDEO'
                    : locale === 'id'
                      ? 'KLIK · DETAIL'
                      : 'CLICK · DETAIL'}
                </span>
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

      {/* Interactive Case Study & Looping Video Modal */}
      {typeof document !== 'undefined' && selectedProject
        ? createPortal(
            <AnimatePresence>
              <div className="fixed inset-0 z-50 flex items-center justify-center p-[12px] sm:p-[24px]">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedProject(null)}
                  className="fixed inset-0 bg-[#09090b]/85 backdrop-blur-sm"
                />

                <motion.div
                  data-lenis-prevent
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="case-study-title"
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 16 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 max-h-[92svh] w-full max-w-[920px] overflow-y-auto"
                >
                  <CheckerFrame innerClassName="bg-[#09090b] p-[18px] text-white sm:p-[28px]">
                    {(() => {
                      const meta = getLinkBadgeMeta(selectedProject.linkType, locale);
                      const MetaIcon = meta.Icon;
                      const liveHref = safeHref(selectedProject.url);
                      const ghHref = safeHref(selectedProject.github);

                      return (
                        <div className="flex flex-col gap-[20px]">
                          <div className="flex items-start justify-between gap-[16px] border-b border-white/10 pb-[16px]">
                            <div className="min-w-0 space-y-[6px]">
                              <div className="flex flex-wrap items-center gap-[8px]">
                                <span
                                  className={`inline-flex items-center gap-[5px] rounded-full border px-[10px] py-[3px] font-mono text-[11px] uppercase ${meta.tone}`}
                                >
                                  <MetaIcon className="h-[11px] w-[11px]" aria-hidden="true" />
                                  <span>{meta.label}</span>
                                </span>
                                {selectedProject.video ? (
                                  <span className="inline-flex items-center gap-[5px] rounded-full border border-white/15 bg-white/5 px-[10px] py-[3px] font-mono text-[11px] text-[#d8dae3] uppercase">
                                    <Film
                                      className="h-[11px] w-[11px] text-[#9285ff]"
                                      aria-hidden="true"
                                    />
                                    <span>{locale === 'id' ? 'Video Demo Loop' : 'Looping Demo'}</span>
                                  </span>
                                ) : null}
                              </div>
                              <h3
                                id="case-study-title"
                                className="text-headline-10 font-medium text-white"
                              >
                                {selectedProject.name}
                              </h3>
                            </div>

                            <button
                              type="button"
                              aria-label={locale === 'id' ? 'Tutup detail' : 'Close dialog'}
                              onClick={() => setSelectedProject(null)}
                              className="flex h-[36px] w-[36px] shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-white/15 bg-white/5 text-white/75 transition-colors hover:border-white/40 hover:text-white"
                            >
                              <X className="h-[16px] w-[16px]" />
                            </button>
                          </div>

                          <div className="aspect-video w-full overflow-hidden rounded-[6px] border border-white/15 bg-[#09090b]">
                            {selectedProject.video ? (
                              <video
                                key={selectedProject.video}
                                src={selectedProject.video}
                                poster={selectedProject.image || undefined}
                                autoPlay
                                loop
                                muted
                                playsInline
                                controls
                                className="block h-full w-full object-contain"
                              />
                            ) : selectedProject.image ? (
                              <img
                                src={selectedProject.image}
                                alt={selectedProject.name}
                                className="block h-full w-full object-contain"
                              />
                            ) : null}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-[10px] rounded-[6px] border border-dashed border-white/20 bg-white/[0.03] px-[14px] py-[10px] font-mono text-ui text-[#d8dae3]">
                            <span>{meta.notice}</span>
                            {liveHref ? (
                              <span className="text-[#9285ff]">
                                {liveHref.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                              </span>
                            ) : null}
                          </div>

                          <div className="grid gap-[16px] md:grid-cols-2">
                            <div className="rounded-[8px] border border-white/10 bg-white/[0.02] p-[16px]">
                              <p className="mb-[6px] font-mono text-[11px] text-[#9285ff] uppercase">
                                {locale === 'id' ? '01 · Tantangan & Kebutuhan' : '01 · Project Need'}
                              </p>
                              <p className="text-body-10 leading-relaxed text-[#d8dae3]">
                                {selectedProject.challenge[locale]}
                              </p>
                            </div>
                            <div className="rounded-[8px] border border-white/10 bg-white/[0.02] p-[16px]">
                              <p className="mb-[6px] font-mono text-[11px] text-[#9285ff] uppercase">
                                {locale === 'id' ? '02 · Solusi & Hasil' : '02 · Solution & Impact'}
                              </p>
                              <p className="text-body-10 leading-relaxed text-[#d8dae3]">
                                {selectedProject.description[locale]}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-col justify-between gap-[16px] border-t border-white/10 pt-[16px] sm:flex-row sm:items-center">
                            <div className="flex flex-wrap gap-[6px]">
                              {selectedProject.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-[4px] border border-white/10 bg-white/5 px-[8px] py-[4px] font-mono text-[11px] text-[#d8dae3]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-[10px]">
                              {ghHref ? (
                                <a
                                  href={ghHref}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex h-[40px] items-center gap-[6px] rounded-[6px] border border-white/20 px-[14px] font-mono text-caption-10 text-[#d8dae3] uppercase transition-colors hover:border-white hover:text-white"
                                >
                                  <span>GitHub</span>
                                  <ArrowUpRight className="h-[13px] w-[13px]" aria-hidden="true" />
                                </a>
                              ) : null}

                              {liveHref && meta.cta ? (
                                <a
                                  href={liveHref}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex h-[40px] items-center gap-[6px] rounded-[6px] border border-white/25 bg-white/10 px-[16px] font-mono text-caption-10 text-white uppercase transition-colors hover:bg-white hover:text-[#09090b]"
                                >
                                  <span>{meta.cta}</span>
                                  <ArrowUpRight className="h-[13px] w-[13px]" aria-hidden="true" />
                                </a>
                              ) : null}

                              <SplitConnectorButton
                                href={`/${locale}#connect`}
                                onClick={() => setSelectedProject(null)}
                                leftText={locale === 'id' ? 'Hubungi' : 'Contact'}
                                rightText={locale === 'id' ? 'Saya' : 'Me'}
                                variant="light"
                                pulseDot
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </CheckerFrame>
                </motion.div>
              </div>
            </AnimatePresence>,
            document.body
          )
        : null}
    </section>
  );
}
