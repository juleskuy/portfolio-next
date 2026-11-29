# `juleskuy` Authentic Simplified Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor `c:\Users\zulfa\Documents\2026-project\juleskuy` from a section-by-section JuleProd clone into a concise, authentic personal developer portfolio matching original `juleskuy.cloud` (`Hero` with Zulfan's portrait -> `About + Stats` -> `Experience + Education + 3D ASCII J` -> `Technical Toolkit` -> `Projects Grid` -> `Contact Ticket` -> `Simple Footer`) unified with JuleProd's M17 design system (`CheckerFrame`, `SeamTransition`, `SplitConnectorButton`, `OdometerText`, `FloatingNavDock`, `ConnectTicketSection`, `ProfileReadmeModal`, `PageMinimapHud`, `Bios404Screen`), completely removing the IDE shell and WebGL vortex sticky tracks.

**Architecture:** Three-band static-export Next.js App Router layout (`output: 'export'`, bilingual `EN`/`ID`) keeping single-folder static HTML outputs under `out/`. Band 1 (`#f4f4f7` light) hosts the centered portrait Hero and compact About + Stats card; Band 2 (`#111116` dark) hosts Experience + Education (with interactive `AmbientDarkBackdrop` `3D ASCII J`), the 4-column Technical Toolkit matrix (`#toolkit`), and the simplified 2-column Projects grid (`#showcase`, carousel removed); Band 3 (`#f4f4f7` light) hosts `ConnectTicketSection` (`#connect`) and a streamlined `EditorialFooter`. Every component relies on `src/content/profile.ts`, `src/content/projects.json`, and `src/content/i18n/{en,id}.ts`.

**Tech Stack:** Next.js 16.4.6 (App Router, `output: 'export'`), React 19, TypeScript strict, Tailwind CSS v4, Framer Motion, Lucide Icons, Lenis, jsPDF, Vitest 4.

## Global Constraints

- Target repository ONLY: `c:\Users\zulfa\Documents\2026-project\juleskuy` (note: session CWD may start in `juleprod`; always pass explicit paths and `--dir 'c:\Users\zulfa\Documents\2026-project\juleskuy'`). Never edit `juleprod` or `portfolio-next`.
- Contact identity invariants: domain `https://juleskuy.cloud`, studio bridge `https://juleprod.cloud`, contact email `info@juleprod.cloud`.
- Maintain bilingual `en` / `id` key parity (`src/lib/i18n-types.ts`), WCAG accessible names (`aria-label` on `OdometerText` interactive elements & `SplitConnectorButton`), `suppressHydrationWarning` on footer dynamic year, and `0` runtime `/api/*` calls.
- Remove `RepoExplorerIDE`, `repo-snapshots.ts`, `TypographyVortexCanvas`, `HeroDiveTrack`, `ImpactScrollLedger`, `RepoScrollScaleStage`, `FooterResurfaceStage`, and showcase outcome carousel completely.

---

### Task 1: Refactor Domain Contracts, Profile Stats & Bilingual Dictionaries

**Files:**
- Modify: `src/lib/i18n-types.ts:1-109`
- Modify: `src/content/profile.ts:1-66,299-373`
- Modify: `src/content/i18n/en.ts:1-114`
- Modify: `src/content/i18n/id.ts:1-114`
- Modify: `src/lib/__tests__/portfolio-contracts.test.ts:1-78`

**Interfaces:**
- Removes `Messages['impact']`, `Messages['repo']`, `Messages['showcase']['outcomesTitle']`, `Messages['footer']['finalEyebrow'|'finalHeadline'|'finalCta']`, `nav.repo`, `CareerReceiptPhase`, and `getCareerReceiptPhases`.
- Produces `Messages['nav']` (`about`, `experience`, `toolkit`, `work`, `connect`, `archive`, `studio`, `menu`, `close`), `Messages['hero']['greeting']`, `Messages['about']` (`eyebrow`, `heading`, `credentialTag`), and `ABOUT_STATS: AboutStat[]` exported from `src/content/profile.ts`.

- [ ] **Step 1: Update `src/lib/__tests__/portfolio-contracts.test.ts` for authentic personal portfolio contracts (TDD red step)**

```ts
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
```

- [ ] **Step 2: Run contract test to verify failure**

Run: `pnpm --dir 'c:\Users\zulfa\Documents\2026-project\juleskuy' test src/lib/__tests__/portfolio-contracts.test.ts`
Expected: FAIL (`ABOUT_STATS` undefined, `nav.about` missing, `repo` still present).

- [ ] **Step 3: Update `src/lib/i18n-types.ts`, `src/content/profile.ts`, `src/content/i18n/en.ts`, and `src/content/i18n/id.ts`**

Update `src/lib/i18n-types.ts`:

```ts
export const LOCALES = ['en', 'id'] as const;
export type Locale = (typeof LOCALES)[number];

export function isLocale(value: string): value is Locale {
  return value === 'en' || value === 'id';
}

export interface Messages {
  brand: {
    name: string;
    fullName: string;
    role: string;
    location: string;
    statusTicker: string;
  };
  nav: {
    about: string;
    experience: string;
    toolkit: string;
    work: string;
    connect: string;
    archive: string;
    studio: string;
    menu: string;
    close: string;
  };
  hero: {
    greeting: string;
    eyebrow: string;
    headline: string;
    subcopy: string;
    downloadCv: string;
    generatingCv: string;
    quickBio: string;
    studioLink: string;
    scrollHint: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    credentialTag: string;
  };
  experience: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    workTitle: string;
    educationTitle: string;
    toolkitEyebrow: string;
    toolkitHeading: string;
    toolkitSubcopy: string;
  };
  showcase: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    allFilter: string;
    viewAll: string;
    backHome: string;
  };
  connect: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    leftHeader: string;
    leftTag: string;
    rightHeader: string;
    rightTag: string;
    copyEmail: string;
    copiedEmail: string;
    whatsappLabel: string;
    locationLabel: string;
    availabilityLabel: string;
    availabilityValue: string;
    resumeTitle: string;
    resumeBody: string;
    downloadResume: string;
    studioTitle: string;
    studioBody: string;
    visitStudio: string;
  };
  readmeModal: {
    trigger: string;
    title: string;
    subtitle: string;
  };
  footer: {
    navigationLabel: string;
    directLabel: string;
    ecosystemLabel: string;
    replySla: string;
    builtNote: string;
  };
}
```

