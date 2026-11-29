import type { Locale } from '@/lib/i18n-types';

export type RepoEditionId = 'portfolio-dossier' | 'production-blueprints';

export interface RepoFileNode {
  path: string;
  name: string;
  language: string;
  content: string;
}

export interface RepoCommit {
  hash: string;
  date: string;
  message: string;
}

export interface RepoSnapshot {
  id: RepoEditionId;
  label: string;
  repoName: string;
  branch: string;
  updatedLabel: Record<Locale, string>;
  commitCount: number;
  summary: Record<Locale, string>;
  files: RepoFileNode[];
  commits: RepoCommit[];
}

export const REPO_SNAPSHOTS: Record<RepoEditionId, RepoSnapshot> = {
  'portfolio-dossier': {
    id: 'portfolio-dossier',
    label: 'Portfolio Dossier',
    repoName: 'juleskuy-dossier',
    branch: 'main',
    updatedLabel: { en: 'Updated Nov 2026', id: 'Diperbarui Nov 2026' },
    commitCount: 214,
    summary: {
      en: 'Zulfan Nurrahman (juleskuy) engineer profile, verified career timeline, and ATS vector CV specification.',
      id: 'Profil engineer Zulfan Nurrahman (juleskuy), rekam jejak terverifikasi, dan spesifikasi CV vektor ATS.',
    },
    files: [
      {
        path: 'README.md',
        name: 'README.md',
        language: 'markdown',
        content: `# Zulfan Nurrahman (juleskuy) — Personal Engineering Dossier

Full-Stack & Front-End Web Developer based in Bandung, Indonesia (S.Kom., UNIKOM).

## Verified Production Footprint
- **Rensa ID (2025–2026)**: 12–15 REST APIs, 8-module CMS, Vuex dashboard, 1,500+ monthly visitors, 100% uptime
- **Pancaran Kasih Abadi (2025)**: Custom PHP MVC (18 routes, 14 controllers, 11 models) for 16 branches
- **SpendSense**: Next.js + Firebase + Gemini AI budget advisor, 1,200+ MAU, 90+ PageSpeed
- **Apotikita**: 65% dashboard latency reduction (3.2s -> 1.1s) via SQL composite indexing
- **PLN Kota Bandung**: 50% faster multi-marker Google Maps locator (5s -> 2.5s) for 5,000+ monthly visitors

## Quick Shell Commands
Run \`cv\` to export A4 PDF resume, \`stack\`, \`projects\`, \`socials\`, \`juleprod\`, or \`git log\`.`,
      },
      {
        path: 'src/content/profile.config.ts',
        name: 'profile.config.ts',
        language: 'typescript',
        content: `export const ENGINEER_PROFILE = {
  name: 'Zulfan Nurrahman',
  handle: 'juleskuy',
  role: 'Full-Stack & Front-End Web Developer',
  base: 'Bandung, West Java, Indonesia',
  degree: 'S.Kom., Universitas Komputer Indonesia (2019-2023)',
  email: 'info@juleprod.cloud',
  website: 'https://juleskuy.cloud',
  studio: 'https://juleprod.cloud',
  availability: 'OPEN_FOR_ROLES_AND_FREELANCE',
} as const;`,
      },
      {
        path: 'data/experience.json',
        name: 'experience.json',
        language: 'json',
        content: `{
  "totalProjects": "35+",
  "shippedSystems": "12+",
  "activeSince": 2020,
  "timeline": [
    { "period": "2026-NOW", "company": "Rensa ID", "role": "Backend & Web CMS Developer" },
    { "period": "2025", "company": "Pancaran Kasih Abadi", "role": "Front-End Web Developer" },
    { "period": "2025", "company": "Rensa ID", "role": "Full Stack Web Developer" },
    { "period": "2024", "company": "Jaeda", "role": "Social Media Specialist" },
    { "period": "2020", "company": "PLN Kota Bandung", "role": "Front-End Web Developer" }
  ]
}`,
      },
      {
        path: 'src/lib/resume-pdf.ts',
        name: 'resume-pdf.ts',
        language: 'typescript',
        content: `import { jsPDF } from 'jspdf';

// Generates crisp selectable A4 vector typography instead of DOM screenshot bitmaps.
export function createA4ResumeDocument() {
  return new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
}`,
      },
    ],
    commits: [
      { hash: 'f4c91b2', date: '2026-11-29', message: 'feat(ui): adopt Cold Avant-Garde design system for juleskuy.cloud' },
      { hash: 'b82a4e1', date: '2026-11-24', message: 'feat(pdf): replace html2canvas raster export with selectable jsPDF vectors' },
      { hash: '9e1d7c0', date: '2026-11-18', message: 'feat(data): sync 12 production projects with bilingual EN/ID notes' },
      { hash: '4a71d0f', date: '2026-11-10', message: 'perf(webgl): lock 22-ring typography vortex to instanced GPU draw' },
    ],
  },
  'production-blueprints': {
    id: 'production-blueprints',
    label: 'Production Stack',
    repoName: 'production-stack',
    branch: 'edge',
    updatedLabel: { en: 'Next.js 16 · Laravel · D1', id: 'Next.js 16 · Laravel · D1' },
    commitCount: 186,
    summary: {
      en: 'Reference architecture snippets powering Zulfan’s static edge sites and Laravel + Vue production backends.',
      id: 'Cuplikan arsitektur referensi di balik situs edge statis dan backend produksi Laravel + Vue milik Zulfan.',
    },
    files: [
      {
        path: 'README.md',
        name: 'README.md',
        language: 'markdown',
        content: `# Production Architecture Blueprints

Two primary engineering stacks battle-tested in live client deployments:

1. **Next.js 16 + TypeScript + Edge / Static**:
   - Sub-second TTFB, fluid typography scales, deterministic TypeScript contracts, WCAG AA contrast.
2. **Laravel + Vue/Vuex + MySQL**:
   - Versioned REST APIs (12-15 endpoints), RBAC admin CMS modules, composite SQL index tuning.`,
      },
      {
        path: 'next.config.ts',
        name: 'next.config.ts',
        language: 'typescript',
        content: `import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  images: { unoptimized: true },
};

export default nextConfig;`,
      },
      {
        path: 'routes/api.php',
        name: 'api.php',
        language: 'php',
        content: `<?php

use Illuminate\\Support\\Facades\\Route;
use App\\Http\\Controllers\\Api\\V1\\CatalogController;

Route::prefix('v1')->middleware(['throttle:api'])->group(function () {
    Route::get('/catalog', [CatalogController::class, 'index']);
    Route::get('/catalog/{slug}', [CatalogController::class, 'show']);
});`,
      },
      {
        path: 'migrations/catalog_indexes.sql',
        name: 'catalog_indexes.sql',
        language: 'sql',
        content: `-- Composite index eliminating full table scans on filtered catalog queries
CREATE INDEX idx_products_pub_cat_upd
  ON products (is_published, category_id, updated_at);`,
      },
    ],
    commits: [
      { hash: 'd91b4e1', date: '2026-10-14', message: 'perf(mysql): composite index cuts pharmacy dashboard load 65%' },
      { hash: '7a30f22', date: '2026-09-28', message: 'feat(cms): 8-module RBAC admin dashboard with audit trail' },
      { hash: '5c81e09', date: '2026-09-03', message: 'feat(api): 15 REST endpoints supporting Rensa ID mobile + web' },
    ],
  },
};
