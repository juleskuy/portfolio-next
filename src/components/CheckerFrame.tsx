import type { ReactNode } from 'react';

export function CheckerFrame({
  children,
  className = '',
  innerClassName = '',
  bleed = false,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  bleed?: boolean;
}) {
  return (
    <div
      className={`checker-frame shadow-[var(--shadow-dock)] ring-1 ring-black transition-[border-radius,padding] duration-300 ${
        bleed ? 'rounded-none p-0' : 'rounded-[8px] p-[6px] lg:p-[8px]'
      } ${className}`}
    >
      <div
        className={`overflow-hidden bg-[#111116] ring-1 ring-white/10 transition-[border-radius] duration-300 ${
          bleed ? 'rounded-none' : 'rounded-[4px]'
        } ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