In `src/content/profile.ts`:
- Replace `export interface CareerReceiptPhase { ... }` with:
```ts
export interface AboutStat {
  key: string;
  value: string;
  label: Record<Locale, string>;
}
```
- Replace `getCareerReceiptPhases` (lines 299-373) with:
```ts
export const ABOUT_STATS: AboutStat[] = [
  {
    key: 'experience',
    value: '4+',
    label: {
      en: 'Years Experience',
      id: 'Tahun Pengalaman',
    },
  },
  {
    key: 'projects',
    value: '12+',
    label: {
      en: 'Shipped Projects',
      id: 'Proyek Dirilis',
    },
  },
  {
    key: 'technologies',
    value: '15+',
    label: {
      en: 'Core Technologies',
      id: 'Teknologi Inti',
    },
  },
];
```

Update `src/content/i18n/en.ts`:

```ts
import type { Messages } from '@/lib/i18n-types';

export const enMessages: Messages = {
  brand: {
    name: 'juleskuy',
    fullName: 'Zulfan Nurrahman',
    role: 'Full-Stack & Front-End Web Developer',
    location: 'Bandung, West Java, Indonesia',
    statusTicker:
      'Zulfan Nurrahman (juleskuy) · Available for Full-Stack & Front-End Roles / Freelance · Bandung, ID (UTC+7)',
  },
  nav: {
    about: 'About',
    experience: 'Experience',
    toolkit: 'Toolkit',
    work: 'Projects',
    connect: 'Contact',
    archive: '12 Projects',
    studio: 'JuleProd',
    menu: 'Menu',
    close: 'Close',
  },
  hero: {
    greeting: 'AVAILABLE FOR ROLES & SELECT BUILDS',
    eyebrow: '@juleskuy · Bandung, Indonesia',
    headline: 'Zulfan Nurrahman',
    subcopy:
      'Full-Stack & Front-End Web Developer building fast, maintainable Next.js, React, and Laravel web applications since 2020.',
    downloadCv: 'Download CV',
    generatingCv: 'Generating PDF',
    quickBio: 'Quick bio',
    studioLink: 'JuleProd Studio',
    scrollHint: 'Scroll to explore',
  },
  about: {
    eyebrow: '001 / About Me',
    heading: 'Engineering reliable web software with personal accountability.',
    credentialTag: 'S.Kom., UNIKOM · Bandung, ID · Since 2020',
  },
  experience: {
    eyebrow: '002 / Experience & Education',
    heading: 'Five roles shipped across web, backend, and UI.',
    subcopy:
      'Hands-on delivery from database schema and REST APIs to responsive interfaces and production optimization.',
    workTitle: 'Work Experience',
    educationTitle: 'Education',
    toolkitEyebrow: '003 / Technical Toolkit',
    toolkitHeading: 'Production stack from frontend UI to SQL.',
    toolkitSubcopy:
      'Chosen for runtime predictability, sub-second loads, and clean handover across teams.',
  },
  showcase: {
    eyebrow: '004 / Featured Projects',
    heading: 'Selected works built for production.',
    subcopy:
      'Full-stack web apps, landing pages, REST webservices, AI bots, and interactive browser builds.',
    allFilter: 'All',
    viewAll: 'View all projects',
    backHome: 'Back to portfolio home',
  },
  connect: {
    eyebrow: '005 / Direct Contact & Resume',
    heading: 'Open for engineering roles & collaboration.',
    subcopy:
      'Reach out directly for full-time engineering roles, technical collaboration, or visit JuleProd Studio for scoped web app engagements.',
    leftHeader: 'DIRECT CHANNELS & SOCIALS',
    leftTag: 'UTC+7 · BANDUNG',
    rightHeader: 'RESUME DOSSIER & STUDIO BRIDGE',
    rightTag: 'PDF + STUDIO',
    copyEmail: 'Copy email',
    copiedEmail: 'Copied to clipboard',
    whatsappLabel: 'WhatsApp',
    locationLabel: 'Location',
    availabilityLabel: 'Status',
    availabilityValue: 'Available for Full-Stack Roles & Freelance',
    resumeTitle: 'ATS-Ready Vector Resume (PDF)',
    resumeBody:
      'Export a crisp A4 PDF generated directly from verified career, education, and project records.',
    downloadResume: 'Download Resume PDF',
    studioTitle: 'Need a scoped web app or retainer?',
    studioBody:
      'Client packages, transparent IDR pricing, project estimators, and structured project briefs live on my founder-led studio.',
    visitStudio: 'Visit juleprod.cloud',
  },
  readmeModal: {
    trigger: 'Quick bio',
    title: 'README ╱ ZULFAN NURRAHMAN',
    subtitle: 'FULL-STACK ENGINEER DOSSIER (JULESKUY)',
  },
  footer: {
    navigationLabel: 'Portfolio',
    directLabel: 'Direct',
    ecosystemLabel: 'Ecosystem',
    replySla: 'Replies within 4 working hours (WIB / UTC+7)',
    builtNote: 'Founder of JuleProd Studio (juleprod.cloud)',
  },
};
```

Update `src/content/i18n/id.ts`:

