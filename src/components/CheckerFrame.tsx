import type { ReactNode } from 'react';

/**
 * Concept 05 diagonal 11deg slash-hatch architectural bezel with Electric Iris corner ticks.
 */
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
      className={`checker-frame relative shadow-[var(--shadow-dock)] ring-1 ring-[#9285ff]/25 transition-[border-radius,padding] duration-300 ${
        bleed ? 'rounded-none p-0 ring-0' : 'rounded-[6px] p-[6px] lg:p-[8px]'
      } ${className}`}
    >
      {!bleed ? (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-[9px] w-[9px] rounded-tl-[6px] border-t-2 border-l-2 border-[#9285ff]/75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-[9px] w-[9px] rounded-tr-[6px] border-t-2 border-r-2 border-[#9285ff]/75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-[9px] w-[9px] rounded-bl-[6px] border-b-2 border-l-2 border-[#9285ff]/75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-[9px] w-[9px] rounded-br-[6px] border-r-2 border-b-2 border-[#9285ff]/75"
          />
        </>
      ) : null}
      <div
        className={`overflow-hidden bg-[#09090b] ring-1 ring-white/12 transition-[border-radius] duration-300 ${
          bleed ? 'rounded-none' : 'rounded-[3px]'
        } ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
