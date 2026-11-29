import type { MetadataRoute } from 'next';
import { LOCALES } from '@/lib/i18n-types';
import { SITE_URL } from '@/lib/request-security';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/portfolio'];
  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  for (const path of paths) {
    for (const locale of LOCALES) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: path === '' ? 1.0 : 0.85,
        alternates: {
          languages: {
            en: `${SITE_URL}/en${path}`,
            id: `${SITE_URL}/id${path}`,
          },
        },
      });
    }
  }

  return entries;
}
