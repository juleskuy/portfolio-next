'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const CURTAIN_ALPHABET = '01<>[]{}()/\\|=+*#%&$@!?;:.~01ABCDEF0123456789';
const COVER_MS = 260;
const REVEAL_MS = 320;
const MAX_HOLD_MS = 900;

type CurtainPhase = 'idle' | 'cover' | 'hold' | 'reveal';

interface CurtainGrid {
  cols: number;
  rows: number;
  cellW: number;
  cellH: number;
  width: number;
  height: number;
  bg: string;
  coverOffsets: Float32Array;
  revealOffsets: Float32Array;
  seeds: Uint16Array;
  flicker: Float32Array;
  atlas: {
    canvas: HTMLCanvasElement;
    cellW: number;
    cellH: number;
  } | null;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function buildNoiseOffsets(cols: number, rows: number): Float32Array {
  const lattice = new Float32Array(35);
  for (let i = 0; i < lattice.length; i++) lattice[i] = Math.random();

  const smooth = (t: number) => t * t * (3 - 2 * t);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const raw = new Float32Array(cols * rows);
  let minV = Infinity;
  let maxV = -Infinity;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const fx = (c / cols) * 6;
      const fy = (r / rows) * 4;
      const ix = Math.floor(fx);
      const iy = Math.floor(fy);
      const sx = smooth(fx - ix);
      const sy = smooth(fy - iy);
      const base = iy * 7 + ix;
      const top = lerp(lattice[base] ?? 0, lattice[base + 1] ?? 0, sx);
      const bot = lerp(lattice[base + 7] ?? 0, lattice[base + 8] ?? 0, sx);
      const val = lerp(top, bot, sy) + (Math.random() - 0.5) * 0.08;
      raw[r * cols + c] = val;
      if (val < minV) minV = val;
      if (val > maxV) maxV = val;
    }
  }

  const span = maxV - minV || 1;
  const out = new Float32Array(cols * rows);
  for (let i = 0; i < raw.length; i++) {
    out[i] = (((raw[i] ?? 0) - minV) / span) * 0.88;
  }
  return out;
}

