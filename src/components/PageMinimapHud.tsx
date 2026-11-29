'use client';

import { useEffect, useRef, useState } from 'react';

export function PageMinimapHud() {
  const [hidden, setHidden] = useState(false);
  const baseCanvasRef = useRef<HTMLCanvasElement>(null);
  const scanCanvasRef = useRef<HTMLCanvasElement>(null);
  const baseWrapRef = useRef<HTMLDivElement>(null);
  const scanWrapRef = useRef<HTMLDivElement>(null);
  const viewportBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let paintTimer = 0;
    let scrollRaf = 0;
    let mapHeight = 140;
    let maxScroll = 1;
    let lastDocW = 0;
    let lastDocH = 0;

    const syncTransform = () => {
      scrollRaf = 0;
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const hudHeight = 54;
      const maxOffset = Math.max(0, mapHeight - hudHeight);
      const ty = `translate3d(0px, ${(-(ratio * maxOffset)).toFixed(1)}px, 0px)`;
      if (baseWrapRef.current) baseWrapRef.current.style.transform = ty;
      if (scanWrapRef.current) scanWrapRef.current.style.transform = ty;
      if (viewportBoxRef.current) viewportBoxRef.current.style.top = `${(3 + ratio * 30).toFixed(1)}px`;
    };

    const paintMinimap = (force = false) => {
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

      const mapW = 96;
      const scale = mapW / docW;
      const scaledH = Math.min(1400, Math.max(54, Math.round(docH * scale)));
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

      bCtx.fillStyle = '#1a1a22';
      bCtx.fillRect(0, 0, mapW, scaledH);
      sCtx.fillStyle = '#24242f';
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
          bCtx.fillStyle = 'rgba(244, 244, 247, 0.22)';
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
        const w = Math.max(2, Math.min(mapW - x - 1, rect.width * scale));
        const h = Math.max(1.2, Math.min(28, rect.height * yScale));

        if (tag === 'H1' || tag === 'H2' || tag === 'H3') {
          bCtx.fillStyle = 'rgba(244, 244, 247, 0.48)';
          sCtx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        } else if (tag === 'BUTTON') {
          bCtx.fillStyle = 'rgba(146, 133, 255, 0.36)';
          sCtx.fillStyle = 'rgba(146, 133, 255, 0.95)';
        } else if (tag === 'FIGURE' || tag === 'IMG' || tag === 'PRE') {
          bCtx.fillStyle = 'rgba(244, 244, 247, 0.18)';
          sCtx.fillStyle = 'rgba(244, 244, 247, 0.46)';
        } else {
          bCtx.fillStyle = 'rgba(255, 255, 255, 0.16)';
          sCtx.fillStyle = 'rgba(244, 244, 247, 0.45)';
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

    const onBleed = (e: Event) => {
      setHidden(Boolean((e as CustomEvent<boolean>).detail));
    };

    schedulePaint(80, true);
    const ro = new ResizeObserver(() => schedulePaint(450, false));
    ro.observe(document.body);

    const onResize = () => schedulePaint(250, true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('jule:repo-bleed', onBleed);
    return () => {
      ro.disconnect();
      window.clearTimeout(paintTimer);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('jule:repo-bleed', onBleed);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed top-[16px] right-[16px] z-30 hidden aspect-video h-[54px] transition-all duration-300 lg:block ${
        hidden ? '-translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-[#111116]/92 ring-1 ring-white/15 ring-inset">
        <div
          ref={baseWrapRef}
          className="absolute top-0 left-0 will-change-transform"
          style={{ transform: 'translate3d(0px, 0px, 0px)' }}
        >
          <canvas ref={baseCanvasRef} className="block" />
        </div>

        <div
          ref={viewportBoxRef}
          className="absolute inset-x-[2px] h-[14px] rounded-[2px] border border-white/40 bg-white/5"
          style={{ top: '3px' }}
        />

        <div className="animate-minimap-scan absolute inset-0 overflow-hidden motion-reduce:hidden">
          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage: 'linear-gradient(to top, black, transparent 60%)',
              maskImage: 'linear-gradient(to top, black, transparent 60%)',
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
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[#9285ff]/25" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-[#9285ff]" />
          <div className="absolute -bottom-[2px] -left-[2px] h-[4px] w-[4px] rounded-full bg-[#9285ff]" />
          <div className="absolute -right-[2px] -bottom-[2px] h-[4px] w-[4px] rounded-full bg-[#9285ff]" />
        </div>
      </div>
    </div>
  );
}
