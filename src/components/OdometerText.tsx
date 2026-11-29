'use client';

const SCRAMBLE_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#';

export function OdometerText({
  text,
  animate = true,
}: {
  text: string;
  animate?: boolean;
}) {
  if (!animate) {
    return (
      <>
        <span className="sr-only">{text}</span>
        <span aria-hidden="true" className="inline-flex items-center">
          {text}
        </span>
      </>
    );
  }

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex items-center">
        {Array.from(text).map((ch, idx) => {
          if (ch === ' ') {
            return (
              <span
                key={`sp-${idx}`}
                className="inline-block w-[0.35em]"
                style={{ height: '1em', lineHeight: '1em' }}
              >
                &nbsp;
              </span>
            );
          }
          const seed = ch.charCodeAt(0) + idx * 7;
          const frames = [
            ch,
            SCRAMBLE_ALPHABET[(seed + 3) % SCRAMBLE_ALPHABET.length],
            SCRAMBLE_ALPHABET[(seed + 11) % SCRAMBLE_ALPHABET.length],
            SCRAMBLE_ALPHABET[(seed + 19) % SCRAMBLE_ALPHABET.length],
            SCRAMBLE_ALPHABET[(seed + 29) % SCRAMBLE_ALPHABET.length],
            ch,
          ];
          return (
            <span
              key={`c-${idx}`}
              className="relative inline-block overflow-hidden align-baseline"
              style={{ height: '1em', lineHeight: '1em' }}
            >
              <span className="invisible">{ch}</span>
              <span
                className="absolute inset-x-0 top-0 flex flex-col motion-safe:transition-transform"
                style={{
                  transform: 'translateY(calc(var(--odometer-progress, 0) * -5em))',
                  transitionDuration: '520ms',
                  transitionDelay: `calc(var(--odometer-progress, 0) * ${Math.min(idx * 28, 280)}ms)`,
                  transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)',
                }}
              >
                {frames.map((glyph, fIdx) => (
                  <span
                    key={fIdx}
                    className="block text-center"
                    style={{ height: '1em', lineHeight: '1em' }}
                  >
                    {glyph}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}
