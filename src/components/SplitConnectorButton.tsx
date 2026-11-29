'use client';

import Link from 'next/link';
import { OdometerText } from './OdometerText';

export function HorizontalConnector({ height = 26 }: { height?: number }) {
  return (
    <div
      data-connector=""
      aria-hidden="true"
      className="-mx-px flex w-[6px] shrink-0 flex-col"
      style={{ height: `${height}px` }}
    >
      <div
        className="h-[4px] w-full shrink-0 bg-current"
        style={{
          clipPath:
            'path("M 0 0 H 1 C 1 1.1046 1.8954 2 3 2 C 4.1046 2 5 1.1046 5 0 H 6 V 4 H 0 Z")',
        }}
      />
      <div className="-my-px w-full grow bg-current" />
      <div
        className="h-[4px] w-full shrink-0 bg-current"
        style={{
          clipPath:
            'path("M 0 0 H 6 V 4 H 5 C 5 2.8954 4.1046 2 3 2 C 1.8954 2 1 2.8954 1 4 H 0 Z")',
        }}
      />
    </div>
  );
}

export function VerticalConnector({ width = 28 }: { width?: number }) {
  return (
    <span data-connector="" aria-hidden="true" className="flex justify-center">
      <div className="-my-px flex h-[6px] flex-row" style={{ width: `${width}px` }}>
        <div
          className="h-full w-[4px] shrink-0 bg-current"
          style={{
            clipPath:
              'path("M 0 0 H 4 V 6 H 0 V 5 C 1.1046 5 2 4.1046 2 3 C 2 1.8954 1.1046 1 0 1 Z")',
          }}
        />
        <div className="-mx-px h-full grow bg-current" />
        <div
          className="h-full w-[4px] shrink-0 bg-current"
          style={{
            clipPath:
              'path("M 0 0 H 4 V 1 C 2.8954 1 2 1.8954 2 3 C 2 4.1046 2.8954 5 4 5 V 6 H 0 Z")',
          }}
        />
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
  const resolvedLabel = ariaLabel ?? `${leftText} ${rightText}`.trim();
  const palette =
    variant === 'dark'
      ? '[&_[data-text]]:bg-[#111116] [&_[data-text]]:text-white [&_[data-connector]]:text-[#111116] hover:[&_[data-text]]:bg-black hover:[&_[data-connector]]:text-black'
      : '[&_[data-text]]:bg-[#d8dae3] [&_[data-text]]:text-[#111116] [&_[data-connector]]:text-[#d8dae3] hover:[&_[data-text]]:bg-white hover:[&_[data-connector]]:text-white';

  const widthClass = fullWidth ? 'w-full' : fullWidthMobile ? 'w-full lg:w-fit' : 'w-fit';

  const baseClass = `odometer-trigger relative inline-flex ${widthClass} min-w-0 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap font-mono text-caption-20 sm:text-body-10 uppercase disabled:pointer-events-none disabled:opacity-50 ${palette} ${className}`;

  const inner = (
    <>
      <span
        data-text=""
        className="inline-flex h-[48px] items-center rounded-[8px] px-[14px] transition-colors sm:px-[20px] lg:px-[24px]"
      >
        <OdometerText text={leftText} animate={!disabled} />
      </span>
      <HorizontalConnector />
      <span
        data-text=""
        className={`inline-flex h-[48px] items-center rounded-[8px] px-[14px] transition-colors sm:px-[20px] lg:px-[24px] ${
          fullWidth
            ? 'flex-1 justify-center'
            : fullWidthMobile
              ? 'flex-1 justify-center lg:flex-initial'
              : ''
        }`}
      >
        <OdometerText text={rightText} animate={!disabled} />
      </span>
      {pulseDot ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[8px] right-[8px] flex h-[6px] w-[6px]"
        >
          <span className="animate-status-ping absolute inline-flex h-[6px] w-[6px] rounded-full bg-[#9285ff]" />
          <span className="relative inline-flex h-[6px] w-[6px] rounded-full bg-[#9285ff]" />
        </span>
      ) : null}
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
          className={baseClass}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} aria-label={resolvedLabel} className={baseClass}>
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
