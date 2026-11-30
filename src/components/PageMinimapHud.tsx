'use client';

import { useEffect, useRef } from 'react';

/**
 * Concept 05 live DOM minimap reticle with Electric Iris corner ticks and scroll percentage telemetry.
 */
export function PageMinimapHud() {
  const baseCanvasRef = useRef<HTMLCanvasElement>(null);
  const scanCanvasRef = useRef<HTMLCanvasElement>(null);
  const baseWrapRef = useRef<HTMLDivElement>(null);
  const scanWrapRef = useRef<HTMLDivElement>(null);
  const viewportBoxRef = useRef<HTMLDivElement>(null);
  const pctTextRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let paintTimer = 0;
    let scrollRaf = 0;
    let mapHeight = 168;
    let maxScroll = 1;
    let lastDocW = 0;
    let lastDocH = 0;
    let lastPct = -1;

    const hudHeight = 168;
    const viewportRectH = 26;

    const syncTransform = () => {
      scrollRaf = 0;
      if (window.innerWidth < 1280) return;
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const maxOffset = Math.max(0, mapHeight - hudHeight);
      const ty = `translate3d(0px, ${(-(ratio * maxOffset)).toFixed(1)}px, 0px)`;
      if (baseWrapRef.current) baseWrapRef.current.style.transform = ty;
      if (scanWrapRef.current) scanWrapRef.current.style.transform = ty;
      if (viewportBoxRef.current) {
        const travel = hudHeight - viewportRectH - 4;
        viewportBoxRef.current.style.transform = `translate3d(0px, ${(ratio * travel).toFixed(1)}px, 0px)`;
      }
      const pct = Math.round(ratio * 100);
      if (pct !== lastPct) {
        lastPct = pct;
        if (pctTextRef.current) {
          pctTextRef.current.textContent = `${String(pct).padStart(2, '0')}%`;
        }
      }
    };

    const paintMinimap = (force = false) => {
      if (window.innerWidth < 1280) return;
      const baseCanvas = baseCanvasRef.current;
      const scanCanvas = scanCanvasRef.current;
      if (!baseCanvas || !scanCanvas) return;

      const docW = Math.max(1, document.documentElement.clientWidth);
      const docH = Math.max(window.innerHeight, document.documentElement.scrollHeight);
      maxScroll = Math.max(1, docH - window.innerHeight);

      if (!force && docW === lastDocW && Math.abs(docH - lastDocH) < 64) {
        syncTransform();
        return;
      }
      lastDocW = docW;
      lastDocH = docH;

      const mapW = 44;
      const scale = mapW / docW;
      const scaledH = Math.min(720, Math.max(hudHeight, Math.round(docH * scale * 1.35)));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      mapHeight = scaledH;

      for (const cv of [baseCanvas, scanCanvas]) {
        cv.width = Math.round(mapW * dpr);
        cv.height = Math.round(scaledH * dpr);
        cv.style.width = `${mapW}px`;
        cv.style.height = `${scaledH}px`;
      }

      const bCtx = baseCanvas.getContext('2d');
      const sCtx = scanCanvas.getContext('2d');
      if (!bCtx || !sCtx) return;

      bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      bCtx.fillStyle = '#14141d';
      bCtx.fillRect(0, 0, mapW, scaledH);
      sCtx.fillStyle = '#1f1f2d';
      sCtx.fillRect(0, 0, mapW, scaledH);

      const scrollY = window.scrollY;
      const yScale = scaledH / docH;

      const regions = Array.from(document.querySelectorAll('main > section, main > div, footer'));
      for (const el of regions) {
        const rect = el.getBoundingClientRect();
        if (rect.height < 24) continue;
        const bg = getComputedStyle(el).backgroundColor;
        const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(bg);
        const lum = m
          ? (Number(m[1]) * 0.2126 + Number(m[2]) * 0.7152 + Number(m[3]) * 0.0722) / 255
          : 0;
        const y = Math.max(0, (rect.top + scrollY) * yScale);
        const h = Math.max(1, rect.height * yScale);
        if (lum > 0.5) {
          bCtx.fillStyle = 'rgba(244, 244, 247, 0.2)';
          sCtx.fillStyle = 'rgba(244, 244, 247, 0.42)';
          bCtx.fillRect(0, y, mapW, h);
          sCtx.fillRect(0, y, mapW, h);
        }
      }

      const blocks = Array.from(
        document.querySelectorAll(
          'main h1, main h2, main h3, main p, main figure, main img, main pre, main button, main a, footer h2, footer p'
        )
      ).slice(0, 180);

      for (const el of blocks) {
        const rect = el.getBoundingClientRect();
        if (rect.width < 12 || rect.height < 6) continue;
        const tag = el.tagName;
        const x = Math.max(1, rect.left * scale);
        const y = Math.max(0, (rect.top + scrollY) * yScale);
        const w = Math.max(1.5, Math.min(mapW - x - 1, rect.width * scale));
        const h = Math.max(1.2, Math.min(24, rect.height * yScale));

        if (tag === 'H1' || tag === 'H2' || tag === 'H3') {
          bCtx.fillStyle = 'rgba(244, 244, 247, 0.52)';
          sCtx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        } else if (tag === 'BUTTON') {
          bCtx.fillStyle = 'rgba(146, 133, 255, 0.42)';
          sCtx.fillStyle = 'rgba(146, 133, 255, 0.95)';
        } else if (tag === 'FIGURE' || tag === 'IMG' || tag === 'PRE') {
          bCtx.fillStyle = 'rgba(244, 244, 247, 0.2)';
          sCtx.fillStyle = 'rgba(244, 244, 247, 0.48)';
        } else {
          bCtx.fillStyle = 'rgba(255, 255, 255, 0.16)';
          sCtx.fillStyle = 'rgba(244, 244, 247, 0.44)';
        }

        bCtx.fillRect(x, y, w, h);
        sCtx.fillRect(x, y, w, h);
      }

      syncTransform();
    };

    const schedulePaint = (delay = 450, force = false) => {
      window.clearTimeout(paintTimer);
      paintTimer = window.setTimeout(() => paintMinimap(force), delay);
    };

    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(syncTransform);
    };

    schedulePaint(80, true);

    const ro = new ResizeObserver(() => {
      schedulePaint(450, false);
    });
    ro.observe(document.body);

    const onResize = () => schedulePaint(250, true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      ro.disconnect();
      window.clearTimeout(paintTimer);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-1/2 right-[12px] z-30 hidden -translate-y-1/2 flex-col items-center gap-[5px] xl:flex"
    >
      <span className="rounded-[4px] border border-[#9285ff]/60 bg-[#171722]/96 px-[6px] py-[2px] font-mono text-[9px] font-bold tracking-wider text-[#b7adff] shadow-[0_4px_14px_rgba(0,0,0,0.45)]">
        {'//J'}
      </span>

      <div className="relative h-[168px] w-[44px] overflow-hidden rounded-[6px] border border-[#9285ff]/60 bg-[#171722]/96 ring-1 ring-white/10 ring-inset shadow-[0_12px_30px_rgba(0,0,0,0.58),0_0_20px_-6px_rgba(146,133,255,0.4)]">
        <span className="pointer-events-none absolute top-0 left-0 z-20 h-[7px] w-[7px] border-t-2 border-l-2 border-[#9285ff]" />
        <span className="pointer-events-none absolute right-0 bottom-0 z-20 h-[7px] w-[7px] border-r-2 border-b-2 border-[#9285ff]" />

        <div
          ref={baseWrapRef}
          className="absolute top-0 left-0 will-change-transform"
          style={{ transform: 'translate3d(0px, 0px, 0px)' }}
        >
          <canvas ref={baseCanvasRef} className="block" />
        </div>

        <div
          ref={viewportBoxRef}
          className="absolute inset-x-[2px] top-[2px] h-[26px] rounded-[2px] border border-[#9285ff]/85 bg-[#9285ff]/14 will-change-transform"
          style={{ transform: 'translate3d(0px, 0px, 0px)' }}
        />

        <div className="animate-minimap-scan absolute inset-0 overflow-hidden motion-reduce:hidden">
          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage: 'linear-gradient(to top, black, transparent 58%)',
              maskImage: 'linear-gradient(to top, black, transparent 58%)',
            }}
          >
            <div className="animate-minimap-scan-counter absolute inset-0">
              <div
                ref={scanWrapRef}
                className="absolute top-0 left-0 will-change-transform"
                style={{ transform: 'translate3d(0px, 0px, 0px)' }}
              >
                <canvas ref={scanCanvasRef} className="block" />
              </div>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-[#9285ff]/25" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-[#9285ff]" />
        </div>
      </div>

      <span
        ref={pctTextRef}
        className="rounded-[4px] border border-[#9285ff]/45 bg-[#171722]/96 px-[6px] py-[2px] font-mono text-[9px] font-bold tracking-wider text-white tabular-nums shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
      >
        00%
      </span>
    </div>
  );
}
