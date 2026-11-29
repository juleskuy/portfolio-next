export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://juleskuy.cloud';
export const STUDIO_URL = 'https://juleprod.cloud';

export function safeHref(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/')) {
    return trimmed.startsWith('//') ? null : trimmed;
  }
  if (trimmed.startsWith('#')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'mailto:' || parsed.protocol === 'tel:') {
      return trimmed;
    }
    return null;
  } catch {
    return null;
  }
}
