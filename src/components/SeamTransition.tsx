'use client';

import { useEffect, useRef } from 'react';

function hash2d(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

const SEAM_PHRASE =
  'ZULFAN NURRAHMAN · JULESKUY · FULL-STACK WEB ENGINEER · NEXT.JS 16 · TYPESCRIPT · LARAVEL · VUE · BANDUNG ID · ';

interface SeamGlyphAtlas {
  canvas: HTMLCanvasElement;
  cellW: number;
  cellH: number;
  dpr: number;
  indexMap: Map<string, number>;
}

let cachedSeamAtlas: SeamGlyphAtlas | null = null;

function getSeamGlyphAtlas(): SeamGlyphAtlas {
  if (cachedSeamAtlas) return cachedSeamAtlas;
  const cellW = 10;
  const cellH = 14;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const chars = Array.from(new Set(SEAM_PHRASE.split('').filter((c) => c !== ' ')));
  const indexMap = new Map<string, number>();
  chars.forEach((ch, idx) => indexMap.set(ch, idx));

  const atlas = document.createElement('canvas');
  atlas.width = Math.max(1, Math.ceil(chars.length * cellW * dpr));
  atlas.height = Math.max(1, Math.ceil(cellH * 2 * dpr));
  const actx = atlas.getContext('2d');
  if (actx) {
    actx.setTransform(dpr, 0, 0, dpr, 0, 0);
    actx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
    actx.textAlign = 'center';
    actx.textBaseline = 'middle';
    actx.fillStyle = '#111116';
    chars.forEach((ch, idx) => actx.fillText(ch, idx * cellW + cellW * 0.5, cellH * 0.5));
    actx.fillStyle = '#f4f4f7';
    chars.forEach((ch, idx) => actx.fillText(ch, idx * cellW + cellW * 0.5, cellH * 1.5));
  }
  cachedSeamAtlas = { canvas: atlas, cellW, cellH, dpr, indexMap };
  return cachedSeamAtlas;
}

export function SeamTransition({
  from,
  to,
}: {
  from: 'light' | 'dark' | 'transparent';
  to: 'light' | 'dark' | 'transparent';
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isTransparentTop = from === 'transparent';
  const isTransparentBottom = to === 'transparent';
  const topColor = from === 'light' ? '#f4f4f7' : '#111116';
  const bottomColor = to === 'light' ? '#f4f4f7' : '#111116';

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const atlas = getSeamGlyphAtlas();
    let visible = false;
    let raf = 0;
    let lastStep = -1;
    let cachedW = 0;
    let cachedH = 0;

    const drawSeam = (force = false) => {
      const rect = wrap.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      const vh = Math.max(1, window.innerHeight);
      const rawP = 1 - (rect.top + rect.height) / (vh + rect.height);
      const p = reduced ? 0.5 : Math.min(1, Math.max(0, rawP));
      const step = Math.round(p * 32);

      if (!force && step === lastStep && w === cachedW && h === cachedH) return;
      lastStep = step;
      cachedW = w;
      cachedH = h;

      const qP = step / 32;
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
      const waveShift = reduced ? 0 : qP * 5.2;
      const scrollBias = reduced ? 0 : (qP - 0.5) * (rows * 0.24);
      const seedOffset = from === 'light' ? 0 : isTransparentBottom ? 27.3 : 13.7;
      const waveTick2 = Math.floor(waveShift * 2);
      const waveTick3 = Math.floor(waveShift * 3);

      const cutRows = new Int16Array(cols);
      if (isTransparentBottom) {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = topColor;
        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols);
          const w1 = Math.sin(nx * Math.PI * 5.4 + waveShift + seedOffset) * 2.2;
          const w2 = Math.cos(nx * Math.PI * 11.8 - waveShift * 0.7 + seedOffset * 0.5) * 1.2;
          const jitter = (hash2d(c + seedOffset, waveTick2) - 0.5) * 1.6;
          const cutR = Math.max(2, Math.min(rows - 2, Math.round(rows * 0.5 + w1 + w2 + jitter + scrollBias)));
          cutRows[c] = cutR;
          ctx.fillRect(c * cellW, -2, cellW + 1, cutR * cellH + 2);
        }
      } else if (isTransparentTop) {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = bottomColor;
        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols);
          const w1 = Math.sin(nx * Math.PI * 5.4 + waveShift + seedOffset) * 2.1;
          const w2 = Math.cos(nx * Math.PI * 11.8 - waveShift * 0.7 + seedOffset * 0.5) * 1.15;
          const jitter = (hash2d(c + seedOffset, waveTick2) - 0.5) * 1.4;
          const cutR = Math.max(2, Math.min(rows - 2, Math.round(rows * 0.52 + w1 + w2 + jitter + scrollBias)));
          cutRows[c] = cutR;
          ctx.fillRect(c * cellW, cutR * cellH, cellW + 1, h - cutR * cellH + 4);
        }
      } else {
        ctx.fillStyle = topColor;
        ctx.fillRect(0, -2, w, h + 4);
        ctx.fillStyle = bottomColor;
        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols);
          const w1 = Math.sin(nx * Math.PI * 5.4 + waveShift + seedOffset) * 2.1;
          const w2 = Math.cos(nx * Math.PI * 11.8 - waveShift * 0.7 + seedOffset * 0.5) * 1.15;
          const jitter = (hash2d(c + seedOffset, waveTick2) - 0.5) * 1.4;
          const cutR = Math.max(2, Math.min(rows - 2, Math.round(rows * 0.5 + w1 + w2 + jitter + scrollBias)));
          cutRows[c] = cutR;
          ctx.fillRect(c * cellW, cutR * cellH, cellW + 1, h - cutR * cellH + 4);
        }
      }

      const topIsDark = from === 'dark' || isTransparentTop;
      const bottomIsDark = to === 'dark' || isTransparentBottom;
      const sw = cellW * atlas.dpr;
      const sh = cellH * atlas.dpr;

      const blitChar = (ch: string, lightInk: boolean, x: number, y: number, alpha: number) => {
        const idx = atlas.indexMap.get(ch);
        if (idx === undefined) return;
        ctx.globalAlpha = alpha;
        ctx.drawImage(atlas.canvas, idx * sw, lightInk ? sh : 0, sw, sh, x, y, cellW, cellH);
      };

      for (let c = 0; c < cols; c++) {
        const cutR = cutRows[c];
        const rStart = Math.max(0, cutR - 6);
        const rEnd = Math.min(rows, cutR + 5);
        for (let r = rStart; r < rEnd; r++) {
          const dist = r - cutR;
          const absDist = Math.abs(dist);
          const n = hash2d(c * 1.37 + r * 3.11, 17 + waveTick3 + seedOffset);
          const ch = SEAM_PHRASE[(c + r * 23 + waveTick2) % SEAM_PHRASE.length];
          if (ch === ' ') continue;

          const x = c * cellW;
          const y = r * cellH;

          if (isTransparentBottom) {
            if (dist < 0) {
              if ((dist === -1 && n > 0.44) || (dist === -2 && n > 0.76)) {
                ctx.clearRect(x, y, cellW, cellH);
                if (n > 0.64) blitChar(ch, true, x, y, 0.85);
              } else if (n > 0.54 + absDist * 0.085) {
                blitChar(ch, topIsDark, x, y, Math.max(0.14, 0.76 - absDist * 0.13));
              }
            } else {
              if ((dist === 0 && n > 0.56) || (dist === 1 && n > 0.78)) {
                ctx.globalAlpha = 1;
                ctx.fillStyle = topColor;
                ctx.fillRect(x, y, cellW + 0.5, cellH + 0.5);
                if (n > 0.68) blitChar(ch, topIsDark, x, y, 0.9);
              } else if (n > 0.54 + absDist * 0.11) {
                blitChar(ch, true, x, y, Math.max(0.14, 0.7 - absDist * 0.14));
              }
            }
            continue;
          }

          if (isTransparentTop) {
            if (dist < 0) {
              if ((dist === -1 && n > 0.44) || (dist === -2 && n > 0.75)) {
                ctx.globalAlpha = 1;
                ctx.fillStyle = bottomColor;
                ctx.fillRect(x, y, cellW + 0.5, cellH + 0.5);
                blitChar(ch, bottomIsDark, x, y, 0.95);
              } else if (n > 0.52 + absDist * 0.09) {
                blitChar(ch, true, x, y, Math.max(0.14, 0.74 - absDist * 0.13));
              }
            } else {
              if ((dist === 0 && n > 0.74) || (dist === 1 && n > 0.85)) {
                ctx.clearRect(x, y, cellW, cellH);
                if (n > 0.8) blitChar(ch, true, x, y, 0.85);
              } else if (n > 0.48 + absDist * 0.11) {
                blitChar(ch, bottomIsDark, x, y, Math.max(0.12, 0.72 - absDist * 0.14));
              }
            }
            continue;
          }

          if (dist < 0) {
            if (dist === -1 && n > 0.42) {
              ctx.globalAlpha = 1;
              ctx.fillStyle = bottomColor;
              ctx.fillRect(x, y, cellW + 0.5, cellH + 0.5);
              blitChar(ch, bottomIsDark, x, y, 1);
            } else if (dist === -2 && n > 0.74) {
              ctx.globalAlpha = 1;
              ctx.fillStyle = bottomColor;
              ctx.fillRect(x, y, cellW, cellH);
              blitChar(ch, bottomIsDark, x, y, 1);
            } else if (n > 0.52 + absDist * 0.085) {
              blitChar(ch, topIsDark, x, y, Math.max(0.14, 0.78 - absDist * 0.12));
            }
          } else {
            if ((dist === 0 && n > 0.76) || (dist === 1 && n > 0.86)) {
              ctx.globalAlpha = 1;
              ctx.fillStyle = topColor;
              ctx.fillRect(x, y, cellW, cellH);
              blitChar(ch, topIsDark, x, y, 1);
            } else if (n > 0.46 + absDist * 0.11) {
              blitChar(ch, bottomIsDark, x, y, Math.max(0.12, 0.72 - absDist * 0.14));
            }
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const scheduleDraw = (force = false) => {
      if (raf && !force) return;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        raf = 0;
        drawSeam(force);
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) scheduleDraw(lastStep === -1);
      },
      { rootMargin: '220px 0px' }
    );
    io.observe(wrap);
    scheduleDraw(true);

    const onScroll = () => {
      if (visible && !reduced) scheduleDraw(false);
    };
    const onResize = () => {
      if (visible) scheduleDraw(true);
      else lastStep = -1;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [from, to, topColor, bottomColor, isTransparentTop, isTransparentBottom]);

  return (
    <div
      ref={wrapRef}
      data-seam=""
      aria-hidden="true"
      className="pointer-events-none relative z-10 h-[140px] w-full overflow-hidden lg:h-[220px]"
      style={
        {
          backgroundColor: isTransparentTop || isTransparentBottom ? 'transparent' : topColor,
          '--seam': '220px',
        } as React.CSSProperties
      }
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