function buildGlyphAtlas(
  color: string,
  cellW: number,
  cellH: number,
  fontSize: number,
  dpr: number
): { canvas: HTMLCanvasElement; cellW: number; cellH: number } | null {
  const pxW = Math.max(1, Math.ceil(cellW * dpr));
  const pxH = Math.max(1, Math.ceil(cellH * dpr));
  const atlas = document.createElement('canvas');
  atlas.width = pxW * CURTAIN_ALPHABET.length;
  atlas.height = 12 * pxH;
  const ctx = atlas.getContext('2d');
  if (!ctx) return null;

  ctx.font = `${Math.round(fontSize * dpr)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;

  for (let level = 0; level < 12; level++) {
    ctx.globalAlpha = (level + 1) / 12;
    const cy = level * pxH + pxH / 2;
    for (let i = 0; i < CURTAIN_ALPHABET.length; i++) {
      ctx.fillText(CURTAIN_ALPHABET[i] ?? '0', i * pxW + pxW / 2, cy);
    }
  }
  ctx.globalAlpha = 1;
  return { canvas: atlas, cellW: pxW, cellH: pxH };
}

function createGrid(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): CurtainGrid {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.max(1, Math.round(height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cols = Math.max(1, Math.round(width / 12));
  const rows = Math.max(1, Math.round(height / 17));
  const cellW = width / cols;
  const cellH = height / rows;
  const styles = getComputedStyle(canvas);
  const bg = styles.getPropertyValue('--ascii-transition-bg').trim() || '#111116';
  const color = styles.getPropertyValue('--ascii-transition-color').trim() || '#f4f4f7';

  const count = cols * rows;
  const seeds = new Uint16Array(count);
  const flicker = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    seeds[i] = Math.floor(Math.random() * 65536);
    flicker[i] = 70 + Math.random() * 120;
  }

  return {
    cols,
    rows,
    cellW,
    cellH,
    width,
    height,
    bg,
    coverOffsets: buildNoiseOffsets(cols, rows),
    revealOffsets: buildNoiseOffsets(cols, rows),
    seeds,
    flicker,
    atlas: buildGlyphAtlas(color, cellW, cellH, Math.round(cellH * 0.82), dpr),
  };
}

const RAW_NON_HTML_PREFIXES = ['/robots.txt', '/sitemap.xml'];

export function AsciiRouteCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<CurtainPhase>('idle');
  const phaseRef = useRef<CurtainPhase>('idle');
  const pendingHrefRef = useRef<string | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const gridRef = useRef<CurtainGrid | null>(null);
  const rafRef = useRef<number>(0);

  const setSyncedPhase = (next: CurtainPhase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  useEffect(() => {
    if (phaseRef.current === 'hold' || phaseRef.current === 'cover') {
      if (holdTimerRef.current) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }
      pendingHrefRef.current = null;
      const id = requestAnimationFrame(() => setSyncedPhase('reveal'));
      return () => cancelAnimationFrame(id);
    }
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      const target = e.target as Element | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return;
      }

      let dest: URL;
      try {
        dest = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }
      if (dest.origin !== window.location.origin) return;
      if (RAW_NON_HTML_PREFIXES.some((p) => dest.pathname.startsWith(p))) return;

      if (dest.pathname === window.location.pathname && dest.search === window.location.search) {
        return;
      }

      e.preventDefault();
      if (phaseRef.current !== 'idle') {
        router.push(`${dest.pathname}${dest.search}${dest.hash}`);
        return;
      }

      pendingHrefRef.current = `${dest.pathname}${dest.search}${dest.hash}`;
      setSyncedPhase('cover');
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (phase === 'idle') {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    if (!gridRef.current || phase === 'cover') {
      gridRef.current = createGrid(canvas, ctx);
    }

    const grid = gridRef.current;
    const startTs = performance.now();

    const drawFrame = (now: number) => {
      const curPhase = phaseRef.current;
      if (curPhase === 'idle') return;

      const elapsed = now - startTs;
      const dur = curPhase === 'cover' ? COVER_MS : curPhase === 'reveal' ? REVEAL_MS : 1;
      const progress = curPhase === 'hold' ? 1 : clamp01(elapsed / dur);
      const offsets = curPhase === 'reveal' ? grid.revealOffsets : grid.coverOffsets;
      const alphaCount = CURTAIN_ALPHABET.length;

      ctx.clearRect(0, 0, grid.width, grid.height);

      for (let r = 0; r < grid.rows; r++) {
        const y = r * grid.cellH;
        const rowBase = r * grid.cols;
        for (let c = 0; c < grid.cols; c++) {
          const idx = rowBase + c;
          const off = offsets[idx] ?? 0;
          const local = curPhase === 'hold' ? 1 : clamp01((progress - off * 0.72) / 0.28);
          const cov = curPhase === 'reveal' ? 1 - local : local;
          if (cov <= 0.01) continue;

          const x = c * grid.cellW;
          ctx.fillStyle = grid.bg;
          ctx.globalAlpha = cov > 0.7 ? 1 : cov / 0.7;
          ctx.fillRect(x, y, grid.cellW + 0.6, grid.cellH + 0.6);

          if (grid.atlas && (cov < 0.96 || curPhase === 'hold')) {
            const bandAlpha =
              curPhase === 'hold'
                ? 0.22 + ((grid.seeds[idx] ?? 0) % 5) * 0.06
                : Math.sin(cov * Math.PI) * 0.95;
            if (bandAlpha > 0.06) {
              const level = Math.min(11, Math.max(0, Math.floor(bandAlpha * 11)));
              const tick = Math.floor(now / (grid.flicker[idx] ?? 100));
              const glyphIdx = ((grid.seeds[idx] ?? 0) + tick) % alphaCount;
              ctx.globalAlpha = 1;
              ctx.drawImage(
                grid.atlas.canvas,
                glyphIdx * grid.atlas.cellW,
                level * grid.atlas.cellH,
                grid.atlas.cellW,
                grid.atlas.cellH,
                x,
                y,
                grid.cellW,
                grid.cellH
              );
            }
          }
        }
      }
      ctx.globalAlpha = 1;

      if (curPhase === 'cover' && progress >= 1) {
        setSyncedPhase('hold');
        const nextUrl = pendingHrefRef.current;
        if (nextUrl) {
          router.push(nextUrl);
        }
        holdTimerRef.current = window.setTimeout(() => {
          if (phaseRef.current === 'hold') {
            setSyncedPhase('reveal');
          }
        }, MAX_HOLD_MS);
        return;
      }

      if (curPhase === 'reveal' && progress >= 1) {
        ctx.clearRect(0, 0, grid.width, grid.height);
        setSyncedPhase('idle');
        return;
      }

      rafRef.current = requestAnimationFrame(drawFrame);
    };

    rafRef.current = requestAnimationFrame(drawFrame);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [phase, router]);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-ascii-curtain={phase}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[60] h-svh w-screen ${
        phase === 'idle' ? 'hidden' : 'block'
      }`}
    />
  );
}
