import type { Metadata } from 'next';
import type { Locale } from '@/lib/i18n-types';
import { SITE_URL } from '@/lib/request-security';

export interface PageMetadataInput {
  locale: Locale;
  path: string;
  title: string;
  absoluteTitle?: boolean;
  description: string;
  image?: string;
}

export function buildLocaleMetadata(input: PageMetadataInput): Metadata {
  const normalizedPath = input.path === '/' ? '' : input.path;
  const canonicalUrl = `${SITE_URL}/${input.locale}${normalizedPath}`;
  const ogImagePath = input.image ?? '/images/profile.png';
  const ogImageUrl = ogImagePath.startsWith('http')
    ? ogImagePath
    : `${SITE_URL}${ogImagePath}`;
  const fullTitle = input.absoluteTitle
    ? input.title
    : `${input.title} | Zulfan Nurrahman (juleskuy)`;

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${SITE_URL}/en${normalizedPath}`,
        id: `${SITE_URL}/id${normalizedPath}`,
        'x-default': `${SITE_URL}/en${normalizedPath}`,
      },
    },
    openGraph: {
      title: fullTitle,
      description: input.description,
      url: canonicalUrl,
      siteName: 'Zulfan Nurrahman (juleskuy)',
      locale: input.locale === 'id' ? 'id_ID' : 'en_US',
      alternateLocale: [input.locale === 'id' ? 'en_US' : 'id_ID'],
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@juleskuy',
      creator: '@juleskuy',
      title: fullTitle,
      description: input.description,
      images: [ogImageUrl],
    },
  };
}
