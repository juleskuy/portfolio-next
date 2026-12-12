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
const SHOWCASE_ASCII_EPOCH = typeof performance !== 'undefined' ? performance.now() : 0;

interface ShowcaseRampAtlas {
  canvas: HTMLCanvasElement;
  cellW: number;
  cellH: number;
  dpr: number;
}

let cachedShowcaseAtlas: ShowcaseRampAtlas | null = null;

function getShowcaseRampAtlas(): ShowcaseRampAtlas {
  if (cachedShowcaseAtlas) return cachedShowcaseAtlas;
  const cellW = 14;
  const cellH = 18;
  const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
  const atlas = document.createElement('canvas');
  atlas.width = Math.max(1, Math.ceil(ASCII_RAMP.length * cellW * dpr));
  atlas.height = Math.max(1, Math.ceil(cellH * 2 * dpr));
  const actx = atlas.getContext('2d');
  if (actx) {
    actx.setTransform(dpr, 0, 0, dpr, 0, 0);
    actx.font = '500 13.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    actx.textAlign = 'center';
    actx.textBaseline = 'middle';
    const yOff = cellH * 0.54;
    actx.fillStyle = '#f1eee7';
    for (let i = 0; i < ASCII_RAMP.length; i++) {
      actx.fillText(ASCII_RAMP[i] ?? ' ', i * cellW + cellW * 0.5, yOff);
    }
    actx.fillStyle = '#9285ff';
    for (let i = 0; i < ASCII_RAMP.length; i++) {
      actx.fillText(ASCII_RAMP[i] ?? ' ', i * cellW + cellW * 0.5, cellH + yOff);
    }
  }
  cachedShowcaseAtlas = { canvas: atlas, cellW, cellH, dpr };
  return cachedShowcaseAtlas;
}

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

    const baseCanvas = document.createElement('canvas');
    const baseCtx = baseCanvas.getContext('2d');
    if (!baseCtx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const atlas = getShowcaseRampAtlas();
    const seed = seedHash(seedId);
    const cols = 54;
    const rows = 30;
    const shimmerCols = [
      (seed % 11) + 4,
      ((seed >> 3) % 13) + 18,
      ((seed >> 7) % 13) + 33,
      ((seed >> 11) % 7) + 46,
    ];
    const FRAME_MS = 125;

    let cancelled = false;
    let visible = false;
    let revealed = false;
    let started = false;
    let raf = 0;
    let lastPulseMs = -1000;
    let measuredW = 0;
    let measuredH = 0;
    let cachedGrid: Float32Array | null = null;
    let paintedW = 0;
    let paintedH = 0;

    const releaseBase = () => {
      paintedW = 0;
      paintedH = 0;
      baseCanvas.width = 1;
      baseCanvas.height = 1;
    };

    const drawShimmerFrame = (now: number) => {
      raf = 0;
      if (cancelled || !visible || reduced || !revealed || !cachedGrid || paintedW < 2 || paintedH < 2) {
        return;
      }
      if (now - lastPulseMs < FRAME_MS) {
        raf = requestAnimationFrame(drawShimmerFrame);
        return;
      }
      lastPulseMs = now;

      const w = paintedW;
      const h = paintedH;
      const cellW = w / cols;
      const cellH = h / rows;
      const elapsedSec = (now - SHOWCASE_ASCII_EPOCH) * 0.001;
      const sw = atlas.cellW * atlas.dpr;
      const sh = atlas.cellH * atlas.dpr;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.drawImage(baseCanvas, 0, 0, w, h);

      // Subtle terminal character twinkle on ~24 high-luminance silhouette cells
      const twinkleTick = Math.floor(elapsedSec * 4.0) % 256;
      for (let i = 0; i < 24; i++) {
        const cellSlot = Math.floor(
          Math.abs(Math.sin(seed * 0.13 + i * 7.19 + twinkleTick * 1.37) * 43758.5453) % (cols * rows)
        );
        const lum = cachedGrid[cellSlot] ?? 0;
        if (lum < 0.25) continue;
        const r = Math.floor(cellSlot / cols);
        const c = cellSlot % cols;
        const idx = Math.min(
          ASCII_RAMP.length - 1,
          Math.max(1, Math.round(lum * (ASCII_RAMP.length - 1)) + ((i % 2 === 0 ? 1 : -1)))
        );
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#181818';
        ctx.fillRect(c * cellW, r * cellH, cellW + 0.5, cellH + 0.5);
        ctx.globalAlpha = 0.22 + Math.pow(lum, 0.85) * 0.72;
        ctx.drawImage(atlas.canvas, idx * sw, 0, sw, sh, c * cellW, r * cellH, cellW, cellH);
      }

      // 4 sparse vertical Matrix accent drops preserving silhouette contrast
      for (let k = 0; k < shimmerCols.length; k++) {
        const col = shimmerCols[k] % cols;
        const speed = 4.2 + ((seed + k * 19) % 5) * 0.65;
        const head = ((elapsedSec * speed + k * 9.5 + (seed % 17)) % (rows + 8));
        for (let tail = 0; tail < 7; tail++) {
          const r = Math.floor(head) - tail;
          if (r < 0 || r >= rows) continue;
          const lum = cachedGrid[r * cols + col] ?? 0;
          const idx = Math.min(
            ASCII_RAMP.length - 1,
            Math.max(1, Math.round(lum * (ASCII_RAMP.length - 1)) + (tail === 0 ? 1 : 0))
          );
          const isHead = tail === 0;
          const fade = 1 - tail / 7;
          ctx.globalAlpha = 1;
          ctx.fillStyle = '#181818';
          ctx.fillRect(col * cellW, r * cellH, cellW + 0.5, cellH + 0.5);
          ctx.globalAlpha = isHead ? 0.92 : Math.max(0.28, (0.35 + lum * 0.55) * fade);
          ctx.drawImage(
            atlas.canvas,
            idx * sw,
            (isHead ? 0 : 1) * sh,
            sw,
            sh,
            col * cellW,
            r * cellH,
            cellW,
            cellH
          );
        }
      }
      ctx.globalAlpha = 1;

      if (visible && !cancelled) {
        raf = requestAnimationFrame(drawShimmerFrame);
      }
    };

    const startShimmer = () => {
      if (reduced || !visible || !revealed || raf) return;
      raf = requestAnimationFrame(drawShimmerFrame);
    };

    const paintGrid = (grid: Float32Array, animateReveal: boolean) => {
      if (cancelled) return;
      const rect = canvas.getBoundingClientRect();
      const baseW = measuredW > 1 ? measuredW : rect.width;
      const baseH = measuredH > 1 ? measuredH : rect.height;
      if (baseW < 2 || baseH < 2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(baseW * dpr));
      const h = Math.max(1, Math.round(baseH * dpr));
      if (w === paintedW && h === paintedH && !animateReveal) return;

      paintedW = w;
      paintedH = h;
      canvas.width = w;
      canvas.height = h;
      baseCanvas.width = w;
      baseCanvas.height = h;

      const cellW = w / cols;
      const cellH = h / rows;
      const sw = atlas.cellW * atlas.dpr;
      const sh = atlas.cellH * atlas.dpr;

      baseCtx.setTransform(1, 0, 0, 1, 0, 0);
      baseCtx.globalAlpha = 1;
      baseCtx.fillStyle = '#181818';
      baseCtx.fillRect(0, 0, w, h);

      for (let r = 0; r < rows; r++) {
        const y = r * cellH;
        for (let c = 0; c < cols; c++) {
          const lum = grid[r * cols + c] ?? 0;
          const idx = Math.min(
            ASCII_RAMP.length - 1,
            Math.max(0, Math.round(lum * (ASCII_RAMP.length - 1)))
          );
          if (idx <= 0) continue;
          baseCtx.globalAlpha = 0.14 + Math.pow(lum, 0.85) * 0.78;
          baseCtx.drawImage(atlas.canvas, idx * sw, 0, sw, sh, c * cellW, y, cellW, cellH);
        }
      }
      baseCtx.globalAlpha = 1;

      if (reduced || !animateReveal) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = 1;
        ctx.drawImage(baseCanvas, 0, 0, w, h);
        revealed = true;
        startShimmer();
        return;
      }

      if (raf) cancelAnimationFrame(raf);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#181818';
      ctx.fillRect(0, 0, w, h);

      let curRow = 0;
      const step = () => {
        if (cancelled || !visible) {
          raf = 0;
          return;
        }
        for (let k = 0; k < 3 && curRow < rows; k++, curRow++) {
          const sy = Math.floor(curRow * cellH);
          const shRow = Math.max(1, Math.ceil((curRow + 1) * cellH) - sy);
          ctx.drawImage(baseCanvas, 0, sy, w, shRow, 0, sy, w, shRow);
        }
        if (curRow < rows) {
          raf = requestAnimationFrame(step);
        } else {
          raf = 0;
          revealed = true;
          startShimmer();
        }
      };
      raf = requestAnimationFrame(step);
    };

    const buildSyntheticGrid = () => {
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
      cachedGrid = grid;
      paintGrid(grid, true);
    };

    const loadGridOnce = () => {
      if (started || cancelled) return;
      started = true;
      if (imageSrc) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.decoding = 'async';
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
            cachedGrid = grid;
            paintGrid(grid, true);
          } catch {
            buildSyntheticGrid();
          }
        };
        img.onerror = buildSyntheticGrid;
        img.src = imageSrc;
      } else {
        buildSyntheticGrid();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const latest = entries[entries.length - 1];
        if (!latest) return;
        visible = latest.isIntersecting;
        if (latest.boundingClientRect.width > 1 && latest.boundingClientRect.height > 1) {
          measuredW = latest.boundingClientRect.width;
          measuredH = latest.boundingClientRect.height;
        }
        if (visible) {
          if (!started) {
            loadGridOnce();
          } else if (cachedGrid) {
            if (paintedW < 2 || paintedH < 2) {
              paintGrid(cachedGrid, false);
            } else {
              startShimmer();
            }
          }
        } else {
          if (raf) {
            cancelAnimationFrame(raf);
            raf = 0;
          }
          releaseBase();
        }
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(canvas);

    let resizeTimer = 0;
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver((entries) => {
            const entry = entries[entries.length - 1];
            if (!entry) return;
            const nw = entry.contentRect.width;
            const nh = entry.contentRect.height;
            if (nw < 2 || nh < 2) return;
            measuredW = nw;
            measuredH = nh;
            if (!visible || !cachedGrid) return;
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(() => {
              if (visible && cachedGrid) paintGrid(cachedGrid, false);
            }, 120);
          })
        : null;
    ro?.observe(canvas);

    return () => {
      cancelled = true;
      io.disconnect();
      ro?.disconnect();
      window.clearTimeout(resizeTimer);
      if (raf) cancelAnimationFrame(raf);
      releaseBase();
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
