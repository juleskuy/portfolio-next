'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Locale } from '@/lib/i18n-types';
import { playBiosPostBeep, unlockBiosAudio } from '@/lib/bios-audio';
import { STUDIO_URL } from '@/lib/request-security';

const BIOS_NON_REBOOT_KEYS = new Set([
  'Tab',
  'Shift',
  'CapsLock',
  'AltGraph',
  'Control',
  'Meta',
  'Alt',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  'Escape',
  'F1',
  'F11',
  'Delete',
]);

export function shouldBiosKeyTriggerReboot(
  key: string,
  mode: 'post' | 'setup' | 'boot',
  targetIsInteractive: boolean
): boolean {
  if (BIOS_NON_REBOOT_KEYS.has(key)) {
    return false;
  }
  if (mode === 'post') {
    if (targetIsInteractive && (key === 'Enter' || key === ' ')) {
      return false;
    }
    return true;
  }
  return key === 'Enter' && !targetIsInteractive;
}

export function Bios404Screen({
  locale = 'en',
  variant = '404',
  onReboot,
}: {
  locale?: Locale;
  variant?: '404' | 'crash';
  onReboot?: () => void;
}) {
  const router = useRouter();
  const [mode, setMode] = useState<'post' | 'setup' | 'boot'>('post');

  const handleReboot = useCallback(() => {
    unlockBiosAudio();
    playBiosPostBeep();
    if (onReboot) {
      onReboot();
    } else {
      router.push(`/${locale}`);
    }
  }, [locale, onReboot, router]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      unlockBiosAudio();
      if (e.key === 'F1' || e.key === 'Delete') {
        e.preventDefault();
        playBiosPostBeep();
        setMode('setup');
        return;
      }
      if (e.key === 'Escape' || e.key === 'F11') {
        e.preventDefault();
        playBiosPostBeep();
        setMode('boot');
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }
      const targetIsInteractive =
        e.target instanceof HTMLElement && Boolean(e.target.closest('a, button'));
      if (shouldBiosKeyTriggerReboot(e.key, mode, targetIsInteractive)) {
        e.preventDefault();
        handleReboot();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleReboot, mode]);

  const innerScreen = (
    <div
      role="alert"
      aria-label="JuleBios System POST (easter egg). Press any key to reboot."
      onClick={() => {
        if (mode === 'post') handleReboot();
      }}
      className="bios-scanlines fixed inset-0 z-[70] flex cursor-pointer flex-col bg-[#0000a8] font-mono text-caption-10 text-[#c6c6c6] selection:bg-[#d4d4d4] selection:text-[#0000a8]"
    >
      <div className="relative flex shrink-0 items-center justify-between gap-[12px] bg-[#a8a8a8] px-[16px] py-[4px] font-semibold text-[#000080]">
        <span>JULEBIOS(C)2026 Zulfan Nurrahman (juleskuy)</span>
        <span className="hidden sm:inline">v2.0</span>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col overflow-auto px-[16px] py-[16px] sm:px-[40px] sm:py-[24px]">
        <div className="space-y-[2px] leading-[1.6] break-words whitespace-pre-wrap">
          {mode === 'post' ? (
            <>
              <div>BIOS Date: 11/29/2026  11:12:00  Ver: 2.0</div>
              <div className="text-white">Zulfan Web Core(tm) Portfolio CPU @ 3.40GHz</div>
              <div>Speed: 3400 MHz</div>
              <div className="h-[22px]" />
              <div className="text-[#54fcfc]">
                Press DEL/F1 to run Setup,  ESC/F11 for Boot Menu
              </div>
              <div className="text-[#54fcfc]">
                Initializing Static Edge Routes .... Done.
              </div>
              <div className="text-white">65536MB OK</div>
              <div className="h-[22px]" />
              <div>
                {variant === 'crash'
                  ? 'Auto-Detecting Portfolio Storage after rm -rf / ...'
                  : 'Auto-Detecting Route Table (HTTP 404) ...'}
              </div>
              <div className="pl-[16px]">
                {variant === 'crash' ? 'SATA Port0 : None (deleted)' : 'Route Port0 : None'}
              </div>
              <div className="pl-[16px]">
                {variant === 'crash' ? 'SATA Port1 : None' : 'Route Port1 : None'}
              </div>
              <div className="h-[22px]" />
              <div>
                {variant === 'crash'
                  ? 'Reboot and Select proper Boot device (no real files were harmed)'
                  : 'Reboot and Select proper Route'}
              </div>
              <div>
                {variant === 'crash'
                  ? 'or Press any key to restore the Portfolio Shell session'
                  : 'or Press any key to return to juleskuy.cloud'}
              </div>
            </>
          ) : mode === 'setup' ? (
            <div onClick={(e) => e.stopPropagation()} className="max-w-[680px] space-y-[6px]">
              <div className="text-white">=== JULEBIOS CMOS SETUP UTILITY (v2.0) ===</div>
              <div className="h-[10px]" />
              <div className="text-[#54fcfc]">Primary Locale ......... EN / ID (Bilingual Static Export)</div>
              <div>Engineer ............... Zulfan Nurrahman (juleskuy)</div>
              <div>Base ................... Bandung, Indonesia (WIB / UTC+7)</div>
              <div>Core Stack ............. Next.js 16 · React 19 · TypeScript · Laravel · Vue</div>
              <div>Email .................. info@juleprod.cloud</div>
              <div>Studio Bridge .......... {STUDIO_URL}</div>
              <div className="pt-[16px]">
                <button
                  type="button"
                  onClick={() => setMode('post')}
                  className="bg-[#a8a8a8] px-[10px] py-[2px] font-semibold text-[#000080] hover:bg-white"
                >
                  [ Back to POST ]
                </button>
              </div>
            </div>
          ) : (
            <div onClick={(e) => e.stopPropagation()} className="max-w-[540px] space-y-[8px]">
              <div className="text-white">=== JULEBIOS BOOT MENU — SELECT ROUTE ===</div>
              <div className="h-[8px]" />
              <ul className="space-y-[6px] text-[#54fcfc]">
                <li>
                  <Link href={`/${locale}`} onClick={() => onReboot?.()} className="underline hover:text-white">
                    1. /{locale} — Portfolio Home
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/portfolio`} onClick={() => onReboot?.()} className="underline hover:text-white">
                    2. /{locale}/portfolio — All 12 Shipped Projects
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}#experience`} onClick={() => onReboot?.()} className="underline hover:text-white">
                    3. /{locale}#experience — Work Experience &amp; Toolkit
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}#connect`} onClick={() => onReboot?.()} className="underline hover:text-white">
                    4. /{locale}#connect — Contact &amp; Resume PDF
                  </Link>
                </li>
                <li>
                  <a href={STUDIO_URL} target="_blank" rel="noreferrer" className="underline hover:text-white">
                    5. juleprod.cloud — Founder-Led Web Studio
                  </a>
                </li>
              </ul>
              <div className="pt-[12px]">
                <button
                  type="button"
                  onClick={() => setMode('post')}
                  className="bg-[#a8a8a8] px-[10px] py-[2px] font-semibold text-[#000080] hover:bg-white"
                >
                  [ Back to POST ]
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex shrink-0 items-center justify-between gap-[12px] bg-[#a8a8a8] px-[16px] py-[4px] font-semibold text-[#000080]"
      >
        <button
          type="button"
          onClick={handleReboot}
          className="flex cursor-pointer items-center gap-[8px] text-left hover:underline"
        >
          <span>{mode === 'post' ? 'Press any key to reboot' : 'Halted — click to reboot'}</span>
          <span
            aria-hidden="true"
            className="animate-cursor-blink inline-block h-[14px] w-[8px] bg-[#000080] align-middle"
          />
        </button>

        <div className="flex items-center gap-[16px]">
          <button
            type="button"
            onClick={() => {
              unlockBiosAudio();
              playBiosPostBeep();
              setMode('setup');
            }}
            className="cursor-pointer hover:underline"
          >
            F1: Setup
          </button>
          <button
            type="button"
            onClick={() => {
              unlockBiosAudio();
              playBiosPostBeep();
              setMode('boot');
            }}
            className="cursor-pointer hover:underline"
          >
            ESC: Boot Menu
          </button>
        </div>
      </div>
    </div>
  );

  if (variant === 'crash') {
    return innerScreen;
  }

  return (
    <main>
      <h1 className="sr-only">404: Page not found</h1>
      <Link href={`/${locale}`} className="sr-only">
        {locale === 'id' ? 'Kembali ke beranda' : 'Back to the homepage'}
      </Link>
      {innerScreen}
    </main>
  );
}
