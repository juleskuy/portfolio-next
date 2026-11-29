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

  it('keeps complete career history (5 experiences, 2 education, 4 toolkit layers, 3 about stats)', () => {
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
      en: getDictionary('en'),
      id: getDictionary('id'),
    });
    expect(serialized).not.toMatch(/front[\s-]?end/i);
  });

  it('contains all 12 projects with valid safeHref targets and unique IDs', () => {
    expect(projectsRaw.projects).toHaveLength(12);
    const ids = new Set(projectsRaw.projects.map((p) => p.id));
    expect(ids.size).toBe(12);
    for (const project of projectsRaw.projects) {
      if (project.url) expect(safeHref(project.url)).toBe(project.url);
      if (project.github) expect(safeHref(project.github)).toBe(project.github);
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
    expect(en).not.toHaveProperty('repo');
    expect(en).not.toHaveProperty('impact');
  });

  it('builds valid locale metadata with hreflang alternates', () => {
    const meta = buildLocaleMetadata({
      locale: 'id',
      path: '/portfolio',
      title: 'Portofolio',
      description: '12 proyek web produksi.',
    });
    expect(meta.alternates?.canonical).toBe('https://juleskuy.cloud/id/portfolio');
    expect(meta.alternates?.languages?.en).toBe('https://juleskuy.cloud/en/portfolio');
  });
});
