'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { OdometerText } from './OdometerText';

/**
 * Concept 05 angled bevel connector with inlaid 11deg Electric Iris slash blade.
 */
export function HorizontalConnector({ height = 30 }: { height?: number }) {
  return (
    <div
      data-connector=""
      aria-hidden="true"
      className="relative -mx-[2px] flex w-[12px] shrink-0 items-center justify-center"
      style={{ height: `${height}px` }}
    >
      <svg
        viewBox="0 0 12 30"
        fill="none"
        className="h-full w-full overflow-visible"
        preserveAspectRatio="none"
      >
        <path
          d="M 0 0 L 3 0 L 6 4 L 9 0 L 12 0 L 12 30 L 9 30 L 6 26 L 3 30 L 0 30 Z"
          fill="currentColor"
        />
        <path
          d="M 6.9 6.5 L 8.5 6.5 L 5.1 23.5 L 3.5 23.5 Z"
          fill="#9285ff"
        />
      </svg>
    </div>
  );
}

/**
 * Vertical angled bevel connector matching Concept 05 geometry.
 */
export function VerticalConnector({ width = 30 }: { width?: number }) {
  return (
    <span data-connector="" aria-hidden="true" className="flex justify-center">
      <div
        className="relative -my-[2px] flex h-[10px] items-center justify-center"
        style={{ width: `${width}px` }}
      >
        <svg
          viewBox="0 0 30 10"
          fill="none"
          className="h-full w-full overflow-visible"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 0 L 30 0 L 30 2.5 L 26 5 L 30 7.5 L 30 10 L 0 10 L 0 7.5 L 4 5 L 0 2.5 Z"
            fill="currentColor"
          />
          <path
            d="M 9.5 4.1 L 21.5 4.1 L 20.5 5.9 L 8.5 5.9 Z"
            fill="#9285ff"
          />
        </svg>
      </div>
    </span>
  );
}

interface SplitConnectorButtonProps {
  leftText: string;
  rightText: string;
  ariaLabel?: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  variant?: 'dark' | 'light';
  pulseDot?: boolean;
  className?: string;
  fullWidthMobile?: boolean;
  fullWidth?: boolean;
}

/**
 * Concept 05 11deg slanted-chamber CTA button with OdometerText and Iris arrow blade.
 */
export function SplitConnectorButton({
  leftText,
  rightText,
  ariaLabel,
  href,
  external = false,
  onClick,
  type = 'button',
  disabled = false,
  variant = 'dark',
  pulseDot = false,
  className = '',
  fullWidthMobile = false,
  fullWidth = false,
}: SplitConnectorButtonProps) {
  const combinedLabel = [leftText, rightText].filter(Boolean).join(' ').trim();
  const resolvedLabel = ariaLabel ?? combinedLabel;
  const isDark = variant === 'dark';

  const chassisTone = isDark
    ? 'bg-[#14141e] text-white ring-1 ring-[#9285ff]/45 shadow-[0_12px_26px_-10px_rgba(17,17,22,0.55)] hover:bg-[#1c1c2b] hover:ring-[#9285ff]'
    : 'bg-[#f4f4f7] text-[#111116] ring-1 ring-[#9285ff]/55 shadow-[0_12px_28px_-10px_rgba(146,133,255,0.42)] hover:bg-white hover:ring-[#9285ff]';

  const bladeTone = isDark
    ? 'bg-[#9285ff] text-[#111116] group-hover:bg-[#a99dff]'
    : 'bg-[#4e3bc9] text-white group-hover:bg-[#5e4be0]';

  const cornerTickTone = isDark ? 'border-[#9285ff]' : 'border-[#4e3bc9]';
  const widthClass = fullWidth ? 'w-full' : fullWidthMobile ? 'w-full lg:w-fit' : 'w-fit';

  const baseClass = `odometer-trigger group relative inline-flex ${widthClass} h-[48px] min-w-0 max-w-full shrink-0 cursor-pointer items-stretch overflow-hidden rounded-[7px] font-mono text-[12px] sm:text-body-10 font-semibold tracking-[0.04em] sm:tracking-[0.06em] whitespace-nowrap uppercase transition-[background-color,box-shadow,transform] duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 ${chassisTone} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 z-20 h-[8px] w-[8px] rounded-tl-[7px] border-t-2 border-l-2 ${cornerTickTone}`}
      />
      <span
        data-text=""
        className={`inline-flex min-w-0 items-center gap-[6px] sm:gap-[9px] px-[12px] sm:px-[18px] transition-colors lg:pr-[20px] lg:pl-[22px] ${
          fullWidth
            ? 'flex-1 justify-center'
            : fullWidthMobile
              ? 'flex-1 justify-center lg:flex-initial'
              : ''
        }`}
      >
        {pulseDot ? (
          <span
            aria-hidden="true"
            className="relative flex h-[7px] w-[7px] shrink-0"
          >
            <span
              className={`animate-status-ping absolute inline-flex h-full w-full rounded-full ${
                isDark ? 'bg-[#9285ff]' : 'bg-[#4e3bc9]'
              }`}
            />
            <span
              className={`relative inline-flex h-[7px] w-[7px] rounded-full ${
                isDark ? 'bg-[#9285ff]' : 'bg-[#4e3bc9]'
              }`}
            />
          </span>
        ) : null}
        <span className="min-w-0 truncate">
          <OdometerText text={combinedLabel} />
        </span>
      </span>

      <span
        aria-hidden="true"
        style={{ clipPath: 'polygon(10px 0, 100% 0, 100% 100%, 0 100%)' }}
        className={`inline-flex w-[40px] sm:w-[48px] shrink-0 items-center justify-center pl-[5px] sm:pl-[6px] transition-colors duration-200 ${bladeTone}`}
      >
        <ArrowUpRight className="h-[16px] w-[16px] stroke-[2.5] transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />
      </span>
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={resolvedLabel}
          onClick={onClick}
          className={baseClass}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} aria-label={resolvedLabel} onClick={onClick} className={baseClass}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={resolvedLabel}
      className={baseClass}
    >
      {inner}
    </button>
  );
}
