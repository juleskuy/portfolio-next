import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';
import { LOCALES } from '@/lib/i18n-types';

describe('Static Export Routes & Public Assets', () => {
  it('generates sitemap entries for all localized routes', () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    expect(urls).toContain('https://juleskuy.cloud/en');
    expect(urls).toContain('https://juleskuy.cloud/id');
    expect(urls).toContain('https://juleskuy.cloud/en/portfolio');
    expect(urls).toContain('https://juleskuy.cloud/id/portfolio');
    expect(LOCALES).toEqual(['en', 'id']);
  });

  it('configures robots.txt with juleskuy.cloud sitemap', () => {
    const config = robots();
    expect(config.sitemap).toBe('https://juleskuy.cloud/sitemap.xml');
  });

  it('preserves required public assets and Discord verification file', () => {
    const root = process.cwd();
    const required = [
      'public/.well-known/discord',
      'public/_headers',
      'public/_redirects',
      'public/site.webmanifest',
      'public/favicon.ico',
      'public/images/profile.png',
      'public/images/projects/rensa-id.webp',
      'public/images/projects/spendsense.webp',
      'public/og/default-en.png',
      'public/og/default-id.png',
      'public/og/portfolio-en.png',
      'public/og/portfolio-id.png',
    ];
    for (const rel of required) {
      expect(fs.existsSync(path.join(root, rel))).toBe(true);
    }
    for (const ogFile of [
      'public/og/default-en.png',
      'public/og/default-id.png',
      'public/og/portfolio-en.png',
      'public/og/portfolio-id.png',
    ]) {
      const buf = fs.readFileSync(path.join(root, ogFile));
      expect(buf.readUInt32BE(16)).toBe(1200);
      expect(buf.readUInt32BE(20)).toBe(630);
    }
    const discordToken = fs.readFileSync(path.join(root, 'public/.well-known/discord'), 'utf8');
    expect(discordToken.trim()).toBe('dh=d0421b750641267f0d040a7f336a034ee3a5c6fe');
  });

  it('excludes IDE shell and WebGL typography vortex modules while keeping authentic components', () => {
    const root = process.cwd();
    expect(fs.existsSync(path.join(root, 'src/components/RepoExplorerIDE.tsx'))).toBe(false);
    expect(fs.existsSync(path.join(root, 'src/content/repo-snapshots.ts'))).toBe(false);
    expect(fs.existsSync(path.join(root, 'src/components/TypographyVortexCanvas.tsx'))).toBe(false);
    expect(fs.existsSync(path.join(root, 'src/components/HeroSection.tsx'))).toBe(true);
    expect(fs.existsSync(path.join(root, 'src/components/AboutSection.tsx'))).toBe(true);
  });
});