```ts
import type { Messages } from '@/lib/i18n-types';

export const idMessages: Messages = {
  brand: {
    name: 'juleskuy',
    fullName: 'Zulfan Nurrahman',
    role: 'Full-Stack & Front-End Web Developer',
    location: 'Bandung, Jawa Barat, Indonesia',
    statusTicker:
      'Zulfan Nurrahman (juleskuy) · Terbuka untuk Peran Full-Stack & Front-End / Freelance · Bandung, ID (WIB)',
  },
  nav: {
    about: 'Tentang',
    experience: 'Pengalaman',
    toolkit: 'Keahlian',
    work: 'Proyek',
    connect: 'Kontak',
    archive: '12 Proyek',
    studio: 'JuleProd',
    menu: 'Menu',
    close: 'Tutup',
  },
  hero: {
    greeting: 'TERSEDIA UNTUK KERJA & KOLABORASI',
    eyebrow: '@juleskuy · Bandung, Indonesia',
    headline: 'Zulfan Nurrahman',
    subcopy:
      'Full-Stack & Front-End Web Developer yang membangun aplikasi web Next.js, React, dan Laravel cepat serta terstruktur sejak 2020.',
    downloadCv: 'Unduh CV',
    generatingCv: 'Membuat PDF',
    quickBio: 'Profil singkat',
    studioLink: 'JuleProd Studio',
    scrollHint: 'Gulir ke bawah',
  },
  about: {
    eyebrow: '001 / Tentang Saya',
    heading: 'Merancang perangkat lunak web yang cepat, rapi, dan dapat diandalkan.',
    credentialTag: 'S.Kom., UNIKOM · Bandung, ID · Sejak 2020',
  },
  experience: {
    eyebrow: '002 / Pengalaman & Pendidikan',
    heading: 'Lima pengalaman lintas web, backend, dan antarmuka.',
    subcopy:
      'Eksekusi langsung dari perancangan skema database dan REST API hingga antarmuka responsif dan optimasi produksi.',
    workTitle: 'Pengalaman Kerja',
    educationTitle: 'Pendidikan',
    toolkitEyebrow: '003 / Keahlian Teknis',
    toolkitHeading: 'Stack produksi dari UI frontend hingga SQL.',
    toolkitSubcopy:
      'Dipilih berdasarkan stabilitas runtime, kecepatan muat optimal, dan kemudahan pemeliharaan tim.',
  },
  showcase: {
    eyebrow: '004 / Proyek Pilihan',
    heading: 'Karya pilihan yang berjalan di produksi.',
    subcopy:
      'Aplikasi web full-stack, landing page, webservice REST, bot AI, dan proyek browser interaktif.',
    allFilter: 'Semua',
    viewAll: 'Lihat semua proyek',
    backHome: 'Kembali ke beranda portofolio',
  },
  connect: {
    eyebrow: '005 / Kontak Langsung & Resume',
    heading: 'Terbuka untuk peran engineering & kolaborasi.',
    subcopy:
      'Hubungi langsung untuk posisi full-time, kolaborasi teknis, atau kunjungi JuleProd Studio untuk pemesanan aplikasi web berpaket.',
    leftHeader: 'KANAL LANGSUNG & SOSIAL',
    leftTag: 'WIB · BANDUNG',
    rightHeader: 'DOKUMEN RESUME & JEMBATAN STUDIO',
    rightTag: 'PDF + STUDIO',
    copyEmail: 'Salin email',
    copiedEmail: 'Tersalin ke clipboard',
    whatsappLabel: 'WhatsApp',
    locationLabel: 'Lokasi',
    availabilityLabel: 'Status',
    availabilityValue: 'Tersedia untuk Peran Full-Stack & Freelance',
    resumeTitle: 'Resume Vektor Siap ATS (PDF)',
    resumeBody:
      'Unduh PDF A4 tajam yang dibuat langsung dari data karier, pendidikan, dan daftar proyek terverifikasi.',
    downloadResume: 'Unduh Resume PDF',
    studioTitle: 'Butuh pembuatan web dengan paket & estimasi?',
    studioBody:
      'Daftar paket layanan, harga IDR transparan, kalkulator estimasi, dan formulir brief tersedia lengkap di studio saya.',
    visitStudio: 'Kunjungi juleprod.cloud',
  },
  readmeModal: {
    trigger: 'Profil singkat',
    title: 'README ╱ ZULFAN NURRAHMAN',
    subtitle: 'PROFIL FULL-STACK ENGINEER (JULESKUY)',
  },
  footer: {
    navigationLabel: 'Portofolio',
    directLabel: 'Kontak',
    ecosystemLabel: 'Ekosistem',
    replySla: 'Balasan dalam 4 jam kerja (WIB / UTC+7)',
    builtNote: 'Founder JuleProd Studio (juleprod.cloud)',
  },
};
```

- [ ] **Step 4: Run contract, resume, bios, and routes tests**

Run: `pnpm --dir 'c:\Users\zulfa\Documents\2026-project\juleskuy' test src/lib/__tests__/portfolio-contracts.test.ts src/lib/__tests__/resume-generator.test.ts src/lib/__tests__/bios-keys.test.ts src/lib/__tests__/routes-and-assets.test.ts src/lib/__tests__/bios-audio.test.ts`
Expected: PASS (5 files passed; note global `tsc --noEmit` is verified in Task 4 after remaining UI consumers migrate cleanly).

- [ ] **Step 5: Commit Task 1 changes**

```powershell
git -C 'c:\Users\zulfa\Documents\2026-project\juleskuy' add src/lib/i18n-types.ts src/content/profile.ts src/content/i18n/en.ts src/content/i18n/id.ts src/lib/__tests__/portfolio-contracts.test.ts
git -C 'c:\Users\zulfa\Documents\2026-project\juleskuy' commit -m "refactor: align profile stats and i18n dictionaries for authentic juleskuy structure"
```

---

### Task 2: Streamline Navigation, Choreography, Minimap, Modal, and Footer

