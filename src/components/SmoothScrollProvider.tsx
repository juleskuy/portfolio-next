'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { AsciiRouteCurtain } from './AsciiRouteCurtain';

declare global {
  interface Window {
    __juleLenis?: Lenis | null;
  }
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) {
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
      window.__juleLenis = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      allowNestedScroll: true,
      autoRaf: true,
      anchors: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.3,
    });

    window.__juleLenis = lenis;

    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        lenis.destroy();
        window.__juleLenis = null;
      }
    };

    reduced.addEventListener('change', handlePreferenceChange);

    return () => {
      reduced.removeEventListener('change', handlePreferenceChange);
      lenis.destroy();
      if (window.__juleLenis === lenis) {
        window.__juleLenis = null;
      }
    };
  }, []);

  useEffect(() => {
    const lenis = window.__juleLenis;
    if (!lenis) return;
    if (!window.location.hash) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      {children}
      <AsciiRouteCurtain />
    </MotionConfig>
  );
}
