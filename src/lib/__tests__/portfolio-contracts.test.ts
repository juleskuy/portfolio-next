import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import projectsRaw from '@/content/projects.json';
import {
  ABOUT_STATS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  TOOLKIT_LAYERS,
} from '@/content/profile';
import { getDictionary } from '@/content/i18n';
import { safeHref, SITE_URL, STUDIO_URL } from '@/lib/request-security';
import { buildLocaleMetadata } from '@/lib/metadata';
import { isLocale } from '@/lib/i18n-types';

const PUBLIC_DIR = path.resolve(__dirname, '../../../public');

function collectKeys(obj: unknown, prefix = ''): string[] {
  if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
    return [prefix];
  }
  return Object.entries(obj).flatMap(([k, v]) =>
    collectKeys(v, prefix ? `${prefix}.${k}` : k)
  );
}

describe('Juleskuy Portfolio Contracts', () => {
  it('uses info@juleprod.cloud and juleskuy.cloud across profile and site URLs', () => {
    expect(PROFILE.email).toBe('info@juleprod.cloud');
    expect(SITE_URL).toBe('https://juleskuy.cloud');
    expect(STUDIO_URL).toBe('https://juleprod.cloud');
    expect(PROFILE.github).toBe('https://github.com/juleskuy');
  });

  it('keeps complete career history (5 experiences, 2 education, 4 toolkit layers, 3 about stats) with zero Front-End copy', () => {
    expect(EXPERIENCES).toHaveLength(5);
    expect(EDUCATION).toHaveLength(2);
    expect(TOOLKIT_LAYERS).toHaveLength(4);
    expect(ABOUT_STATS).toHaveLength(3);
    expect(ABOUT_STATS.map((s) => s.value)).toEqual(['4+', '12+', '15+']);
    expect(PROFILE.title.en).toBe('Full-Stack Web Developer');
    expect(PROFILE.title.id).toBe('Full-Stack Web Developer');

    const serialized = JSON.stringify({
      PROFILE,
      EXPERIENCES,
      TOOLKIT_LAYERS,
      projectsRaw,
      en: getDictionary('en'),
      id: getDictionary('id'),
    });
    expect(serialized).not.toMatch(/front[\s-]?end/i);
    expect(serialized).not.toMatch(/freelance/i);
    expect(serialized).not.toMatch(/[—–―]/);
  });

  it('contains 12 curated projects with valid linkTypes, safeHref targets, and existing media assets', () => {
    expect(projectsRaw.projects).toHaveLength(12);
    const ids = new Set(projectsRaw.projects.map((p) => p.id));
    expect(ids.size).toBe(12);
    expect(ids.has('manpower-event')).toBe(true);
    expect(ids.has('sman23-pkg')).toBe(true);

    const allowedLinkTypes = new Set(['client', 'live', 'app-store', 'demo', 'internal']);

    for (const project of projectsRaw.projects) {
      expect(allowedLinkTypes.has(project.linkType)).toBe(true);
      if (project.url) expect(safeHref(project.url)).toBe(project.url);
      if (project.github) expect(safeHref(project.github)).toBe(project.github);

      expect(project.image).toMatch(/^\/images\/projects\/[a-z0-9-]+\.webp$/);
      const fullImg = path.join(PUBLIC_DIR, project.image.replace(/^\//, ''));
      const smImg = fullImg.replace(/\.webp$/, '-sm.webp');
      expect(fs.existsSync(fullImg)).toBe(true);
      expect(fs.existsSync(smImg)).toBe(true);

      if (project.video) {
        expect(project.video).toMatch(/^\/videos\/projects\/[a-z0-9-]+\.webm$/);
        const videoFile = path.join(PUBLIC_DIR, project.video.replace(/^\//, ''));
        expect(fs.existsSync(videoFile)).toBe(true);
      }
    }
  });

  it('sanitizes unsafe protocols in safeHref', () => {
    expect(safeHref('javascript:alert(1)')).toBeNull();
    expect(safeHref('data:text/html,<script>')).toBeNull();
    expect(safeHref('//evil.com')).toBeNull();
    expect(safeHref('mailto:info@juleprod.cloud')).toBe('mailto:info@juleprod.cloud');
    expect(safeHref('/en/portfolio')).toBe('/en/portfolio');
    expect(safeHref('https://juleprod.cloud')).toBe('https://juleprod.cloud');
  });

  it('enforces exact key parity and authentic nav/about shape between EN and ID dictionaries', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('id')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    const en = getDictionary('en');
    const id = getDictionary('id');
    expect(collectKeys(id).sort()).toEqual(collectKeys(en).sort());
    expect(en.nav).toHaveProperty('about');
    expect(en.nav).toHaveProperty('toolkit');
    expect(en.nav).not.toHaveProperty('archive');
    expect(en).not.toHaveProperty('repo');
    expect(en).not.toHaveProperty('impact');
  });

  it('builds valid locale metadata with hreflang alternates, 1200x630 OG images, and full-name branding', () => {
    const enHomeMeta = buildLocaleMetadata({
      locale: 'en',
      path: '',
      title: 'Zulfan Nurrahman - Full-Stack Web Developer',
      absoluteTitle: true,
      description: 'Full-Stack Web Developer in Bandung.',
    });
    expect(enHomeMeta.openGraph?.locale).toBe('en_US');
    expect(enHomeMeta.twitter).toMatchObject({ card: 'summary_large_image', site: '@juleskuy' });
    expect(
      (enHomeMeta.openGraph?.images as Array<{ url: string; width: number; height: number }>)[0]
    ).toMatchObject({
      url: 'https://juleskuy.cloud/og/default-en.png',
      width: 1200,
      height: 630,
    });

    const idPortfolioMeta = buildLocaleMetadata({
      locale: 'id',
      path: '/portfolio',
      title: 'Semua Proyek',
      description: 'Kumpulan proyek web oleh Zulfan Nurrahman.',
      image: '/og/portfolio-id.png',
    });
    expect(idPortfolioMeta.alternates?.canonical).toBe('https://juleskuy.cloud/id/portfolio');
    expect(idPortfolioMeta.alternates?.languages?.en).toBe('https://juleskuy.cloud/en/portfolio');
    expect(idPortfolioMeta.openGraph?.siteName).toBe('Zulfan Nurrahman');
    expect(
      (idPortfolioMeta.openGraph?.images as Array<{ url: string; width: number; height: number }>)[0]
    ).toMatchObject({
      url: 'https://juleskuy.cloud/og/portfolio-id.png',
      width: 1200,
      height: 630,
    });
    expect(getDictionary('en').brand.name).toBe('Zulfan Nurrahman');
    expect(getDictionary('id').brand.name).toBe('Zulfan Nurrahman');
  });
});