**Files:**
- Modify: `src/components/ScrollChoreography.tsx` (remove `TypographyVortexCanvas` import, `HeroDiveTrack`, `ImpactScrollLedger`, `RepoScrollScaleStage`, and `FooterResurfaceStage`)
- Modify: `src/components/FloatingNavDock.tsx` (update `links`/`sectionIds` to `#about`, `#experience`, `#toolkit`, `#showcase`, `#connect`, `/[locale]/portfolio`; remove `repoBleed` state)
- Modify: `src/components/PageMinimapHud.tsx` (remove `jule:repo-bleed` event listener and unused `hidden` bleed toggle)
- Modify: `src/components/ProfileReadmeModal.tsx` (remove `repoBleed` state & `jule:repo-bleed` listener)
- Modify: `src/components/EditorialFooter.tsx` (remove `FooterResurfaceStage` sticky vortex block and update `navLinks` to `#about`, `#experience`, `#toolkit`, `/[locale]/portfolio`, `#connect`)

**Interfaces:**
- Consumes `Messages['nav']`, `Messages['footer']` from Task 1.
- Preserves exported `MotionReveal`, `SplitLineReveal`, `StaircaseRevealItem`, `ShowcaseMotionCard` in `ScrollChoreography.tsx`.

- [ ] **Step 1: Slim down `src/components/ScrollChoreography.tsx`**

Replace `src/components/ScrollChoreography.tsx` so it exports ONLY `MotionReveal`, `SplitLineReveal`, `StaircaseRevealItem`, and `ShowcaseMotionCard`:

```tsx
'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export function MotionReveal({
  children,
  className = '',
  delay = 0,
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.52,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SplitLineReveal({
  text,
  as = 'h2',
  className = '',
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();
  const lines = text.split('\n');

  const content = lines.map((line, idx) => (
    <span
      key={`${idx}-${line}`}
      className="block overflow-hidden py-[0.18em] -my-[0.18em]"
      style={{ clipPath: 'inset(-0.18em 0px)' }}
    >
      <motion.span
        className="block will-change-transform"
        initial={prefersReduced ? false : { y: '108%', opacity: 0.001 }}
        animate={inView || prefersReduced ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0.001 }}
        transition={{
          duration: 0.66,
          delay: idx * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {line}
      </motion.span>
    </span>
  ));

  if (as === 'h1') {
    return (
      <h1 ref={ref} className={className}>
        {content}
      </h1>
    );
  }
  if (as === 'h3') {
    return (
      <h3 ref={ref} className={className}>
        {content}
      </h3>
    );
  }
  return (
    <h2 ref={ref} className={className}>
      {content}
    </h2>
  );
}

export function StaircaseRevealItem({
  children,
  className = '',
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.li
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.54,
        delay: Math.min((index % 3) * 0.07, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.li>
  );
}

export function ShowcaseMotionCard({
  children,
  index,
}: {
  children: ReactNode;
  index: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.56,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 2: Update `FloatingNavDock.tsx` to use authentic sections and remove `repoBleed`**

Update `src/components/FloatingNavDock.tsx`:
- Remove `const [repoBleed, setRepoBleed] = useState(false);` and its `useEffect`.
- Update scrollspy `sectionIds` and `links` to:
```tsx
  const sectionIds = ['about', 'experience', 'toolkit', 'showcase', 'connect'];
```
and
```tsx
  const links = [
    { label: labels.about, href: `/${locale}#about`, anchor: '#about' },
    { label: labels.experience, href: `/${locale}#experience`, anchor: '#experience' },
    { label: labels.toolkit, href: `/${locale}#toolkit`, anchor: '#toolkit' },
    { label: labels.work, href: `/${locale}#showcase`, anchor: '#showcase' },
    { label: labels.connect, href: `/${locale}#connect`, anchor: '#connect' },
    { label: labels.archive, href: `/${locale}/portfolio`, anchor: null },
  ];
```
- Simplify `<header>` & `<nav>` classes to `translate-y-0 opacity-100` / `pointer-events-auto` cleanly (with `p-[8px] ... lg:p-[16px]`).

- [ ] **Step 3: Clean `PageMinimapHud.tsx` and `ProfileReadmeModal.tsx` of `jule:repo-bleed`**

In `src/components/PageMinimapHud.tsx`:
- Remove `const [hidden, setHidden] = useState(false);`, `onBleed`, and `window.addEventListener('jule:repo-bleed', ...)` (`useState` import also unused once removed!). Keep the outer `<div>` classes cleanly as `pointer-events-none fixed top-[16px] right-[16px] z-30 hidden aspect-video h-[54px] transition-all duration-300 lg:block`.

In `src/components/ProfileReadmeModal.tsx`:
- Remove `const [repoBleed, setRepoBleed] = useState(false);`, `onBleed`, `jule:repo-bleed` listener, and replace conditional `repoBleed && !open` wrapper classes with `fixed right-[16px] bottom-[16px] z-40 hidden lg:block`.

- [ ] **Step 4: Simplify `src/components/EditorialFooter.tsx`**

Replace `src/components/EditorialFooter.tsx` so it renders the simple light `#f4f4f7` editorial footer directly (optional `<SeamTransition from="transparent" to="light" />` only when `aboveSurface === 'dark'`, zero `FooterResurfaceStage`, zero `TypographyVortexCanvas`):

