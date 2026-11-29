export function BrandMark({
  className = 'h-5 w-5',
  tone = 'dark',
}: {
  className?: string;
  tone?: 'dark' | 'light';
}) {
  const midFill = tone === 'light' ? '#6f7385' : '#8e92a4';
  const kickerFill = tone === 'light' ? '#4e3bc9' : '#9285ff';

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M15.6 3.5H19L16.3 17C15.8 19.3 14.1 20.6 11.4 20.6H9.3L9.9 17.2H11.3C12.3 17.2 12.9 16.7 13.1 15.6L15.6 3.5Z"
        fill="currentColor"
      />
      <path d="M10.4 5.4H13.5L11.6 15.1H8.4L10.4 5.4Z" fill={midFill} />
      <path d="M4.9 13.4H8.0L7.1 18.1H4.0L4.9 13.4Z" fill={kickerFill} />
    </svg>
  );
}
