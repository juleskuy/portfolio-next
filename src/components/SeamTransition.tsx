'use client';

import { useEffect, useRef } from 'react';

export function hash2d(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function smoothNoise2d(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2d(xi, yi);
  const b = hash2d(xi + 1, yi);
  const c = hash2d(xi, yi + 1);
  const d = hash2d(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export const SEAM_ALL_CHARS = Array.from(
  new Set('0123456789ABCDEFGHJKLMNPQRSTUVWXYZ/\\|+-=*#%&@:;^~<>[]{}()?!'.split(''))
);

export interface SeamGlyphAtlas {
  canvas: HTMLCanvasElement;
  cellW: number;
  cellH: number;
  dpr: number;
  indexMap: Map<string, number>;
}

let cachedSeamAtlas: SeamGlyphAtlas | null = null;

/**
 * Shared 8x14px monospace glyph atlas (Pitch Slate, Frost Paper, Electric Iris, Deep Iris).
 */
export function getSeamGlyphAtlas(): SeamGlyphAtlas {
  if (cachedSeamAtlas) return cachedSeamAtlas;
  const cellW = 8;
  const cellH = 14;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const indexMap = new Map<string, number>();
  SEAM_ALL_CHARS.forEach((ch, idx) => indexMap.set(ch, idx));

  const atlas = document.createElement('canvas');
  atlas.width = Math.max(1, Math.ceil(SEAM_ALL_CHARS.length * cellW * dpr));
  atlas.height = Math.max(1, Math.ceil(cellH * 4 * dpr));
  const actx = atlas.getContext('2d');
  if (actx) {
    actx.setTransform(dpr, 0, 0, dpr, 0, 0);
    actx.font = '500 10.4px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    actx.textAlign = 'center';
    actx.textBaseline = 'middle';
    const yOff = cellH * 0.56;
    actx.fillStyle = '#09090b';
    SEAM_ALL_CHARS.forEach((ch, idx) => actx.fillText(ch, idx * cellW + cellW * 0.5, yOff));
    actx.fillStyle = '#f4f4f7';
    SEAM_ALL_CHARS.forEach((ch, idx) => actx.fillText(ch, idx * cellW + cellW * 0.5, cellH + yOff));
    actx.fillStyle = '#9285ff';
    SEAM_ALL_CHARS.forEach((ch, idx) => actx.fillText(ch, idx * cellW + cellW * 0.5, cellH * 2 + yOff));
    actx.fillStyle = '#4e3bc9';
    SEAM_ALL_CHARS.forEach((ch, idx) => actx.fillText(ch, idx * cellW + cellW * 0.5, cellH * 3 + yOff));
  }
  cachedSeamAtlas = { canvas: atlas, cellW, cellH, dpr, indexMap };
  return cachedSeamAtlas;
}

export function getRowChar(col: number, row: number, shift: number): string {
  const h = hash2d(col * 7.31 + shift * 3.17, row * 13.73 + shift * 1.91);
  if (h < 0.08) return ' ';
  if (h > 0.93) return '/';
  const idx = Math.floor(hash2d(col * 17.13 + row * 5.47, 41.3 + shift * 2.3) * SEAM_ALL_CHARS.length);
  return SEAM_ALL_CHARS[idx % SEAM_ALL_CHARS.length] ?? '#';
}

const SEAM_EPOCH = typeof performance !== 'undefined' ? performance.now() : 0;

/**
 * Swiss Typographic GlyphSeam boundary (8x14px grid) with Iris slash accents.
 */
export function SeamTransition({
  from,
  to,
  compact = false,
}: {
  from: 'light' | 'dark' | 'transparent';
  to: 'light' | 'dark' | 'transparent';
  compact?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isTransparentTop = from === 'transparent';
  const isTransparentBottom = to === 'transparent';
  const topColor = from === 'light' ? '#f4f4f7' : '#09090b';
  const bottomColor = to === 'light' ? '#f4f4f7' : '#09090b';

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const atlas = getSeamGlyphAtlas();
    const FRAME_MS = 180;
    let visible = false;
    let raf = 0;
    let lastRenderMs = -1000;
    let lastScrollMs = -1000;
    let cachedW = 0;
    let cachedH = 0;
    let cachedCutRow = new Int16Array(0);
    let pendingW = 0;
    let pendingH = 0;

    const drawSeam = (now = performance.now(), force = false) => {
      const w = Math.max(1, Math.floor(pendingW || cachedW));
      const h = Math.max(1, Math.floor(pendingH || cachedH));
      if (w < 2 || h < 2) return;
      if (!force && !reduced && (now - lastScrollMs < 120 || now - lastRenderMs < FRAME_MS)) {
        if (visible && !raf) {
          raf = requestAnimationFrame((t) => {
            raf = 0;
            drawSeam(t, false);
          });
        }
        return;
      }
      lastRenderMs = now;
      const dpr = 1;

      const sizeChanged = w !== cachedW || h !== cachedH;
      cachedW = w;
      cachedH = h;

      const elapsedSec = reduced ? 0 : (now - SEAM_EPOCH) * 0.001;
      const qP = 0.5;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;

      const cellW = atlas.cellW;
      const cellH = atlas.cellH;
      const cols = Math.ceil(w / cellW);
      const rows = Math.ceil(h / cellH);
      const waveShift = reduced ? 0 : qP * 2.2;
      const scrollBias = 0;
      const seed = from === 'light' ? 3.1 : isTransparentBottom ? 19.7 : 11.3;
      const wordShift = Math.floor(waveShift * 2);
      const timeDrift = reduced ? 0 : elapsedSec * 0.45;

      if (sizeChanged || cachedCutRow.length !== cols) {
        cachedCutRow = new Int16Array(cols);
        const baseCenter = compact
          ? rows * 0.5
          : isTransparentTop
            ? rows * 0.56
            : isTransparentBottom
              ? from === 'dark'
                ? rows * 0.36
                : rows * 0.44
              : rows * 0.5;
        const hillAmp = compact ? 1.15 : from === 'dark' && isTransparentBottom ? 2.0 : 2.35;

        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols);
          const h1 = Math.sin(nx * Math.PI * 3.6 + waveShift + seed) * hillAmp * 0.62;
          const h2 = Math.cos(nx * Math.PI * 7.8 - waveShift * 0.55 + seed * 1.4) * hillAmp * 0.38;
          const cluster =
            (smoothNoise2d(c * 0.14 + seed, waveShift * 0.4 + seed) - 0.5) * (compact ? 1.1 : 1.65);
          const val = Math.max(2, Math.min(rows - 2, baseCenter + h1 + h2 + cluster + scrollBias));
          cachedCutRow[c] = Math.round(val);
        }
      }

      const cutRow = cachedCutRow;

      if (isTransparentBottom) {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = topColor;
        for (let c = 0; c < cols; c++) {
          ctx.fillRect(c * cellW, -2, cellW + 0.5, cutRow[c] * cellH + 2);
        }
      } else if (isTransparentTop) {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = bottomColor;
        for (let c = 0; c < cols; c++) {
          const y = cutRow[c] * cellH;
          ctx.fillRect(c * cellW, y, cellW + 0.5, h - y + 4);
        }
      } else {
        ctx.fillStyle = topColor;
        ctx.fillRect(0, -2, w, h + 4);
        ctx.fillStyle = bottomColor;
        for (let c = 0; c < cols; c++) {
          const y = cutRow[c] * cellH;
          ctx.fillRect(c * cellW, y, cellW + 0.5, h - y + 4);
        }
      }

      const topIsDark = from === 'dark' || isTransparentTop;
      const bottomIsDark = to === 'dark' || isTransparentBottom;
      const sw = cellW * atlas.dpr;
      const sh = cellH * atlas.dpr;

      const blitGlyph = (
        ch: string,
        surfaceIsDark: boolean,
        x: number,
        y: number,
        alpha: number,
        overrideRowIdx?: number
      ) => {
        if (ch === ' ') return;
        const idx = atlas.indexMap.get(ch);
        if (idx === undefined) return;
        const rowIdx = overrideRowIdx ?? (ch === '/' ? (surfaceIsDark ? 2 : 3) : surfaceIsDark ? 1 : 0);
        ctx.globalAlpha = alpha;
        ctx.drawImage(atlas.canvas, idx * sw, rowIdx * sh, sw, sh, x, y, cellW, cellH);
      };

      const maxReach = compact ? 3 : 6;
      const darkAmbientTop = from === 'dark' && isTransparentBottom;

      if (darkAmbientTop) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, -2);
        ctx.lineTo(w + cellW, -2);
        ctx.lineTo(w + cellW, (cutRow[cols - 1] ?? 0) * cellH);
        for (let c = cols - 1; c >= 0; c--) {
          const cy = cutRow[c] * cellH;
          ctx.lineTo((c + 1) * cellW, cy);
          ctx.lineTo(c * cellW, cy);
        }
        ctx.closePath();
        ctx.clip();

        const ambW = w >= 1024 ? 11 : 13;
        const ambH = w >= 1024 ? 16 : 18;
        const ambCols = Math.ceil(w / ambW);
        const ambRows = Math.ceil(h / ambH);
        const gxOff = (ambW - cellW) * 0.5;
        const gyOff = (ambH - cellH) * 0.5;

        for (let ac = 0; ac < ambCols; ac++) {
          const colHash1 = hash2d(ac * 1.37 + 11.7, 3.19);
          const colHash2 = hash2d(ac * 2.91 + 5.3, 17.41);
          const colHash3 = hash2d(ac * 0.73 + 23.1, 9.83);
          const colSpeed = 2.2 + colHash1 * 3.4;
          const streamCycle = 24 + colHash2 * 24;
          const tailLen = 7 + colHash3 * 6;
          const headPos = elapsedSec * colSpeed + colHash3 * 48;
          const colIsIris = colHash3 > 0.56;

          for (let ar = 0; ar < ambRows; ar++) {
            const ay = ar * ambH;
            const cRef = Math.min(cols - 1, Math.floor((ac * ambW) / cellW));
            if (ay >= cutRow[cRef] * cellH) continue;

            const charRand = hash2d(ac * 7.19 + 41.3, ar * 13.37 + 19.7);
            const distBehind = (((headPos - ar) % streamCycle) + streamCycle) % streamCycle;
            const inTail = distBehind <= tailLen;
            if (charRand < 0.08 && !inTail) continue;

            const cloud =
              Math.sin(ac * 0.065 + 2.3 + elapsedSec * 0.18) * 0.44 +
              Math.cos(ar * 0.095 - 1.65 - elapsedSec * 0.13) * 0.36 +
              Math.sin((ac + ar * 0.7) * 0.048 + 1.0) * 0.2;
            const cellRand = hash2d(ac * 1.13 + ar * 2.71, 57.1);
            const normCloud = Math.min(1, Math.max(0, (cloud + 1) * 0.5));
            const glint = cellRand > 0.94 && normCloud > 0.45 ? 0.12 : 0;
            const baseAlpha = 0.055 + Math.pow(normCloud, 1.35) * 0.15 + glint;

            const tailNorm = inTail ? 1 - distBehind / tailLen : 0;
            const trailGlow = tailNorm * tailNorm;
            const isHead = inTail && distBehind < 1.25;
            const rainAlpha = inTail ? trailGlow * (0.2 + colHash1 * 0.14) + (isHead ? 0.38 : 0) : 0;
            const ambAlpha = Math.min(0.66, Math.max(baseAlpha, baseAlpha * 0.5 + rainAlpha));

            const tickRate = isHead ? 6.5 : inTail ? 2.6 : 0.85;
            const tick = reduced ? 0 : Math.floor(elapsedSec * tickRate + cellRand * 17) % 256;
            const animRand = hash2d(
              ac * 7.19 + 41.3 + tick * 1.73,
              ar * 13.37 + 19.7 + (tick % 17) * 2.93
            );
            const ch =
              SEAM_ALL_CHARS[Math.floor(animRand * SEAM_ALL_CHARS.length) % SEAM_ALL_CHARS.length] ??
              '#';
            const rowOverride = isHead ? 1 : inTail && colIsIris ? 2 : undefined;
            blitGlyph(ch, true, ac * ambW + gxOff, ay + gyOff, ambAlpha, rowOverride);
          }
        }
        ctx.restore();
      }

      for (let r = 0; r < rows; r++) {
        const y = r * cellH;
        const safeRowForBlock = r >= 1 && r <= rows - 2;
        for (let c = 0; c < cols; c++) {
          const dist = r - cutRow[c];
          const absDist = Math.abs(dist);
          if (absDist > maxReach) continue;

          const x = c * cellW;
          const blockField = smoothNoise2d(c * 0.16 + seed * 1.3, r * 0.95 + waveShift * 0.25 + timeDrift);
          const glyphField = smoothNoise2d(c * 0.22 + seed * 2.1, r * 0.72 - waveShift * 0.2 - timeDrift * 0.75);
          const fine = hash2d(c * 1.17 + r * 3.71, 7 + seed);
          const cellRate = fine > 0.72 ? 4.2 : fine > 0.35 ? 2.1 : 1.1;
          const cellTick = reduced ? 0 : Math.floor(elapsedSec * cellRate + fine * 19) % 256;
          const ch = getRowChar(c, r, wordShift + cellTick);
          const fade = Math.max(0.26, 1 - absDist / (maxReach + 0.9));

          if (isTransparentBottom) {
            if (dist < 0) {
              if (darkAmbientTop && dist < -2) continue;
              const wantBlock =
                safeRowForBlock &&
                ((dist === -1 && blockField > 0.51) ||
                  (dist === -2 && blockField > 0.64) ||
                  (!compact && !darkAmbientTop && dist === -3 && blockField > 0.74));
              if (wantBlock) {
                ctx.clearRect(x, y, cellW, cellH);
                blitGlyph(ch, true, x, y, darkAmbientTop ? 0.68 : 0.94);
              } else if (!darkAmbientTop && glyphField > 0.41 + absDist * 0.068 && fine > 0.24) {
                blitGlyph(ch, topIsDark, x, y, fade * 0.84);
              } else if (darkAmbientTop && dist === -1 && glyphField > 0.56 && fine > 0.35) {
                blitGlyph(ch, true, x, y, 0.48);
              }
            } else {
              const wantPill =
                safeRowForBlock &&
                ((dist === 0 && blockField > 0.52) ||
                  (dist === 1 && blockField > 0.65) ||
                  (!compact && dist === 2 && blockField > 0.75));
              if (wantPill) {
                ctx.globalAlpha = 1;
                ctx.fillStyle = darkAmbientTop ? '#121215' : topColor;
                ctx.fillRect(x, y, cellW + 0.5, cellH + 0.5);
                blitGlyph(ch, topIsDark, x, y, darkAmbientTop ? 0.74 : 0.95);
              } else if (glyphField > 0.45 + absDist * 0.072 && fine > 0.26) {
                blitGlyph(ch, true, x, y, fade * (darkAmbientTop ? 0.56 : 0.8));
              }
            }
          } else if (isTransparentTop) {
            if (dist < 0) {
              const wantPill =
                safeRowForBlock &&
                ((dist === -1 && blockField > 0.51) ||
                  (dist === -2 && blockField > 0.64) ||
                  (!compact && dist === -3 && blockField > 0.74));
              if (wantPill) {
                ctx.globalAlpha = 1;
                ctx.fillStyle = bottomColor;
                ctx.fillRect(x, y, cellW + 0.5, cellH + 0.5);
                blitGlyph(ch, bottomIsDark, x, y, 0.95);
              } else if (glyphField > 0.44 + absDist * 0.07 && fine > 0.26) {
                blitGlyph(ch, true, x, y, fade * 0.8);
              }
            } else {
              const wantCut =
                safeRowForBlock &&
                ((dist === 0 && blockField > 0.55) || (dist === 1 && blockField > 0.68));
              if (wantCut) {
                ctx.clearRect(x, y, cellW, cellH);
                blitGlyph(ch, true, x, y, 0.92);
              } else if (glyphField > 0.41 + absDist * 0.068 && fine > 0.24) {
                blitGlyph(ch, bottomIsDark, x, y, fade * 0.84);
              }
            }
          } else {
            if (dist < 0) {
              const wantBlock =
                safeRowForBlock &&
                ((dist === -1 && blockField > 0.5) ||
                  (dist === -2 && blockField > 0.63) ||
                  (dist === -3 && blockField > 0.74));
              if (wantBlock) {
                ctx.globalAlpha = 1;
                ctx.fillStyle = bottomColor;
                ctx.fillRect(x, y, cellW + 0.5, cellH + 0.5);
                blitGlyph(ch, bottomIsDark, x, y, 0.96);
              } else if (glyphField > 0.4 + absDist * 0.065 && fine > 0.24) {
                blitGlyph(ch, topIsDark, x, y, fade * 0.84);
              }
            } else {
              const wantBlock =
                safeRowForBlock &&
                ((dist === 0 && blockField > 0.54) ||
                  (dist === 1 && blockField > 0.67) ||
                  (dist === 2 && blockField > 0.76));
              if (wantBlock) {
                ctx.globalAlpha = 1;
                ctx.fillStyle = topColor;
                ctx.fillRect(x, y, cellW + 0.5, cellH + 0.5);
                blitGlyph(ch, topIsDark, x, y, 0.96);
              } else if (glyphField > 0.42 + absDist * 0.068 && fine > 0.25) {
                blitGlyph(ch, bottomIsDark, x, y, fade * 0.82);
              }
            }
          }
        }
      }
      ctx.globalAlpha = 1;
      if (visible && !reduced && !raf) {
        raf = requestAnimationFrame((t) => {
          raf = 0;
          drawSeam(t, false);
        });
      }
    };

    const scheduleDraw = (force = false) => {
      if (raf && !force) return;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame((t) => {
        raf = 0;
        drawSeam(t, force);
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        const latest = entries[entries.length - 1];
        if (!latest) return;
        visible = latest.isIntersecting;
        if (latest.boundingClientRect.width > 1 && latest.boundingClientRect.height > 1) {
          pendingW = latest.boundingClientRect.width;
          pendingH = latest.boundingClientRect.height;
        }
        if (visible) {
          if (Math.floor(pendingW) !== cachedW || Math.floor(pendingH) !== cachedH || !reduced) {
            scheduleDraw(true);
          }
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { rootMargin: '40px 0px' }
    );
    io.observe(wrap);

    const onScroll = () => {
      lastScrollMs = performance.now();
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let resizeTimer = 0;
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver((entries) => {
            const entry = entries[entries.length - 1];
            if (!entry) return;
            const nw = Math.floor(entry.contentRect.width);
            const nh = Math.floor(entry.contentRect.height);
            if (nw < 2 || nh < 2) return;
            pendingW = nw;
            pendingH = nh;
            if (!visible || (nw === cachedW && nh === cachedH)) return;
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(() => {
              scheduleDraw(true);
            }, 120);
          })
        : null;
    ro?.observe(wrap);

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      ro?.disconnect();
      window.clearTimeout(resizeTimer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [from, to, topColor, bottomColor, isTransparentTop, isTransparentBottom, compact]);

  return (
    <div
      ref={wrapRef}
      data-seam=""
      aria-hidden="true"
      className={`pointer-events-none relative z-10 w-full overflow-hidden ${
        compact ? 'h-[98px] sm:h-[112px]' : 'h-[140px] lg:h-[220px]'
      }`}
      style={
        {
          backgroundColor: isTransparentTop || isTransparentBottom ? 'transparent' : topColor,
          '--seam': compact ? '104px' : '220px',
        } as React.CSSProperties
      }
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