```tsx
'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import type { Locale, Messages } from '@/lib/i18n-types';
import { PROFILE } from '@/content/profile';
import { STUDIO_URL } from '@/lib/request-security';
import { BrandMark } from './BrandMark';
import { OdometerText } from './OdometerText';
import { SeamTransition } from './SeamTransition';

export function EditorialFooter({
  locale,
  copy,
  aboveSurface = 'light',
}: {
  locale: Locale;
  copy: Messages['footer'];
  aboveSurface?: 'dark' | 'light';
}) {
  useEffect(() => {
    console.log(
      '%c Designed & Engineered by Zulfan Nurrahman — https://juleskuy.cloud ',
      'border:1px solid #9285ff;padding:6px 10px;border-radius:4px;font-size:12px;'
    );
  }, []);

  const navLinks = [
    { href: `/${locale}#about`, label: locale === 'id' ? 'Tentang' : 'About' },
    { href: `/${locale}#experience`, label: locale === 'id' ? 'Pengalaman' : 'Experience' },
    { href: `/${locale}#toolkit`, label: locale === 'id' ? 'Keahlian' : 'Toolkit' },
    { href: `/${locale}/portfolio`, label: locale === 'id' ? '12 Proyek' : '12 Projects' },
    { href: `/${locale}#connect`, label: locale === 'id' ? 'Kontak & CV' : 'Contact & CV' },
  ];

  const directLinks = [
    { href: `mailto:${PROFILE.email}`, label: 'Email' },
    { href: PROFILE.whatsappUrl, label: 'WhatsApp', external: true },
    { href: PROFILE.github, label: 'GitHub', external: true },
    { href: PROFILE.linkedin, label: 'LinkedIn', external: true },
  ];

  const ecosystemLinks = [
    { href: STUDIO_URL, label: 'JuleProd Studio' },
    { href: `${STUDIO_URL}/${locale}/services`, label: locale === 'id' ? 'Layanan Studio' : 'Studio Services' },
    { href: `${STUDIO_URL}/${locale}/pricing`, label: locale === 'id' ? 'Daftar Harga IDR' : 'IDR Pricing' },
    { href: PROFILE.instagram, label: 'Instagram' },
  ];

  return (
    <footer className="border-t border-[#111116]/12 bg-[#f4f4f7] text-[#111116]">
      {aboveSurface === 'dark' ? (
        <div className="pointer-events-none relative z-20 -mt-[140px] -mb-px lg:-mt-[220px]">
          <SeamTransition from="transparent" to="light" />
        </div>
      ) : null}

      <div className="flex flex-col gap-[56px] px-[16px] pt-[56px] pb-[64px] lg:gap-[72px] lg:px-[80px] lg:pt-[72px] lg:pb-[88px]">
        <div className="grid grid-cols-1 gap-x-[16px] gap-y-[40px] lg:grid-cols-12">
          <div className="flex flex-col items-start gap-[24px] lg:col-span-5">
            <Link
              href={`/${locale}`}
              aria-label="juleskuy Home"
              className="inline-flex items-center gap-[12px] font-mono text-[22px] font-semibold tracking-tight text-[#111116] uppercase lg:text-[26px]"
            >
              <BrandMark tone="light" className="h-[36px] w-[36px] lg:h-[42px] lg:w-[42px]" />
              <span>juleskuy</span>
            </Link>

            <p className="text-body-10 max-w-[420px] text-[#575a6b]">{PROFILE.about[locale]}</p>

            <div className="space-y-[4px] font-mono text-caption-10 text-[#111116] uppercase">
              <p>
                {PROFILE.coords} · {PROFILE.location}
              </p>
              <p className="text-[#4e3bc9]">{PROFILE.email}</p>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-[16px] gap-y-[36px] font-mono text-caption-20 uppercase sm:grid-cols-3 lg:col-span-5 lg:col-start-8"
          >
            <div className="flex flex-col gap-[16px]">
              <p className="text-[#575a6b] normal-case">{copy.navigationLabel}</p>
              <ul className="flex flex-col gap-[8px]">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-label={item.label}
                      className="odometer-trigger inline-flex items-center gap-[8px]"
                    >
                      <OdometerText text={item.label} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-[16px]">
              <p className="text-[#575a6b] normal-case">{copy.directLabel}</p>
              <ul className="flex flex-col gap-[8px]">
                {directLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      aria-label={item.label}
                      className="odometer-trigger inline-flex items-center"
                    >
                      <OdometerText text={item.label} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-[16px]">
              <p className="text-[#575a6b] normal-case">{copy.ecosystemLabel}</p>
              <ul className="flex flex-col gap-[8px]">
                {ecosystemLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.label}
                      className="odometer-trigger inline-flex items-center"
                    >
                      <OdometerText text={item.label} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="flex flex-col gap-[8px] border-t border-[#111116]/15 pt-[24px] font-mono text-caption-20 uppercase lg:flex-row lg:items-center lg:justify-between">
          <p>
            ©{' '}
            <span suppressHydrationWarning className="inline-block w-[4ch] tabular-nums">
              {new Date().getFullYear()}
            </span>{' '}
            Zulfan Nurrahman (juleskuy) — Bandung, ID · {copy.replySla}
          </p>
          <a
            href={STUDIO_URL}
            target="_blank"
            rel="noreferrer"
            className="w-fit text-[#575a6b] transition-colors hover:text-[#111116]"
          >
            {copy.builtNote}
          </a>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 5: Lint modified files in Task 2 and commit**

Run: `pnpm --dir 'c:\Users\zulfa\Documents\2026-project\juleskuy' eslint src/components/ScrollChoreography.tsx src/components/FloatingNavDock.tsx src/components/PageMinimapHud.tsx src/components/ProfileReadmeModal.tsx src/components/EditorialFooter.tsx`
Expected: 0 errors (0 new warnings; pre-existing `no-img-element` warning in `ProfileReadmeModal.tsx` only).

```powershell
git -C 'c:\Users\zulfa\Documents\2026-project\juleskuy' add src/components/ScrollChoreography.tsx src/components/FloatingNavDock.tsx src/components/PageMinimapHud.tsx src/components/ProfileReadmeModal.tsx src/components/EditorialFooter.tsx
git -C 'c:\Users\zulfa\Documents\2026-project\juleskuy' commit -m "refactor: streamline nav dock, footer, and motion choreography without vortex or IDE bleed"
```

---

### Task 3: Create Centered `HeroSection` & `AboutSection`, Tighten `ExperienceToolkitSection` & Strip Carousel from `PortfolioSection`

**Files:**
- Modify: `src/components/HeroResumeAction.tsx` (centered layout support)
- Create: `src/components/HeroSection.tsx` (Opsi A centered personal hero with Zulfan's portrait + M17 `CheckerFrame`)
- Create: `src/components/AboutSection.tsx` (`About Me` card + `ABOUT_STATS` 3-column metrics)
- Modify: `src/components/ExperienceToolkitSection.tsx` (tighter padding + `#toolkit` anchor ID, preserving `AmbientDarkBackdrop` `3D ASCII J`)
- Modify: `src/components/PortfolioSection.tsx` (remove `OUTCOME_SLIDES` & carousel DOM/state/effects, support compact spacing when embedded on home)

**Interfaces:**
- Consumes `ABOUT_STATS`, `PROFILE` from `@/content/profile`, `Messages['hero'|'about'|'experience'|'showcase']` from `@/lib/i18n-types`.
- Produces `HeroSection({ locale, copy })` and `AboutSection({ locale, copy })`.

- [ ] **Step 1: Center `HeroResumeAction.tsx` for the Centered Hero layout**

Update `src/components/HeroResumeAction.tsx`:
- Pass optional `centered?: boolean` (default `true`): center both the button row (`justify-center`) and social row (`justify-center`) when `centered` is true!

```tsx
export function HeroResumeAction({
  locale,
  copy,
  centered = true,
}: {
  locale: Locale;
  copy: Messages['hero'];
  centered?: boolean;
}) {
```
and change `<div className="mt-[28px] space-y-[20px]">` + children containers to include `${centered ? 'justify-center' : ''}` cleanly.

- [ ] **Step 2: Create `src/components/HeroSection.tsx` (Centered Personal Hero with Portrait)**

```tsx
import type { Locale, Messages } from '@/lib/i18n-types';
import { PROFILE } from '@/content/profile';
import { CheckerFrame } from './CheckerFrame';
import { HeroResumeAction } from './HeroResumeAction';
import { MotionReveal, SplitLineReveal } from './ScrollChoreography';

export function HeroSection({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Messages['hero'];
}) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[88svh] flex-col items-center justify-center bg-[#f4f4f7] px-[16px] pt-[124px] pb-[64px] text-center text-[#111116] lg:px-[80px] lg:pt-[144px] lg:pb-[84px]"
    >
      <div className="mx-auto flex w-full max-w-[760px] flex-col items-center">
        <MotionReveal delay={0.02} y={14}>
          <div className="relative mb-[28px]">
            <CheckerFrame
              className="rounded-[18px]"
              innerClassName="rounded-[14px] bg-[#111116] p-[4px]"
            >
              <img
                src={PROFILE.profileImage}
                alt={PROFILE.name}
                width={144}
                height={144}
                className="block h-[120px] w-[120px] rounded-[10px] object-cover object-top sm:h-[140px] sm:w-[140px]"
              />
            </CheckerFrame>
            <span
              title={copy.greeting}
              className="absolute -right-[6px] -bottom-[6px] flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 border-[#f4f4f7] bg-[#111116]"
            >
              <span className="h-[8px] w-[8px] rounded-full bg-[#4ade80]" />
            </span>
          </div>
        </MotionReveal>

        <p className="mb-[12px] inline-flex items-center gap-[8px] rounded-[4px] border border-[#111116]/15 bg-white px-[10px] py-[4px] font-mono text-caption-10 text-[#575a6b] uppercase">
          <span className="h-[6px] w-[6px] rounded-full bg-[#4e3bc9]" aria-hidden="true" />
          <span>{copy.eyebrow}</span>
        </p>

        <SplitLineReveal
          as="h1"
          text={copy.headline}
          className="text-headline-20 font-medium tracking-tight text-balance text-[#111116]"
        />

        <p className="mt-[12px] font-mono text-caption-20 font-medium text-[#4e3bc9] uppercase">
          {PROFILE.title[locale]}
        </p>

        <p className="text-body-20 mt-[16px] max-w-[580px] text-[#575a6b]">{copy.subcopy}</p>

        <HeroResumeAction locale={locale} copy={copy} centered />

        <a
          href="#about"
          className="group mt-[48px] inline-flex items-center gap-[10px] py-[8px] font-mono text-caption-10 whitespace-nowrap text-[#575a6b] uppercase"
        >
          <span className="relative block h-[20px] w-[20px] text-[#111116]" aria-hidden="true">
            <span
              className="animate-hero-scroll-cue absolute rounded-full border border-dotted border-current"
              style={
                {
                  '--ring-from': '8px',
                  '--ring-to': '4.5px',
                  '--ring-from-opacity': 0,
                  '--ring-to-opacity': 0.8,
                } as React.CSSProperties
              }
            />
            <span
              className="animate-hero-scroll-cue absolute rounded-full border border-dotted border-current"
              style={
                {
                  '--ring-from': '4.5px',
                  '--ring-to': '1px',
                  '--ring-from-opacity': 0.8,
                  '--ring-to-opacity': 0.8,
                } as React.CSSProperties
              }
            />
            <span
              className="animate-hero-scroll-cue absolute rounded-full border border-dotted border-current"
              style={
                {
                  '--ring-from': '1px',
                  '--ring-to': '-2.5px',
                  '--ring-from-opacity': 0.8,
                  '--ring-to-opacity': 0,
                } as React.CSSProperties
              }
            />
            <span className="absolute top-1/2 left-1/2 h-[2px] w-[2px] -translate-x-1/2 -translate-y-1/2 bg-current" />
          </span>
          <span className="transition-colors group-hover:text-[#111116]">{copy.scrollHint}</span>
        </a>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create `src/components/AboutSection.tsx`**

```tsx
import type { Locale, Messages } from '@/lib/i18n-types';
import { ABOUT_STATS, PROFILE } from '@/content/profile';
import { CheckerFrame } from './CheckerFrame';
import { MotionReveal, SplitLineReveal } from './ScrollChoreography';

export function AboutSection({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Messages['about'];
}) {
  return (
    <section
      id="about"
      className="scroll-mt-[84px] bg-[#f4f4f7] px-[16px] pt-[24px] pb-[88px] text-[#111116] lg:px-[80px] lg:pt-[40px] lg:pb-[120px]"
    >
      <div className="mx-auto max-w-[1040px]">
        <MotionReveal>
          <CheckerFrame innerClassName="bg-[#111116] p-[24px] text-white sm:p-[36px] lg:p-[48px]">
            <div className="flex flex-wrap items-center justify-between gap-[12px] border-b border-dashed border-white/15 pb-[16px] font-mono text-caption-10 uppercase">
              <span className="text-[#9285ff]">{copy.eyebrow}</span>
              <span className="text-white/60">{copy.credentialTag}</span>
            </div>

            <div className="mt-[28px] grid grid-cols-1 gap-[28px] lg:grid-cols-12 lg:items-start">
              <div className="space-y-[16px] lg:col-span-7">
                <SplitLineReveal
                  as="h2"
                  text={copy.heading}
                  className="text-headline-10 font-medium text-balance text-white"
                />
                <p className="text-body-20 leading-relaxed text-[#d8dae3]">
                  {PROFILE.about[locale]}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-[10px] sm:gap-[12px] lg:col-span-5">
                {ABOUT_STATS.map((stat) => (
                  <div
                    key={stat.key}
                    className="flex flex-col justify-between gap-[10px] rounded-[6px] border border-white/12 bg-white/[0.03] p-[14px] text-center sm:p-[18px]"
                  >
                    <p className="font-mono text-[28px] font-semibold leading-none tracking-tight text-white tabular-nums sm:text-[34px]">
                      {stat.value}
                    </p>
                    <p className="font-mono text-[10px] leading-snug text-white/60 uppercase sm:text-ui">
                      {stat.label[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </CheckerFrame>
        </MotionReveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Tighten `ExperienceToolkitSection.tsx` padding & add `id="toolkit"`**

In `src/components/ExperienceToolkitSection.tsx`:
- Line 20: change `min-h-svh bg-[#111116] px-[16px] pt-[180px] pb-[180px] text-white lg:px-[80px] lg:pt-[260px] lg:pb-[260px]` to `scroll-mt-[72px] bg-[#111116] px-[16px] pt-[112px] pb-[72px] text-white lg:px-[80px] lg:pt-[148px] lg:pb-[96px]`.
- Line 102 (`Technical Toolkit Matrix` wrapper `<div>`): add `id="toolkit"` and `scroll-mt-[88px]` to `className`:
  `<div id="toolkit" className="pointer-events-auto scroll-mt-[88px] col-span-1 mt-[64px] space-y-[28px] border-t border-white/15 pt-[48px] lg:col-span-12">`

- [ ] **Step 5: Strip Outcome Carousel from `src/components/PortfolioSection.tsx`**

In `src/components/PortfolioSection.tsx`:
- Remove `OUTCOME_SLIDES`, `slide`, `isDraggingCarousel`, `carouselRef`, `rubberRef`, `rubberOffset`, `dragStateRef`, `glideRafRef`, `settleTimerRef`, `getSlideCenterScrollLeft`, `animateCarouselTo`, and the carousel `useEffect` (`348-395`).
- Remove the carousel JSX block (`587-780`).
- Remove unused `useEffect` import if unused (keep only `useRef`, `useState`, `type ReactNode` — verify `AsciiShowcaseOverlay` uses `useEffect` + `useRef`! Wait: `AsciiShowcaseOverlay` uses `useEffect` and `useRef`, so keep `useEffect, useRef, useState, type ReactNode`).
- Adjust `<section id="showcase">` padding cleanly depending on `headingAs`:
  - When `headingAs === 'h1'` (`/portfolio` standalone page): `pt-[136px] pb-[120px] lg:pt-[160px] lg:pb-[160px]`
  - When embedded on homepage (`headingAs === 'h2'` right below `#toolkit` inside Band 2): `pt-[72px] pb-[112px] lg:pt-[96px] lg:pb-[148px]` (tight, balanced rhythm into `#connect` SeamTransition).

- [ ] **Step 6: Lint Task 3 components and commit**

Run: `pnpm --dir 'c:\Users\zulfa\Documents\2026-project\juleskuy' eslint src/components/HeroResumeAction.tsx src/components/HeroSection.tsx src/components/AboutSection.tsx src/components/ExperienceToolkitSection.tsx src/components/PortfolioSection.tsx`
Expected: 0 errors (pre-existing `no-img-element` warnings may appear on `HeroSection.tsx` and `PortfolioSection.tsx` cleanly).

```powershell
git -C 'c:\Users\zulfa\Documents\2026-project\juleskuy' add src/components/HeroResumeAction.tsx src/components/HeroSection.tsx src/components/AboutSection.tsx src/components/ExperienceToolkitSection.tsx src/components/PortfolioSection.tsx
git -C 'c:\Users\zulfa\Documents\2026-project\juleskuy' commit -m "feat: add centered HeroSection, AboutSection stats, and remove showcase outcome carousel"
```

---

### Task 4: Rewire Homepage, Delete Removed Files, Full Verification & Live Browser QA

**Files:**
- Modify: `src/app/[locale]/page.tsx`
- Modify: `src/app/[locale]/portfolio/page.tsx` (verify clean footer prop `aboveSurface="dark"`)
- Modify: `src/lib/__tests__/routes-and-assets.test.ts` (assert deleted IDE/Vortex modules stay absent and `HeroSection`/`AboutSection` exist)
- Delete: `src/components/RepoExplorerIDE.tsx`, `src/content/repo-snapshots.ts`, `src/lib/__tests__/shell-path-complete.test.ts`, `src/components/TypographyVortexCanvas.tsx`

- [ ] **Step 1: Rewire `src/app/[locale]/page.tsx` to 3-band authentic personal layout**

```tsx
import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/lib/i18n-types';
import { getDictionary } from '@/content/i18n';
import { PROFILE } from '@/content/profile';
import { buildLocaleMetadata } from '@/lib/metadata';
import { SITE_URL, STUDIO_URL } from '@/lib/request-security';
import { PageMinimapHud } from '@/components/PageMinimapHud';
import { SeamTransition } from '@/components/SeamTransition';
import { FloatingNavDock } from '@/components/FloatingNavDock';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ProfileReadmeModal } from '@/components/ProfileReadmeModal';
import { ExperienceToolkitSection } from '@/components/ExperienceToolkitSection';
import { PortfolioSection } from '@/components/PortfolioSection';
import { ConnectTicketSection } from '@/components/ConnectTicketSection';
import { EditorialFooter } from '@/components/EditorialFooter';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';

  return buildLocaleMetadata({
    locale,
    path: '',
    title: `${PROFILE.name} (${PROFILE.handle}) — Full-Stack & Front-End Web Developer`,
    absoluteTitle: true,
    description: PROFILE.about[locale],
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const m = getDictionary(locale);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: PROFILE.name,
        alternateName: PROFILE.handle,
        jobTitle: PROFILE.title[locale],
        email: PROFILE.email,
        url: SITE_URL,
        image: `${SITE_URL}${PROFILE.profileImage}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bandung',
          addressRegion: 'West Java',
          addressCountry: 'ID',
        },
        sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.instagram, PROFILE.discord, STUDIO_URL],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/${locale}`,
        name: `${PROFILE.name} (${PROFILE.handle})`,
        inLanguage: locale,
        author: { '@id': `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <div className="flex min-h-svh flex-col bg-[#111116]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <FloatingNavDock
        locale={locale}
        labels={m.nav}
        statusTicker={m.brand.statusTicker}
      />

      <main id="main-content" className="relative z-10 flex flex-1 flex-col bg-[#111116]">
        <HeroSection locale={locale} copy={m.hero} />
        <AboutSection locale={locale} copy={m.about} />

        <div className="pointer-events-none relative z-20 -mt-px -mb-[140px] lg:-mb-[220px]">
          <SeamTransition from="light" to="transparent" />
        </div>

        <ExperienceToolkitSection locale={locale} copy={m.experience} />

        <PortfolioSection locale={locale} copy={m.showcase} showLimit={6} />

        <div className="pointer-events-none relative z-20 -mt-[140px] -mb-px lg:-mt-[220px]">
          <SeamTransition from="transparent" to="light" />
        </div>

        <ConnectTicketSection locale={locale} copy={m.connect} />
      </main>

      <PageMinimapHud />

      <ProfileReadmeModal
        locale={locale}
        triggerLabel={m.readmeModal.trigger}
        title={m.readmeModal.title}
        subtitle={m.readmeModal.subtitle}
      />

      <EditorialFooter locale={locale} copy={m.footer} aboveSurface="light" />
    </div>
  );
}
```

And in `src/app/[locale]/portfolio/page.tsx`: pass `aboveSurface="dark"` explicitly on `<EditorialFooter locale={locale} copy={m.footer} aboveSurface="dark" />`.

- [ ] **Step 2: Delete removed files & add structural guard to `src/lib/__tests__/routes-and-assets.test.ts`**

Remove:
- `src/components/RepoExplorerIDE.tsx`
- `src/content/repo-snapshots.ts`
- `src/lib/__tests__/shell-path-complete.test.ts`
- `src/components/TypographyVortexCanvas.tsx`

Add test to `src/lib/__tests__/routes-and-assets.test.ts`:
```ts
  it('excludes IDE shell and WebGL typography vortex modules while keeping authentic components', () => {
    const root = process.cwd();
    expect(fs.existsSync(path.join(root, 'src/components/RepoExplorerIDE.tsx'))).toBe(false);
    expect(fs.existsSync(path.join(root, 'src/content/repo-snapshots.ts'))).toBe(false);
    expect(fs.existsSync(path.join(root, 'src/components/TypographyVortexCanvas.tsx'))).toBe(false);
    expect(fs.existsSync(path.join(root, 'src/components/HeroSection.tsx'))).toBe(true);
    expect(fs.existsSync(path.join(root, 'src/components/AboutSection.tsx'))).toBe(true);
  });
```

- [ ] **Step 3: Run full automated suite (`test`, `typecheck`, `lint`, `build`)**

Run:
```powershell
pnpm --dir 'c:\Users\zulfa\Documents\2026-project\juleskuy' test
pnpm --dir 'c:\Users\zulfa\Documents\2026-project\juleskuy' typecheck
pnpm --dir 'c:\Users\zulfa\Documents\2026-project\juleskuy' lint
pnpm --dir 'c:\Users\zulfa\Documents\2026-project\juleskuy' build
```
Expected: ALL pass cleanly (`5` test files, `0` typecheck errors, `0` eslint errors, `9/9` static routes built into `out/`).

- [ ] **Step 4: Commit cleanly and verify in live Browser QA**

```powershell
git -C 'c:\Users\zulfa\Documents\2026-project\juleskuy' add -A
git -C 'c:\Users\zulfa\Documents\2026-project\juleskuy' commit -m "feat: rewire authentic personal homepage and drop IDE shell and vortex tracks"
```

Start static preview (`Set-Location 'c:\Users\zulfa\Documents\2026-project\juleskuy'; npx --yes serve out -l 4173`), run live `browser` subagent verification across `/en`, `/id`, `/en/portfolio`, `/nonexistent-404`, desktop (`1280x800`) + mobile (`390x844`) — checking Hero portrait renders, About 3 metrics render, `3D ASCII J` Experience/Toolkit renders, 6 projects + `/portfolio` 12 projects render, no IDE shell present, Connect Ticket & Download CV PDF succeed cleanly, simple Footer renders, and `0` console/hydration errors.
