# Juleskuy Personal Portfolio Revamp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Cold Avant-Garde bilingual (`en` & `id`) static-export personal developer portfolio for Zulfan Nurrahman (`juleskuy`) at `c:\Users\zulfa\Documents\2026-project\juleskuy`, mirroring JuleProd's exact design tokens, motion choreography, interactive IDE/ASCII systems, and merging personal CV data with all 12 projects.

**Architecture:** Next.js 16 App Router configured with `output: 'export'` and `images: { unoptimized: true }` generates static HTML for `/en`, `/id`, `/en/portfolio`, `/id/portfolio`, `/404`, `/sitemap.xml`, and `/robots.txt` using pure typed TypeScript i18n dictionaries (`en.ts`, `id.ts`) without server middleware or database dependencies. Reusable Cold Avant-Garde UI primitives are decomposed into focused single-responsibility modules under `src/components/`, and resume export uses native vector `jsPDF` typography instead of `html2canvas` screenshots.

**Tech Stack:** Next.js 16 (`^16.4.6`), React 19 (`^19.2.4`), TypeScript 5 (`^5.9.3`), Tailwind CSS 4 (`@tailwindcss/postcss`), Framer Motion (`^14.14.0`), Lenis (`^1.3.29`), Geist (`^1.7.2`), Lucide React (`^0.563.0`), jsPDF (`^4.0.0`), Vitest (`^4.0.18`).

## Global Constraints

- Target directory: `c:\Users\zulfa\Documents\2026-project\juleskuy` (must never modify `juleprod` or `portfolio-next` source directories).
- Domain: `https://juleskuy.cloud`; sibling studio cross-link: `https://juleprod.cloud`.
- Contact email: `info@juleprod.cloud` (explicitly requested override; never use older email addresses).
- Phone / WhatsApp: `+62 812 2217 9661` / `https://wa.me/6281222179661`.
- Social profiles: GitHub `https://github.com/juleskuy`, LinkedIn `https://www.linkedin.com/in/juleskuy`, Instagram `https://www.instagram.com/zulfann22/`, Discord `https://discord.com/users/344847173386502149`.
- Static export only (`output: 'export'`): zero `/api/*` routes, zero `next/headers` runtime calls, zero `next-intl` runtime middleware, `export const dynamic = 'force-static'` on `sitemap.ts` and `robots.ts`.
- Palette 1:1 with JuleProd M17 Cold Avant-Garde: Frost Paper `#f4f4f7`, Obsidian `#111116`, Deep Black `#000000`, Dark Grey `#575a6b`, Chrome Steel `#d8dae3`, Mid Grey `#c4c7d4`, Electric Iris `#9285ff`, Indigo `#4e3bc9`, Fonts `Geist Sans` + `Geist Mono`.
- Reduced motion (`prefers-reduced-motion: reduce`): Lenis disabled, WebGL2/ASCII canvases render static resting frames, `AsciiRouteCurtain` bypassed.
- Preserve `public/.well-known/discord` token `dh=d0421b750641267f0d040a7f336a034ee3a5c6fe`.

---

## File Structure Map

```text
juleskuy/
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
├── vitest.config.ts
├── .gitignore
├── public/
│   ├── .well-known/discord
│   ├── _headers
│   ├── _redirects
│   ├── site.webmanifest
│   ├── favicon.ico / favicon.svg / favicon-96x96.png / apple-touch-icon.png
│   ├── web-app-manifest-192x192.png / web-app-manifest-512x512.png
│   └── images/
│       ├── profile.png
│       ├── profile-casual.webp
│       └── projects/{rensa-id.webp,spendsense.webp}
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── not-found.tsx
    │   ├── robots.ts
    │   ├── sitemap.ts
    │   └── [locale]/
    │       ├── layout.tsx
    │       ├── page.tsx
    │       ├── not-found.tsx
    │       └── portfolio/page.tsx
    ├── content/
    │   ├── profile.ts
    │   ├── projects.json
    │   ├── repo-snapshots.ts
    │   └── i18n/{en.ts,id.ts,index.ts}
    ├── lib/
    │   ├── i18n-types.ts
    │   ├── request-security.ts
    │   ├── metadata.ts
    │   ├── bios-audio.ts
    │   ├── resume-generator.ts
    │   └── __tests__/{portfolio-contracts.test.ts,resume-generator.test.ts,routes-and-assets.test.ts}
    └── components/
        ├── BrandMark.tsx
        ├── Icons.tsx
        ├── OdometerText.tsx
        ├── SplitConnectorButton.tsx
        ├── CheckerFrame.tsx
        ├── SeamTransition.tsx
        ├── PageMinimapHud.tsx
        ├── AmbientDarkBackdrop.tsx
        ├── TypographyVortexCanvas.tsx
        ├── AsciiRouteCurtain.tsx
        ├── SmoothScrollProvider.tsx
        ├── Bios404Screen.tsx
        ├── ScrollChoreography.tsx
        ├── FloatingNavDock.tsx
        ├── ProfileReadmeModal.tsx
        ├── HeroResumeAction.tsx
        ├── EditorialFooter.tsx
        ├── ExperienceToolkitSection.tsx
        ├── RepoExplorerIDE.tsx
        ├── PortfolioSection.tsx
        └── ConnectTicketSection.tsx
```

---

### Task 1: Project Scaffold, Config, Assets & Global Styles

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`, `.gitignore`
- Create: `src/app/globals.css`
- Create: `public/.well-known/discord`, `public/_headers`, `public/_redirects`, `public/site.webmanifest`
- Copy: static images and icons from `c:\Users\zulfa\Documents\2026-project\juleprod\public` into `public/`

**Interfaces:**
- Produces: Installed `node_modules/`, Cold Avant-Garde Tailwind v4 `@theme inline` CSS tokens and keyframes in `src/app/globals.css`, `output: 'export'` Next.js config, Vitest path alias `@/* -> ./src/*`.

- [ ] **Step 1: Write project config files (`package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`, `.gitignore`)**

Create `package.json`:
```json
{
  "name": "juleskuy",
  "version": "2.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "typecheck": "tsc --noEmit",
    "test": "vitest run"
  },
  "dependencies": {
    "clsx": "^2.1.1",
    "framer-motion": "^14.14.0",
    "geist": "^1.7.2",
    "jspdf": "^4.0.0",
    "lenis": "^1.3.29",
    "lucide-react": "^0.563.0",
    "next": "^16.4.6",
    "react": "^19.2.4",
    "react-dom": "^19.2.4",
    "tailwind-merge": "^3.4.0"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.2.1",
    "@types/node": "^22.13.0",
    "@types/react": "^19.2.14",
    "@types/react-dom": "^19.2.3",
    "eslint": "^9.39.0",
    "eslint-config-next": "16.4.6",
    "postcss": "^8.5.6",
    "tailwindcss": "^4.2.1",
    "typescript": "^5.9.3",
    "vitest": "^4.0.18"
  }
}
```

Create `tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts"
  ],
  "exclude": ["node_modules", "out"]
}
```

Create `next.config.ts`:
```ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

Create `postcss.config.mjs`:
```js
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};

export default config;
```

Create `eslint.config.mjs`:
```js
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
]);

export default eslintConfig;
```

Create `vitest.config.ts`:
```ts
import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

Create `.gitignore`:
```text
node_modules/
.next/
out/
.env.local
.env*.local
*.tsbuildinfo
.playwright-mcp/
```

- [ ] **Step 2: Create `src/app/globals.css` with exact Cold Avant-Garde tokens, fluid scale, ticket notches, checkered frames, and animations**

```css
@import "tailwindcss";

@theme inline {
  --color-off-white: #f4f4f7;
  --color-obsidian: #111116;
  --color-black-deep: #000000;
  --color-dark-grey: #575a6b;
  --color-ghost-grey: #d8dae3;
  --color-mid-grey: #c4c7d4;
  --color-signal: #9285ff;

  --color-bg: #f4f4f7;
  --color-surface: #ffffff;
  --color-surface-subtle: #e7e8ee;
  --color-border: #d0d2dc;
  --color-border-input: #575a6b;
  --color-text: #111116;
  --color-text-muted: #575a6b;
  --color-accent: #4e3bc9;
  --color-accent-hover: #3f2eb0;
  --color-on-accent: #ffffff;
  --color-danger: #dc2626;
  --color-success: #15803d;
  --color-warning: #b45309;

  --color-dark-bg: #111116;
  --color-dark-surface: #1a1a22;
  --color-dark-elevated: #24242f;
  --color-dark-border: rgba(255, 255, 255, 0.14);
  --color-dark-border-input: rgba(255, 255, 255, 0.25);
  --color-dark-text: #ffffff;
  --color-dark-text-muted: #d8dae3;
  --color-dark-accent: #9285ff;
  --color-on-dark-accent: #0e0e17;
  --color-dark-danger: #f87171;
  --color-dark-success: #4ade80;
  --color-dark-warning: #fbbf24;

  --font-sans: var(--font-geist-sans), ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace;

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-pill: 9999px;

  --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.06);
  --shadow-dock: 0 10px 30px rgba(0, 0, 0, 0.4);
  --shadow-modal: 0 24px 64px rgba(0, 0, 0, 0.65);
}

:root {
  color-scheme: light;
  --ascii-transition-bg: #111116;
  --ascii-transition-color: #f4f4f7;
  --fluid-min-w: 375;
  --fluid-max-w: 1600;
  --fluid-slope: calc((100vw - 375px) / (1600 - 375));

  --text-display-10: clamp(112px, calc(112px + (240 - 112) * var(--fluid-slope)), 240px);
  --text-headline-20: clamp(38px, calc(38px + (76 - 38) * var(--fluid-slope)), 76px);
  --text-headline-10: clamp(30px, calc(30px + (48 - 30) * var(--fluid-slope)), 48px);
  --text-body-30: clamp(16px, calc(16px + (24 - 16) * var(--fluid-slope)), 24px);
  --text-body-20: clamp(14px, calc(14px + (18 - 14) * var(--fluid-slope)), 18px);
  --text-body-10: clamp(14px, calc(14px + (16 - 14) * var(--fluid-slope)), 16px);
  --text-caption-20: clamp(13px, calc(13px + (15 - 13) * var(--fluid-slope)), 15px);
  --text-caption-10: clamp(12px, calc(12px + (13 - 12) * var(--fluid-slope)), 13px);
  --text-ui: 12px;
  --text-ui-20: 16px;
}

html {
  scroll-behavior: smooth;
  background-color: #111116;
  color: #111116;
}

html.lenis,
html.lenis body {
  height: auto;
  scroll-behavior: auto;
}

.lenis:not(.lenis-autoToggle).lenis-stopped {
  overflow: clip;
}

.lenis [data-lenis-prevent],
.lenis [data-lenis-prevent-wheel],
.lenis [data-lenis-prevent-touch] {
  overscroll-behavior: contain;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}

body {
  font-family: var(--font-sans);
  background-color: #111116;
  color: #111116;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.text-display-10 {
  font-size: var(--text-display-10);
  line-height: 0.84;
  letter-spacing: -0.045em;
  font-weight: 500;
}

.text-headline-20 {
  font-size: var(--text-headline-20);
  line-height: 1;
  letter-spacing: -0.025em;
  font-weight: 500;
}

.text-headline-10 {
  font-size: var(--text-headline-10);
  line-height: 1.1;
  letter-spacing: -0.02em;
  font-weight: 500;
}

.text-body-30 {
  font-size: var(--text-body-30);
  line-height: 1.25;
}

.text-body-20 {
  font-size: var(--text-body-20);
  line-height: 1.45;
}

.text-body-10 {
  font-size: var(--text-body-10);
  line-height: 1.45;
}

.text-caption-20 {
  font-size: var(--text-caption-20);
  line-height: 1.25;
}

.text-caption-10 {
  font-size: var(--text-caption-10);
  line-height: 1.25;
}

.text-ui {
  font-size: var(--text-ui);
  line-height: 1.25;
}

:focus-visible {
  outline: 2px solid #9285ff;
  outline-offset: 2px;
}

#repo-terminal-input:focus-visible {
  outline: none;
}

.checker-frame {
  background-color: #000000;
  background-image: repeating-conic-gradient(
    rgba(255, 255, 255, 0.22) 0% 25%,
    transparent 0% 50%
  );
  background-size: 4px 4px;
}

.ticket-notches {
  --notch: 12px;
  --notch-stops: transparent calc(var(--notch) - 0.5px), black var(--notch);
  -webkit-mask-image:
    radial-gradient(circle at var(--notch-a, 0 100%), var(--notch-stops)),
    radial-gradient(circle at var(--notch-b, 100% 100%), var(--notch-stops));
  mask-image:
    radial-gradient(circle at var(--notch-a, 0 100%), var(--notch-stops)),
    radial-gradient(circle at var(--notch-b, 100% 100%), var(--notch-stops));
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
}

@media (min-width: 1024px) {
  .ticket-notches {
    --notch: 14px;
  }
}

.ticket-notch-left {
  --notch-a: 0 100%;
  --notch-b: 100% 100%;
}

.ticket-notch-right {
  --notch-a: 0 1px;
  --notch-b: 100% 1px;
}

@media (min-width: 1024px) {
  .ticket-notch-left {
    --notch-a: 100% 0;
    --notch-b: 100% 100%;
  }

  .ticket-notch-right {
    --notch-a: 1px 0;
    --notch-b: 1px 100%;
  }
}

.ticket-perforation {
  background: repeating-linear-gradient(
    90deg,
    currentColor 0 5px,
    transparent 5px 10px
  );
}

@media (min-width: 1024px) {
  .ticket-perforation {
    background: repeating-linear-gradient(
      180deg,
      currentColor 0 5px,
      transparent 5px 10px
    );
  }
}

.odometer-trigger {
  --odometer-progress: 0;
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .odometer-trigger:hover,
  .odometer-trigger:focus-visible {
    --odometer-progress: 1;
  }
}

.bios-scanlines {
  background-image: repeating-linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.16) 0px,
    rgba(0, 0, 0, 0.16) 1px,
    transparent 1px,
    transparent 3px
  );
}

@keyframes statusPing {
  0% {
    opacity: 0.55;
    transform: scale(1);
  }
  75%,
  100% {
    opacity: 0;
    transform: scale(2.6);
  }
}

.animate-status-ping {
  animation: statusPing 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes heroScrollCue {
  0% {
    inset: var(--ring-from);
    opacity: var(--ring-from-opacity);
  }
  100% {
    inset: var(--ring-to);
    opacity: var(--ring-to-opacity);
  }
}

.animate-hero-scroll-cue {
  animation: heroScrollCue 1.8s linear infinite;
}

@keyframes minimapScan {
  0% {
    opacity: 1;
    transform: translateY(-101%);
  }
  30% {
    opacity: 1;
    transform: translateY(0);
  }
  38%,
  100% {
    opacity: 0;
    transform: translateY(0);
  }
}

@keyframes minimapScanCounter {
  0% {
    transform: translateY(101%);
  }
  30%,
  100% {
    transform: translateY(0);
  }
}

.animate-minimap-scan {
  animation: minimapScan 5s ease-in-out infinite;
}

.animate-minimap-scan-counter {
  animation: minimapScanCounter 5s ease-in-out infinite;
}

@keyframes cursorBlink {
  0%,
  49.9% {
    opacity: 1;
  }
  50%,
  100% {
    opacity: 0;
  }
}

.animate-cursor-blink {
  animation: cursorBlink 0.9s steps(1, end) infinite;
}

@keyframes marqyL {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-marquee {
  animation: marqyL 22s linear infinite;
}

@keyframes ledgerSweep {
  0% {
    left: 2%;
  }
  50% {
    left: 88%;
  }
  100% {
    left: 2%;
  }
}

.animate-ledger-sweep {
  animation: ledgerSweep 4.5s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-marquee,
  .animate-status-ping,
  .animate-hero-scroll-cue,
  .animate-minimap-scan,
  .animate-minimap-scan-counter,
  .animate-cursor-blink,
  .animate-ledger-sweep {
    animation: none;
  }
}

.scrollbar-thin {
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.22) transparent;
}
.scrollbar-thin::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
.scrollbar-thin::-webkit-scrollbar-track {
  background: transparent;
}
.scrollbar-thin::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.22);
  border-radius: 4px;
}

.no-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
```

- [ ] **Step 3: Create static hosting files and copy verified media assets**

Create `public/.well-known/discord` (exact token preserved):
```text
dh=d0421b750641267f0d040a7f336a034ee3a5c6fe
```

Create `public/_headers`:
```text
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable

/images/*
  Cache-Control: public, max-age=31536000, immutable
```

Create `public/_redirects`:
```text
/portfolio  /en/portfolio  302
/id/work    /id/portfolio  301
/en/work    /en/portfolio  301
```

Create `public/site.webmanifest`:
```json
{
  "name": "Zulfan Nurrahman (juleskuy)",
  "short_name": "juleskuy",
  "description": "Personal developer portfolio of Zulfan Nurrahman (juleskuy) — Full-Stack & Front-End Web Engineer in Bandung, Indonesia.",
  "start_url": "/en",
  "icons": [
    {
      "src": "/web-app-manifest-192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/web-app-manifest-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable any"
    }
  ],
  "theme_color": "#111116",
  "background_color": "#111116",
  "display": "standalone"
}
```

Copy binary image and favicon assets from `c:\Users\zulfa\Documents\2026-project\juleprod\public` into `c:\Users\zulfa\Documents\2026-project\juleskuy\public`:
```powershell
New-Item -ItemType Directory -Force -Path 'public\images\projects' | Out-Null
Copy-Item 'c:\Users\zulfa\Documents\2026-project\juleprod\public\favicon.ico' 'public\favicon.ico'
Copy-Item 'c:\Users\zulfa\Documents\2026-project\juleprod\public\favicon.svg' 'public\favicon.svg'
Copy-Item 'c:\Users\zulfa\Documents\2026-project\juleprod\public\favicon-96x96.png' 'public\favicon-96x96.png'
Copy-Item 'c:\Users\zulfa\Documents\2026-project\juleprod\public\apple-touch-icon.png' 'public\apple-touch-icon.png'
Copy-Item 'c:\Users\zulfa\Documents\2026-project\juleprod\public\web-app-manifest-192x192.png' 'public\web-app-manifest-192x192.png'
Copy-Item 'c:\Users\zulfa\Documents\2026-project\juleprod\public\web-app-manifest-512x512.png' 'public\web-app-manifest-512x512.png'
Copy-Item 'c:\Users\zulfa\Documents\2026-project\juleprod\public\images\profile.png' 'public\images\profile.png'
Copy-Item 'c:\Users\zulfa\Documents\2026-project\juleprod\public\images\profile-casual.webp' 'public\images\profile-casual.webp'
Copy-Item 'c:\Users\zulfa\Documents\2026-project\juleprod\public\images\projects\rensa-id.webp' 'public\images\projects\rensa-id.webp'
Copy-Item 'c:\Users\zulfa\Documents\2026-project\juleprod\public\images\projects\spendsense.webp' 'public\images\projects\spendsense.webp'
```

- [ ] **Step 4: Install dependencies and verify toolchain**

Run: `pnpm install`
Expected: Lockfile created and packages installed cleanly without peer/resolve errors.

- [ ] **Step 5: Commit Task 1**

```bash
git add package.json pnpm-lock.yaml tsconfig.json next.config.ts postcss.config.mjs eslint.config.mjs vitest.config.ts .gitignore src/app/globals.css public
git commit -m "chore: scaffold juleskuy config, design tokens, and static assets"
```

---

### Task 2: Domain Data, Security Helpers, i18n Dictionaries & Contract Tests (TDD)

**Files:**
- Create: `src/lib/i18n-types.ts`, `src/lib/request-security.ts`, `src/lib/metadata.ts`
- Create: `src/content/profile.ts`, `src/content/projects.json`, `src/content/repo-snapshots.ts`
- Create: `src/content/i18n/en.ts`, `src/content/i18n/id.ts`, `src/content/i18n/index.ts`
- Test: `src/lib/__tests__/portfolio-contracts.test.ts`

**Interfaces:**
- Produces:
  - `LOCALES`, `type Locale`, `isLocale(value: string): value is Locale`, `type Messages`
  - `SITE_URL`, `STUDIO_URL`, `safeHref(raw: string | null | undefined): string | null`
  - `buildLocaleMetadata(input: PageMetadataInput): Metadata`
  - `PROFILE`, `EXPERIENCES`, `EDUCATION`, `TOOLKIT_LAYERS`, `getCareerReceiptPhases(locale: Locale)`
  - `REPO_SNAPSHOTS`, `type RepoEditionId`, `type RepoSnapshot`, `type RepoFileNode`, `type RepoCommit`
  - `getDictionary(locale: Locale): Messages`

- [ ] **Step 1: Write the failing contract test (`src/lib/__tests__/portfolio-contracts.test.ts`)**

```ts
import { describe, it, expect } from 'vitest';
import projectsRaw from '@/content/projects.json';
import { PROFILE, EXPERIENCES, EDUCATION, TOOLKIT_LAYERS, getCareerReceiptPhases } from '@/content/profile';
import { REPO_SNAPSHOTS } from '@/content/repo-snapshots';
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

  it('keeps complete career history (5 experiences, 2 education, 4 toolkit layers)', () => {
    expect(EXPERIENCES).toHaveLength(5);
    expect(EDUCATION).toHaveLength(2);
    expect(TOOLKIT_LAYERS).toHaveLength(4);
    expect(getCareerReceiptPhases('en')).toHaveLength(4);
    expect(getCareerReceiptPhases('id')).toHaveLength(4);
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

  it('enforces exact key parity between EN and ID dictionaries', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('id')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    const enKeys = collectKeys(getDictionary('en')).sort();
    const idKeys = collectKeys(getDictionary('id')).sort();
    expect(idKeys).toEqual(enKeys);
  });

  it('exposes dual repo snapshots with valid file entries', () => {
    expect(REPO_SNAPSHOTS['portfolio-dossier'].files.length).toBeGreaterThanOrEqual(4);
    expect(REPO_SNAPSHOTS['production-blueprints'].files.length).toBeGreaterThanOrEqual(4);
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

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test`
Expected: FAIL — missing modules `@/content/projects.json`, `@/content/profile`, `@/lib/request-security`, etc.

- [ ] **Step 3: Implement `src/lib/i18n-types.ts`, `src/lib/request-security.ts`, and `src/lib/metadata.ts`**

Create `src/lib/i18n-types.ts`:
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
    experience: string;
    repo: string;
    work: string;
    connect: string;
    archive: string;
    studio: string;
    menu: string;
    close: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subcopy: string;
    downloadCv: string;
    generatingCv: string;
    quickBio: string;
    studioLink: string;
    scrollHint: string;
  };
  impact: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    odometerLabel: string;
    receiptTitle: string;
    receiptFooterLeft: string;
    receiptFooterRight: string;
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
  repo: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    hint: string;
    searchFiles: string;
    toggleTerminal: string;
    commitGraph: string;
  };
  showcase: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    allFilter: string;
    viewAll: string;
    backHome: string;
    outcomesTitle: string;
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
    finalEyebrow: string;
    finalHeadline: string;
    finalCta: string;
    navigationLabel: string;
    directLabel: string;
    ecosystemLabel: string;
    replySla: string;
    builtNote: string;
  };
}
```

Create `src/lib/request-security.ts`:
```ts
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
```

Create `src/lib/metadata.ts`:
```ts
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
```

- [ ] **Step 4: Create `src/content/profile.ts`, `src/content/projects.json`, and `src/content/repo-snapshots.ts`**

Create `src/content/profile.ts`:
```ts
import type { Locale } from '@/lib/i18n-types';

export interface ExperienceItem {
  id: string;
  role: Record<Locale, string>;
  company: string;
  location: string;
  period: Record<Locale, string>;
  summary: Record<Locale, string>;
  deliverables: Record<Locale, string[]>;
  stack: string[];
}

export interface EducationItem {
  degree: Record<Locale, string>;
  school: string;
  period: string;
  focus: Record<Locale, string>;
}

export interface ToolkitLayer {
  index: string;
  group: string;
  role: Record<Locale, string>;
  items: string[];
}

export interface CareerReceiptPhase {
  group: string;
  metric: string;
  items: [string, string][];
}

export const PROFILE = {
  name: 'Zulfan Nurrahman',
  handle: 'juleskuy',
  nickname: 'Jule',
  title: {
    en: 'Full-Stack & Front-End Web Developer',
    id: 'Full-Stack & Front-End Web Developer',
  },
  about: {
    en: 'Dynamic Full-Stack & Front-End Web Developer based in Bandung, Indonesia (S.Kom., UNIKOM). Shipping scalable, interactive, user-centric web applications, REST APIs, and edge-deployed platforms since 2020 with strict attention to Core Web Vitals, accessibility, and long-term maintainability.',
    id: 'Full-Stack & Front-End Web Developer berbasis di Bandung, Indonesia (S.Kom., UNIKOM). Membangun aplikasi web interaktif, REST API, dan platform edge berperforma tinggi sejak 2020 dengan fokus pada Core Web Vitals, aksesibilitas, dan kode yang mudah dirawat.',
  },
  email: 'info@juleprod.cloud',
  phone: '+62 812 2217 9661',
  whatsappUrl:
    'https://wa.me/6281222179661?text=Hello%20Zulfan%2C%20I%20visited%20juleskuy.cloud%20and%20would%20like%20to%20connect.',
  location: 'Bandung, West Java, Indonesia',
  coords: '6.9175° S · 107.6191° E',
  website: 'https://juleskuy.cloud',
  studioUrl: 'https://juleprod.cloud',
  github: 'https://github.com/juleskuy',
  linkedin: 'https://www.linkedin.com/in/juleskuy',
  instagram: 'https://www.instagram.com/zulfann22/',
  discord: 'https://discord.com/users/344847173386502149',
  profileImage: '/images/profile.png',
  profileCasualImage: '/images/profile-casual.webp',
  stats: {
    projects: '35+',
    productionSystems: '12+',
    clients: '8+',
    since: '2020',
  },
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'rensa-backend-2026',
    role: {
      en: 'Backend & Web CMS Developer (Freelance)',
      id: 'Backend & Web CMS Developer (Freelance)',
    },
    company: 'Rensa ID',
    location: 'Bandung',
    period: { en: 'Jan 2026 – Present', id: 'Jan 2026 – Sekarang' },
    summary: {
      en: 'Architecting REST webservices and an 8+ module admin CMS powering the Rensa ID mobile and web ecosystem at 100% production uptime.',
      id: 'Merancang REST webservice dan admin CMS 8+ modul yang menopang ekosistem mobile dan web Rensa ID dengan 100% uptime produksi.',
    },
    deliverables: {
      en: [
        'Architected 12–15 scalable REST API endpoints powering the Rensa ID mobile app.',
        'Built a comprehensive Web CMS Admin panel for catalog, series, banners, and user orchestration.',
        'Designed normalized MySQL database schemas for seamless mobile-to-web synchronization.',
      ],
      id: [
        'Merancang 12–15 endpoint REST API terstruktur untuk menopang aplikasi mobile Rensa ID.',
        'Membangun Web CMS Admin panel lengkap untuk katalog, seri produk, banner, dan manajemen pengguna.',
        'Menyusun struktur database MySQL ternormalisasi demi sinkronisasi data web dan mobile yang stabil.',
      ],
    },
    stack: ['Laravel', 'PHP', 'MySQL', 'REST API'],
  },
  {
    id: 'pancaran-kasih-2025',
    role: {
      en: 'Front-End Web Developer (Freelance)',
      id: 'Front-End Web Developer (Freelance)',
    },
    company: 'Pancaran Kasih Abadi',
    location: 'Bekasi',
    period: { en: 'Jul 2025 – Sep 2025', id: 'Jul 2025 – Sep 2025' },
    summary: {
      en: 'Delivered a custom PHP MVC organizational platform (18 routes, 14 controllers, 11 models) serving 16 branches and 250+ sponsors.',
      id: 'Membangun platform organisasi berbasis PHP MVC custom (18 route, 14 controller, 11 model) untuk melayani 16 cabang dan 250+ sponsor.',
    },
    deliverables: {
      en: [
        'Built custom PHP MVC architecture separating public assets from private core logic.',
        'Implemented CRUD for worker records, payroll, work experience logs, RBAC auth, and PHPMailer alerts.',
        'Hardened .htaccess rules, Composer autoloading, validation, and secure session handling.',
      ],
      id: [
        'Membangun arsitektur PHP MVC custom dengan pemisahan aset publik dan inti privat.',
        'Mengimplementasikan CRUD data pekerja, penggajian, riwayat kerja, autentikasi RBAC, dan notifikasi PHPMailer.',
        'Memperkuat aturan .htaccess, Composer autoload, validasi input, dan keamanan session.',
      ],
    },
    stack: ['PHP MVC', 'MySQL', 'PHPMailer', 'Bootstrap'],
  },
  {
    id: 'rensa-fullstack-2025',
    role: {
      en: 'Full Stack Web Developer (Freelance)',
      id: 'Full Stack Web Developer (Freelance)',
    },
    company: 'Rensa ID',
    location: 'Bandung',
    period: { en: 'Apr 2025 – Sep 2025', id: 'Apr 2025 – Sep 2025' },
    summary: {
      en: 'Shipped Rensa ID’s high-converting Laravel landing page and Vuex admin dashboard serving 1,500+ monthly visitors under 2s.',
      id: 'Merilis landing page Laravel Rensa ID dan dashboard admin Vuex untuk 1.500+ pengunjung/bulan dengan waktu muat di bawah 2 detik.',
    },
    deliverables: {
      en: [
        'Developed responsive Laravel landing pages achieving a 2.5% conversion rate and sub-2s loads.',
        'Built Vuex-powered admin dashboard bridging frontend views with backend catalog APIs.',
        'Collaborated directly with stakeholders across 5+ on-schedule delivery milestones.',
      ],
      id: [
        'Mengembangkan landing page Laravel responsif dengan tingkat konversi 2,5% dan loading di bawah 2 detik.',
        'Membangun dashboard admin berbasis Vuex yang terintegrasi penuh dengan API katalog backend.',
        'Berkolaborasi langsung bersama pemangku kepentingan di 5+ milestone rilis tepat waktu.',
      ],
    },
    stack: ['Laravel', 'Vue (Vuex)', 'Bootstrap', 'MySQL'],
  },
  {
    id: 'jaeda-2024',
    role: {
      en: 'Social Media Specialist',
      id: 'Social Media Specialist',
    },
    company: 'Jaeda',
    location: 'Bandung',
    period: { en: 'Apr 2024 – Aug 2024', id: 'Apr 2024 – Agu 2024' },
    summary: {
      en: 'Directed digital content strategy, audience engagement analytics, and community growth campaigns.',
      id: 'Mengelola strategi konten digital, analitik keterlibatan audiens, dan kampanye pertumbuhan komunitas.',
    },
    deliverables: {
      en: [
        'Managed editorial calendars and multi-format brand storytelling across social channels.',
        'Measured engagement metrics and refined content hooks to strengthen community reach.',
      ],
      id: [
        'Mengelola kalender editorial dan penceritaan brand lintas kanal media sosial.',
        'Menganalisis metrik performa konten untuk meningkatkan jangkauan dan interaksi komunitas.',
      ],
    },
    stack: ['Content Strategy', 'Analytics', 'Community Ops'],
  },
  {
    id: 'pln-bandung-2020',
    role: {
      en: 'Front-End Web Developer',
      id: 'Front-End Web Developer',
    },
    company: 'PLN Kota Bandung',
    location: 'Bandung',
    period: { en: 'Aug 2020 – Nov 2020', id: 'Agu 2020 – Nov 2020' },
    summary: {
      en: 'Re-engineered Google Maps location finder UI for 5,000+ monthly visitors, cutting map initialization wait times by 50%.',
      id: 'Merancang ulang UI pencari lokasi Google Maps untuk 5.000+ pengunjung/bulan, memangkas waktu muat peta sebesar 50%.',
    },
    deliverables: {
      en: [
        'Implemented multi-marker location features with lazy info-window hydration via Google Maps API.',
        'Cut map load latency from 5.0s to 2.5s across 95% cross-browser compatibility.',
      ],
      id: [
        'Mengimplementasikan fitur multi-marker lokasi dengan hidrasi info-window bertahap via Google Maps API.',
        'Memangkas latensi muat peta dari 5,0 detik menjadi 2,5 detik pada kompatibilitas browser 95%.',
      ],
    },
    stack: ['JavaScript', 'Google Maps API', 'HTML5', 'CSS3'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: {
      en: 'Bachelor of Computer Science (S.Kom.)',
      id: 'Sarjana Ilmu Komputer (S.Kom.)',
    },
    school: 'Universitas Komputer Indonesia (UNIKOM), Bandung',
    period: '2019 – 2023',
    focus: {
      en: 'Software architecture, databases, web systems engineering, and algorithms.',
      id: 'Arsitektur perangkat lunak, basis data, rekayasa sistem web, dan algoritma.',
    },
  },
  {
    degree: {
      en: 'Software Engineering (RPL)',
      id: 'Rekayasa Perangkat Lunak (RPL)',
    },
    school: 'SMKN 4 Bandung, Bandung',
    period: '2014 – 2017',
    focus: {
      en: 'Foundational web programming, relational databases, and MVC application craft.',
      id: 'Pemrograman web dasar, basis data relasional, dan pengembangan aplikasi MVC.',
    },
  },
];

export const TOOLKIT_LAYERS: ToolkitLayer[] = [
  {
    index: '01',
    group: 'FRONTEND',
    role: {
      en: 'Edge UI, fluid typography & kinetic motion',
      id: 'UI edge, tipografi fluida & gerak kinetik',
    },
    items: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'JavaScript (ES6+)',
      'Vue / Vuex',
      'Tailwind CSS 4',
      'Bootstrap',
      'HTML5 / CSS3',
    ],
  },
  {
    index: '02',
    group: 'BACKEND & API',
    role: {
      en: 'Edge runtimes, REST contracts & PHP/Laravel systems',
      id: 'Runtime edge, kontrak REST & sistem PHP/Laravel',
    },
    items: [
      'Cloudflare Workers',
      'Node.js',
      'Laravel',
      'PHP (MVC)',
      'REST API',
      'OpenAPI 3.1',
    ],
  },
  {
    index: '03',
    group: 'DATA & CLOUD',
    role: {
      en: 'Relational schemas, query indexes & edge persistence',
      id: 'Skema relasional, indeks query & persistensi edge',
    },
    items: [
      'Cloudflare D1',
      'MySQL',
      'MariaDB',
      'PostgreSQL',
      'Firebase',
      'Drizzle ORM',
    ],
  },
  {
    index: '04',
    group: 'AI & TOOLING',
    role: {
      en: 'LLM pipelines, automation & shipping workflow',
      id: 'Pipeline LLM, otomasi & alur rilis terstruktur',
    },
    items: [
      'Gemini AI',
      'OpenAI',
      'Claude',
      'Git / GitHub',
      'CI/CD',
      'Agile / Scrum',
      'pnpm / NPM',
    ],
  },
];

export function getCareerReceiptPhases(locale: Locale): CareerReceiptPhase[] {
  if (locale === 'id') {
    return [
      {
        group: '2014–2023 · FONDASI & AKADEMIK',
        metric: 'S.KOM. UNIKOM',
        items: [
          ['SMKN 4 Bandung — Rekayasa Perangkat Lunak', '2014–2017'],
          ['UNIKOM Bandung — Sarjana Komputer (S.Kom.)', '2019–2023'],
        ],
      },
      {
        group: '2020–2024 · PRODUKSI AWAL & KONTEN',
        metric: '5.000+ /BLN',
        items: [
          ['PLN Kota Bandung — Optimasi Google Maps (-50% muat)', '2020'],
          ['Apotikita & SpendSense — -65% latensi, 1.200+ MAU', '2022–2024'],
          ['Jaeda Bandung — Strategi & Analitik Sosial', '2024'],
        ],
      },
      {
        group: '2025 · SISTEM SKALA BISNIS',
        metric: '16 CABANG',
        items: [
          ['Rensa ID — Landing Page & Dashboard Vuex (<2 dtk)', '2025'],
          ['Pancaran Kasih Abadi — PHP MVC 18 routes / 16 cabang', '2025'],
        ],
      },
      {
        group: '2026 · ARSITEKTUR & STUDIO',
        metric: '100% UPTIME',
        items: [
          ['Rensa ID — 12–15 REST API & CMS Admin 8+ modul', '2026–KINI'],
          ['JuleProd Studio — Edge Web App & Bilingual EN/ID', 'LIVE'],
        ],
      },
    ];
  }

  return [
    {
      group: '2014–2023 · ACADEMIC FOUNDATION',
      metric: 'S.KOM. UNIKOM',
      items: [
        ['SMKN 4 Bandung — Software Engineering (RPL)', '2014–2017'],
        ['UNIKOM Bandung — Bachelor of Computer Science', '2019–2023'],
      ],
    },
    {
      group: '2020–2024 · EARLY PRODUCTION SYSTEMS',
      metric: '5,000+ /MO',
      items: [
        ['PLN Kota Bandung — Google Maps optimization (-50% load)', '2020'],
        ['Apotikita & SpendSense — -65% load, 1,200+ MAU', '2022–2024'],
        ['Jaeda Bandung — Digital & Social Analytics', '2024'],
      ],
    },
    {
      group: '2025 · COMMERCIAL WEB PLATFORMS',
      metric: '16 BRANCHES',
      items: [
        ['Rensa ID — Laravel Landing & Vuex Admin (<2s)', '2025'],
        ['Pancaran Kasih Abadi — PHP MVC 18 routes / 16 branches', '2025'],
      ],
    },
    {
      group: '2026 · EDGE & WEB SERVICES',
      metric: '100% UPTIME',
      items: [
        ['Rensa ID — 12–15 REST APIs & 8-Module CMS', '2026–NOW'],
        ['JuleProd Studio — Founder-Led Edge Engineering', 'LIVE'],
      ],
    },
  ];
}
```

Create `src/content/projects.json` (copy exact 12 projects from `c:\Users\zulfa\Documents\2026-project\juleprod\src\content\projects.json`):
```powershell
Copy-Item 'c:\Users\zulfa\Documents\2026-project\juleprod\src\content\projects.json' 'src\content\projects.json'
```

Create `src/content/repo-snapshots.ts`:
```ts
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
```

- [ ] **Step 5: Create `src/content/i18n/en.ts`, `src/content/i18n/id.ts`, and `src/content/i18n/index.ts`**

Create `src/content/i18n/en.ts`:
```ts
import type { Messages } from '@/lib/i18n-types';

export const enMessages: Messages = {
  brand: {
    name: 'juleskuy',
    fullName: 'Zulfan Nurrahman',
    role: 'Full-Stack & Front-End Web Developer',
    location: 'Bandung, West Java, Indonesia',
    statusTicker:
      'Zulfan Nurrahman (juleskuy) · Available for Full-Stack & Front-End Roles / Freelance · Bandung, ID (UTC+7) · 12+ Production Systems',
  },
  nav: {
    experience: 'Experience',
    repo: 'IDE',
    work: 'Work',
    connect: 'Connect',
    archive: '12 Projects',
    studio: 'JuleProd',
    menu: 'Menu',
    close: 'Close',
  },
  hero: {
    eyebrow: 'Zulfan Nurrahman · Bandung, ID · Full-Stack & Front-End Engineer',
    headline: 'Web software engineered with clarity and speed.',
    subcopy:
      'Computer Science graduate (S.Kom., UNIKOM) building production Next.js 16, React 19, TypeScript, and Laravel + Vue systems since 2020 — with measured performance wins and maintainable architecture.',
    downloadCv: 'Download CV',
    generatingCv: 'Generating PDF',
    quickBio: 'Quick bio',
    studioLink: 'Hire via JuleProd Studio',
    scrollHint: 'Scroll to inspect track record',
  },
  impact: {
    eyebrow: 'Verified Career Footprint · 2014–2026',
    heading: 'Measured latency wins. Real production systems.',
    subcopy:
      'Every number reflects deployed client or product work — from Bandung public utility maps and pharmacy operations to multi-branch PHP MVC platforms and REST webservices.',
    odometerLabel: '65% faster dashboard loads on Apotikita (3.2s to 1.1s)',
    receiptTitle: 'CAREER LEDGER // 2014–2026',
    receiptFooterLeft: '01 → 04 VERIFIED FOOTPRINT',
    receiptFooterRight: '35+ PROJECTS · 100% UPTIME',
  },
  experience: {
    eyebrow: '001 – 005 · Experience & Education',
    heading: 'Five roles shipped across web, backend, and UI.',
    subcopy:
      'Hands-on full-stack delivery from database schema and REST APIs to responsive interfaces and production optimization.',
    workTitle: 'Work Experience',
    educationTitle: 'Education',
    toolkitEyebrow: 'Technical Toolkit',
    toolkitHeading: 'Production stack from edge UI to SQL.',
    toolkitSubcopy:
      'Chosen for runtime predictability, sub-second page loads, and clean handover across teams.',
  },
  repo: {
    eyebrow: 'Interactive Portfolio Shell',
    heading: 'Inspect the dossier & architecture blueprints.',
    subcopy:
      'Switch between personal career specs and production blueprints. Press Ctrl K to search files or run commands like cv, stack, projects, and git log in the shell.',
    hint: 'Zulfan Nurrahman · Interactive Dossier Shell',
    searchFiles: 'Search files',
    toggleTerminal: 'Terminal',
    commitGraph: 'Show commit log',
  },
  showcase: {
    eyebrow: '12 Shipped Projects',
    heading: 'Work built to hold up in production.',
    subcopy:
      'Full-stack web apps, landing pages, REST webservices, AI bots, and interactive browser tools shipped across Indonesia and international demos.',
    allFilter: 'All',
    viewAll: 'View all 12 projects',
    backHome: 'Back to portfolio home',
    outcomesTitle: 'Flagship measured outcomes',
  },
  connect: {
    eyebrow: 'Direct Contact & Resume',
    heading: 'Open for engineering roles & select builds.',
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
    trigger: 'Learn more',
    title: 'README ╱ ZULFAN NURRAHMAN',
    subtitle: 'FULL-STACK ENGINEER DOSSIER (JULESKUY)',
  },
  footer: {
    finalEyebrow: 'READY TO COLLABORATE',
    finalHeadline: 'Let’s build fast, durable web software.',
    finalCta: 'Connect with Jule',
    navigationLabel: 'Portfolio',
    directLabel: 'Direct',
    ecosystemLabel: 'Ecosystem',
    replySla: 'Replies within 4 working hours (WIB / UTC+7)',
    builtNote: 'Also founder of JuleProd Studio (juleprod.cloud)',
  },
};
```

Create `src/content/i18n/id.ts`:
```ts
import type { Messages } from '@/lib/i18n-types';

export const idMessages: Messages = {
  brand: {
    name: 'juleskuy',
    fullName: 'Zulfan Nurrahman',
    role: 'Full-Stack & Front-End Web Developer',
    location: 'Bandung, Jawa Barat, Indonesia',
    statusTicker:
      'Zulfan Nurrahman (juleskuy) · Terbuka untuk Peran Full-Stack & Front-End / Freelance · Bandung, ID (WIB) · 12+ Sistem Produksi',
  },
  nav: {
    experience: 'Pengalaman',
    repo: 'IDE',
    work: 'Proyek',
    connect: 'Kontak',
    archive: '12 Proyek',
    studio: 'JuleProd',
    menu: 'Menu',
    close: 'Tutup',
  },
  hero: {
    eyebrow: 'Zulfan Nurrahman · Bandung, ID · Full-Stack & Front-End Engineer',
    headline: 'Aplikasi web yang dirancang dengan kejelasan dan kecepatan.',
    subcopy:
      'Lulusan Ilmu Komputer (S.Kom., UNIKOM) yang membangun sistem produksi Next.js 16, React 19, TypeScript, dan Laravel + Vue sejak 2020 — dengan peningkatan performa terukur dan arsitektur yang rapi.',
    downloadCv: 'Unduh CV',
    generatingCv: 'Membuat PDF',
    quickBio: 'Profil singkat',
    studioLink: 'Rekrut via JuleProd Studio',
    scrollHint: 'Gulir untuk lihat rekam jejak',
  },
  impact: {
    eyebrow: 'Jejak Karier Terverifikasi · 2014–2026',
    heading: 'Optimasi kecepatan terukur. Sistem produksi nyata.',
    subcopy:
      'Setiap angka berasal dari proyek nyata — mulai dari peta layanan publik di Bandung dan operasional apotek hingga sistem PHP MVC multi-cabang dan REST webservice.',
    odometerLabel: '65% percepatan loading dashboard Apotikita (3,2 dtk ke 1,1 dtk)',
    receiptTitle: 'CATATAN KARIER // 2014–2026',
    receiptFooterLeft: '01 → 04 JEJAK TERVERIFIKASI',
    receiptFooterRight: '35+ PROYEK · 100% UPTIME',
  },
  experience: {
    eyebrow: '001 – 005 · Pengalaman & Pendidikan',
    heading: 'Lima pengalaman lintas web, backend, dan antarmuka.',
    subcopy:
      'Eksekusi full-stack langsung dari perancangan skema database dan REST API hingga antarmuka responsif dan optimasi produksi.',
    workTitle: 'Pengalaman Kerja',
    educationTitle: 'Pendidikan',
    toolkitEyebrow: 'Keahlian Teknis',
    toolkitHeading: 'Stack produksi dari UI edge hingga SQL.',
    toolkitSubcopy:
      'Dipilih berdasarkan stabilitas runtime, kecepatan muat di bawah 2 detik, dan kemudahan pemeliharaan tim.',
  },
  repo: {
    eyebrow: 'Shell Portofolio Interaktif',
    heading: 'Telusuri profil & cetak biru arsitektur.',
    subcopy:
      'Beralih antara profil karier personal dan cetak biru produksi. Tekan Ctrl K untuk mencari file atau jalankan perintah seperti cv, stack, projects, dan git log di terminal.',
    hint: 'Zulfan Nurrahman · Shell Profil Interaktif',
    searchFiles: 'Cari file',
    toggleTerminal: 'Terminal',
    commitGraph: 'Lihat log commit',
  },
  showcase: {
    eyebrow: '12 Proyek Terkirim',
    heading: 'Karya yang teruji di lingkungan produksi.',
    subcopy:
      'Aplikasi web full-stack, landing page, webservice REST, bot AI, dan aplikasi browser interaktif untuk klien lokal maupun demo internasional.',
    allFilter: 'Semua',
    viewAll: 'Lihat semua 12 proyek',
    backHome: 'Kembali ke beranda portofolio',
    outcomesTitle: 'Ringkasan hasil unggulan',
  },
  connect: {
    eyebrow: 'Kontak Langsung & Resume',
    heading: 'Terbuka untuk peran engineering & kolaborasi terpilih.',
    subcopy:
      'Hubungi langsung untuk posisi full-time, kolaborasi teknis, atau kunjungi JuleProd Studio untuk pemesanan aplikasi web dengan paket terstruktur.',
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
    trigger: 'Selengkapnya',
    title: 'README ╱ ZULFAN NURRAHMAN',
    subtitle: 'PROFIL FULL-STACK ENGINEER (JULESKUY)',
  },
  footer: {
    finalEyebrow: 'SIAP BERKOLABORASI',
    finalHeadline: 'Mari bangun perangkat lunak web yang cepat dan tangguh.',
    finalCta: 'Hubungi Jule',
    navigationLabel: 'Portofolio',
    directLabel: 'Kontak',
    ecosystemLabel: 'Ekosistem',
    replySla: 'Balasan dalam 4 jam kerja (WIB / UTC+7)',
    builtNote: 'Juga founder dari JuleProd Studio (juleprod.cloud)',
  },
};
```

Create `src/content/i18n/index.ts`:
```ts
import type { Locale, Messages } from '@/lib/i18n-types';
import { enMessages } from './en';
import { idMessages } from './id';

const DICTIONARIES: Record<Locale, Messages> = {
  en: enMessages,
  id: idMessages,
};

export function getDictionary(locale: Locale): Messages {
  return DICTIONARIES[locale] ?? enMessages;
}
```

- [ ] **Step 6: Run tests to verify they pass**

Run: `pnpm test`
Expected: PASS — all 7 assertions in `src/lib/__tests__/portfolio-contracts.test.ts` pass.

- [ ] **Step 7: Commit Task 2**

```bash
git add src/lib/i18n-types.ts src/lib/request-security.ts src/lib/metadata.ts src/content src/lib/__tests__/portfolio-contracts.test.ts
git commit -m "feat: add typed domain content, bilingual dictionaries, and contract tests"
```

---

### Task 3: Pure-Vector Resume PDF Generator (`jsPDF`) & Tests (TDD)

**Files:**
- Create: `src/lib/resume-generator.ts`
- Test: `src/lib/__tests__/resume-generator.test.ts`

**Interfaces:**
- Consumes: `PROFILE`, `EXPERIENCES`, `EDUCATION`, `TOOLKIT_LAYERS` from `@/content/profile`, `projects.json`, `Locale` from `@/lib/i18n-types`.
- Produces:
  - `ResumeSection` interface
  - `buildResumeSections(locale: Locale)` returning structured header + sections
  - `generateResumePDF(locale: Locale, setLoading: (loading: boolean) => void): Promise<void>` generating selectable A4 PDF via `jsPDF`

- [ ] **Step 1: Write the failing unit test (`src/lib/__tests__/resume-generator.test.ts`)**

```ts
import { describe, it, expect } from 'vitest';
import { buildResumeSections } from '@/lib/resume-generator';

describe('Vector Resume Data Builder', () => {
  it('includes updated info@juleprod.cloud contact email and portfolio URLs', () => {
    const en = buildResumeSections('en');
    expect(en.header.name).toBe('Zulfan Nurrahman');
    expect(en.header.contactLine).toContain('info@juleprod.cloud');
    expect(en.header.linksLine).toContain('juleskuy.cloud');
    expect(en.header.linksLine).toContain('github.com/juleskuy');
  });

  it('produces localized section headings and preserves all 5 experiences and 2 education entries', () => {
    const en = buildResumeSections('en');
    const id = buildResumeSections('id');

    const enExp = en.sections.find((s) => s.heading === 'WORK EXPERIENCE');
    const idExp = id.sections.find((s) => s.heading === 'PENGALAMAN KERJA');
    expect(enExp?.entries).toHaveLength(5);
    expect(idExp?.entries).toHaveLength(5);

    const enEdu = en.sections.find((s) => s.heading === 'EDUCATION');
    expect(enEdu?.entries).toHaveLength(2);

    const enSkills = en.sections.find((s) => s.heading === 'TECHNICAL TOOLKIT');
    expect(enSkills?.entries).toHaveLength(4);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test`
Expected: FAIL — missing `@/lib/resume-generator`.

- [ ] **Step 3: Implement `src/lib/resume-generator.ts`**

```ts
import { jsPDF } from 'jspdf';
import type { Locale } from '@/lib/i18n-types';
import { EDUCATION, EXPERIENCES, PROFILE, TOOLKIT_LAYERS } from '@/content/profile';
import projectsRaw from '@/content/projects.json';

export interface ResumeEntry {
  title: string;
  subtitle?: string;
  meta?: string;
  bullets?: string[];
  text?: string;
}

export interface ResumeSection {
  heading: string;
  entries: ResumeEntry[];
}

export function buildResumeSections(locale: Locale): {
  header: {
    name: string;
    title: string;
    contactLine: string;
    linksLine: string;
  };
  sections: ResumeSection[];
} {
  const isId = locale === 'id';

  const topProjects = projectsRaw.projects.slice(0, 6).map((p) => ({
    title: p.name,
    meta: p.metric[locale],
    text: `${p.result[locale]} [${p.stack.join(', ')}]`,
  }));

  return {
    header: {
      name: PROFILE.name,
      title: PROFILE.title[locale],
      contactLine: `${PROFILE.email}  |  ${PROFILE.phone}  |  ${PROFILE.location}`,
      linksLine: `${PROFILE.website}  |  ${PROFILE.github}  |  ${PROFILE.linkedin}  |  ${PROFILE.studioUrl}`,
    },
    sections: [
      {
        heading: isId ? 'RINGKASAN' : 'SUMMARY',
        entries: [{ title: '', text: PROFILE.about[locale] }],
      },
      {
        heading: isId ? 'PENGALAMAN KERJA' : 'WORK EXPERIENCE',
        entries: EXPERIENCES.map((exp) => ({
          title: exp.role[locale],
          subtitle: `${exp.company}, ${exp.location}`,
          meta: exp.period[locale],
          bullets: exp.deliverables[locale],
        })),
      },
      {
        heading: isId ? 'KEAHLIAN TEKNIS' : 'TECHNICAL TOOLKIT',
        entries: TOOLKIT_LAYERS.map((layer) => ({
          title: layer.group,
          text: layer.items.join(', '),
        })),
      },
      {
        heading: isId ? 'PENDIDIKAN' : 'EDUCATION',
        entries: EDUCATION.map((edu) => ({
          title: edu.degree[locale],
          subtitle: edu.school,
          meta: edu.period,
          text: edu.focus[locale],
        })),
      },
      {
        heading: isId ? 'PROYEK TERPILIH' : 'SELECTED PROJECTS',
        entries: topProjects,
      },
    ],
  };
}

export async function generateResumePDF(
  locale: Locale,
  setLoading: (loading: boolean) => void
): Promise<void> {
  setLoading(true);
  try {
    const { header, sections } = buildResumeSections(locale);
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const marginX = 16;
    const contentW = pageW - marginX * 2;
    let y = 18;

    const ensureSpace = (neededMm: number) => {
      if (y + neededMm > pageH - 16) {
        pdf.addPage();
        y = 18;
      }
    };

    // Header block
    pdf.setTextColor(17, 17, 22);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(20);
    pdf.text(header.name.toUpperCase(), marginX, y);
    y += 6.5;

    pdf.setTextColor(78, 59, 201);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10.5);
    pdf.text(header.title, marginX, y);
    y += 5;

    pdf.setTextColor(87, 90, 107);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.5);
    pdf.text(header.contactLine, marginX, y);
    y += 4;
    pdf.text(header.linksLine, marginX, y);
    y += 4;

    pdf.setDrawColor(17, 17, 22);
    pdf.setLineWidth(0.5);
    pdf.line(marginX, y, pageW - marginX, y);
    y += 7;

    for (const section of sections) {
      ensureSpace(14);
      pdf.setTextColor(78, 59, 201);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.text(section.heading, marginX, y);
      y += 2;

      pdf.setDrawColor(208, 210, 220);
      pdf.setLineWidth(0.25);
      pdf.line(marginX, y, pageW - marginX, y);
      y += 4.5;

      for (const entry of section.entries) {
        if (entry.title) {
          ensureSpace(10);
          pdf.setTextColor(17, 17, 22);
          pdf.setFont('helvetica', 'bold');
          pdf.setFontSize(9.5);
          pdf.text(entry.title, marginX, y);

          if (entry.meta) {
            pdf.setTextColor(87, 90, 107);
            pdf.setFont('helvetica', 'normal');
            pdf.setFontSize(8.5);
            pdf.text(entry.meta, pageW - marginX, y, { align: 'right' });
          }
          y += 4.2;
        }

        if (entry.subtitle) {
          pdf.setTextColor(87, 90, 107);
          pdf.setFont('helvetica', 'bold');
          pdf.setFontSize(8.5);
          pdf.text(entry.subtitle, marginX, y);
          y += 4.2;
        }

        if (entry.text) {
          pdf.setTextColor(35, 38, 44);
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(8.8);
          const wrapped = pdf.splitTextToSize(entry.text, contentW) as string[];
          ensureSpace(wrapped.length * 4 + 2);
          pdf.text(wrapped, marginX, y);
          y += wrapped.length * 4 + 1.5;
        }

        if (entry.bullets?.length) {
          pdf.setTextColor(35, 38, 44);
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(8.6);
          for (const bullet of entry.bullets) {
            const wrapped = pdf.splitTextToSize(`- ${bullet}`, contentW - 3) as string[];
            ensureSpace(wrapped.length * 3.9 + 1);
            pdf.text(wrapped, marginX + 2, y);
            y += wrapped.length * 3.9 + 0.8;
          }
          y += 1.5;
        }
      }
      y += 3;
    }

    const filename = `Zulfan_Nurrahman_Resume_${locale.toUpperCase()}.pdf`;
    pdf.save(filename);
  } finally {
    setLoading(false);
  }
}
```

- [ ] **Step 4: Run tests to verify pass**

Run: `pnpm test`
Expected: PASS — both `portfolio-contracts.test.ts` and `resume-generator.test.ts` pass.

- [ ] **Step 5: Commit Task 3**

```bash
git add src/lib/resume-generator.ts src/lib/__tests__/resume-generator.test.ts
git commit -m "feat: implement selectable A4 vector resume PDF generator"
```

---

### Task 4: Cold Avant-Garde Visual Primitives, Audio & Smooth Scroll Chrome

**Files:**
- Create: `src/lib/bios-audio.ts`, `src/components/BrandMark.tsx`, `src/components/Icons.tsx`
- Create: `src/components/OdometerText.tsx`, `src/components/SplitConnectorButton.tsx`, `src/components/CheckerFrame.tsx`, `src/components/SeamTransition.tsx`, `src/components/PageMinimapHud.tsx`, `src/components/AmbientDarkBackdrop.tsx`
- Create: `src/components/TypographyVortexCanvas.tsx`, `src/components/AsciiRouteCurtain.tsx`, `src/components/SmoothScrollProvider.tsx`, `src/components/Bios404Screen.tsx`

**Interfaces:**
- Consumes: `Locale` from `@/lib/i18n-types`.
- Produces:
  - `unlockBiosAudio`, `playBiosPostBeep`
  - `BrandMark`, `DiscordIcon`, `OdometerText`, `HorizontalConnector`, `VerticalConnector`, `SplitConnectorButton`, `CheckerFrame`, `SeamTransition`, `PageMinimapHud`, `AmbientDarkBackdrop`, `TypographyVortexCanvas`, `HeroInteractiveCanvas`, `AsciiRouteCurtain`, `SmoothScrollProvider`, `Bios404Screen`.

- [ ] **Step 1: Create `src/lib/bios-audio.ts`, `src/components/BrandMark.tsx`, `src/components/Icons.tsx`, and `src/components/OdometerText.tsx`**

Create `src/lib/bios-audio.ts`:
```ts
'use client';

let sharedAudioCtx: AudioContext | null = null;

export function unlockBiosAudio(): void {
  if (typeof window === 'undefined') return;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return;
  try {
    if (!sharedAudioCtx) {
      sharedAudioCtx = new Ctor();
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume().catch(() => undefined);
    }
  } catch {
    // Ignore audio errors in restricted sandboxes
  }
}

export function playBiosPostBeep(): void {
  const ctx = sharedAudioCtx;
  if (!ctx || ctx.state !== 'running') return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(800, now);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.012);
    gain.gain.setValueAtTime(0.06, now + 0.17);
    gain.gain.linearRampToValueAtTime(0, now + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  } catch {
    // Ignore transient oscillator errors
  }
}
```

Create `src/components/BrandMark.tsx`:
```tsx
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
```

Create `src/components/Icons.tsx`:
```tsx
import type { SVGProps } from 'react';

export function DiscordIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.317 4.3698a19.7913 19.7913 0 0 0-4.8851-1.5152.0741.0741 0 0 0-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 0 0-.0785-.037 19.7363 19.7363 0 0 0-4.8852 1.515.0699.0699 0 0 0-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 0 0 .0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 0 0 .0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 0 0-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 0 1-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 0 1 .0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 0 1 .0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 0 1-.0066.1276 12.2986 12.2986 0 0 1-1.873.8914.0766.0766 0 0 0-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 0 0 .0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 0 0 .0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 0 0-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419z" />
    </svg>
  );
}
```

Create `src/components/OdometerText.tsx`:
```tsx
'use client';

const SCRAMBLE_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#';

export function OdometerText({ text }: { text: string }) {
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
```

- [ ] **Step 2: Create `src/components/SplitConnectorButton.tsx` and `src/components/CheckerFrame.tsx`**

Create `src/components/SplitConnectorButton.tsx`:
```tsx
'use client';

import Link from 'next/link';
import { OdometerText } from './OdometerText';

export function HorizontalConnector({ height = 26 }: { height?: number }) {
  return (
    <div
      data-connector=""
      aria-hidden="true"
      className="-mx-px flex w-[6px] shrink-0 flex-col"
      style={{ height: `${height}px` }}
    >
      <div
        className="h-[4px] w-full shrink-0 bg-current"
        style={{
          clipPath:
            'path("M 0 0 H 1 C 1 1.1046 1.8954 2 3 2 C 4.1046 2 5 1.1046 5 0 H 6 V 4 H 0 Z")',
        }}
      />
      <div className="-my-px w-full grow bg-current" />
      <div
        className="h-[4px] w-full shrink-0 bg-current"
        style={{
          clipPath:
            'path("M 0 0 H 6 V 4 H 5 C 5 2.8954 4.1046 2 3 2 C 1.8954 2 1 2.8954 1 4 H 0 Z")',
        }}
      />
    </div>
  );
}

export function VerticalConnector({ width = 28 }: { width?: number }) {
  return (
    <span data-connector="" aria-hidden="true" className="flex justify-center">
      <div className="-my-px flex h-[6px] flex-row" style={{ width: `${width}px` }}>
        <div
          className="h-full w-[4px] shrink-0 bg-current"
          style={{
            clipPath:
              'path("M 0 0 H 4 V 6 H 0 V 5 C 1.1046 5 2 4.1046 2 3 C 2 1.8954 1.1046 1 0 1 Z")',
          }}
        />
        <div className="-mx-px h-full grow bg-current" />
        <div
          className="h-full w-[4px] shrink-0 bg-current"
          style={{
            clipPath:
              'path("M 0 0 H 4 V 1 C 2.8954 1 2 1.8954 2 3 C 2 4.1046 2.8954 5 4 5 V 6 H 0 Z")',
          }}
        />
      </div>
    </span>
  );
}

interface SplitConnectorButtonProps {
  leftText: string;
  rightText: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  variant?: 'dark' | 'light';
  pulseDot?: boolean;
  className?: string;
  fullWidthMobile?: boolean;
  fullWidth?: boolean;
}

export function SplitConnectorButton({
  leftText,
  rightText,
  href,
  external = false,
  onClick,
  type = 'button',
  disabled = false,
  variant = 'dark',
  pulseDot = false,
  className = '',
  fullWidthMobile = false,
  fullWidth = false,
}: SplitConnectorButtonProps) {
  const palette =
    variant === 'dark'
      ? '[&_[data-text]]:bg-[#111116] [&_[data-text]]:text-white [&_[data-connector]]:text-[#111116] hover:[&_[data-text]]:bg-black hover:[&_[data-connector]]:text-black'
      : '[&_[data-text]]:bg-[#d8dae3] [&_[data-text]]:text-[#111116] [&_[data-connector]]:text-[#d8dae3] hover:[&_[data-text]]:bg-white hover:[&_[data-connector]]:text-white';

  const widthClass = fullWidth ? 'w-full' : fullWidthMobile ? 'w-full lg:w-fit' : 'w-fit';

  const baseClass = `odometer-trigger relative inline-flex ${widthClass} min-w-0 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap font-mono text-body-10 uppercase disabled:pointer-events-none disabled:opacity-50 ${palette} ${className}`;

  const inner = (
    <>
      <span
        data-text=""
        className="inline-flex h-[48px] items-center rounded-[8px] px-[20px] transition-colors lg:px-[24px]"
      >
        <OdometerText text={leftText} />
      </span>
      <HorizontalConnector />
      <span
        data-text=""
        className={`inline-flex h-[48px] items-center rounded-[8px] px-[20px] transition-colors lg:px-[24px] ${
          fullWidth
            ? 'flex-1 justify-center'
            : fullWidthMobile
              ? 'flex-1 justify-center lg:flex-initial'
              : ''
        }`}
      >
        <OdometerText text={rightText} />
      </span>
      {pulseDot ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[8px] right-[8px] flex h-[6px] w-[6px]"
        >
          <span className="animate-status-ping absolute inline-flex h-[6px] w-[6px] rounded-full bg-[#9285ff]" />
          <span className="relative inline-flex h-[6px] w-[6px] rounded-full bg-[#9285ff]" />
        </span>
      ) : null}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noreferrer" className={baseClass}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={baseClass}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClass}>
      {inner}
    </button>
  );
}
```

Create `src/components/CheckerFrame.tsx`:
```tsx
import type { ReactNode } from 'react';

export function CheckerFrame({
  children,
  className = '',
  innerClassName = '',
  bleed = false,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  bleed?: boolean;
}) {
  return (
    <div
      className={`checker-frame shadow-[var(--shadow-dock)] ring-1 ring-black transition-[border-radius,padding] duration-300 ${
        bleed ? 'rounded-none p-0' : 'rounded-[8px] p-[6px] lg:p-[8px]'
      } ${className}`}
    >
      <div
        className={`overflow-hidden bg-[#111116] ring-1 ring-white/10 transition-[border-radius] duration-300 ${
          bleed ? 'rounded-none' : 'rounded-[4px]'
        } ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Create `src/components/SeamTransition.tsx` and `src/components/PageMinimapHud.tsx`**

Create `src/components/SeamTransition.tsx`:
```tsx
'use client';

import { useEffect, useRef } from 'react';

function hash2d(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

const SEAM_PHRASE =
  'ZULFAN NURRAHMAN · JULESKUY · FULL-STACK WEB ENGINEER · NEXT.JS 16 · TYPESCRIPT · LARAVEL · VUE · BANDUNG ID · ';

interface SeamGlyphAtlas {
  canvas: HTMLCanvasElement;
  cellW: number;
  cellH: number;
  dpr: number;
  indexMap: Map<string, number>;
}

let cachedSeamAtlas: SeamGlyphAtlas | null = null;

function getSeamGlyphAtlas(): SeamGlyphAtlas {
  if (cachedSeamAtlas) return cachedSeamAtlas;
  const cellW = 10;
  const cellH = 14;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const chars = Array.from(new Set(SEAM_PHRASE.split('').filter((c) => c !== ' ')));
  const indexMap = new Map<string, number>();
  chars.forEach((ch, idx) => indexMap.set(ch, idx));

  const atlas = document.createElement('canvas');
  atlas.width = Math.max(1, Math.ceil(chars.length * cellW * dpr));
  atlas.height = Math.max(1, Math.ceil(cellH * 2 * dpr));
  const actx = atlas.getContext('2d');
  if (actx) {
    actx.setTransform(dpr, 0, 0, dpr, 0, 0);
    actx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
    actx.textAlign = 'center';
    actx.textBaseline = 'middle';
    actx.fillStyle = '#111116';
    chars.forEach((ch, idx) => actx.fillText(ch, idx * cellW + cellW * 0.5, cellH * 0.5));
    actx.fillStyle = '#f4f4f7';
    chars.forEach((ch, idx) => actx.fillText(ch, idx * cellW + cellW * 0.5, cellH * 1.5));
  }
  cachedSeamAtlas = { canvas: atlas, cellW, cellH, dpr, indexMap };
  return cachedSeamAtlas;
}

export function SeamTransition({
  from,
  to,
}: {
  from: 'light' | 'dark' | 'transparent';
  to: 'light' | 'dark' | 'transparent';
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isTransparentTop = from === 'transparent';
  const isTransparentBottom = to === 'transparent';
  const topColor = from === 'light' ? '#f4f4f7' : '#111116';
  const bottomColor = to === 'light' ? '#f4f4f7' : '#111116';

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const atlas = getSeamGlyphAtlas();
    let visible = false;
    let raf = 0;
    let lastStep = -1;
    let cachedW = 0;
    let cachedH = 0;

    const drawSeam = (force = false) => {
      const rect = wrap.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      const vh = Math.max(1, window.innerHeight);
      const rawP = 1 - (rect.top + rect.height) / (vh + rect.height);
      const p = reduced ? 0.5 : Math.min(1, Math.max(0, rawP));
      const step = Math.round(p * 32);

      if (!force && step === lastStep && w === cachedW && h === cachedH) return;
      lastStep = step;
      cachedW = w;
      cachedH = h;

      const qP = step / 32;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;

      const cellW = atlas.cellW;
      const cellH = atlas.cellH;
      const cols = Math.ceil(w / cellW);
      const rows = Math.ceil(h / cellH);
      const waveShift = reduced ? 0 : qP * 5.2;
      const scrollBias = reduced ? 0 : (qP - 0.5) * (rows * 0.24);
      const seedOffset = from === 'light' ? 0 : isTransparentBottom ? 27.3 : 13.7;
      const waveTick2 = Math.floor(waveShift * 2);
      const waveTick3 = Math.floor(waveShift * 3);

      const cutRows = new Int16Array(cols);
      if (isTransparentBottom) {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = topColor;
        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols);
          const w1 = Math.sin(nx * Math.PI * 5.4 + waveShift + seedOffset) * 2.2;
          const w2 = Math.cos(nx * Math.PI * 11.8 - waveShift * 0.7 + seedOffset * 0.5) * 1.2;
          const jitter = (hash2d(c + seedOffset, waveTick2) - 0.5) * 1.6;
          const cutR = Math.max(2, Math.min(rows - 2, Math.round(rows * 0.5 + w1 + w2 + jitter + scrollBias)));
          cutRows[c] = cutR;
          ctx.fillRect(c * cellW, -2, cellW + 1, cutR * cellH + 2);
        }
      } else if (isTransparentTop) {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = bottomColor;
        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols);
          const w1 = Math.sin(nx * Math.PI * 5.4 + waveShift + seedOffset) * 2.1;
          const w2 = Math.cos(nx * Math.PI * 11.8 - waveShift * 0.7 + seedOffset * 0.5) * 1.15;
          const jitter = (hash2d(c + seedOffset, waveTick2) - 0.5) * 1.4;
          const cutR = Math.max(2, Math.min(rows - 2, Math.round(rows * 0.52 + w1 + w2 + jitter + scrollBias)));
          cutRows[c] = cutR;
          ctx.fillRect(c * cellW, cutR * cellH, cellW + 1, h - cutR * cellH + 4);
        }
      } else {
        ctx.fillStyle = topColor;
        ctx.fillRect(0, -2, w, h + 4);
        ctx.fillStyle = bottomColor;
        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols);
          const w1 = Math.sin(nx * Math.PI * 5.4 + waveShift + seedOffset) * 2.1;
          const w2 = Math.cos(nx * Math.PI * 11.8 - waveShift * 0.7 + seedOffset * 0.5) * 1.15;
          const jitter = (hash2d(c + seedOffset, waveTick2) - 0.5) * 1.4;
          const cutR = Math.max(2, Math.min(rows - 2, Math.round(rows * 0.5 + w1 + w2 + jitter + scrollBias)));
          cutRows[c] = cutR;
          ctx.fillRect(c * cellW, cutR * cellH, cellW + 1, h - cutR * cellH + 4);
        }
      }

      const topIsDark = from === 'dark' || isTransparentTop;
      const bottomIsDark = to === 'dark' || isTransparentBottom;
      const sw = cellW * atlas.dpr;
      const sh = cellH * atlas.dpr;

      const blitChar = (ch: string, lightInk: boolean, x: number, y: number, alpha: number) => {
        const idx = atlas.indexMap.get(ch);
        if (idx === undefined) return;
        ctx.globalAlpha = alpha;
        ctx.drawImage(atlas.canvas, idx * sw, lightInk ? sh : 0, sw, sh, x, y, cellW, cellH);
      };

      for (let c = 0; c < cols; c++) {
        const cutR = cutRows[c];
        const rStart = Math.max(0, cutR - 6);
        const rEnd = Math.min(rows, cutR + 5);
        for (let r = rStart; r < rEnd; r++) {
          const dist = r - cutR;
          const absDist = Math.abs(dist);
          const n = hash2d(c * 1.37 + r * 3.11, 17 + waveTick3 + seedOffset);
          const ch = SEAM_PHRASE[(c + r * 23 + waveTick2) % SEAM_PHRASE.length];
          if (ch === ' ') continue;

          const x = c * cellW;
          const y = r * cellH;

          if (isTransparentBottom) {
            if (dist < 0) {
              if ((dist === -1 && n > 0.44) || (dist === -2 && n > 0.76)) {
                ctx.clearRect(x, y, cellW, cellH);
                if (n > 0.64) blitChar(ch, true, x, y, 0.85);
              } else if (n > 0.54 + absDist * 0.085) {
                blitChar(ch, topIsDark, x, y, Math.max(0.14, 0.76 - absDist * 0.13));
              }
            } else {
              if ((dist === 0 && n > 0.56) || (dist === 1 && n > 0.78)) {
                ctx.globalAlpha = 1;
                ctx.fillStyle = topColor;
                ctx.fillRect(x, y, cellW + 0.5, cellH + 0.5);
                if (n > 0.68) blitChar(ch, topIsDark, x, y, 0.9);
              } else if (n > 0.54 + absDist * 0.11) {
                blitChar(ch, true, x, y, Math.max(0.14, 0.7 - absDist * 0.14));
              }
            }
            continue;
          }

          if (isTransparentTop) {
            if (dist < 0) {
              if ((dist === -1 && n > 0.44) || (dist === -2 && n > 0.75)) {
                ctx.globalAlpha = 1;
                ctx.fillStyle = bottomColor;
                ctx.fillRect(x, y, cellW + 0.5, cellH + 0.5);
                blitChar(ch, bottomIsDark, x, y, 0.95);
              } else if (n > 0.52 + absDist * 0.09) {
                blitChar(ch, true, x, y, Math.max(0.14, 0.74 - absDist * 0.13));
              }
            } else {
              if ((dist === 0 && n > 0.74) || (dist === 1 && n > 0.85)) {
                ctx.clearRect(x, y, cellW, cellH);
                if (n > 0.8) blitChar(ch, true, x, y, 0.85);
              } else if (n > 0.48 + absDist * 0.11) {
                blitChar(ch, bottomIsDark, x, y, Math.max(0.12, 0.72 - absDist * 0.14));
              }
            }
            continue;
          }

          if (dist < 0) {
            if (dist === -1 && n > 0.42) {
              ctx.globalAlpha = 1;
              ctx.fillStyle = bottomColor;
              ctx.fillRect(x, y, cellW + 0.5, cellH + 0.5);
              blitChar(ch, bottomIsDark, x, y, 1);
            } else if (dist === -2 && n > 0.74) {
              ctx.globalAlpha = 1;
              ctx.fillStyle = bottomColor;
              ctx.fillRect(x, y, cellW, cellH);
              blitChar(ch, bottomIsDark, x, y, 1);
            } else if (n > 0.52 + absDist * 0.085) {
              blitChar(ch, topIsDark, x, y, Math.max(0.14, 0.78 - absDist * 0.12));
            }
          } else {
            if ((dist === 0 && n > 0.76) || (dist === 1 && n > 0.86)) {
              ctx.globalAlpha = 1;
              ctx.fillStyle = topColor;
              ctx.fillRect(x, y, cellW, cellH);
              blitChar(ch, topIsDark, x, y, 1);
            } else if (n > 0.46 + absDist * 0.11) {
              blitChar(ch, bottomIsDark, x, y, Math.max(0.12, 0.72 - absDist * 0.14));
            }
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const scheduleDraw = (force = false) => {
      if (raf && !force) return;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        raf = 0;
        drawSeam(force);
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) scheduleDraw(lastStep === -1);
      },
      { rootMargin: '220px 0px' }
    );
    io.observe(wrap);
    scheduleDraw(true);

    const onScroll = () => {
      if (visible && !reduced) scheduleDraw(false);
    };
    const onResize = () => {
      if (visible) scheduleDraw(true);
      else lastStep = -1;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [from, to, topColor, bottomColor, isTransparentTop, isTransparentBottom]);

  return (
    <div
      ref={wrapRef}
      data-seam=""
      aria-hidden="true"
      className="pointer-events-none relative z-10 h-[140px] w-full overflow-hidden lg:h-[220px]"
      style={
        {
          backgroundColor: isTransparentTop || isTransparentBottom ? 'transparent' : topColor,
          '--seam': '220px',
        } as React.CSSProperties
      }
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
```

Create `src/components/PageMinimapHud.tsx`:
```tsx
'use client';

import { useEffect, useRef, useState } from 'react';

export function PageMinimapHud() {
  const [hidden, setHidden] = useState(false);
  const baseCanvasRef = useRef<HTMLCanvasElement>(null);
  const scanCanvasRef = useRef<HTMLCanvasElement>(null);
  const baseWrapRef = useRef<HTMLDivElement>(null);
  const scanWrapRef = useRef<HTMLDivElement>(null);
  const viewportBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let paintTimer = 0;
    let scrollRaf = 0;
    let mapHeight = 140;
    let maxScroll = 1;
    let lastDocW = 0;
    let lastDocH = 0;

    const syncTransform = () => {
      scrollRaf = 0;
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const hudHeight = 54;
      const maxOffset = Math.max(0, mapHeight - hudHeight);
      const ty = `translate3d(0px, ${(-(ratio * maxOffset)).toFixed(1)}px, 0px)`;
      if (baseWrapRef.current) baseWrapRef.current.style.transform = ty;
      if (scanWrapRef.current) scanWrapRef.current.style.transform = ty;
      if (viewportBoxRef.current) viewportBoxRef.current.style.top = `${(3 + ratio * 30).toFixed(1)}px`;
    };

    const paintMinimap = (force = false) => {
      const baseCanvas = baseCanvasRef.current;
      const scanCanvas = scanCanvasRef.current;
      if (!baseCanvas || !scanCanvas) return;

      const docW = Math.max(1, document.documentElement.clientWidth);
      const docH = Math.max(window.innerHeight, document.documentElement.scrollHeight);
      maxScroll = Math.max(1, docH - window.innerHeight);

      if (!force && docW === lastDocW && Math.abs(docH - lastDocH) < 64) {
        syncTransform();
        return;
      }
      lastDocW = docW;
      lastDocH = docH;

      const mapW = 96;
      const scale = mapW / docW;
      const scaledH = Math.min(1400, Math.max(54, Math.round(docH * scale)));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      mapHeight = scaledH;

      for (const cv of [baseCanvas, scanCanvas]) {
        cv.width = Math.round(mapW * dpr);
        cv.height = Math.round(scaledH * dpr);
        cv.style.width = `${mapW}px`;
        cv.style.height = `${scaledH}px`;
      }

      const bCtx = baseCanvas.getContext('2d');
      const sCtx = scanCanvas.getContext('2d');
      if (!bCtx || !sCtx) return;

      bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      bCtx.fillStyle = '#1a1a22';
      bCtx.fillRect(0, 0, mapW, scaledH);
      sCtx.fillStyle = '#24242f';
      sCtx.fillRect(0, 0, mapW, scaledH);

      const scrollY = window.scrollY;
      const yScale = scaledH / docH;

      const regions = Array.from(document.querySelectorAll('main > section, main > div, footer'));
      for (const el of regions) {
        const rect = el.getBoundingClientRect();
        if (rect.height < 24) continue;
        const bg = getComputedStyle(el).backgroundColor;
        const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(bg);
        const lum = m
          ? (Number(m[1]) * 0.2126 + Number(m[2]) * 0.7152 + Number(m[3]) * 0.0722) / 255
          : 0;
        const y = Math.max(0, (rect.top + scrollY) * yScale);
        const h = Math.max(1, rect.height * yScale);
        if (lum > 0.5) {
          bCtx.fillStyle = 'rgba(244, 244, 247, 0.22)';
          sCtx.fillStyle = 'rgba(244, 244, 247, 0.42)';
          bCtx.fillRect(0, y, mapW, h);
          sCtx.fillRect(0, y, mapW, h);
        }
      }

      const blocks = Array.from(
        document.querySelectorAll(
          'main h1, main h2, main h3, main p, main figure, main img, main pre, main button, main a, footer h2, footer p'
        )
      ).slice(0, 180);

      for (const el of blocks) {
        const rect = el.getBoundingClientRect();
        if (rect.width < 12 || rect.height < 6) continue;
        const tag = el.tagName;
        const x = Math.max(1, rect.left * scale);
        const y = Math.max(0, (rect.top + scrollY) * yScale);
        const w = Math.max(2, Math.min(mapW - x - 1, rect.width * scale));
        const h = Math.max(1.2, Math.min(28, rect.height * yScale));

        if (tag === 'H1' || tag === 'H2' || tag === 'H3') {
          bCtx.fillStyle = 'rgba(244, 244, 247, 0.48)';
          sCtx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        } else if (tag === 'BUTTON') {
          bCtx.fillStyle = 'rgba(146, 133, 255, 0.36)';
          sCtx.fillStyle = 'rgba(146, 133, 255, 0.95)';
        } else if (tag === 'FIGURE' || tag === 'IMG' || tag === 'PRE') {
          bCtx.fillStyle = 'rgba(244, 244, 247, 0.18)';
          sCtx.fillStyle = 'rgba(244, 244, 247, 0.46)';
        } else {
          bCtx.fillStyle = 'rgba(255, 255, 255, 0.16)';
          sCtx.fillStyle = 'rgba(244, 244, 247, 0.45)';
        }

        bCtx.fillRect(x, y, w, h);
        sCtx.fillRect(x, y, w, h);
      }

      syncTransform();
    };

    const schedulePaint = (delay = 450, force = false) => {
      window.clearTimeout(paintTimer);
      paintTimer = window.setTimeout(() => paintMinimap(force), delay);
    };

    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(syncTransform);
    };

    const onBleed = (e: Event) => {
      setHidden(Boolean((e as CustomEvent<boolean>).detail));
    };

    schedulePaint(80, true);
    const ro = new ResizeObserver(() => schedulePaint(450, false));
    ro.observe(document.body);

    const onResize = () => schedulePaint(250, true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('jule:repo-bleed', onBleed);
    return () => {
      ro.disconnect();
      window.clearTimeout(paintTimer);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('jule:repo-bleed', onBleed);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed top-[16px] right-[16px] z-30 hidden aspect-video h-[54px] transition-all duration-300 lg:block ${
        hidden ? '-translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-[#111116]/92 ring-1 ring-white/15 ring-inset">
        <div
          ref={baseWrapRef}
          className="absolute top-0 left-0 will-change-transform"
          style={{ transform: 'translate3d(0px, 0px, 0px)' }}
        >
          <canvas ref={baseCanvasRef} className="block" />
        </div>

        <div
          ref={viewportBoxRef}
          className="absolute inset-x-[2px] h-[14px] rounded-[2px] border border-white/40 bg-white/5"
          style={{ top: '3px' }}
        />

        <div className="animate-minimap-scan absolute inset-0 overflow-hidden motion-reduce:hidden">
          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage: 'linear-gradient(to top, black, transparent 60%)',
              maskImage: 'linear-gradient(to top, black, transparent 60%)',
            }}
          >
            <div className="animate-minimap-scan-counter absolute inset-0">
              <div
                ref={scanWrapRef}
                className="absolute top-0 left-0 will-change-transform"
                style={{ transform: 'translate3d(0px, 0px, 0px)' }}
              >
                <canvas ref={scanCanvasRef} className="block" />
              </div>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[#9285ff]/25" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-[#9285ff]" />
          <div className="absolute -bottom-[2px] -left-[2px] h-[4px] w-[4px] rounded-full bg-[#9285ff]" />
          <div className="absolute -right-[2px] -bottom-[2px] h-[4px] w-[4px] rounded-full bg-[#9285ff]" />
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Create `src/components/AmbientDarkBackdrop.tsx`**

```tsx
'use client';

import { useEffect, useRef } from 'react';

function hash2d(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

const CODE_WALL_STREAM =
  'ZULFAN NURRAHMAN · JULESKUY · NEXT.JS 16 EDGE · TYPESCRIPT · LARAVEL + VUE CMS · BANDUNG ENGINEER · ';
const CODE_WALL_GLITCH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+/:';
const SCULPT_CHARS = Array.from(
  new Set((CODE_WALL_STREAM + CODE_WALL_GLITCH).split('').filter((c) => c !== ' '))
);

interface AsciiLogo3DRenderer {
  canvas: HTMLCanvasElement;
  resize: (sizePx: number) => void;
  render: (timeSec: number, yaw: number, pitch: number, pulse: number) => void;
  destroy: () => void;
}

const ASCII_LOGO_VERT = `#version 300 es
precision highp float;
const vec2 P[6] = vec2[6](
  vec2(-1.0, -1.0), vec2(1.0, -1.0), vec2(-1.0, 1.0),
  vec2(-1.0, 1.0), vec2(1.0, -1.0), vec2(1.0, 1.0)
);
void main() { gl_Position = vec4(P[gl_VertexID], 0.0, 1.0); }
`;

const ASCII_LOGO_FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uYaw;
uniform float uPitch;
uniform float uPulse;
uniform sampler2D uAtlas;
uniform float uCharCount;
uniform float uDpr;
out vec4 fragColor;

float hash2d(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

vec2 svg2d(float x, float y) {
  return vec2((x - 11.7) * 0.068, (12.0 - y) * 0.068);
}

float sdQuad(vec2 p, vec2 v0, vec2 v1, vec2 v2, vec2 v3) {
  vec2 v[4];
  v[0] = v0; v[1] = v1; v[2] = v2; v[3] = v3;
  float d = dot(p - v[0], p - v[0]);
  float s = 1.0;
  for (int i = 0, j = 3; i < 4; j = i, i++) {
    vec2 e = v[j] - v[i];
    vec2 w = p - v[i];
    vec2 b = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d = min(d, dot(b, b));
    bvec3 cond = bvec3(p.y >= v[i].y, p.y < v[j].y, e.x * w.y > e.y * w.x);
    if (all(cond) || all(not(cond))) s *= -1.0;
  }
  return s * sqrt(d);
}

float sdSlantedBlade2D(vec2 p, float xTopLeft, float yTopSvg, float w, float yBotSvg, float dxPerDy) {
  float shift = dxPerDy * (yBotSvg - yTopSvg);
  return sdQuad(p,
    svg2d(xTopLeft, yTopSvg),
    svg2d(xTopLeft + w, yTopSvg),
    svg2d(xTopLeft + w - shift, yBotSvg),
    svg2d(xTopLeft - shift, yBotSvg)
  );
}

float extrude2D(vec3 p, float d2d, float halfDepth, float bevel) {
  vec2 w = vec2(d2d, abs(p.z) - halfDepth);
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - bevel;
}

mat2 rot2(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c);
}

vec2 minU(vec2 a, vec2 b) { return a.x < b.x ? a : b; }

vec2 mapConcept05(vec3 p) {
  vec3 q = p;
  q.xz *= rot2(uYaw);
  q.yz *= rot2(uPitch);

  float dStem = sdSlantedBlade2D(q.xy, 16.0, 3.4, 3.1, 20.6, 0.195);
  float dFoot = sdSlantedBlade2D(q.xy, 10.5, 17.5, 4.2, 20.6, 0.195);
  float dJ = min(dStem, dFoot);
  float dMid = sdSlantedBlade2D(q.xy, 10.6, 5.0, 2.65, 14.8, 0.195);
  float dLeft = sdSlantedBlade2D(q.xy, 4.6, 13.2, 2.65, 18.4, 0.195);

  float mJ = extrude2D(q - vec3(0.0, 0.0, 0.045), dJ, 0.088, 0.014);
  float mMid = extrude2D(q - vec3(0.0, 0.0, 0.0), dMid, 0.078, 0.014);
  float mLeft = extrude2D(q - vec3(0.0, 0.0, -0.045), dLeft, 0.088, 0.014);

  vec2 res = vec2(mJ, 1.0);
  res = minU(res, vec2(mMid, 2.0));
  res = minU(res, vec2(mLeft, 3.0));
  return res;
}

vec3 calcNormal(vec3 p) {
  const vec2 e = vec2(0.0018, 0.0);
  return normalize(vec3(
    mapConcept05(p + e.xyy).x - mapConcept05(p - e.xyy).x,
    mapConcept05(p + e.yxy).x - mapConcept05(p - e.yxy).x,
    mapConcept05(p + e.yyx).x - mapConcept05(p - e.yyx).x
  ));
}

void main() {
  vec2 cssRes = uRes / uDpr;
  vec2 fragCss = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec2 cellSize = vec2(10.0, 14.0);
  vec2 cell = floor(fragCss / cellSize);
  vec2 inCell = fract(fragCss / cellSize);
  vec2 cellCenter = (cell + 0.5) * cellSize;

  vec2 uv = (vec2(cellCenter.x, cssRes.y - cellCenter.y) - 0.5 * cssRes) / cssRes.y;
  float camZ = 2.48 - uPulse * 0.22;
  vec3 ro = vec3(0.0, 0.02, camZ);
  vec3 rd = normalize(vec3(uv, -1.68));

  float t = 0.0;
  float mat = -1.0;
  for (int i = 0; i < 42; i++) {
    vec2 h = mapConcept05(ro + rd * t);
    if (h.x < 0.003) { mat = h.y; break; }
    t += h.x;
    if (t > 4.6) break;
  }

  if (mat < 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec3 pos = ro + rd * t;
  vec3 nor = calcNormal(pos);

  vec3 keyDir = normalize(vec3(-0.56, 0.78, 0.64));
  vec3 fillDir = normalize(vec3(0.76, -0.32, 0.36));
  float diff = max(dot(nor, keyDir), 0.0);
  float fill = max(dot(nor, fillDir), 0.0);
  float fresnel = pow(1.0 - max(dot(nor, -rd), 0.0), 3.0);
  float spec = pow(max(dot(nor, normalize(keyDir - rd)), 0.0), 26.0);
  float isFront = smoothstep(0.50, 0.84, nor.z);

  float nWave = sin(cell.x * 0.34 + cell.y * 0.28 + uTime * 1.1) * 0.11;
  float rnd = hash2d(cell + vec2(0.13, 0.71));
  if (rnd < (isFront > 0.5 ? 0.07 : 0.18 - fill * 0.08)) {
    fragColor = vec4(0.0);
    return;
  }

  float sideLum = 0.18 + fill * 0.22 + fresnel * 0.26;
  float frontLum = 0.56 + diff * 0.34 + nWave + (rnd > 0.88 ? 0.12 : 0.0);
  float lum = clamp(mix(sideLum, frontLum, isFront), 0.16, 0.94);

  float tickShift = floor(uTime * 2.2 + pos.z * 3.0);
  float rawIdx = mod(cell.y * 19.0 + cell.x * 7.0 + tickShift + mat * 11.0, uCharCount);
  if (rnd > 0.76) {
    rawIdx = mod(floor(rnd * 997.0 + tickShift * 0.35), uCharCount);
  }
  float uGlyph = (rawIdx + inCell.x) / uCharCount;
  float vGlyph = inCell.y;
  float glyphAlpha = texture(uAtlas, vec2(uGlyph, vGlyph)).a;
  if (glyphAlpha < 0.06) {
    fragColor = vec4(0.0);
    return;
  }

  vec3 tint = vec3(0.957, 0.957, 0.969);
  if (mat > 1.5 && mat < 2.5) {
    tint = vec3(0.612, 0.635, 0.722);
    lum *= 0.92;
  } else if (mat > 2.5) {
    tint = vec3(0.573, 0.522, 1.000);
    lum = clamp(lum + 0.12, 0.32, 0.98);
  }
  tint = mix(tint, vec3(1.0), clamp(spec * 0.65, 0.0, 0.7));

  float a = glyphAlpha * lum;
  fragColor = vec4(tint * a, a);
}
`;

function createAsciiLogo3D(sizeCss: number): AsciiLogo3DRenderer | null {
  const canvas = document.createElement('canvas');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(sizeCss * dpr));
  canvas.height = Math.max(1, Math.round(sizeCss * dpr));

  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance',
  });
  if (!gl) return null;

  const compile = (type: number, src: string): WebGLShader | null => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  };

  const vs = compile(gl.VERTEX_SHADER, ASCII_LOGO_VERT);
  const fs = compile(gl.FRAGMENT_SHADER, ASCII_LOGO_FRAG);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }

  const slotW = 20;
  const slotH = 28;
  const atlasCanvas = document.createElement('canvas');
  atlasCanvas.width = SCULPT_CHARS.length * slotW;
  atlasCanvas.height = slotH;
  const actx = atlasCanvas.getContext('2d');
  if (!actx) {
    gl.deleteProgram(prog);
    return null;
  }
  actx.clearRect(0, 0, atlasCanvas.width, atlasCanvas.height);
  actx.fillStyle = '#ffffff';
  actx.font = '21px ui-monospace, SFMono-Regular, Menlo, monospace';
  actx.textAlign = 'center';
  actx.textBaseline = 'middle';
  SCULPT_CHARS.forEach((ch, idx) => {
    actx.fillText(ch, idx * slotW + slotW * 0.5, slotH * 0.52);
  });

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);

  const vao = gl.createVertexArray();
  const loc = {
    uRes: gl.getUniformLocation(prog, 'uRes'),
    uTime: gl.getUniformLocation(prog, 'uTime'),
    uYaw: gl.getUniformLocation(prog, 'uYaw'),
    uPitch: gl.getUniformLocation(prog, 'uPitch'),
    uPulse: gl.getUniformLocation(prog, 'uPulse'),
    uAtlas: gl.getUniformLocation(prog, 'uAtlas'),
    uCharCount: gl.getUniformLocation(prog, 'uCharCount'),
    uDpr: gl.getUniformLocation(prog, 'uDpr'),
  };

  let curDpr = dpr;

  return {
    canvas,
    resize: (nextSizeCss: number) => {
      curDpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(nextSizeCss * curDpr));
      canvas.height = Math.max(1, Math.round(nextSizeCss * curDpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    render: (timeSec: number, yaw: number, pitch: number, pulse: number) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(loc.uAtlas, 0);
      gl.uniform2f(loc.uRes, canvas.width, canvas.height);
      gl.uniform1f(loc.uTime, timeSec);
      gl.uniform1f(loc.uYaw, yaw);
      gl.uniform1f(loc.uPitch, pitch);
      gl.uniform1f(loc.uPulse, pulse);
      gl.uniform1f(loc.uCharCount, SCULPT_CHARS.length);
      gl.uniform1f(loc.uDpr, curDpr);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.bindVertexArray(null);
    },
    destroy: () => {
      gl.deleteTexture(tex);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
    },
  };
}

export function AmbientDarkBackdrop({
  interactive = false,
  centerPiece = 'orb',
}: {
  interactive?: boolean;
  centerPiece?: 'orb' | 'logo3d';
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pulseRef = useRef<{ x: number; y: number; progress: number; active: boolean }>({
    x: 0.69,
    y: 0.5,
    progress: 0,
    active: false,
  });
  const hoverRef = useRef<{
    x: number;
    y: number;
    targetX: number;
    targetY: number;
    spotMix: number;
    inside: boolean;
  }>({
    x: 0.69,
    y: 0.5,
    targetX: 0.69,
    targetY: 0.5,
    spotMix: 0,
    inside: false,
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = false;
    let raf = 0;
    let w = 0;
    let h = 0;
    let containerTop = 0;
    let containerHeight = 1;
    let lastBlend = -1;
    let lastTime = performance.now();
    let wallA: HTMLCanvasElement | null = null;
    let wallB: HTMLCanvasElement | null = null;
    let orbSprite: HTMLCanvasElement | null = null;
    let burstWall: HTMLCanvasElement | null = null;
    let logo3d: AsciiLogo3DRenderer | null = null;
    let logoSizeCss = 0;
    const startClock = performance.now();

    const bakeCodeWall = (phase: number, scrambleTick: number, brightMode = false): HTMLCanvasElement => {
      const off = document.createElement('canvas');
      off.width = Math.max(1, w);
      off.height = Math.max(1, h);
      const octx = off.getContext('2d');
      if (!octx) return off;

      octx.fillStyle = '#111116';
      octx.fillRect(0, 0, w, h);

      const cellW = w >= 1024 ? 11 : 13;
      const cellH = w >= 1024 ? 16 : 18;
      const cols = Math.ceil(w / cellW);
      const rows = Math.ceil(h / cellH);

      octx.font = '10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';

      for (let r = 0; r < rows; r++) {
        const rowShift = (r * 29) % CODE_WALL_STREAM.length;
        for (let c = 0; c < cols; c++) {
          const cloud =
            Math.sin(c * 0.065 + phase) * 0.44 +
            Math.cos(r * 0.095 - phase * 0.72) * 0.36 +
            Math.sin((c + r * 0.7) * 0.048 + phase * 0.45) * 0.2;

          const cellRand = hash2d(c * 1.13 + r * 2.71, 31 + scrambleTick);
          const glint = cellRand > 0.94 && cloud > 0 ? 0.26 : 0;
          const alpha = brightMode
            ? 0.08 + Math.pow(Math.max(0, cloud + 0.35), 1.15) * 0.56 + (cellRand > 0.88 ? 0.28 : 0)
            : 0.016 + Math.pow(Math.max(0, cloud + 0.12), 1.45) * 0.24 + glint;
          if (alpha < (brightMode ? 0.09 : 0.036)) continue;

          const baseChar = CODE_WALL_STREAM[(rowShift + c) % CODE_WALL_STREAM.length];
          const ch =
            cellRand > (brightMode ? 0.65 : 0.89)
              ? CODE_WALL_GLITCH[Math.floor(cellRand * 997) % CODE_WALL_GLITCH.length]
              : baseChar;
          if (ch === ' ') continue;

          octx.fillStyle = `rgba(244, 244, 247, ${Math.min(brightMode ? 0.82 : 0.46, alpha).toFixed(2)})`;
          octx.fillText(ch, c * cellW + cellW * 0.5, r * cellH + cellH * 0.5);
        }
      }
      return off;
    };

    const bakeAsciiOrb = (): HTMLCanvasElement => {
      const orbDiameter = Math.max(240, Math.round(Math.min(w * 0.66, h * 0.84)));
      const off = document.createElement('canvas');
      off.width = orbDiameter;
      off.height = orbDiameter;
      const octx = off.getContext('2d');
      if (!octx) return off;

      const cellW = 10;
      const cellH = 14;
      const cols = Math.ceil(orbDiameter / cellW);
      const rows = Math.ceil(orbDiameter / cellH);
      const half = orbDiameter / 2;
      const radius = half * 0.94;

      octx.font = '10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';

      for (let r = 0; r < rows; r++) {
        const rowShift = (r * 31) % CODE_WALL_STREAM.length;
        for (let c = 0; c < cols; c++) {
          const x = c * cellW + cellW * 0.5;
          const y = r * cellH + cellH * 0.5;
          const dx = (x - half) / radius;
          const dy = (y - half) / radius;
          const distSq = dx * dx + dy * dy;
          if (distSq >= 1.0) continue;

          const dome = Math.sqrt(1 - distSq);
          const n1 = Math.sin(dx * 5.2 + dy * 3.8) * 0.35 + Math.cos(dx * 7.4 - dy * 6.1) * 0.35;
          const rnd = hash2d(c * 2.17 + r * 3.73, 91.4);
          if (rnd < 0.24 - dome * 0.14) continue;

          const lum = Math.min(0.88, Math.max(0.06, dome * (0.48 + n1 * 0.28 + (rnd > 0.86 ? 0.38 : 0))));
          const ch =
            rnd > 0.72
              ? CODE_WALL_GLITCH[Math.floor(rnd * 991) % CODE_WALL_GLITCH.length]
              : CODE_WALL_STREAM[(rowShift + c) % CODE_WALL_STREAM.length];
          if (ch === ' ') continue;

          octx.fillStyle = `rgba(244, 244, 247, ${lum.toFixed(2)})`;
          octx.fillText(ch, x, y);
        }
      }
      return off;
    };

    const ensureBaked = () => {
      const rect = canvas.getBoundingClientRect();
      const nw = Math.max(1, Math.floor(rect.width));
      const nh = Math.max(1, Math.floor(rect.height));
      const cRect = container.getBoundingClientRect();
      containerTop = cRect.top + window.scrollY;
      containerHeight = Math.max(1, cRect.height);

      const nextLogoSize = Math.max(260, Math.round(Math.min(nw * 0.62, nh * 0.86)));
      const wantLogo3d = interactive && centerPiece === 'logo3d';
      if (
        wallA &&
        wallB &&
        nw === w &&
        nh === h &&
        (!interactive ||
          (burstWall &&
            (wantLogo3d
              ? (logo3d || orbSprite) && nextLogoSize === logoSizeCss
              : Boolean(orbSprite))))
      ) {
        return;
      }
      w = nw;
      h = nh;
      logoSizeCss = nextLogoSize;
      canvas.width = w;
      canvas.height = h;
      wallA = bakeCodeWall(0.8, 0, false);
      wallB = bakeCodeWall(3.9, 13, false);
      if (interactive) {
        if (wantLogo3d) {
          if (!logo3d) {
            logo3d = createAsciiLogo3D(nextLogoSize);
          } else {
            logo3d.resize(nextLogoSize);
          }
          if (!logo3d && !orbSprite) {
            orbSprite = bakeAsciiOrb();
          }
        } else {
          orbSprite = bakeAsciiOrb();
        }
        burstWall = bakeCodeWall(2.1, 47, true);
      }
      lastBlend = -1;
    };

    const draw = (now = performance.now()) => {
      if (!wallA || !wallB) ensureBaked();
      if (!wallA || !wallB) return;

      const dt = Math.min(0.05, Math.max(0.004, (now - lastTime) * 0.001));
      lastTime = now;

      const span = Math.max(1, containerHeight - h);
      const progress = Math.min(1, Math.max(0, (window.scrollY - containerTop) / span));

      if (!reduced) {
        const drift = -(progress * 32);
        canvas.style.transform = `translate3d(0px, ${drift.toFixed(1)}px, 0px)`;
      } else {
        canvas.style.transform = 'none';
      }

      if (!interactive) {
        const blend = reduced ? 0 : 0.5 + 0.5 * Math.sin(progress * Math.PI * 3.0);
        if (Math.abs(blend - lastBlend) < 0.025) {
          raf = 0;
          return;
        }
        lastBlend = blend;

        ctx.globalAlpha = 1;
        ctx.drawImage(wallA, 0, 0);
        if (blend > 0.02) {
          ctx.globalAlpha = blend;
          ctx.drawImage(wallB, 0, 0);
          ctx.globalAlpha = 1;
        }
        raf = 0;
        return;
      }

      const hv = hoverRef.current;
      const follow = 1 - Math.exp(-dt * 8.5);
      hv.x += (hv.targetX - hv.x) * follow;
      hv.y += (hv.targetY - hv.y) * follow;
      hv.spotMix += ((hv.inside ? 1 : 0) - hv.spotMix) * follow;

      const pulse = pulseRef.current;
      if (pulse.active && !reduced) {
        pulse.progress += dt * 0.92;
        if (pulse.progress >= 1) {
          pulse.active = false;
          pulse.progress = 0;
        }
      }

      ctx.globalAlpha = 1;
      ctx.fillStyle = '#111116';
      ctx.fillRect(0, 0, w, h);

      ctx.globalAlpha = 0.42;
      ctx.drawImage(wallA, 0, 0);
      ctx.globalAlpha = 1;

      const isDesktop = w >= 1024;
      const orbCx = (isDesktop ? w * 0.69 : w * 0.5) + (hv.x - 0.69) * 28;
      const orbCy = h * 0.5 + (hv.y - 0.5) * 22;

      const p = pulse.active ? pulse.progress : 0;
      const pulseArc = pulse.active ? Math.sin(p * Math.PI) : 0;
      const elapsedSec = reduced ? 0 : (now - startClock) * 0.001;

      if (logo3d) {
        const hoverYaw = (hv.x - 0.69) * 0.45;
        const hoverPitch = (hv.y - 0.5) * 0.28;
        const rawYaw =
          -0.28 +
          (reduced ? 0 : Math.sin(elapsedSec * 0.55) * 0.11 + (progress - 0.5) * 0.14 + pulseArc * 0.55) +
          hoverYaw;
        const yaw = Math.max(-0.48, Math.min(0.24, rawYaw));
        const pitch = Math.max(
          -0.18,
          Math.min(0.32, 0.14 + (reduced ? 0 : Math.cos(elapsedSec * 0.42) * 0.05) + hoverPitch)
        );

        logo3d.render(elapsedSec, yaw, pitch, pulseArc);

        const drawSize = logoSizeCss * (1 + pulseArc * 0.16);
        const alpha = pulse.active ? Math.max(0.45, 1 - pulseArc * 0.35) : 0.98;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.drawImage(logo3d.canvas, orbCx - drawSize / 2, orbCy - drawSize / 2, drawSize, drawSize);
        ctx.restore();
      } else if (orbSprite) {
        const orbScale = pulse.active ? 1 + pulseArc * 0.22 : 1 + Math.sin(progress * Math.PI * 2) * 0.03;
        const orbAlpha = pulse.active ? Math.max(0.28, 1 - pulseArc * 0.55) : 0.96;
        const sw = orbSprite.width * orbScale;
        const sh = orbSprite.height * orbScale;
        ctx.save();
        ctx.globalAlpha = orbAlpha;
        ctx.translate(orbCx, orbCy);
        ctx.rotate(progress * 0.35 + (hv.x - 0.5) * 0.08);
        ctx.drawImage(orbSprite, -sw / 2, -sh / 2, sw, sh);
        ctx.restore();
      }

      if (hv.spotMix > 0.02 && burstWall && !reduced) {
        const mx = hv.x * w;
        const my = hv.y * h;
        ctx.save();
        ctx.beginPath();
        ctx.arc(mx, my, 135, 0, Math.PI * 2);
        ctx.clip();
        ctx.globalAlpha = 0.52 * hv.spotMix;
        ctx.drawImage(burstWall, 0, 0);
        ctx.restore();
      }

      if (pulse.active && burstWall) {
        const eased = 1 - Math.pow(1 - p, 2.4);
        const maxR = Math.hypot(w, h) * 0.95;
        const outerR = Math.max(20, eased * maxR);
        const bandWidth = Math.max(140, maxR * 0.36 * (1 - p * 0.45));
        const innerR = Math.max(0, outerR - bandWidth);
        const fade = Math.sin(p * Math.PI);
        const px = pulse.x * w;
        const py = pulse.y * h;

        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, outerR, 0, Math.PI * 2);
        if (innerR > 0) {
          ctx.arc(px, py, innerR, 0, Math.PI * 2, true);
        }
        ctx.clip('evenodd');
        ctx.globalAlpha = Math.min(0.95, fade * 1.15);
        ctx.drawImage(burstWall, 0, 0);
        ctx.restore();
      }

      const needsMoreFrames =
        !reduced &&
        (Boolean(logo3d) ||
          pulse.active ||
          hv.spotMix > 0.02 ||
          Math.abs(hv.targetX - hv.x) > 0.002 ||
          Math.abs(hv.targetY - hv.y) > 0.002);

      if (needsMoreFrames && visible) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    };

    const schedule = () => {
      if (raf) return;
      lastTime = performance.now();
      raf = requestAnimationFrame((now) => {
        raf = 0;
        draw(now);
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) {
          ensureBaked();
          schedule();
        }
      },
      { rootMargin: '360px 0px' }
    );
    io.observe(container);

    const onScroll = () => {
      if (visible && !reduced) schedule();
    };
    const onResize = () => {
      wallA = null;
      wallB = null;
      orbSprite = null;
      burstWall = null;
      if (visible) {
        ensureBaked();
        schedule();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive || !visible || e.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      const targetEl = e.target instanceof HTMLElement ? e.target : null;
      const overInteractiveUi = Boolean(targetEl?.closest('a, button, input, select, textarea'));

      if (inside) {
        hoverRef.current.targetX = (e.clientX - rect.left) / Math.max(1, rect.width);
        hoverRef.current.targetY = (e.clientY - rect.top) / Math.max(1, rect.height);
        hoverRef.current.inside = !overInteractiveUi;
      } else {
        hoverRef.current.targetX = 0.69;
        hoverRef.current.targetY = 0.5;
        hoverRef.current.inside = false;
      }
      schedule();
    };

    const onSectionClick = (e: MouseEvent) => {
      if (!interactive || reduced || !visible) return;
      const targetEl = e.target instanceof HTMLElement ? e.target : null;
      if (targetEl?.closest('a, button, input, select, textarea')) return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pulseRef.current = {
          x: (e.clientX - rect.left) / Math.max(1, rect.width),
          y: (e.clientY - rect.top) / Math.max(1, rect.height),
          progress: 0.02,
          active: true,
        };
        schedule();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    if (interactive) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onSectionClick, { passive: true });
    }

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (interactive) {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerdown', onSectionClick);
      }
      if (raf) cancelAnimationFrame(raf);
      logo3d?.destroy();
      logo3d = null;
    };
  }, [interactive, centerPiece]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-clip bg-[#111116]"
    >
      <div className="sticky top-0 h-[min(100%,100svh)] w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="block h-[calc(100%+40px)] w-full will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111116]/35 via-transparent to-[#111116]/45" />
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Create `src/components/TypographyVortexCanvas.tsx`, `src/components/AsciiRouteCurtain.tsx`, `src/components/SmoothScrollProvider.tsx`, and `src/components/Bios404Screen.tsx`**

Create `src/components/TypographyVortexCanvas.tsx` (with `PHRASE = 'ZULFAN NURRAHMAN · JULESKUY · '`):
```tsx
'use client';

import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import type { Locale } from '@/lib/i18n-types';

const PHRASE = 'ZULFAN NURRAHMAN · JULESKUY · ';
const ATLAS_CHARS = Array.from(new Set([' ', '.', ...PHRASE.split('')]));
const DOT_INDEX = ATLAS_CHARS.indexOf('.');
const SPACE_INDEX = ATLAS_CHARS.indexOf(' ');
const ATLAS_COLS = 8;
const ATLAS_ROWS = Math.ceil(ATLAS_CHARS.length / ATLAS_COLS);
const RING_COUNT = 22;
const MAX_RIPPLES = 8;

type HoldPhase = 'idle' | 'holding' | 'charged';

function hash1d(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function buildGlyphAtlasCanvas(): HTMLCanvasElement {
  const cell = 64;
  const canvas = document.createElement('canvas');
  canvas.width = ATLAS_COLS * cell;
  canvas.height = ATLAS_ROWS * cell;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return canvas;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#f4f4f7';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '500 50px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

  for (let i = 0; i < ATLAS_CHARS.length; i++) {
    const ch = ATLAS_CHARS[i];
    const cx = (i % ATLAS_COLS + 0.5) * cell;
    const cy = (Math.floor(i / ATLAS_COLS) + 0.52) * cell;
    if (ch === ' ') continue;
    if (ch === '.') {
      ctx.beginPath();
      ctx.arc(cx, cy, 8.5, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    ctx.fillText(ch, cx, cy);
  }
  return canvas;
}

const BG_VERT = `#version 300 es
precision highp float;
const vec2 POS[6] = vec2[6](
  vec2(-1.0, -1.0), vec2(1.0, -1.0), vec2(-1.0, 1.0),
  vec2(-1.0, 1.0), vec2(1.0, -1.0), vec2(1.0, 1.0)
);
void main() {
  gl_Position = vec4(POS[gl_VertexID], 0.0, 1.0);
}
`;

const BG_FRAG = `#version 300 es
precision highp float;
uniform vec2 uViewport;
uniform vec2 uCenterPx;
uniform float uHoleRadiusPx;
uniform int uMode;
out vec4 outColor;

void main() {
  vec2 px = vec2(gl_FragCoord.x, uViewport.y - gl_FragCoord.y);
  float dist = length(px - uCenterPx);
  vec3 obsidian = vec3(17.0 / 255.0, 17.0 / 255.0, 22.0 / 255.0);
  vec3 cream = vec3(244.0 / 255.0, 244.0 / 255.0, 247.0 / 255.0);

  if (uHoleRadiusPx <= 0.5) {
    outColor = vec4(obsidian, 1.0);
    return;
  }

  float edge = smoothstep(uHoleRadiusPx - 1.5, uHoleRadiusPx + 1.5, dist);
  if (uMode == 0) {
    outColor = vec4(obsidian * edge, edge);
  } else {
    vec3 col = mix(cream, obsidian, edge);
    outColor = vec4(col, 1.0);
  }
}
`;

const GLYPH_VERT = `#version 300 es
precision highp float;

in vec2 aCorner;
in vec2 aUv;

in float aRadius;
in float aTheta0;
in float aSpeed;
in float aSize;
in float aCharIdx;
in float aRingIdx;
in float aIdleMask;

uniform vec2 uViewport;
uniform vec2 uCenterPx;
uniform float uScalePx;
uniform float uTime;
uniform float uSpinTime;
uniform float uTwist;
uniform vec2 uAtlasGrid;
uniform float uDotIndex;
uniform float uSpaceIndex;
uniform vec2 uMouse;
uniform float uMouseInfluence;
uniform float uMouseRadius;
uniform float uHoleRadiusDesign;
uniform float uRingCharge[${RING_COUNT}];
uniform float uRingGather[${RING_COUNT}];
uniform float uRippleStarts[${MAX_RIPPLES}];
uniform float uRippleStrengths[${MAX_RIPPLES}];

out vec2 vAtlasUv;
out float vAlpha;
out float vDistFromCenter;

const float RIPPLE_DURATION = 1.85;
const float RIPPLE_MAX_R = 2.45;
const float RIPPLE_WIDTH = 0.72;
const float RIPPLE_RADIAL_PUSH = 0.055;
const float RIPPLE_SCALE_BOOST = 0.42;
const float HOLD_GATHER_SCALE = 0.115;
const float HOLD_SHAKE_AMP = 0.0045;
const float HOLD_SHAKE_FRAC = 0.22;
const float HOLD_GLITCH_RATE = 9.0;
const float HOLD_GLITCH_FRAC = 0.16;

void main() {
  int rIdx = clamp(int(aRingIdx + 0.5), 0, ${RING_COUNT - 1});

  float rippleInf = 0.0;
  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    float start = uRippleStarts[i];
    if (start < 0.0) continue;
    float elapsed = uTime - start;
    if (elapsed < 0.0 || elapsed >= RIPPLE_DURATION) continue;
    float p = elapsed / RIPPLE_DURATION;
    float waveR = smoothstep(0.0, 1.0, p) * RIPPLE_MAX_R;
    float bell = 1.0 - smoothstep(0.0, RIPPLE_WIDTH * 0.5, abs(aRadius - waveR));
    float lifeFade = smoothstep(0.0, 0.18, p) * (1.0 - smoothstep(0.75, 1.0, p));
    rippleInf = max(rippleInf, bell * lifeFade * uRippleStrengths[i]);
  }

  float charge = uRingCharge[rIdx];
  float gather = uRingGather[rIdx];

  float effectiveR = aRadius * (1.0 - gather * HOLD_GATHER_SCALE) + rippleInf * RIPPLE_RADIAL_PUSH;
  float dir = mod(aRingIdx, 2.0) < 0.5 ? 1.0 : -1.0;
  float theta = aTheta0 + uSpinTime * aSpeed + uTwist * dir;

  float c = cos(theta);
  float s = sin(theta);
  vec2 ringPos = vec2(c, s) * effectiveR;

  float seed = aTheta0 * 7.13 + aRadius * 19.37 + aRingIdx * 3.11;
  float rand01 = fract(sin(seed * 12.9898) * 43758.5453);

  float mouseDist = length(ringPos - uMouse);
  float hoverInf = (1.0 - smoothstep(0.0, uMouseRadius, mouseDist)) * uMouseInfluence;

  float holeReach = 0.0;
  if (uHoleRadiusDesign > 0.002) {
    holeReach = 1.0 - smoothstep(uHoleRadiusDesign, uHoleRadiusDesign * 1.42 + 0.02, effectiveR);
  }

  float dissolveStrength = max(max(hoverInf * 2.4, rippleInf * 1.35), max(holeReach, aIdleMask));
  float isDot = step(rand01, dissolveStrength);

  float glitchTick = floor(uTime * HOLD_GLITCH_RATE);
  float glitchRand = fract(sin(seed * 91.7 + glitchTick * 7.31) * 43758.5453);
  isDot = max(isDot, step(glitchRand, charge * HOLD_GLITCH_FRAC));

  bool isSpace = abs(aCharIdx - uSpaceIndex) < 0.5;
  float finalCharIdx = isSpace ? uDotIndex : mix(aCharIdx, uDotIndex, isDot);

  vec2 shake = vec2(0.0);
  if (charge > 0.01 && rand01 < HOLD_SHAKE_FRAC) {
    float jitterA = fract(sin(seed * 41.3 + uTime * 37.0) * 43758.5453) * 6.28318;
    shake = vec2(cos(jitterA), sin(jitterA)) * (HOLD_SHAKE_AMP * charge);
  }

  float dotPx = clamp(aSize * 0.24, 3.0, 4.8);
  float basePx = isSpace ? dotPx * 0.9 : mix(aSize, dotPx, isDot);
  float sizePx = basePx * (uScalePx / 420.0) * (1.0 + rippleInf * RIPPLE_SCALE_BOOST);

  vec2 inward = vec2(-c, -s);
  vec2 tangent = vec2(s, -c);
  vec2 localPx = tangent * (aCorner.x * sizePx) + inward * (aCorner.y * sizePx);
  vec2 worldPx = uCenterPx + (ringPos + shake) * uScalePx + localPx;

  vec2 ndc = vec2(
    (worldPx.x / uViewport.x) * 2.0 - 1.0,
    1.0 - (worldPx.y / uViewport.y) * 2.0
  );
  gl_Position = vec4(ndc, 0.0, 1.0);

  float col = mod(finalCharIdx, uAtlasGrid.x);
  float row = floor(finalCharIdx / uAtlasGrid.x);
  vec2 cellUv = vec2(aUv.x, 1.0 - aUv.y);
  vAtlasUv = (vec2(col, row) + cellUv) / uAtlasGrid;

  float innerFade = smoothstep(0.05, 0.24, effectiveR);
  float baseAlpha = mix(0.45, 0.94, innerFade);
  float dotAlpha = isSpace ? 0.22 : mix(0.28, 0.44, hoverInf);
  float alpha = isSpace ? dotAlpha : mix(baseAlpha, dotAlpha, isDot);

  if (uHoleRadiusDesign > 0.002) {
    alpha *= smoothstep(uHoleRadiusDesign, uHoleRadiusDesign + 0.035, effectiveR);
  }

  vAlpha = alpha;
  vDistFromCenter = length(worldPx - uCenterPx);
}
`;

const GLYPH_FRAG = `#version 300 es
precision highp float;
uniform sampler2D uAtlas;
uniform float uHoleRadiusPx;
in vec2 vAtlasUv;
in float vAlpha;
in float vDistFromCenter;
out vec4 outColor;

void main() {
  if (uHoleRadiusPx > 0.5 && vDistFromCenter < uHoleRadiusPx) discard;
  vec4 tex = texture(uAtlas, vAtlasUv);
  float a = tex.a * vAlpha;
  if (a < 0.01) discard;
  outColor = vec4(tex.rgb * a, a);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function linkProgram(
  gl: WebGL2RenderingContext,
  vertSrc: string,
  fragSrc: string
): WebGLProgram | null {
  const v = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
  const f = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!v || !f) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, v);
  gl.attachShader(prog, f);
  gl.linkProgram(prog);
  gl.deleteShader(v);
  gl.deleteShader(f);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function buildRingInstances(): { data: Float32Array; count: number } {
  const stride = 7;
  const rows: number[] = [];

  for (let r = 0; r < RING_COUNT; r++) {
    const t = r / (RING_COUNT - 1);
    const radius = 0.1 + Math.pow(t, 1.38) * 2.25;
    const size = 9.5 + Math.pow(t, 1.08) * 24.5;
    const circumferenceAt420 = 2 * Math.PI * radius * 420;
    const slotStep = size * 0.72;
    const rawSlots = Math.max(18, Math.round(circumferenceAt420 / Math.max(8, slotStep)));
    const phraseLen = PHRASE.length;
    const loops = Math.max(1, Math.round(rawSlots / phraseLen));
    const slots = loops * phraseLen;

    const dir = r % 2 === 0 ? -1 : 1;
    const speed = (0.042 + (1 - t) * 0.055) * dir;
    const phaseOffset = hash1d(r * 17.3) * Math.PI * 2;

    for (let s = 0; s < slots; s++) {
      const theta0 = phaseOffset - (s / slots) * Math.PI * 2;
      const ch = PHRASE[s % phraseLen];
      const charIdx = ATLAS_CHARS.indexOf(ch);
      const arcWave =
        Math.sin(theta0 * 2.0 + r * 1.25) * 0.52 +
        Math.cos(theta0 * 3.0 - r * 0.85) * 0.48;
      const idleMask = arcWave < -0.18 ? Math.min(0.88, (-arcWave - 0.18) * 1.15) : 0.0;

      rows.push(radius, theta0, speed, size, charIdx >= 0 ? charIdx : SPACE_INDEX, r, idleMask);
    }
  }

  return { data: new Float32Array(rows), count: rows.length / stride };
}

export function TypographyVortexCanvas({
  mode,
  locale,
  takeoverRef,
  diveRef,
  eyeProgressRef,
  interactive = false,
}: {
  mode: 'hero' | 'footer';
  locale: Locale;
  takeoverRef?: MutableRefObject<number>;
  diveRef?: MutableRefObject<number>;
  eyeProgressRef?: MutableRefObject<number>;
  interactive?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [holdPhase, setHoldPhase] = useState<HoldPhase>('idle');

  const pointerRef = useRef({
    pxX: 0,
    pxY: 0,
    inside: false,
    down: false,
    holdStart: 0,
    hasMoved: false,
  });

  const triggerReleaseRippleRef = useRef<((strength: number) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    const bgProg = linkProgram(gl, BG_VERT, BG_FRAG);
    const glyphProg = linkProgram(gl, GLYPH_VERT, GLYPH_FRAG);
    if (!bgProg || !glyphProg) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const atlasCanvas = buildGlyphAtlasCanvas();
    const atlasTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, atlasTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);
    gl.generateMipmap(gl.TEXTURE_2D);

    const bgVao = gl.createVertexArray();
    const glyphVao = gl.createVertexArray();
    gl.bindVertexArray(glyphVao);

    const quadData = new Float32Array([
      -0.5, -0.5, 0, 0,
       0.5, -0.5, 1, 0,
      -0.5,  0.5, 0, 1,
      -0.5,  0.5, 0, 1,
       0.5, -0.5, 1, 0,
       0.5,  0.5, 1, 1,
    ]);
    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, quadData, gl.STATIC_DRAW);

    const locCorner = gl.getAttribLocation(glyphProg, 'aCorner');
    const locUv = gl.getAttribLocation(glyphProg, 'aUv');
    gl.enableVertexAttribArray(locCorner);
    gl.vertexAttribPointer(locCorner, 2, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(locUv);
    gl.vertexAttribPointer(locUv, 2, gl.FLOAT, false, 16, 8);

    const instances = buildRingInstances();
    const instBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, instBuf);
    gl.bufferData(gl.ARRAY_BUFFER, instances.data, gl.STATIC_DRAW);

    const instStride = 7 * 4;
    const instAttribs = [
      'aRadius',
      'aTheta0',
      'aSpeed',
      'aSize',
      'aCharIdx',
      'aRingIdx',
      'aIdleMask',
    ];
    instAttribs.forEach((name, idx) => {
      const loc = gl.getAttribLocation(glyphProg, name);
      if (loc >= 0) {
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 1, gl.FLOAT, false, instStride, idx * 4);
        gl.vertexAttribDivisor(loc, 1);
      }
    });
    gl.bindVertexArray(null);

    const bgU = {
      viewport: gl.getUniformLocation(bgProg, 'uViewport'),
      centerPx: gl.getUniformLocation(bgProg, 'uCenterPx'),
      holeRadiusPx: gl.getUniformLocation(bgProg, 'uHoleRadiusPx'),
      mode: gl.getUniformLocation(bgProg, 'uMode'),
    };
    const gU = {
      viewport: gl.getUniformLocation(glyphProg, 'uViewport'),
      centerPx: gl.getUniformLocation(glyphProg, 'uCenterPx'),
      scalePx: gl.getUniformLocation(glyphProg, 'uScalePx'),
      time: gl.getUniformLocation(glyphProg, 'uTime'),
      spinTime: gl.getUniformLocation(glyphProg, 'uSpinTime'),
      twist: gl.getUniformLocation(glyphProg, 'uTwist'),
      atlasGrid: gl.getUniformLocation(glyphProg, 'uAtlasGrid'),
      dotIndex: gl.getUniformLocation(glyphProg, 'uDotIndex'),
      spaceIndex: gl.getUniformLocation(glyphProg, 'uSpaceIndex'),
      mouse: gl.getUniformLocation(glyphProg, 'uMouse'),
      mouseInfluence: gl.getUniformLocation(glyphProg, 'uMouseInfluence'),
      mouseRadius: gl.getUniformLocation(glyphProg, 'uMouseRadius'),
      holeRadiusDesign: gl.getUniformLocation(glyphProg, 'uHoleRadiusDesign'),
      holeRadiusPx: gl.getUniformLocation(glyphProg, 'uHoleRadiusPx'),
      ringCharge: gl.getUniformLocation(glyphProg, 'uRingCharge[0]'),
      ringGather: gl.getUniformLocation(glyphProg, 'uRingGather[0]'),
      rippleStarts: gl.getUniformLocation(glyphProg, 'uRippleStarts[0]'),
      rippleStrengths: gl.getUniformLocation(glyphProg, 'uRippleStrengths[0]'),
      atlas: gl.getUniformLocation(glyphProg, 'uAtlas'),
    };

    let raf = 0;
    let idleWakeTimer = 0;
    let visible = mode === 'hero';
    let lastNow = performance.now();
    let simTime = 0;
    let spinTime = 0;
    let viewW = 1;
    let viewH = 1;
    let viewDpr = 1;

    let mouseInfluence = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const ringCharge = new Float32Array(RING_COUNT);
    const ringGather = new Float32Array(RING_COUNT);
    const rippleStarts = new Float32Array(MAX_RIPPLES).fill(-1);
    const rippleStrengths = new Float32Array(MAX_RIPPLES).fill(1);
    let nextRippleSlot = 0;
    let lastPhase: HoldPhase = 'idle';

    triggerReleaseRippleRef.current = (strength: number) => {
      rippleStarts[nextRippleSlot] = simTime;
      rippleStrengths[nextRippleSlot] = strength;
      nextRippleSlot = (nextRippleSlot + 1) % MAX_RIPPLES;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      viewW = Math.max(1, Math.floor(rect.width));
      viewH = Math.max(1, Math.floor(rect.height));
      viewDpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(viewW * viewDpr));
      canvas.height = Math.max(1, Math.floor(viewH * viewDpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const renderFrame = (now: number, forceOneShot = false) => {
      raf = 0;
      if (!visible && !reduced && !forceOneShot) return;

      const dt = Math.min(0.05, Math.max(0.004, (now - lastNow) * 0.001));
      lastNow = now;

      const takeover = takeoverRef ? takeoverRef.current : 0;
      const dive = diveRef ? diveRef.current : 0;
      const eyeP = eyeProgressRef ? eyeProgressRef.current : 0;

      if (mode === 'hero' && dive >= 0.995 && !reduced) {
        idleWakeTimer = window.setTimeout(() => {
          if (visible && !raf) {
            lastNow = performance.now();
            raf = requestAnimationFrame(renderFrame);
          }
        }, 160);
        return;
      }

      const ptr = pointerRef.current;
      const isHolding = interactive && ptr.down && !reduced;
      const holdElapsed = isHolding ? Math.max(0, (now - ptr.holdStart) * 0.001) : 0;

      if (interactive) {
        const nextPhase: HoldPhase = !isHolding
          ? 'idle'
          : holdElapsed >= 0.85
            ? 'charged'
            : 'holding';
        if (nextPhase !== lastPhase) {
          lastPhase = nextPhase;
          setHoldPhase(nextPhase);
        }
      }

      let avgCharge = 0;
      for (let i = 0; i < RING_COUNT; i++) {
        const ringDelay = (i / RING_COUNT) * 0.35;
        const targetCharge = isHolding && holdElapsed > ringDelay * 0.4 ? 1 : 0;
        const targetGather = isHolding ? Math.min(1, Math.max(0, (holdElapsed - ringDelay) / 0.95)) : 0;
        ringCharge[i] += (targetCharge - ringCharge[i]) * Math.min(1, dt * (isHolding ? 7.5 : 4.2));
        ringGather[i] += (targetGather - ringGather[i]) * Math.min(1, dt * (isHolding ? 2.6 : 5.2));
        avgCharge += ringCharge[i];
      }
      avgCharge /= RING_COUNT;

      const spinRate = reduced
        ? 0
        : (1 - avgCharge * 0.88) *
          (1 + (mode === 'hero' ? takeover * 0.65 + dive * 2.1 : (1 - eyeP) * 0.65));

      simTime += reduced ? 0 : dt;
      spinTime += dt * spinRate;

      const isDesktop = viewW >= 1024;
      const centerX =
        mode === 'hero'
          ? isDesktop
            ? viewW * (0.75 - takeover * 0.25)
            : viewW * 0.5
          : viewW * 0.5;
      const centerY = viewH * 0.5;

      const footerS = 1 - Math.pow(1 - eyeP, 2);
      const zoomScale =
        mode === 'hero'
          ? 1 + takeover * 0.24 + dive * dive * 2.85
          : Math.pow(2.35, 1 - footerS);
      const twist =
        mode === 'hero' ? takeover * 0.48 + dive * 0.85 : 0.9 * (1 - footerS);

      const scalePx = Math.min(viewW, viewH) * 0.48 * zoomScale;
      const diag = Math.hypot(viewW, viewH);

      let holeRadiusPx = 0;
      if (mode === 'hero') {
        if (dive > 0.005) {
          const eased = dive * dive * (3 - 2 * dive);
          holeRadiusPx = eased * diag * 0.62;
        }
      } else {
        const maxEyeR = Math.min(236, viewW * 0.44);
        const local = Math.min(1, Math.max(0, (eyeP - 0.35) / 0.65));
        const eased =
          local < 0.5 ? 4 * local * local * local : 1 - Math.pow(-2 * local + 2, 3) / 2;
        holeRadiusPx = maxEyeR * eased;
      }

      const targetInf = interactive && ptr.inside && dive < 0.05 ? 1 : 0;
      mouseInfluence += (targetInf - mouseInfluence) * Math.min(1, dt * (targetInf ? 10 : 4.5));
      if (ptr.hasMoved) {
        const targetMx = (ptr.pxX - centerX) / Math.max(1, scalePx);
        const targetMy = (ptr.pxY - centerY) / Math.max(1, scalePx);
        const follow = Math.min(1, dt * 16);
        smoothMouseX += (targetMx - smoothMouseX) * follow;
        smoothMouseY += (targetMy - smoothMouseY) * follow;
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.disable(gl.BLEND);
      gl.useProgram(bgProg);
      gl.bindVertexArray(bgVao);
      gl.uniform2f(bgU.viewport, canvas.width, canvas.height);
      gl.uniform2f(bgU.centerPx, centerX * viewDpr, centerY * viewDpr);
      gl.uniform1f(bgU.holeRadiusPx, holeRadiusPx * viewDpr);
      gl.uniform1i(bgU.mode, mode === 'footer' ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(glyphProg);
      gl.bindVertexArray(glyphVao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, atlasTex);

      gl.uniform1i(gU.atlas, 0);
      gl.uniform2f(gU.viewport, canvas.width, canvas.height);
      gl.uniform2f(gU.centerPx, centerX * viewDpr, centerY * viewDpr);
      gl.uniform1f(gU.scalePx, scalePx * viewDpr);
      gl.uniform1f(gU.time, simTime);
      gl.uniform1f(gU.spinTime, spinTime);
      gl.uniform1f(gU.twist, twist);
      gl.uniform2f(gU.atlasGrid, ATLAS_COLS, ATLAS_ROWS);
      gl.uniform1f(gU.dotIndex, DOT_INDEX);
      gl.uniform1f(gU.spaceIndex, SPACE_INDEX);
      gl.uniform2f(gU.mouse, smoothMouseX, smoothMouseY);
      gl.uniform1f(gU.mouseInfluence, mouseInfluence);
      gl.uniform1f(gU.mouseRadius, 0.42);
      gl.uniform1f(gU.holeRadiusDesign, holeRadiusPx / Math.max(1, scalePx));
      gl.uniform1f(gU.holeRadiusPx, holeRadiusPx * viewDpr);
      gl.uniform1fv(gU.ringCharge, ringCharge);
      gl.uniform1fv(gU.ringGather, ringGather);
      gl.uniform1fv(gU.rippleStarts, rippleStarts);
      gl.uniform1fv(gU.rippleStrengths, rippleStrengths);

      gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, instances.count);
      gl.bindVertexArray(null);

      if (!reduced && visible) {
        raf = requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (reduced) {
        renderFrame(performance.now());
        return;
      }
      if (!raf) {
        window.clearTimeout(idleWakeTimer);
        lastNow = performance.now();
        raf = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      window.clearTimeout(idleWakeTimer);
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    resize();

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) startLoop();
        else stopLoop();
      },
      { rootMargin: '160px 0px' }
    );
    io.observe(canvas);

    const onResize = () => {
      resize();
      if (visible) startLoop();
      else renderFrame(performance.now(), true);
    };
    const onGlobalPointerUp = () => {
      const ptr = pointerRef.current;
      if (!ptr.down) return;
      const heldSec = Math.max(0, (performance.now() - ptr.holdStart) * 0.001);
      ptr.down = false;
      const strength = Math.min(1.25, 0.55 + heldSec * 0.85);
      triggerReleaseRippleRef.current?.(strength);
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointerup', onGlobalPointerUp, { passive: true });
    window.addEventListener('pointercancel', onGlobalPointerUp, { passive: true });

    if (visible) {
      startLoop();
    } else {
      renderFrame(performance.now(), true);
    }

    return () => {
      io.disconnect();
      stopLoop();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointerup', onGlobalPointerUp);
      window.removeEventListener('pointercancel', onGlobalPointerUp);
      gl.deleteTexture(atlasTex);
      gl.deleteBuffer(quadBuf);
      gl.deleteBuffer(instBuf);
      gl.deleteVertexArray(bgVao);
      gl.deleteVertexArray(glyphVao);
      gl.deleteProgram(bgProg);
      gl.deleteProgram(glyphProg);
    };
  }, [mode, interactive, takeoverRef, diveRef, eyeProgressRef]);

  const moveHintToPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    pointerRef.current.pxX = lx;
    pointerRef.current.pxY = ly;
    pointerRef.current.hasMoved = true;
    if (hintRef.current) {
      hintRef.current.style.transform = `translate3d(${(lx + 14).toFixed(1)}px, ${(ly - 12).toFixed(1)}px, 0px)`;
    }
  };

  const badgeLabel =
    holdPhase === 'charged'
      ? locale === 'id'
        ? 'Lepaskan'
        : 'Release'
      : holdPhase === 'holding'
        ? locale === 'id'
          ? 'Tahan terus'
          : 'Keep holding'
        : locale === 'id'
          ? 'Klik & tahan'
          : 'Click & hold';

  return (
    <div
      ref={wrapRef}
      className={`relative h-full w-full overflow-hidden select-none ${
        interactive ? 'cursor-pointer' : 'pointer-events-none'
      }`}
      onPointerEnter={
        interactive
          ? (e) => {
              if (e.pointerType !== 'mouse') return;
              moveHintToPointer(e);
              pointerRef.current.inside = true;
              setHovered(true);
            }
          : undefined
      }
      onPointerLeave={
        interactive
          ? () => {
              pointerRef.current.inside = false;
              setHovered(false);
            }
          : undefined
      }
      onPointerMove={
        interactive
          ? (e) => {
              if (e.pointerType !== 'mouse') return;
              moveHintToPointer(e);
              pointerRef.current.inside = true;
            }
          : undefined
      }
      onPointerDown={
        interactive
          ? (e) => {
              if (e.button !== 0) return;
              moveHintToPointer(e);
              pointerRef.current.inside = true;
              pointerRef.current.down = true;
              pointerRef.current.holdStart = performance.now();
            }
          : undefined
      }
    >
      {interactive ? (
        <div
          ref={hintRef}
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-0 z-20 bg-white px-[7px] py-[2px] font-mono text-[11px] font-medium tracking-wide text-[#111116] uppercase shadow-sm transition-opacity duration-150 will-change-transform ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {badgeLabel}
        </div>
      ) : null}
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}

export function HeroInteractiveCanvas({
  locale,
  takeoverRef,
}: {
  locale: Locale;
  takeoverRef?: MutableRefObject<number>;
}) {
  return (
    <TypographyVortexCanvas
      mode="hero"
      locale={locale}
      takeoverRef={takeoverRef}
      interactive
    />
  );
}
```

Create `src/components/AsciiRouteCurtain.tsx`:
```tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const CURTAIN_ALPHABET = '01<>[]{}()/\\|=+*#%&$@!?;:.~01ABCDEF0123456789';
const COVER_MS = 260;
const REVEAL_MS = 320;
const MAX_HOLD_MS = 900;

type CurtainPhase = 'idle' | 'cover' | 'hold' | 'reveal';

interface CurtainGrid {
  cols: number;
  rows: number;
  cellW: number;
  cellH: number;
  width: number;
  height: number;
  bg: string;
  coverOffsets: Float32Array;
  revealOffsets: Float32Array;
  seeds: Uint16Array;
  flicker: Float32Array;
  atlas: {
    canvas: HTMLCanvasElement;
    cellW: number;
    cellH: number;
  } | null;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function buildNoiseOffsets(cols: number, rows: number): Float32Array {
  const lattice = new Float32Array(35);
  for (let i = 0; i < lattice.length; i++) lattice[i] = Math.random();

  const smooth = (t: number) => t * t * (3 - 2 * t);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const raw = new Float32Array(cols * rows);
  let minV = Infinity;
  let maxV = -Infinity;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const fx = (c / cols) * 6;
      const fy = (r / rows) * 4;
      const ix = Math.floor(fx);
      const iy = Math.floor(fy);
      const sx = smooth(fx - ix);
      const sy = smooth(fy - iy);
      const base = iy * 7 + ix;
      const top = lerp(lattice[base] ?? 0, lattice[base + 1] ?? 0, sx);
      const bot = lerp(lattice[base + 7] ?? 0, lattice[base + 8] ?? 0, sx);
      const val = lerp(top, bot, sy) + (Math.random() - 0.5) * 0.08;
      raw[r * cols + c] = val;
      if (val < minV) minV = val;
      if (val > maxV) maxV = val;
    }
  }

  const span = maxV - minV || 1;
  const out = new Float32Array(cols * rows);
  for (let i = 0; i < raw.length; i++) {
    out[i] = (((raw[i] ?? 0) - minV) / span) * 0.88;
  }
  return out;
}

function buildGlyphAtlas(
  color: string,
  cellW: number,
  cellH: number,
  fontSize: number,
  dpr: number
): { canvas: HTMLCanvasElement; cellW: number; cellH: number } | null {
  const pxW = Math.max(1, Math.ceil(cellW * dpr));
  const pxH = Math.max(1, Math.ceil(cellH * dpr));
  const atlas = document.createElement('canvas');
  atlas.width = pxW * CURTAIN_ALPHABET.length;
  atlas.height = 12 * pxH;
  const ctx = atlas.getContext('2d');
  if (!ctx) return null;

  ctx.font = `${Math.round(fontSize * dpr)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;

  for (let level = 0; level < 12; level++) {
    ctx.globalAlpha = (level + 1) / 12;
    const cy = level * pxH + pxH / 2;
    for (let i = 0; i < CURTAIN_ALPHABET.length; i++) {
      ctx.fillText(CURTAIN_ALPHABET[i] ?? '0', i * pxW + pxW / 2, cy);
    }
  }
  ctx.globalAlpha = 1;
  return { canvas: atlas, cellW: pxW, cellH: pxH };
}

function createGrid(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): CurtainGrid {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.max(1, Math.round(height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cols = Math.max(1, Math.round(width / 12));
  const rows = Math.max(1, Math.round(height / 17));
  const cellW = width / cols;
  const cellH = height / rows;
  const styles = getComputedStyle(canvas);
  const bg = styles.getPropertyValue('--ascii-transition-bg').trim() || '#111116';
  const color = styles.getPropertyValue('--ascii-transition-color').trim() || '#f4f4f7';

  const count = cols * rows;
  const seeds = new Uint16Array(count);
  const flicker = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    seeds[i] = Math.floor(Math.random() * 65536);
    flicker[i] = 70 + Math.random() * 120;
  }

  return {
    cols,
    rows,
    cellW,
    cellH,
    width,
    height,
    bg,
    coverOffsets: buildNoiseOffsets(cols, rows),
    revealOffsets: buildNoiseOffsets(cols, rows),
    seeds,
    flicker,
    atlas: buildGlyphAtlas(color, cellW, cellH, Math.round(cellH * 0.82), dpr),
  };
}

const RAW_NON_HTML_PREFIXES = ['/robots.txt', '/sitemap.xml'];

export function AsciiRouteCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<CurtainPhase>('idle');
  const phaseRef = useRef<CurtainPhase>('idle');
  const pendingHrefRef = useRef<string | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const gridRef = useRef<CurtainGrid | null>(null);
  const rafRef = useRef<number>(0);

  const setSyncedPhase = (next: CurtainPhase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  useEffect(() => {
    if (phaseRef.current === 'hold' || phaseRef.current === 'cover') {
      if (holdTimerRef.current) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }
      pendingHrefRef.current = null;
      const id = requestAnimationFrame(() => setSyncedPhase('reveal'));
      return () => cancelAnimationFrame(id);
    }
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      const target = e.target as Element | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return;
      }

      let dest: URL;
      try {
        dest = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }
      if (dest.origin !== window.location.origin) return;
      if (RAW_NON_HTML_PREFIXES.some((p) => dest.pathname.startsWith(p))) return;

      if (dest.pathname === window.location.pathname && dest.search === window.location.search) {
        return;
      }

      e.preventDefault();
      if (phaseRef.current !== 'idle') {
        router.push(`${dest.pathname}${dest.search}${dest.hash}`);
        return;
      }

      pendingHrefRef.current = `${dest.pathname}${dest.search}${dest.hash}`;
      setSyncedPhase('cover');
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (phase === 'idle') {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    if (!gridRef.current || phase === 'cover') {
      gridRef.current = createGrid(canvas, ctx);
    }

    const grid = gridRef.current;
    const startTs = performance.now();

    const drawFrame = (now: number) => {
      const curPhase = phaseRef.current;
      if (curPhase === 'idle') return;

      const elapsed = now - startTs;
      const dur = curPhase === 'cover' ? COVER_MS : curPhase === 'reveal' ? REVEAL_MS : 1;
      const progress = curPhase === 'hold' ? 1 : clamp01(elapsed / dur);
      const offsets = curPhase === 'reveal' ? grid.revealOffsets : grid.coverOffsets;
      const alphaCount = CURTAIN_ALPHABET.length;

      ctx.clearRect(0, 0, grid.width, grid.height);

      for (let r = 0; r < grid.rows; r++) {
        const y = r * grid.cellH;
        const rowBase = r * grid.cols;
        for (let c = 0; c < grid.cols; c++) {
          const idx = rowBase + c;
          const off = offsets[idx] ?? 0;
          const local = curPhase === 'hold' ? 1 : clamp01((progress - off * 0.72) / 0.28);
          const cov = curPhase === 'reveal' ? 1 - local : local;
          if (cov <= 0.01) continue;

          const x = c * grid.cellW;
          ctx.fillStyle = grid.bg;
          ctx.globalAlpha = cov > 0.7 ? 1 : cov / 0.7;
          ctx.fillRect(x, y, grid.cellW + 0.6, grid.cellH + 0.6);

          if (grid.atlas && (cov < 0.96 || curPhase === 'hold')) {
            const bandAlpha =
              curPhase === 'hold'
                ? 0.22 + ((grid.seeds[idx] ?? 0) % 5) * 0.06
                : Math.sin(cov * Math.PI) * 0.95;
            if (bandAlpha > 0.06) {
              const level = Math.min(11, Math.max(0, Math.floor(bandAlpha * 11)));
              const tick = Math.floor(now / (grid.flicker[idx] ?? 100));
              const glyphIdx = ((grid.seeds[idx] ?? 0) + tick) % alphaCount;
              ctx.globalAlpha = 1;
              ctx.drawImage(
                grid.atlas.canvas,
                glyphIdx * grid.atlas.cellW,
                level * grid.atlas.cellH,
                grid.atlas.cellW,
                grid.atlas.cellH,
                x,
                y,
                grid.cellW,
                grid.cellH
              );
            }
          }
        }
      }
      ctx.globalAlpha = 1;

      if (curPhase === 'cover' && progress >= 1) {
        setSyncedPhase('hold');
        const nextUrl = pendingHrefRef.current;
        if (nextUrl) {
          router.push(nextUrl);
        }
        holdTimerRef.current = window.setTimeout(() => {
          if (phaseRef.current === 'hold') {
            setSyncedPhase('reveal');
          }
        }, MAX_HOLD_MS);
        return;
      }

      if (curPhase === 'reveal' && progress >= 1) {
        ctx.clearRect(0, 0, grid.width, grid.height);
        setSyncedPhase('idle');
        return;
      }

      rafRef.current = requestAnimationFrame(drawFrame);
    };

    rafRef.current = requestAnimationFrame(drawFrame);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [phase, router]);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-ascii-curtain={phase}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[60] h-svh w-screen ${
        phase === 'idle' ? 'hidden' : 'block'
      }`}
    />
  );
}
```

Create `src/components/SmoothScrollProvider.tsx`:
```tsx
'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { AsciiRouteCurtain } from './AsciiRouteCurtain';

declare global {
  interface Window {
    __juleLenis?: Lenis | null;
  }
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) {
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
      window.__juleLenis = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      allowNestedScroll: true,
      autoRaf: true,
      anchors: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.3,
    });

    window.__juleLenis = lenis;

    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        lenis.destroy();
        window.__juleLenis = null;
      }
    };

    reduced.addEventListener('change', handlePreferenceChange);

    return () => {
      reduced.removeEventListener('change', handlePreferenceChange);
      lenis.destroy();
      if (window.__juleLenis === lenis) {
        window.__juleLenis = null;
      }
    };
  }, []);

  useEffect(() => {
    const lenis = window.__juleLenis;
    if (!lenis) return;
    if (!window.location.hash) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      {children}
      <AsciiRouteCurtain />
    </MotionConfig>
  );
}
```

Create `src/components/Bios404Screen.tsx`:
```tsx
'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Locale } from '@/lib/i18n-types';
import { playBiosPostBeep, unlockBiosAudio } from '@/lib/bios-audio';
import { STUDIO_URL } from '@/lib/request-security';

export function Bios404Screen({
  locale = 'en',
  variant = '404',
  onReboot,
}: {
  locale?: Locale;
  variant?: '404' | 'crash';
  onReboot?: () => void;
}) {
  const router = useRouter();
  const [mode, setMode] = useState<'post' | 'setup' | 'boot'>('post');

  const handleReboot = useCallback(() => {
    unlockBiosAudio();
    playBiosPostBeep();
    if (onReboot) {
      onReboot();
    } else {
      router.push(`/${locale}`);
    }
  }, [locale, onReboot, router]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      unlockBiosAudio();
      if (e.key === 'F1' || e.key === 'Delete') {
        e.preventDefault();
        playBiosPostBeep();
        setMode('setup');
      } else if (e.key === 'Escape' || e.key === 'F11') {
        e.preventDefault();
        playBiosPostBeep();
        setMode('boot');
      } else if (mode === 'post' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        handleReboot();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleReboot();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleReboot, mode]);

  const innerScreen = (
    <div
      role="alert"
      aria-label="JuleBios System POST (easter egg). Press any key to reboot."
      onClick={() => {
        if (mode === 'post') handleReboot();
      }}
      className="bios-scanlines fixed inset-0 z-[70] flex cursor-pointer flex-col bg-[#0000a8] font-mono text-caption-10 text-[#c6c6c6] selection:bg-[#d4d4d4] selection:text-[#0000a8]"
    >
      <div className="relative flex shrink-0 items-center justify-between gap-[12px] bg-[#a8a8a8] px-[16px] py-[4px] font-semibold text-[#000080]">
        <span>JULEBIOS(C)2026 Zulfan Nurrahman (juleskuy)</span>
        <span className="hidden sm:inline">v2.0</span>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col overflow-auto px-[16px] py-[16px] sm:px-[40px] sm:py-[24px]">
        <div className="space-y-[2px] leading-[1.6] break-words whitespace-pre-wrap">
          {mode === 'post' ? (
            <>
              <div>BIOS Date: 11/29/2026  11:12:00  Ver: 2.0</div>
              <div className="text-white">Zulfan Web Core(tm) Portfolio CPU @ 3.40GHz</div>
              <div>Speed: 3400 MHz</div>
              <div className="h-[22px]" />
              <div className="text-[#54fcfc]">
                Press DEL/F1 to run Setup,  ESC/F11 for Boot Menu
              </div>
              <div className="text-[#54fcfc]">
                Initializing Static Edge Routes .... Done.
              </div>
              <div className="text-white">65536MB OK</div>
              <div className="h-[22px]" />
              <div>
                {variant === 'crash'
                  ? 'Auto-Detecting Portfolio Storage after rm -rf / ...'
                  : 'Auto-Detecting Route Table (HTTP 404) ...'}
              </div>
              <div className="pl-[16px]">
                {variant === 'crash' ? 'SATA Port0 : None (deleted)' : 'Route Port0 : None'}
              </div>
              <div className="pl-[16px]">
                {variant === 'crash' ? 'SATA Port1 : None' : 'Route Port1 : None'}
              </div>
              <div className="h-[22px]" />
              <div>
                {variant === 'crash'
                  ? 'Reboot and Select proper Boot device (no real files were harmed)'
                  : 'Reboot and Select proper Route'}
              </div>
              <div>
                {variant === 'crash'
                  ? 'or Press any key to restore the Portfolio Shell session'
                  : 'or Press any key to return to juleskuy.cloud'}
              </div>
            </>
          ) : mode === 'setup' ? (
            <div onClick={(e) => e.stopPropagation()} className="max-w-[680px] space-y-[6px]">
              <div className="text-white">=== JULEBIOS CMOS SETUP UTILITY (v2.0) ===</div>
              <div className="h-[10px]" />
              <div className="text-[#54fcfc]">Primary Locale ......... EN / ID (Bilingual Static Export)</div>
              <div>Engineer ............... Zulfan Nurrahman (juleskuy)</div>
              <div>Base ................... Bandung, Indonesia (WIB / UTC+7)</div>
              <div>Core Stack ............. Next.js 16 · React 19 · TypeScript · Laravel · Vue</div>
              <div>Email .................. info@juleprod.cloud</div>
              <div>Studio Bridge .......... {STUDIO_URL}</div>
              <div className="pt-[16px]">
                <button
                  type="button"
                  onClick={() => setMode('post')}
                  className="bg-[#a8a8a8] px-[10px] py-[2px] font-semibold text-[#000080] hover:bg-white"
                >
                  [ Back to POST ]
                </button>
              </div>
            </div>
          ) : (
            <div onClick={(e) => e.stopPropagation()} className="max-w-[540px] space-y-[8px]">
              <div className="text-white">=== JULEBIOS BOOT MENU — SELECT ROUTE ===</div>
              <div className="h-[8px]" />
              <ul className="space-y-[6px] text-[#54fcfc]">
                <li>
                  <Link href={`/${locale}`} onClick={() => onReboot?.()} className="underline hover:text-white">
                    1. /{locale} — Portfolio Home
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/portfolio`} onClick={() => onReboot?.()} className="underline hover:text-white">
                    2. /{locale}/portfolio — All 12 Shipped Projects
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}#experience`} onClick={() => onReboot?.()} className="underline hover:text-white">
                    3. /{locale}#experience — Work Experience &amp; Toolkit
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}#connect`} onClick={() => onReboot?.()} className="underline hover:text-white">
                    4. /{locale}#connect — Contact &amp; Resume PDF
                  </Link>
                </li>
                <li>
                  <a href={STUDIO_URL} target="_blank" rel="noreferrer" className="underline hover:text-white">
                    5. juleprod.cloud — Founder-Led Web Studio
                  </a>
                </li>
              </ul>
              <div className="pt-[12px]">
                <button
                  type="button"
                  onClick={() => setMode('post')}
                  className="bg-[#a8a8a8] px-[10px] py-[2px] font-semibold text-[#000080] hover:bg-white"
                >
                  [ Back to POST ]
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex shrink-0 items-center justify-between gap-[12px] bg-[#a8a8a8] px-[16px] py-[4px] font-semibold text-[#000080]"
      >
        <button
          type="button"
          onClick={handleReboot}
          className="flex cursor-pointer items-center gap-[8px] text-left hover:underline"
        >
          <span>{mode === 'post' ? 'Press any key to reboot' : 'Halted — click to reboot'}</span>
          <span
            aria-hidden="true"
            className="animate-cursor-blink inline-block h-[14px] w-[8px] bg-[#000080] align-middle"
          />
        </button>

        <div className="flex items-center gap-[16px]">
          <button
            type="button"
            onClick={() => {
              unlockBiosAudio();
              playBiosPostBeep();
              setMode('setup');
            }}
            className="cursor-pointer hover:underline"
          >
            F1: Setup
          </button>
          <button
            type="button"
            onClick={() => {
              unlockBiosAudio();
              playBiosPostBeep();
              setMode('boot');
            }}
            className="cursor-pointer hover:underline"
          >
            ESC: Boot Menu
          </button>
        </div>
      </div>
    </div>
  );

  if (variant === 'crash') {
    return innerScreen;
  }

  return (
    <main>
      <h1 className="sr-only">404: Page not found</h1>
      <Link href={`/${locale}`} className="sr-only">
        {locale === 'id' ? 'Kembali ke beranda' : 'Back to the homepage'}
      </Link>
      {innerScreen}
    </main>
  );
}
```

- [ ] **Step 6: Run `pnpm typecheck` to confirm all primitives compile cleanly**

Run: `pnpm typecheck`
Expected: Exit code 0 with zero TypeScript errors.

- [ ] **Step 7: Commit Task 4**

```bash
git add src/lib/bios-audio.ts src/components/BrandMark.tsx src/components/Icons.tsx src/components/OdometerText.tsx src/components/SplitConnectorButton.tsx src/components/CheckerFrame.tsx src/components/SeamTransition.tsx src/components/PageMinimapHud.tsx src/components/AmbientDarkBackdrop.tsx src/components/TypographyVortexCanvas.tsx src/components/AsciiRouteCurtain.tsx src/components/SmoothScrollProvider.tsx src/components/Bios404Screen.tsx
git commit -m "feat: add Cold Avant-Garde architectural primitives, WebGL2 vortex, and BIOS 404"
```

---

### Task 5: Scroll Choreography, Navigation Dock, Modals & Footer

**Files:**
- Create: `src/components/ScrollChoreography.tsx`, `src/components/FloatingNavDock.tsx`, `src/components/ProfileReadmeModal.tsx`, `src/components/HeroResumeAction.tsx`, `src/components/EditorialFooter.tsx`

**Interfaces:**
- Consumes: `Locale`, `Messages` from `@/lib/i18n-types`; `PROFILE`, `EXPERIENCES`, `EDUCATION`, `CareerReceiptPhase` from `@/content/profile`; `SITE_URL`, `STUDIO_URL` from `@/lib/request-security`; `generateResumePDF` from `@/lib/resume-generator`; primitives from Task 4.
- Produces:
  - `MotionReveal`, `SplitLineReveal`, `HeroDiveTrack`, `ImpactScrollLedger`, `StaircaseRevealItem`, `RepoScrollScaleStage`, `ShowcaseMotionCard`, `FooterResurfaceStage`
  - `FloatingNavDock`
  - `ProfileReadmeModal`, `openProfileReadme()`
  - `HeroResumeAction`
  - `EditorialFooter`

- [ ] **Step 1: Create `src/components/ScrollChoreography.tsx`**

```tsx
'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { Locale } from '@/lib/i18n-types';
import type { CareerReceiptPhase } from '@/content/profile';
import { SeamTransition } from './SeamTransition';
import { SplitConnectorButton } from './SplitConnectorButton';
import { TypographyVortexCanvas } from './TypographyVortexCanvas';

function useDesktopMotion() {
  const framerReduced = useReducedMotion();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setAllowed(desktopMq.matches && !reducedMq.matches);
    sync();
    desktopMq.addEventListener('change', sync);
    reducedMq.addEventListener('change', sync);
    return () => {
      desktopMq.removeEventListener('change', sync);
      reducedMq.removeEventListener('change', sync);
    };
  }, []);

  return allowed && !framerReduced;
}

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
        duration: 0.56,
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
          duration: 0.72,
          delay: idx * 0.09,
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

export function HeroDiveTrack({
  locale,
  leftColumn,
  scrollCue,
}: {
  locale: Locale;
  leftColumn: ReactNode;
  scrollCue: ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const desktopMotion = useDesktopMotion();
  const takeoverRef = useRef(0);
  const diveRef = useRef(0);
  const [lit, setLit] = useState(false);
  const [done, setDone] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    mass: 0.22,
  });

  const leftX = useTransform(smoothProgress, [0, 0.36], [0, -96]);
  const leftOpacity = useTransform(smoothProgress, [0, 0.28], [1, 0]);
  const cueOpacity = useTransform(smoothProgress, [0, 0.09], [1, 0]);
  const cueX = useTransform(smoothProgress, [0, 0.09], [0, -24]);
  const cueY = useTransform(smoothProgress, [0, 0.09], [0, 12]);
  const vortexClip = useTransform(
    smoothProgress,
    [0, 0.38],
    ['inset(0% 0% 0% 50%)', 'inset(0% 0% 0% 0%)']
  );

  const spanRef = useRef(0);

  useEffect(() => {
    const syncSpan = () => {
      if (!desktopMotion || !trackRef.current) {
        spanRef.current = 0;
        takeoverRef.current = 0;
        diveRef.current = 0;
        setLit(false);
        setDone(false);
        return;
      }
      const rect = trackRef.current.getBoundingClientRect();
      const span = Math.max(0, rect.height - window.innerHeight);
      spanRef.current = span;
      const realP = span > 20 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      takeoverRef.current = Math.min(1, realP / 0.38);
      diveRef.current = Math.min(1, Math.max(0, (realP - 0.38) / 0.56));
      setLit(realP >= 0.4);
      setDone(realP >= 0.96);
    };
    const raf = requestAnimationFrame(syncSpan);
    window.addEventListener('resize', syncSpan, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', syncSpan);
    };
  }, [desktopMotion]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (!desktopMotion || !trackRef.current) {
      takeoverRef.current = 0;
      diveRef.current = 0;
      return;
    }
    const span = spanRef.current;
    if (span <= 20) return;
    const clamped = window.scrollY <= 2 ? 0 : Math.min(1, Math.max(0, latest));
    const takeover = Math.min(1, clamped / 0.38);
    const dive = Math.min(1, Math.max(0, (clamped - 0.38) / 0.56));
    takeoverRef.current = takeover;
    diveRef.current = dive;

    trackRef.current.style.setProperty('--takeover', takeover.toFixed(4));
    trackRef.current.style.setProperty('--dive', dive.toFixed(4));

    const isLit = clamped >= 0.4;
    const isDone = clamped >= 0.96;
    setLit((prev) => (prev === isLit ? prev : isLit));
    setDone((prev) => (prev === isDone ? prev : isDone));
  });

  return (
    <div
      ref={trackRef}
      className="dive-track relative z-20 bg-[#f4f4f7] motion-safe:lg:h-[300svh] motion-safe:lg:-mb-[220svh] motion-safe:lg:bg-transparent"
      style={{ '--takeover': 0, '--dive': 0 } as React.CSSProperties}
    >
      <section
        data-lit={lit ? '' : undefined}
        style={desktopMotion && done ? { visibility: 'hidden' } : undefined}
        className={`relative isolate grid min-h-svh grid-cols-1 grid-rows-[auto_56vh] gap-x-[16px] overflow-x-clip text-[#111116] lg:grid-cols-12 lg:grid-rows-1 motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:h-svh motion-safe:lg:overflow-hidden ${
          desktopMotion && lit ? 'pointer-events-none bg-transparent' : 'bg-[#f4f4f7]'
        }`}
      >
        <motion.div
          style={desktopMotion ? { x: leftX, opacity: leftOpacity } : undefined}
          className={`relative z-10 flex flex-col gap-[40px] px-[16px] pt-[136px] pb-[48px] will-change-transform lg:col-span-5 lg:justify-center lg:pt-[80px] lg:pr-0 lg:pb-[80px] lg:pl-[80px] ${
            desktopMotion && lit ? 'invisible' : ''
          }`}
        >
          {leftColumn}
        </motion.div>

        {!desktopMotion ? (
          <figure className="relative overflow-hidden bg-[#111116] lg:col-span-6 lg:col-start-7">
            <TypographyVortexCanvas mode="hero" locale={locale} interactive />
          </figure>
        ) : (
          <motion.div
            style={{ clipPath: vortexClip }}
            className="absolute inset-0 z-20 will-change-[clip-path]"
          >
            <TypographyVortexCanvas
              mode="hero"
              locale={locale}
              takeoverRef={takeoverRef}
              diveRef={diveRef}
              interactive={!lit}
            />
          </motion.div>
        )}

        <motion.div
          style={desktopMotion ? { opacity: cueOpacity, x: cueX, y: cueY } : undefined}
          className={`pointer-events-auto z-10 hidden will-change-transform lg:absolute lg:bottom-[76px] lg:left-[80px] lg:block ${
            desktopMotion && lit ? 'invisible' : ''
          }`}
        >
          {scrollCue}
        </motion.div>
      </section>
    </div>
  );
}

interface FlatLedgerRow {
  kind: 'phase' | 'item';
  left: string;
  right: string;
}

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function ImpactScrollLedger({
  eyebrow,
  heading,
  subcopy,
  odometerLabel,
  receiptTitle,
  receiptFooterLeft,
  receiptFooterRight,
  ledgerRows,
}: {
  eyebrow: string;
  heading: string;
  subcopy: string;
  odometerLabel: string;
  receiptTitle: string;
  receiptFooterLeft: string;
  receiptFooterRight: string;
  ledgerRows: CareerReceiptPhase[];
}) {
  const trackRef = useRef<HTMLElement>(null);
  const desktopMotion = useDesktopMotion();

  const flatRows: FlatLedgerRow[] = [];
  for (const phase of ledgerRows) {
    flatRows.push({ kind: 'phase', left: phase.group, right: phase.metric });
    for (const [label, tag] of phase.items) {
      flatRows.push({ kind: 'item', left: label, right: tag });
    }
  }
  const totalRows = flatRows.length;
  const leadRows = 3;

  const [ledgerStep, setLedgerStep] = useState({
    activeRowIdx: leadRows,
    numericValue: 8,
    finished: false,
  });

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
    mass: 0.25,
  });

  const arrivalScale = useTransform(smoothProgress, [0, 0.34], [0.86, 1]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (!desktopMotion) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const printP = Math.min(1, Math.max(0, (clamped - 0.3) / 0.64));
    const rowFloat = leadRows + printP * Math.max(1, totalRows - leadRows);
    const nextRow = Math.min(totalRows - 1, Math.floor(rowFloat));
    const nextNum = Math.round(8 + printP * 57);
    const nextFin = printP >= 0.99;

    const mod2 = rowFloat % 2;
    const sweepPos = mod2 <= 1 ? mod2 : 2 - mod2;
    if (trackRef.current) {
      trackRef.current.style.setProperty('--sweep', sweepPos.toFixed(4));
      trackRef.current.style.setProperty('--p', printP.toFixed(3));
    }

    setLedgerStep((prev) =>
      prev.activeRowIdx === nextRow &&
      prev.numericValue === nextNum &&
      prev.finished === nextFin
        ? prev
        : { activeRowIdx: nextRow, numericValue: nextNum, finished: nextFin }
    );
  });

  const activeRowIdx = desktopMotion ? ledgerStep.activeRowIdx : totalRows;
  const numericValue = desktopMotion ? ledgerStep.numericValue : 65;
  const tensDigit = Math.floor(numericValue / 10);
  const onesDigit = numericValue % 10;
  const finished = !desktopMotion || ledgerStep.finished;

  return (
    <section
      ref={trackRef}
      id="impact"
      data-dive-arrival=""
      className="relative z-10 bg-[#f4f4f7] px-[16px] py-[72px] text-[#111116] lg:px-[80px] lg:py-[160px] motion-safe:lg:h-[420svh] motion-safe:lg:py-0"
      style={{ '--p': '0', '--sweep': '0', '--rows': totalRows } as React.CSSProperties}
    >
      <div className="mx-auto max-w-[1440px] motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:flex motion-safe:lg:min-h-svh motion-safe:lg:items-center motion-safe:lg:py-[96px]">
        <div className="grid w-full grid-cols-1 items-start gap-x-[16px] gap-y-[48px] lg:grid-cols-12">
          <motion.div
            data-dive-scale=""
            style={desktopMotion ? { scale: arrivalScale } : undefined}
            className="flex flex-col gap-[36px] will-change-transform lg:col-span-5 lg:origin-[calc(120%+11px)_50%] lg:gap-[56px]"
          >
            <div className="flex flex-col gap-[20px]">
              <p className="font-mono text-caption-10 text-[#575a6b] uppercase">{eyebrow}</p>
              <SplitLineReveal
                as="h2"
                text={heading}
                className="text-headline-10 font-medium text-balance text-[#111116]"
              />
              <p className="text-body-20 max-w-[440px] text-[#575a6b]">{subcopy}</p>
            </div>

            <div>
              <div
                className="text-display-10 -ml-[6px] flex items-baseline font-medium text-[#111116] tabular-nums lg:-ml-[10px]"
                role="img"
                aria-label="65 percent faster production load times"
              >
                <span>~</span>
                <span
                  aria-hidden="true"
                  className="relative inline-block overflow-hidden align-baseline"
                  style={{ height: '1.08em', lineHeight: '1.08em', width: '0.64em' }}
                >
                  <span
                    className="absolute inset-x-0 top-0 flex flex-col items-center transition-transform duration-200 ease-out will-change-transform"
                    style={{ transform: `translateY(-${tensDigit * 10}%)` }}
                  >
                    {DIGITS.map((d) => (
                      <span
                        key={d}
                        className="block"
                        style={{ height: '1.08em', lineHeight: '1.08em' }}
                      >
                        {d}
                      </span>
                    ))}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="relative inline-block overflow-hidden align-baseline"
                  style={{ height: '1.08em', lineHeight: '1.08em', width: '0.64em' }}
                >
                  <span
                    className="absolute inset-x-0 top-0 flex flex-col items-center transition-transform duration-150 ease-out will-change-transform"
                    style={{ transform: `translateY(-${onesDigit * 10}%)` }}
                  >
                    {DIGITS.map((d) => (
                      <span
                        key={d}
                        className="block"
                        style={{ height: '1.08em', lineHeight: '1.08em' }}
                      >
                        {d}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="ml-[4px] font-mono text-[0.42em] text-[#575a6b]">%</span>
              </div>

              <p className="mt-[12px] font-mono text-caption-10 text-[#575a6b] uppercase">
                {odometerLabel} · 35+ PROJECTS · 8+ CLIENTS · SINCE 2020
              </p>
            </div>
          </motion.div>

          <motion.div
            data-dive-scale=""
            style={desktopMotion ? { scale: arrivalScale } : undefined}
            className="relative min-h-[430px] font-mono text-body-10 will-change-transform lg:col-span-6 lg:col-start-7 lg:origin-[-8px_50%]"
          >
            <div className="relative border border-dashed border-[#111116]/45 bg-[#f4f4f7] p-[16px] lg:p-[24px]">
              <div className="mb-[14px] flex items-center justify-between border-b border-dashed border-[#111116]/40 pb-[10px] text-caption-10 text-[#575a6b] uppercase">
                <span>{receiptTitle}</span>
                <span>JULESKUY · SPEC</span>
              </div>

              <div className="space-y-[4px]">
                {flatRows.map((row, idx) => {
                  const isActiveHead = desktopMotion && !finished && idx === activeRowIdx;
                  const isUnprinted = desktopMotion && !finished && idx > activeRowIdx;
                  if (isUnprinted) return null;

                  if (row.kind === 'phase') {
                    return (
                      <div
                        key={`p-${idx}-${row.left}`}
                        className={`relative flex items-center justify-between px-[6px] pt-[12px] pb-[4px] text-caption-10 font-semibold uppercase first:pt-[2px] ${
                          isActiveHead ? 'bg-[#111116] text-white' : 'text-[#575a6b]'
                        }`}
                      >
                        <span className="min-w-0 truncate">{row.left}</span>
                        <span className="shrink-0">{row.right}</span>
                        {isActiveHead ? (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 h-[3px] w-[28px] bg-white"
                            style={{ left: 'calc(4% + var(--sweep, 0) * 82%)' }}
                          />
                        ) : null}
                      </div>
                    );
                  }

                  return (
                    <div
                      key={`i-${idx}-${row.left}`}
                      className={`relative flex items-baseline gap-[8px] px-[6px] py-[4px] text-caption-10 ${
                        isActiveHead ? 'bg-[#111116] text-white' : 'text-[#111116]'
                      }`}
                    >
                      <span className="min-w-0">{row.left}</span>
                      <span
                        aria-hidden="true"
                        className={`min-w-[12px] flex-1 overflow-hidden border-b border-dotted ${
                          isActiveHead ? 'border-white/45' : 'border-[#111116]/35'
                        }`}
                      />
                      <span className="shrink-0 font-semibold">{row.right}</span>
                      {isActiveHead ? (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 h-[3px] w-[28px] bg-white"
                          style={{ left: 'calc(4% + var(--sweep, 0) * 82%)' }}
                        />
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {finished ? (
                <div className="mt-[16px] flex items-center justify-between border-t border-dashed border-[#111116]/40 pt-[10px] text-caption-10 text-[#575a6b] uppercase">
                  <span>{receiptFooterLeft}</span>
                  <span>{receiptFooterRight}</span>
                </div>
              ) : null}
            </div>

            <div aria-hidden="true" className="relative -mt-px h-[2px] w-full bg-[#111116]">
              {desktopMotion && !finished ? (
                <span
                  className="absolute -top-[2px] h-[7px] w-[3ch] bg-[#111116]"
                  style={{ left: 'calc(var(--sweep, 0) * 92%)' }}
                />
              ) : !desktopMotion ? (
                <span className="animate-ledger-sweep absolute -top-[2px] h-[7px] w-[3ch] bg-[#111116]" />
              ) : null}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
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
      initial={prefersReduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.58,
        delay: Math.min((index % 3) * 0.08, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.li>
  );
}

export function RepoScrollScaleStage({
  header,
  children,
}: {
  header: ReactNode;
  children: (bleed: boolean) => ReactNode;
}) {
  const trackRef = useRef<HTMLElement>(null);
  const desktopMotion = useDesktopMotion();
  const [bleed, setBleed] = useState(false);
  const [origin, setOrigin] = useState<'50% 0%' | '50% 100%'>('50% 0%');

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 30,
    mass: 0.25,
  });

  const scale = useTransform(smoothProgress, [0.06, 0.34, 0.66, 0.94], [0.92, 1, 1, 0.9]);
  const y = useTransform(smoothProgress, [0.06, 0.34, 0.66, 0.94], [24, 0, 0, -18]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (!desktopMotion) {
      setBleed(false);
      return;
    }
    const isBleed = latest >= 0.32 && latest <= 0.68;
    setBleed((prev) => (prev === isBleed ? prev : isBleed));
    const nextOrigin = latest < 0.5 ? '50% 0%' : '50% 100%';
    setOrigin((prev) => (prev === nextOrigin ? prev : nextOrigin));
  });

  useEffect(() => {
    const active = desktopMotion && bleed;
    window.dispatchEvent(new CustomEvent<boolean>('jule:repo-bleed', { detail: active }));
    return () => {
      window.dispatchEvent(new CustomEvent<boolean>('jule:repo-bleed', { detail: false }));
    };
  }, [desktopMotion, bleed]);

  return (
    <section
      ref={trackRef}
      id="the-repo"
      className="bg-[#f4f4f7] px-[12px] py-[72px] text-[#111116] motion-safe:lg:min-h-[185svh] motion-safe:lg:px-0 motion-safe:lg:pt-[80px] motion-safe:lg:pb-[80px]"
      style={{ '--repo-distance': '60svh' } as React.CSSProperties}
    >
      <div className="mx-auto max-w-[1440px] px-[12px] lg:px-[40px]">{header}</div>

      <div
        data-bleed={bleed ? '' : undefined}
        className={`w-full transition-[padding] duration-300 ${
          desktopMotion
            ? bleed
              ? 'lg:sticky lg:top-0 lg:px-0'
              : 'lg:sticky lg:top-0 lg:px-[24px]'
            : ''
        }`}
      >
        <motion.div
          style={
            desktopMotion
              ? {
                  scale,
                  y,
                  transformOrigin: origin,
                }
              : undefined
          }
          className="w-full will-change-transform"
        >
          {children(desktopMotion && bleed)}
        </motion.div>
      </div>
    </section>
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
      initial={prefersReduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.62,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export function FooterResurfaceStage({
  locale,
  eyebrow,
  headline,
  ctaLeft,
  ctaRight,
  aboveSurface = 'dark',
}: {
  locale: Locale;
  eyebrow: string;
  headline: string;
  ctaLeft: string;
  ctaRight: string;
  aboveSurface?: 'dark' | 'light';
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const desktopMotion = useDesktopMotion();
  const eyeProgressRef = useRef(1);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.75', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
    mass: 0.25,
  });

  const contentOpacity = useTransform(smoothProgress, [0.58, 0.92], [0, 1]);
  const contentScale = useTransform(smoothProgress, [0.58, 0.96], [0.94, 1]);

  useEffect(() => {
    eyeProgressRef.current = desktopMotion ? Math.min(1, Math.max(0, smoothProgress.get())) : 1;
  }, [desktopMotion, smoothProgress]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    eyeProgressRef.current = desktopMotion ? Math.min(1, Math.max(0, latest)) : 1;
  });

  return (
    <div ref={trackRef} className="relative bg-[#111116] motion-safe:lg:h-[180svh]">
      <div className="pointer-events-none absolute inset-x-0 -top-px z-20">
        <SeamTransition from={aboveSurface} to="transparent" />
      </div>

      <div
        className="relative flex min-h-[64svh] items-center justify-center overflow-hidden bg-[#111116] motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:h-svh"
        style={{ '--eye': '472px' } as React.CSSProperties}
      >
        <div className="pointer-events-none absolute inset-0 z-0">
          <TypographyVortexCanvas
            mode="footer"
            locale={locale}
            eyeProgressRef={eyeProgressRef}
          />
        </div>

        <motion.div
          style={
            desktopMotion
              ? {
                  opacity: contentOpacity,
                  scale: contentScale,
                }
              : undefined
          }
          className="relative z-10 flex w-[min(316px,78vw)] flex-col items-center gap-[18px] px-[16px] py-[44px] text-center text-[#111116] will-change-transform lg:w-[min(376px,78vw)] lg:gap-[26px] lg:px-[20px] lg:py-[48px]"
        >
          <p className="font-mono text-caption-10 text-[#575a6b] uppercase">{eyebrow}</p>
          <h2 className="text-headline-10 font-medium text-balance">{headline}</h2>
          <SplitConnectorButton
            href={`/${locale}#connect`}
            leftText={ctaLeft}
            rightText={ctaRight}
            variant="dark"
            pulseDot
          />
        </motion.div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create `src/components/FloatingNavDock.tsx`**

```tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import type { Locale, Messages } from '@/lib/i18n-types';
import { STUDIO_URL } from '@/lib/request-security';
import { BrandMark } from './BrandMark';
import { CheckerFrame } from './CheckerFrame';
import { OdometerText } from './OdometerText';

interface FloatingNavDockProps {
  locale: Locale;
  labels: Messages['nav'];
  statusTicker: string;
}

export function FloatingNavDock({ locale, labels, statusTicker }: FloatingNavDockProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState<string | null>(null);
  const [repoBleed, setRepoBleed] = useState(false);
  const pathname = usePathname() || `/${locale}`;

  const otherLocale: Locale = locale === 'en' ? 'id' : 'en';
  const switchedPath =
    pathname.replace(/^\/(en|id)(?=\/|$)/, `/${otherLocale}`) || `/${otherLocale}`;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const onBleed = (e: Event) => {
      setRepoBleed(Boolean((e as CustomEvent<boolean>).detail));
    };
    window.addEventListener('jule:repo-bleed', onBleed);
    return () => window.removeEventListener('jule:repo-bleed', onBleed);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = ['experience', 'the-repo', 'showcase', 'connect'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) {
      const clearId = requestAnimationFrame(() => setActiveAnchor(null));
      return () => cancelAnimationFrame(clearId);
    }

    let raf = 0;
    let cachedOffsets: Array<{ id: string; top: number }> = [];

    const measureSections = () => {
      cachedOffsets = sections.map((sec) => ({
        id: `#${sec.id}`,
        top: sec.getBoundingClientRect().top + window.scrollY,
      }));
    };

    const updateActive = () => {
      raf = 0;
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current: string | null = null;
      for (let i = 0; i < cachedOffsets.length; i++) {
        if (marker >= cachedOffsets[i].top) {
          current = cachedOffsets[i].id;
        }
      }
      setActiveAnchor((prev) => (prev === current ? prev : current));
    };

    const scheduleUpdate = () => {
      if (!raf) raf = requestAnimationFrame(updateActive);
    };

    const onResize = () => {
      measureSections();
      scheduleUpdate();
    };

    const initRaf = requestAnimationFrame(() => {
      measureSections();
      updateActive();
    });

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      cancelAnimationFrame(initRaf);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', onResize);
    };
  }, [pathname]);

  const links = [
    { label: labels.experience, href: `/${locale}#experience`, anchor: '#experience' },
    { label: labels.repo, href: `/${locale}#the-repo`, anchor: '#the-repo' },
    { label: labels.work, href: `/${locale}#showcase`, anchor: '#showcase' },
    { label: labels.connect, href: `/${locale}#connect`, anchor: '#connect' },
    { label: labels.archive, href: `/${locale}/portfolio`, anchor: null },
  ];

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-start p-[8px] transition-all duration-300 lg:justify-center lg:p-[16px] ${
        repoBleed && !menuOpen ? '-translate-y-[120%] opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <nav aria-label="Primary" className={repoBleed && !menuOpen ? 'pointer-events-none' : 'pointer-events-auto'}>
        <CheckerFrame innerClassName="p-[4px]">
          <div className="hidden flex-col gap-[4px] lg:flex">
            <ul className="relative flex items-center font-mono text-caption-10 uppercase">
              <li className="mr-[4px]">
                <Link
                  href={`/${locale}`}
                  aria-label="juleskuy Home"
                  className="flex h-[30px] w-[30px] items-center justify-center text-white transition-opacity hover:opacity-80"
                >
                  <BrandMark className="h-[22px] w-[22px]" />
                </Link>
              </li>

              {links.map((item) => {
                const isActive =
                  (item.anchor && activeAnchor === item.anchor) ||
                  (!item.anchor && pathname.startsWith(item.href));
                return (
                  <li key={item.href} className="relative shrink-0">
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-[3px] bg-white/12"
                      />
                    ) : null}
                    <Link
                      href={item.href}
                      className={`odometer-trigger relative z-10 flex h-[30px] items-center px-[12px] whitespace-nowrap transition-colors duration-300 ${
                        isActive ? 'text-white' : 'text-white/60 hover:text-white'
                      }`}
                    >
                      <OdometerText text={item.label} />
                    </Link>
                  </li>
                );
              })}

              <li className="relative shrink-0">
                <a
                  href={STUDIO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="odometer-trigger relative z-10 flex h-[30px] items-center px-[12px] whitespace-nowrap text-[#9285ff] transition-colors duration-300 hover:text-white"
                >
                  <OdometerText text={`${labels.studio} ↗`} />
                </a>
              </li>

              <li className="ml-[4px] shrink-0 border-l border-white/10 pl-[6px]">
                <Link
                  href={switchedPath}
                  onClick={() => {
                    document.cookie = `NEXT_LOCALE=${otherLocale}; path=/; max-age=31536000; samesite=lax`;
                  }}
                  aria-label={
                    locale === 'en' ? 'Switch language to Indonesian' : 'Ganti bahasa ke Inggris'
                  }
                  className="flex h-[26px] items-center rounded-[2px] border border-white/15 px-[8px] font-mono text-ui text-white/75 uppercase transition-colors hover:border-white/45 hover:text-white"
                >
                  {locale.toUpperCase()}→{otherLocale.toUpperCase()}
                </Link>
              </li>
            </ul>

            <div className="relative h-[18px] overflow-hidden rounded-[2px] bg-[#d8dae3] font-mono text-ui text-[#111116] uppercase">
              <div className="absolute inset-0 flex items-center">
                <div className="animate-marquee flex w-max items-center gap-[32px] px-[12px] whitespace-nowrap">
                  <span className="inline-flex items-center gap-[8px]">
                    <span className="h-[5px] w-[5px] rounded-full bg-[#4e3bc9]" aria-hidden="true" />
                    {statusTicker}
                  </span>
                  <span aria-hidden="true" className="inline-flex items-center gap-[8px]">
                    <span className="h-[5px] w-[5px] rounded-full bg-[#4e3bc9]" />
                    {statusTicker}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative font-mono text-caption-10 uppercase lg:hidden">
            <div className="flex w-fit min-w-[176px] flex-col">
              <div className="flex items-center">
                <Link
                  href={`/${locale}`}
                  aria-label="juleskuy Home"
                  className="flex h-[24px] w-[24px] items-center justify-center text-white"
                >
                  <BrandMark className="h-[20px] w-[20px]" />
                </Link>

                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-nav-drawer"
                  aria-label={menuOpen ? labels.close : labels.menu}
                  className="group flex flex-1 cursor-pointer items-center justify-between gap-[20px] pl-[12px] text-white"
                >
                  <span>{menuOpen ? labels.close : labels.menu}</span>
                  <span className="relative grid h-[24px] w-[24px] shrink-0 place-items-center rounded-[2px] bg-white/10 transition-colors group-hover:bg-white/20">
                    <span className="h-px w-[10px] bg-current" />
                    <span
                      className="absolute h-[10px] w-px bg-current transition-transform duration-200"
                      style={{ transform: menuOpen ? 'rotate(90deg)' : 'none' }}
                    />
                  </span>
                </button>
              </div>

              <div className="relative mt-[4px] h-[18px] overflow-hidden rounded-[2px] bg-[#d8dae3] font-mono text-ui text-[#111116] uppercase">
                <div className="absolute inset-0 flex items-center">
                  <div className="animate-marquee flex w-max items-center gap-[24px] px-[8px] whitespace-nowrap">
                    <span>{statusTicker}</span>
                    <span aria-hidden="true">{statusTicker}</span>
                  </div>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {menuOpen ? (
                  <motion.div
                    id="mobile-nav-drawer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-[6px] overflow-hidden border-t border-white/10 pt-[8px] pb-[4px]"
                  >
                    <ul className="flex flex-col gap-[2px]">
                      {links.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setMenuOpen(false)}
                            className="block rounded-[2px] px-[8px] py-[8px] text-white/80 hover:bg-white/10 hover:text-white"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <a
                          href={STUDIO_URL}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => setMenuOpen(false)}
                          className="block rounded-[2px] px-[8px] py-[8px] text-[#9285ff] hover:bg-white/10 hover:text-white"
                        >
                          {labels.studio} ↗
                        </a>
                      </li>
                      <li className="mt-[4px] flex items-center gap-[6px] border-t border-white/10 pt-[8px]">
                        <Link
                          href={switchedPath}
                          onClick={() => {
                            document.cookie = `NEXT_LOCALE=${otherLocale}; path=/; max-age=31536000; samesite=lax`;
                            setMenuOpen(false);
                          }}
                          aria-label={
                            locale === 'en'
                              ? 'Switch language to Indonesian'
                              : 'Ganti bahasa ke Inggris'
                          }
                          className="rounded-[2px] border border-white/20 px-[10px] py-[6px] text-white/80"
                        >
                          {locale.toUpperCase()}→{otherLocale.toUpperCase()}
                        </Link>
                        <Link
                          href={`/${locale}#connect`}
                          onClick={() => setMenuOpen(false)}
                          className="flex-1 rounded-[2px] bg-[#d8dae3] px-[10px] py-[6px] text-center font-semibold text-[#111116]"
                        >
                          {labels.connect}
                        </Link>
                      </li>
                    </ul>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </CheckerFrame>
      </nav>
    </header>
  );
}
```

- [ ] **Step 3: Create `src/components/ProfileReadmeModal.tsx` and `src/components/HeroResumeAction.tsx`**

Create `src/components/ProfileReadmeModal.tsx`:
```tsx
'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, ArrowUpRight, FileDown } from 'lucide-react';
import type { Locale } from '@/lib/i18n-types';
import { PROFILE } from '@/content/profile';
import { STUDIO_URL } from '@/lib/request-security';
import { generateResumePDF } from '@/lib/resume-generator';
import { CheckerFrame } from './CheckerFrame';
import { OdometerText } from './OdometerText';
import { VerticalConnector } from './SplitConnectorButton';

export function openProfileReadme(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('jule:open-readme'));
  }
}

export function ProfileReadmeModal({
  locale,
  triggerLabel,
  title,
  subtitle,
}: {
  locale: Locale;
  triggerLabel: string;
  title: string;
  subtitle: string;
}) {
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'001' | '002' | '003'>('001');
  const [repoBleed, setRepoBleed] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const onBleed = (e: Event) => {
      setRepoBleed(Boolean((e as CustomEvent<boolean>).detail));
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('jule:repo-bleed', onBleed);
    window.addEventListener('jule:open-readme', onOpen);
    return () => {
      window.removeEventListener('jule:repo-bleed', onBleed);
      window.removeEventListener('jule:open-readme', onOpen);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const sections = [
    {
      id: '001' as const,
      nav: locale === 'id' ? '001 / SIAPA ZULFAN' : '001 / WHO IS ZULFAN',
      heading: locale === 'id' ? '001 / PROFIL PERSONAL' : '001 / PERSONAL PROFILE',
      body:
        locale === 'id'
          ? 'Saya Zulfan Nurrahman (juleskuy) — Full-Stack & Front-End Web Developer di Bandung (S.Kom., UNIKOM; alumni RPL SMKN 4 Bandung). Berpengalaman sejak 2020 merancang aplikasi web interaktif, sistem backend PHP/Laravel, REST API, serta arsitektur Next.js + TypeScript yang cepat dan terawat.'
          : 'I am Zulfan Nurrahman (juleskuy) — a Bandung-based Full-Stack & Front-End Web Developer (S.Kom., UNIKOM; SMKN 4 Bandung Software Engineering). Building responsive Next.js + TypeScript front-ends, Laravel/PHP backends, and REST APIs since 2020.',
    },
    {
      id: '002' as const,
      nav: locale === 'id' ? '002 / PENGALAMAN' : '002 / TRACK RECORD',
      heading: locale === 'id' ? '002 / REKAM JEJAK NYATA' : '002 / PRODUCTION TRACK RECORD',
      body:
        locale === 'id'
          ? 'Telah merilis 35+ proyek dan 12+ sistem produksi: 12–15 REST API & CMS 8+ modul untuk Rensa ID (100% uptime), platform PHP MVC 16 cabang untuk Pancaran Kasih Abadi, optimasi dashboard Apotikita (-65% load: 3,2 dtk → 1,1 dtk), SpendSense (1.200+ MAU), dan peta PLN Kota Bandung (-50% waktu muat).'
          : 'Delivered 35+ projects and 12+ production systems: 12–15 REST APIs & an 8+ module CMS for Rensa ID (100% uptime), a 16-branch PHP MVC platform for Pancaran Kasih Abadi, Apotikita optimization (-65% load: 3.2s → 1.1s), SpendSense (1,200+ MAU), and PLN Kota Bandung Maps (-50% load).',
    },
    {
      id: '003' as const,
      nav: locale === 'id' ? '003 / JULEPROD STUDIO' : '003 / JULEPROD STUDIO',
      heading: locale === 'id' ? '003 / JEMBATAN KE STUDIO' : '003 / HIRING & STUDIO BRIDGE',
      body:
        locale === 'id'
          ? 'Terbuka untuk posisi full-time maupun kolaborasi teknis. Jika Anda ingin memesan pembuatan aplikasi web dengan paket terstruktur, kalkulator estimasi IDR transparan, atau retainer bulanan, silakan kunjungi studio saya di juleprod.cloud atau hubungi info@juleprod.cloud.'
          : 'Open to full-time engineering roles and select technical collaborations. For scoped web builds, transparent IDR project packages, interactive estimators, or monthly retainers, visit my founder-led studio at juleprod.cloud or email info@juleprod.cloud.',
    },
  ];

  const current = sections.find((s) => s.id === activeSection) || sections[0];

  return (
    <>
      <div
        className={`fixed right-[16px] bottom-[16px] z-40 hidden transition-all duration-300 lg:block ${
          repoBleed && !open
            ? 'pointer-events-none translate-y-[120%] opacity-0'
            : 'translate-y-0 opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="odometer-trigger inline-flex cursor-pointer flex-col items-end font-mono text-caption-10 whitespace-nowrap uppercase [&_[data-connector]]:text-[#d8dae3] [&_[data-icon]]:bg-[#d8dae3] [&_[data-icon]]:text-[#111116] [&_[data-label]]:bg-[#d8dae3] [&_[data-label]]:text-[#111116] hover:[&_[data-connector]]:text-white hover:[&_[data-icon]]:bg-white hover:[&_[data-label]]:bg-white"
        >
          <span
            data-label=""
            className="inline-flex h-[22px] items-center justify-center rounded-[4px] px-[8px] transition-colors"
          >
            <OdometerText text={triggerLabel} />
          </span>
          <span className="flex w-[48px] justify-center">
            <VerticalConnector width={28} />
          </span>
          <span
            data-icon=""
            aria-hidden="true"
            className="inline-flex h-[48px] w-[48px] items-center justify-center rounded-[4px] text-[20px] leading-none transition-colors"
          >
            +
          </span>
        </button>
      </div>

      {typeof document !== 'undefined'
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={title}
                  initial={prefersReduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-[16px] backdrop-blur-[2px]"
                  onClick={(e) => {
                    if (e.target === e.currentTarget) setOpen(false);
                  }}
                >
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-[780px]"
                  >
                    <CheckerFrame innerClassName="bg-[#111116] text-white">
                      <div className="flex items-center justify-between border-b border-white/10 px-[20px] py-[14px]">
                        <div>
                          <p className="font-mono text-caption-10 font-semibold text-white uppercase">
                            {title}
                          </p>
                          <p className="font-mono text-ui text-white/45">{subtitle}</p>
                        </div>
                        <button
                          type="button"
                          aria-label="Close README dialog"
                          onClick={() => setOpen(false)}
                          className="flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded-[4px] bg-white/10 text-white transition-colors hover:bg-white/20"
                        >
                          <X className="h-[15px] w-[15px]" />
                        </button>
                      </div>

                      <div
                        data-lenis-prevent
                        className="grid max-h-[76svh] overflow-y-auto md:grid-cols-12"
                      >
                        <div className="flex flex-col gap-[8px] border-b border-white/10 p-[16px] md:col-span-4 md:border-r md:border-b-0">
                          <img
                            src={PROFILE.profileImage}
                            alt={PROFILE.name}
                            className="mb-[8px] aspect-square w-full max-w-[140px] rounded-[4px] border border-white/15 object-cover object-top"
                          />
                          {sections.map((s) => {
                            const active = activeSection === s.id;
                            return (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => setActiveSection(s.id)}
                                className={`relative cursor-pointer overflow-hidden rounded-[4px] px-[10px] py-[8px] text-left font-mono text-ui uppercase transition-colors ${
                                  active
                                    ? 'font-semibold text-[#111116]'
                                    : 'text-[#d8dae3] hover:bg-white/10 hover:text-white'
                                }`}
                              >
                                {active ? (
                                  <motion.span
                                    layoutId="readme-tab-pill"
                                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                                    aria-hidden="true"
                                    className="absolute inset-0 bg-[#f4f4f7]"
                                  />
                                ) : null}
                                <span className="relative z-10">{s.nav}</span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex flex-col justify-between gap-[24px] p-[24px] md:col-span-8">
                          <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                              key={current.id}
                              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                              className="space-y-[16px]"
                            >
                              <h3 className="font-mono text-caption-20 font-semibold text-[#9285ff] uppercase">
                                {current.heading}
                              </h3>
                              <p className="text-body-20 leading-relaxed text-[#d8dae3]">
                                {current.body}
                              </p>
                            </motion.div>
                          </AnimatePresence>

                          <div className="flex flex-wrap items-center justify-between gap-[12px] border-t border-white/10 pt-[16px] font-mono text-caption-10 uppercase">
                            <a
                              href={STUDIO_URL}
                              target="_blank"
                              rel="noreferrer"
                              className="odometer-trigger inline-flex items-center gap-[6px] text-white underline decoration-dashed underline-offset-4"
                            >
                              <OdometerText text="juleprod.cloud" />
                              <ArrowUpRight className="h-[13px] w-[13px]" aria-hidden="true" />
                            </a>
                            <button
                              type="button"
                              disabled={downloading}
                              onClick={() => void generateResumePDF(locale, setDownloading)}
                              className="odometer-trigger inline-flex cursor-pointer items-center gap-[8px] rounded-[4px] bg-[#d8dae3] px-[14px] py-[8px] font-semibold text-[#111116] transition-colors hover:bg-white disabled:opacity-60"
                            >
                              <FileDown className="h-[14px] w-[14px]" aria-hidden="true" />
                              <OdometerText
                                text={
                                  downloading
                                    ? locale === 'id'
                                      ? 'Membuat PDF...'
                                      : 'Generating...'
                                    : locale === 'id'
                                      ? 'Unduh CV PDF'
                                      : 'Download CV PDF'
                                }
                              />
                            </button>
                          </div>
                        </div>
                      </div>
                    </CheckerFrame>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </>
  );
}
```

Create `src/components/HeroResumeAction.tsx`:
```tsx
'use client';

import { useState } from 'react';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';
import type { Locale, Messages } from '@/lib/i18n-types';
import { PROFILE } from '@/content/profile';
import { generateResumePDF } from '@/lib/resume-generator';
import { DiscordIcon } from './Icons';
import { OdometerText } from './OdometerText';
import { SplitConnectorButton } from './SplitConnectorButton';
import { openProfileReadme } from './ProfileReadmeModal';

export function HeroResumeAction({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Messages['hero'];
}) {
  const [downloading, setDownloading] = useState(false);

  const label = downloading ? copy.generatingCv : copy.downloadCv;
  const parts = label.split(' ');
  const leftText = parts[0] || (locale === 'id' ? 'Unduh' : 'Download');
  const rightText = parts.slice(1).join(' ') || 'CV';

  const socials = [
    { icon: Github, href: PROFILE.github, label: 'GitHub' },
    { icon: Linkedin, href: PROFILE.linkedin, label: 'LinkedIn' },
    { icon: Instagram, href: PROFILE.instagram, label: 'Instagram' },
    { icon: DiscordIcon, href: PROFILE.discord, label: 'Discord' },
    { icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email' },
  ];

  return (
    <div className="mt-[28px] space-y-[20px]">
      <div className="flex flex-wrap items-center gap-[8px]">
        <SplitConnectorButton
          type="button"
          onClick={() => void generateResumePDF(locale, setDownloading)}
          disabled={downloading}
          leftText={leftText}
          rightText={rightText}
          variant="dark"
          pulseDot
        />
        <button
          type="button"
          onClick={() => openProfileReadme()}
          className="odometer-trigger inline-flex h-[48px] cursor-pointer items-center justify-center rounded-[8px] bg-[#d8dae3] px-[20px] font-mono text-body-10 text-[#111116] uppercase transition-colors hover:bg-white lg:px-[24px]"
        >
          <OdometerText text={copy.quickBio} />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-[8px]">
        {socials.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith('mailto:') ? undefined : '_blank'}
            rel={item.href.startsWith('mailto:') ? undefined : 'noreferrer'}
            aria-label={item.label}
            className="flex h-[36px] w-[36px] items-center justify-center rounded-[6px] border border-[#111116]/15 bg-white text-[#111116] transition-colors hover:border-[#4e3bc9] hover:text-[#4e3bc9]"
          >
            <item.icon className="h-[16px] w-[16px]" aria-hidden="true" />
          </a>
        ))}
        <a
          href={PROFILE.studioUrl}
          target="_blank"
          rel="noreferrer"
          className="ml-[4px] font-mono text-ui text-[#4e3bc9] uppercase underline decoration-dashed underline-offset-4 hover:text-[#111116]"
        >
          {copy.studioLink} ↗
        </a>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Create `src/components/EditorialFooter.tsx`**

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
import { FooterResurfaceStage } from './ScrollChoreography';

export function EditorialFooter({
  locale,
  copy,
  showFinalCta = true,
  aboveSurface = 'dark',
}: {
  locale: Locale;
  copy: Messages['footer'];
  showFinalCta?: boolean;
  aboveSurface?: 'dark' | 'light';
}) {
  useEffect(() => {
    console.log(
      '%c Designed & Engineered by Zulfan Nurrahman — https://juleskuy.cloud ',
      'border:1px solid #9285ff;padding:6px 10px;border-radius:4px;font-size:12px;'
    );
  }, []);

  const ctaParts = copy.finalCta.split(' ');
  const ctaLeft = ctaParts[0] || (locale === 'id' ? 'Hubungi' : 'Connect');
  const ctaRight = ctaParts.slice(1).join(' ') || (locale === 'id' ? 'Jule' : 'with Jule');

  const navLinks = [
    { href: `/${locale}#impact`, label: locale === 'id' ? 'Dampak' : 'Impact' },
    { href: `/${locale}#experience`, label: locale === 'id' ? 'Pengalaman' : 'Experience' },
    { href: `/${locale}#the-repo`, label: 'IDE Shell' },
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
    <footer className="bg-[#f4f4f7] text-[#111116]">
      {showFinalCta ? (
        <div className="relative isolate bg-[#111116]">
          <FooterResurfaceStage
            locale={locale}
            eyebrow={copy.finalEyebrow}
            headline={copy.finalHeadline}
            ctaLeft={ctaLeft}
            ctaRight={ctaRight}
            aboveSurface={aboveSurface}
          />
          <div className="pointer-events-none relative z-20 -mt-[140px] -mb-px lg:-mt-[220px]">
            <SeamTransition from="transparent" to="light" />
          </div>
        </div>
      ) : aboveSurface === 'dark' ? (
        <div className="pointer-events-none relative z-20 -mt-[140px] -mb-px lg:-mt-[220px]">
          <SeamTransition from="transparent" to="light" />
        </div>
      ) : null}

      <div className="flex flex-col gap-[64px] px-[16px] pt-[40px] pb-[84px] lg:gap-[96px] lg:px-[80px] lg:pb-[112px]">
        <div className="grid grid-cols-1 gap-x-[16px] gap-y-[48px] lg:grid-cols-12">
          <div className="flex flex-col items-start gap-[28px] lg:col-span-5">
            <Link
              href={`/${locale}`}
              aria-label="juleskuy Home"
              className="inline-flex items-center gap-[12px] font-mono text-[22px] font-semibold tracking-tight text-[#111116] uppercase lg:text-[26px]"
            >
              <BrandMark tone="light" className="h-[36px] w-[36px] lg:h-[42px] lg:w-[42px]" />
              <span>juleskuy</span>
            </Link>

            <p className="text-body-10 max-w-[400px] text-[#575a6b]">
              {PROFILE.about[locale]}
            </p>

            <div className="space-y-[4px] font-mono text-caption-10 text-[#111116] uppercase">
              <p>{PROFILE.coords} · {PROFILE.location}</p>
              <p className="text-[#4e3bc9]">{PROFILE.email}</p>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-[16px] gap-y-[40px] font-mono text-caption-20 uppercase sm:grid-cols-3 lg:col-span-5 lg:col-start-8"
          >
            <div className="flex flex-col gap-[16px]">
              <p className="text-[#575a6b] normal-case">{copy.navigationLabel}</p>
              <ul className="flex flex-col gap-[8px]">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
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
            © <span className="inline-block w-[4ch] tabular-nums">{new Date().getFullYear()}</span>{' '}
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

- [ ] **Step 5: Run `pnpm typecheck` and `pnpm lint`**

Run: `pnpm typecheck; if ($LASTEXITCODE -eq 0) { pnpm lint }`
Expected: Zero TypeScript errors, zero ESLint errors.

- [ ] **Step 6: Commit Task 5**

```bash
git add src/components/ScrollChoreography.tsx src/components/FloatingNavDock.tsx src/components/ProfileReadmeModal.tsx src/components/HeroResumeAction.tsx src/components/EditorialFooter.tsx
git commit -m "feat: add scroll choreography, nav dock, README modal, and footer"
```

---

### Task 6: Experience/Toolkit Band, RepoExplorerIDE, PortfolioSection & Connect Ticket Band

**Files:**
- Create: `src/components/ExperienceToolkitSection.tsx`, `src/components/RepoExplorerIDE.tsx`, `src/components/PortfolioSection.tsx`, `src/components/ConnectTicketSection.tsx`

**Interfaces:**
- Consumes: `Locale`, `Messages` from `@/lib/i18n-types`; `PROFILE`, `EXPERIENCES`, `EDUCATION`, `TOOLKIT_LAYERS` from `@/content/profile`; `projects.json`; `REPO_SNAPSHOTS`, `RepoEditionId`, `RepoFileNode` from `@/content/repo-snapshots`; `safeHref`, `STUDIO_URL` from `@/lib/request-security`; `generateResumePDF` from `@/lib/resume-generator`; `playBiosPostBeep`, `unlockBiosAudio` from `@/lib/bios-audio`.
- Produces:
  - `ExperienceToolkitSection`
  - `RepoExplorerIDE`
  - `PortfolioSection`, `type ProjectRecord`
  - `ConnectTicketSection`

- [ ] **Step 1: Create `src/components/ExperienceToolkitSection.tsx`**

```tsx
import { GraduationCap } from 'lucide-react';
import type { Locale, Messages } from '@/lib/i18n-types';
import { EDUCATION, EXPERIENCES, TOOLKIT_LAYERS } from '@/content/profile';
import { AmbientDarkBackdrop } from './AmbientDarkBackdrop';
import { CheckerFrame } from './CheckerFrame';
import { MotionReveal, SplitLineReveal, StaircaseRevealItem } from './ScrollChoreography';

export function ExperienceToolkitSection({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Messages['experience'];
}) {
  const staircaseOffsets = ['lg:ml-0', 'lg:ml-[10%]', 'lg:ml-[20%]'];

  return (
    <section
      id="experience"
      className="relative isolate min-h-svh bg-[#111116] px-[16px] pt-[180px] pb-[180px] text-white lg:px-[80px] lg:pt-[260px] lg:pb-[260px]"
    >
      <AmbientDarkBackdrop interactive centerPiece="logo3d" />

      <div className="pointer-events-none mx-auto grid max-w-[1440px] grid-cols-1 gap-[16px] lg:grid-cols-12">
        <div className="pointer-events-auto flex flex-col gap-[24px] lg:col-span-5">
          <p className="font-mono text-caption-10 text-white/45 uppercase">{copy.eyebrow}</p>
          <SplitLineReveal
            as="h2"
            text={copy.heading}
            className="text-headline-10 font-medium text-balance text-white"
          />
          <p className="text-body-20 text-[#d8dae3]">{copy.subcopy}</p>
        </div>

        {/* Left-half staircase work & education list (right half open for interactive 3D ASCII J) */}
        <ol className="col-span-1 mt-[56px] flex flex-col gap-[48px] lg:col-span-6 lg:col-start-1 lg:mt-[80px] lg:gap-[56px]">
          {EXPERIENCES.map((exp, idx) => (
            <StaircaseRevealItem
              key={exp.id}
              index={idx}
              className={`pointer-events-auto flex flex-col gap-[10px] rounded-[8px] border border-white/12 bg-[#111116]/85 p-[20px] backdrop-blur-[2px] lg:max-w-[460px] ${
                staircaseOffsets[idx % staircaseOffsets.length]
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-[8px] border-b border-dashed border-white/15 pb-[10px]">
                <h3 className="font-mono text-caption-20 font-medium text-white uppercase">
                  <span className="text-white/45">{String(idx + 1).padStart(3, '0')} / </span>
                  {exp.role[locale]}
                </h3>
                <span className="font-mono text-ui text-[#9285ff] uppercase">
                  {exp.period[locale]}
                </span>
              </div>
              <p className="font-mono text-caption-10 text-[#d8dae3]/75 uppercase">
                {exp.company} · {exp.location}
              </p>
              <p className="text-body-10 text-[#d8dae3]/85">{exp.summary[locale]}</p>
              <ul className="space-y-[4px] border-l border-white/15 pl-[12px] text-caption-10 text-[#d8dae3]/75">
                {exp.deliverables[locale].map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-[6px] pt-[4px]">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[4px] border border-white/15 bg-black/35 px-[8px] py-[3px] font-mono text-[11px] text-[#d8dae3]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </StaircaseRevealItem>
          ))}
        </ol>

        {/* Education credentials strip */}
        <div className="pointer-events-auto col-span-1 mt-[64px] space-y-[20px] border-t border-white/15 pt-[48px] lg:col-span-12">
          <div className="flex items-center gap-[10px]">
            <GraduationCap className="h-[18px] w-[18px] text-[#9285ff]" aria-hidden="true" />
            <h3 className="font-mono text-caption-20 font-semibold text-white uppercase">
              {copy.educationTitle}
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
            {EDUCATION.map((edu, idx) => (
              <MotionReveal key={edu.school} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between gap-[12px] rounded-[8px] border border-white/15 bg-[#111116]/90 p-[22px]">
                  <div className="flex flex-wrap items-baseline justify-between gap-[8px]">
                    <h4 className="text-body-20 font-medium text-white">{edu.degree[locale]}</h4>
                    <span className="font-mono text-ui text-[#9285ff] uppercase">{edu.period}</span>
                  </div>
                  <p className="font-mono text-caption-10 text-[#d8dae3]/75 uppercase">{edu.school}</p>
                  <p className="text-body-10 text-[#d8dae3]/80">{edu.focus[locale]}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>

        {/* 4-column Technical Toolkit Matrix inside CheckerFrame */}
        <div className="pointer-events-auto col-span-1 mt-[64px] space-y-[28px] border-t border-white/15 pt-[48px] lg:col-span-12">
          <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="mb-[10px] font-mono text-caption-10 text-white/45 uppercase">
                {copy.toolkitEyebrow}
              </p>
              <SplitLineReveal
                as="h3"
                text={copy.toolkitHeading}
                className="text-headline-10 font-medium text-balance text-white"
              />
            </div>
            <p className="rounded-[8px] border border-dashed border-white/15 bg-[#111116]/80 p-[16px] text-body-20 text-[#d8dae3] lg:col-span-5 lg:col-start-8">
              {copy.toolkitSubcopy}
            </p>
          </div>

          <MotionReveal>
            <CheckerFrame innerClassName="bg-[#1a1a22] p-0 text-white">
              <div className="grid grid-cols-1 divide-y divide-white/15 md:grid-cols-2 md:divide-x lg:grid-cols-4 lg:divide-y-0">
                {TOOLKIT_LAYERS.map((layer) => (
                  <div
                    key={layer.index}
                    className="flex flex-col justify-between gap-[24px] p-[24px] transition-colors duration-300 hover:bg-[#111116] lg:p-[28px]"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-caption-10 uppercase">
                        <span className="text-[#9285ff]">{layer.group}</span>
                        <span className="text-white/35 tabular-nums">{layer.index}</span>
                      </div>
                      <p className="mt-[8px] text-caption-10 text-[#d8dae3]/65">
                        {layer.role[locale]}
                      </p>
                    </div>

                    <ul className="flex flex-wrap gap-[6px]">
                      {layer.items.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-[4px] border border-white/15 bg-black/35 px-[10px] py-[5px] font-mono text-ui text-[#f4f4f7] transition-colors hover:border-[#9285ff]/60 hover:text-white"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CheckerFrame>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create `src/components/RepoExplorerIDE.tsx`**

```tsx
'use client';

import { useState, useEffect, useMemo, useRef, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FileCode2,
  Folder,
  FolderOpen,
  GitBranch,
  Search,
  Terminal as TerminalIcon,
  X,
} from 'lucide-react';
import type { Locale, Messages } from '@/lib/i18n-types';
import { PROFILE } from '@/content/profile';
import {
  REPO_SNAPSHOTS,
  type RepoEditionId,
  type RepoFileNode,
} from '@/content/repo-snapshots';
import { STUDIO_URL } from '@/lib/request-security';
import { generateResumePDF } from '@/lib/resume-generator';
import { playBiosPostBeep, unlockBiosAudio } from '@/lib/bios-audio';
import { Bios404Screen } from './Bios404Screen';
import { CheckerFrame } from './CheckerFrame';
import { RepoScrollScaleStage, SplitLineReveal } from './ScrollChoreography';

interface TerminalLine {
  id: string;
  kind: 'cmd' | 'out' | 'warn';
  text: string;
}

const BLOCK_GLYPHS = ['·', '░', '▒', '▓', '█'] as const;
const SHELL_COMMANDS = [
  'help',
  'ls',
  'cd',
  'tree',
  'cat',
  'open',
  'grep',
  'git',
  'history',
  'pwd',
  'whoami',
  'echo',
  'clear',
  'cv',
  'stack',
  'projects',
  'socials',
  'juleprod',
] as const;

const COMMAND_ALIASES: Record<string, string> = {
  ll: 'ls',
  cls: 'clear',
  resume: 'cv',
};

const PANIC_DELETE_LINES = [
  "removed '/bin/bash'",
  "removed '/bin/ls'",
  "removed '/boot/vmlinuz-6.8.0-jule'",
  "removed '/etc/passwd'",
  "removed '/usr/bin/node'",
  "removed '/usr/bin/git'",
  "removed '/home/juleskuy/.bashrc'",
  "rm: cannot remove '/proc/1/exe': Operation not permitted",
  'bash: /bin/bash: No such file or directory',
  '[ 1234.882043] EXT4-fs error (device sda1): deleted inode referenced',
  '[ 1235.014773] systemd[1]: Failed to execute /sbin/init, giving up',
];

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function suggestCommand(input: string): string | null {
  let best: string | null = null;
  let bestDist = Infinity;
  for (const cmd of SHELL_COMMANDS) {
    const d = levenshtein(input, cmd);
    if (d < bestDist) {
      bestDist = d;
      best = cmd;
    }
  }
  return best && bestDist <= 2 ? best : null;
}

function isRmRfRoot(raw: string): boolean {
  const parts = raw.trim().replace(/^sudo\s+/i, '').split(/\s+/).filter(Boolean);
  if (parts[0] !== 'rm') return false;
  let recursive = false;
  let force = false;
  let noPreserve = false;
  const targets: string[] = [];
  for (const tok of parts.slice(1)) {
    if (tok === '--no-preserve-root') noPreserve = true;
    else if (tok === '--recursive') recursive = true;
    else if (tok === '--force') force = true;
    else if (tok.startsWith('--')) continue;
    else if (tok.startsWith('-')) {
      recursive = recursive || /[rR]/.test(tok);
      force = force || tok.includes('f');
    } else {
      targets.push(tok);
    }
  }
  return Boolean(recursive && force) && (targets.length === 0 || targets.some((t) => t === '/' || t === '/*') || noPreserve);
}

function buildCommitHistogram(weeks: number[], headerLine: string): string {
  const recent = weeks.slice(-26);
  const peak = Math.max(0, ...recent);
  const cols = recent.map((val) => {
    if (val <= 0 || peak <= 0) return { h: 0, ch: BLOCK_GLYPHS[0] };
    const ratio = val / peak;
    const h = Math.max(1, Math.round(ratio * 7));
    const ch =
      ratio > 0.75
        ? BLOCK_GLYPHS[4]
        : ratio > 0.5
          ? BLOCK_GLYPHS[3]
          : ratio > 0.25
            ? BLOCK_GLYPHS[2]
            : BLOCK_GLYPHS[1];
    return { h, ch };
  });
  const rows: string[] = [];
  for (let row = 7; row >= 1; row--) {
    rows.push(cols.map((c) => (c.h >= row ? c.ch : BLOCK_GLYPHS[0])).join(''));
  }
  return [
    headerLine,
    '',
    ...rows,
    '',
    `less ${BLOCK_GLYPHS.join('')} more   (last ${recent.length} weeks)`,
  ].join('\n');
}

function renderHighlightedLine(line: string) {
  const trimmed = line.trim();
  if (trimmed.startsWith('//') || trimmed.startsWith('#') || trimmed.startsWith('--') || trimmed.startsWith('*')) {
    return <span className="italic text-white/30">{line || ' '}</span>;
  }

  const tokens = line.split(/(\b(?:import|export|from|const|let|var|return|async|await|function|interface|type|class|public|if|else|for|new|as|CREATE|INDEX|ON|use)\b|'[^']*'|"[^"]*"|`[^`]*`|\b\d+(?:\.\d+)?\b)/g);

  return (
    <>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        if (/^['"`]/.test(tok) || /^\d+(?:\.\d+)?$/.test(tok)) {
          return (
            <span key={i} className="text-[#a5b4fc]">
              {tok}
            </span>
          );
        }
        if (
          /^(import|export|from|const|let|var|return|async|await|function|interface|type|class|public|if|else|for|new|as|CREATE|INDEX|ON|use)$/.test(
            tok
          )
        ) {
          return (
            <span key={i} className="text-[#9fb6d6]">
              {tok}
            </span>
          );
        }
        return (
          <span key={i} className="text-white/85">
            {tok}
          </span>
        );
      })}
    </>
  );
}

export function RepoExplorerIDE({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Messages['repo'];
}) {
  const [edition, setEdition] = useState<RepoEditionId>('portfolio-dossier');
  const snapshot = REPO_SNAPSHOTS[edition];
  const allFiles = snapshot.files;

  const [selectedPath, setSelectedPath] = useState<string>(snapshot.files[0].path);
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [mobileFilesOpen, setMobileFilesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearchIdx, setActiveSearchIdx] = useState(0);

  const [cwdSegments, setCwdSegments] = useState<string[]>([]);
  const [terminalInput, setTerminalInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number | null>(null);
  const [confirmSelfDestruct, setConfirmSelfDestruct] = useState(false);
  const [selfDestructing, setSelfDestructing] = useState(false);
  const [crashed, setCrashed] = useState(false);

  const [sidebarWidth, setSidebarWidth] = useState(248);
  const [terminalHeight, setTerminalHeight] = useState(208);
  const [terminalHistory, setTerminalHistory] = useState<TerminalLine[]>([
    {
      id: 'init-1',
      kind: 'out',
      text: 'juleskuy interactive shell — try: help, ls, tree, cat, cv, stack, projects, socials, juleprod, git',
    },
  ]);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const terminalScrollRef = useRef<HTMLDivElement>(null);
  const codeScrollRef = useRef<HTMLDivElement>(null);
  const minimapRef = useRef<HTMLButtonElement>(null);
  const minimapDragRef = useRef(false);
  const [minimapThumb, setMinimapThumb] = useState({ topPct: 0, heightPct: 35 });
  const dragModeRef = useRef<'sidebar' | 'terminal' | null>(null);
  const dragStartRef = useRef({ x: 0, y: 0, w: 248, h: 208 });
  const panicTimersRef = useRef<number[]>([]);

  const activeFile = allFiles.find((f) => f.path === selectedPath) || allFiles[0];

  useEffect(() => {
    return () => {
      panicTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    if (terminalScrollRef.current) {
      terminalScrollRef.current.scrollTop = terminalScrollRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  const allDirs = useMemo(() => {
    const set = new Set<string>(['']);
    for (const f of allFiles) {
      const parts = f.path.split('/');
      for (let i = 1; i < parts.length; i++) {
        set.add(parts.slice(0, i).join('/'));
      }
    }
    return set;
  }, [allFiles]);

  function listDirectory(segments: string[]): Array<{ name: string; type: 'dir' | 'file'; path: string }> {
    const prefix = segments.length ? `${segments.join('/')}/` : '';
    const entries = new Map<string, { name: string; type: 'dir' | 'file'; path: string }>();

    for (const f of allFiles) {
      if (!f.path.startsWith(prefix)) continue;
      const rest = f.path.slice(prefix.length);
      const slash = rest.indexOf('/');
      if (slash === -1) {
        entries.set(rest, { name: rest, type: 'file', path: f.path });
      } else {
        const dirName = rest.slice(0, slash);
        const dirPath = prefix + dirName;
        if (!entries.has(dirName)) {
          entries.set(dirName, { name: dirName, type: 'dir', path: dirPath });
        }
      }
    }
    return [...entries.values()].sort((a, b) =>
      a.type === b.type ? a.name.localeCompare(b.name) : a.type === 'dir' ? -1 : 1
    );
  }

  function resolvePath(
    raw: string,
    baseSegments: string[]
  ):
    | { type: 'dir'; segments: string[] }
    | { type: 'file'; segments: string[]; file: RepoFileNode }
    | { type: 'error'; message: string } {
    const cleaned = raw.trim();
    if (!cleaned || cleaned === '~' || cleaned === '/') {
      return { type: 'dir', segments: [] };
    }
    const isAbs = cleaned.startsWith('~/') || cleaned.startsWith('/');
    const segs = isAbs ? [] : [...baseSegments];
    const parts = (isAbs ? cleaned.replace(/^~?\//, '') : cleaned).split('/').filter(Boolean);

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (part === '.') continue;
      if (part === '..') {
        segs.pop();
        continue;
      }
      const candidatePath = [...segs, part].join('/');
      const exactFile = allFiles.find((f) => f.path.toLowerCase() === candidatePath.toLowerCase());
      if (exactFile) {
        if (i < parts.length - 1) {
          return { type: 'error', message: `${part}: Not a directory` };
        }
        return { type: 'file', segments: exactFile.path.split('/'), file: exactFile };
      }
      if (allDirs.has(candidatePath)) {
        segs.push(part);
        continue;
      }
      const matchedDir = [...allDirs].find((d) => d.toLowerCase() === candidatePath.toLowerCase());
      if (matchedDir) {
        segs.splice(0, segs.length, ...matchedDir.split('/').filter(Boolean));
        continue;
      }
      return { type: 'error', message: `${raw}: No such file or directory` };
    }
    return { type: 'dir', segments: segs };
  }

  const groupedFolders = useMemo(() => {
    const folders = new Map<string, RepoFileNode[]>();
    for (const file of allFiles) {
      const parts = file.path.split('/');
      const folder = parts.length > 1 ? parts.slice(0, -1).join('/') : '/';
      const list = folders.get(folder) || [];
      list.push(file);
      folders.set(folder, list);
    }
    return [...folders.entries()];
  }, [allFiles]);

  const [collapsedFolders, setCollapsedFolders] = useState<Record<string, boolean>>({});

  const filteredFiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allFiles;
    return allFiles.filter(
      (f) => f.path.toLowerCase().includes(q) || f.name.toLowerCase().includes(q)
    );
  }, [allFiles, searchQuery]);

  function switchEdition(next: RepoEditionId) {
    setEdition(next);
    setSelectedPath(REPO_SNAPSHOTS[next].files[0].path);
    setCwdSegments([]);
    setConfirmSelfDestruct(false);
    setSearchQuery('');
    setActiveSearchIdx(0);
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!dragModeRef.current) return;
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      if (dragModeRef.current === 'sidebar') {
        setSidebarWidth(Math.min(380, Math.max(180, dragStartRef.current.w + dx)));
      }
      if (dragModeRef.current === 'terminal') {
        setTerminalHeight(Math.min(360, Math.max(116, dragStartRef.current.h - dy)));
      }
    };
    const onPointerUp = () => {
      dragModeRef.current = null;
    };
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const raf = requestAnimationFrame(() => {
        setActiveSearchIdx(0);
        searchInputRef.current?.focus();
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [searchOpen]);

  const promptPrefix = confirmSelfDestruct
    ? 'are you sure? [y/N]'
    : cwdSegments.length === 0
      ? `~/${snapshot.repoName} >`
      : `~/${snapshot.repoName}/${cwdSegments.join('/')} >`;

  function appendLine(
    prefix: string,
    cmd: string,
    output: string,
    kind: 'out' | 'warn' = 'out'
  ) {
    setTerminalOpen(true);
    setTerminalHistory((prev) => [
      ...prev.slice(-40),
      ...(cmd !== '' ? [{ id: `${Date.now()}-${Math.random()}-c`, kind: 'cmd' as const, text: `${prefix} ${cmd}` }] : []),
      ...(output ? [{ id: `${Date.now()}-${Math.random()}-o`, kind, text: output }] : []),
    ]);
  }

  function triggerKernelPanic() {
    setSelfDestructing(true);
    unlockBiosAudio();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      appendLine('', '', PANIC_DELETE_LINES.join('\n'), 'warn');
      playBiosPostBeep();
      setSelfDestructing(false);
      setCrashed(true);
      return;
    }

    panicTimersRef.current.forEach((id) => window.clearTimeout(id));
    panicTimersRef.current = [];
    PANIC_DELETE_LINES.forEach((line, idx) => {
      const tid = window.setTimeout(() => {
        setTerminalHistory((prev) => [
          ...prev.slice(-48),
          {
            id: `panic-${idx}-${Date.now()}`,
            kind: idx >= 7 ? 'warn' : 'out',
            text: line,
          },
        ]);
      }, idx * 85);
      panicTimersRef.current.push(tid);
    });
    const crashTid = window.setTimeout(() => {
      playBiosPostBeep();
      setSelfDestructing(false);
      setCrashed(true);
    }, PANIC_DELETE_LINES.length * 85 + 240);
    panicTimersRef.current.push(crashTid);
  }

  function runVirtualCommand(raw: string) {
    unlockBiosAudio();
    const trimmed = raw.trim();

    if (confirmSelfDestruct) {
      const ans = trimmed.toLowerCase();
      setConfirmSelfDestruct(false);
      if (ans === 'y' || ans === 'yes') {
        appendLine('are you sure? [y/N]', trimmed || 'y', '');
        triggerKernelPanic();
      } else {
        appendLine('are you sure? [y/N]', trimmed || 'n', 'rm: aborted.');
      }
      return;
    }

    if (!trimmed) return;
    setCmdHistory((prev) => [...prev.slice(-49), trimmed]);
    setHistoryCursor(null);

    let expanded = trimmed;
    const rawParts = trimmed.split(/\s+/);
    if (rawParts[0] === '..') expanded = ['cd', '..', ...rawParts.slice(1)].join(' ');
    else if (rawParts[0] && COMMAND_ALIASES[rawParts[0].toLowerCase()]) {
      expanded = [COMMAND_ALIASES[rawParts[0].toLowerCase()], ...rawParts.slice(1)].join(' ');
    }

    if (isRmRfRoot(expanded)) {
      appendLine(promptPrefix, trimmed, "rm: it is dangerous to operate recursively on '/'", 'warn');
      setConfirmSelfDestruct(true);
      return;
    }

    const [cmd = '', ...args] = expanded.split(/\s+/);
    const low = cmd.toLowerCase();
    const restArg = args.join(' ');

    if (low === 'clear') {
      setTerminalHistory([]);
      return;
    }

    if (low === 'help') {
      appendLine(
        promptPrefix,
        trimmed,
        [
          `commands: ${SHELL_COMMANDS.join(', ')}`,
          'tab completes paths, up/down recalls history, ctrl+l clears',
        ].join('\n')
      );
      return;
    }

    if (low === 'whoami') {
      appendLine(promptPrefix, trimmed, `${PROFILE.name} (${PROFILE.handle}) — ${PROFILE.location}`);
      return;
    }

    if (low === 'echo') {
      appendLine(promptPrefix, trimmed, restArg);
      return;
    }

    if (low === 'pwd') {
      const base = `/home/juleskuy/${snapshot.repoName}`;
      appendLine(
        promptPrefix,
        trimmed,
        cwdSegments.length ? `${base}/${cwdSegments.join('/')}` : base
      );
      return;
    }

    if (low === 'history') {
      const nextHist = [...cmdHistory, trimmed];
      appendLine(
        promptPrefix,
        trimmed,
        nextHist.map((item, i) => `${String(i + 1).padStart(4, ' ')}  ${item}`).join('\n')
      );
      return;
    }

    if (low === 'cd') {
      const res = resolvePath(restArg, cwdSegments);
      if (res.type === 'error') appendLine(promptPrefix, trimmed, `cd: ${res.message}`);
      else if (res.type === 'file') appendLine(promptPrefix, trimmed, `cd: ${restArg}: Not a directory`);
      else {
        setCwdSegments(res.segments);
        appendLine(promptPrefix, trimmed, '');
      }
      return;
    }

    if (low === 'ls') {
      const res = restArg ? resolvePath(restArg, cwdSegments) : { type: 'dir' as const, segments: cwdSegments };
      if (res.type === 'error') appendLine(promptPrefix, trimmed, `ls: ${res.message}`);
      else if (res.type === 'file') appendLine(promptPrefix, trimmed, res.file.path);
      else {
        const items = listDirectory(res.segments);
        appendLine(
          promptPrefix,
          trimmed,
          items.map((e) => (e.type === 'dir' ? `${e.name}/` : e.name)).join('   ')
        );
      }
      return;
    }

    if (low === 'tree') {
      const res = restArg ? resolvePath(restArg, cwdSegments) : { type: 'dir' as const, segments: cwdSegments };
      if (res.type === 'error') {
        appendLine(promptPrefix, trimmed, `tree: ${res.message}`);
        return;
      }
      if (res.type === 'file') {
        appendLine(promptPrefix, trimmed, res.file.path);
        return;
      }
      const lines: string[] = [restArg || (cwdSegments.length ? cwdSegments.join('/') : '.')];
      const walk = (segs: string[], indent: string) => {
        const entries = listDirectory(segs);
        entries.forEach((entry, idx) => {
          const last = idx === entries.length - 1;
          lines.push(`${indent}${last ? '└── ' : '├── '}${entry.name}${entry.type === 'dir' ? '/' : ''}`);
          if (entry.type === 'dir') walk([...segs, entry.name], `${indent}${last ? '    ' : '│   '}`);
        });
      };
      walk(res.segments, '');
      appendLine(promptPrefix, trimmed, lines.join('\n'));
      return;
    }

    if (low === 'cat' || low === 'open') {
      const res = resolvePath(restArg, cwdSegments);
      if (res.type === 'error') appendLine(promptPrefix, trimmed, `${low}: ${res.message}`);
      else if (res.type === 'dir') appendLine(promptPrefix, trimmed, `${low}: ${restArg || '.'}: Is a directory`);
      else {
        setSelectedPath(res.file.path);
        appendLine(
          promptPrefix,
          trimmed,
          low === 'open' ? `opening ${res.file.path}` : res.file.content.split('\n').slice(0, 14).join('\n')
        );
      }
      return;
    }

    if (low === 'grep') {
      const [pattern] = args;
      if (!pattern) {
        appendLine(promptPrefix, trimmed, 'usage: grep <pattern>');
        return;
      }
      const needle = pattern.toLowerCase();
      const hits: string[] = [];
      for (const file of allFiles) {
        file.content.split('\n').forEach((line, idx) => {
          if (line.toLowerCase().includes(needle) && hits.length < 40) {
            hits.push(`${file.path}:${idx + 1}: ${line.trim().slice(0, 96)}`);
          }
        });
      }
      appendLine(promptPrefix, trimmed, hits.length ? hits.join('\n') : `grep: no matches for "${pattern}"`);
      return;
    }

    if (low === 'git') {
      const header = `${snapshot.branch} · ${snapshot.updatedLabel[locale]} · ${snapshot.commitCount} commits`;
      const weeks = [3, 5, 4, 7, 6, 8, 5, 9, 10, 7, 11, 8, 6, 12, 9, 11, 14, 10, 8, 13, 15, 9, 12, 16, 14, 15];
      const graph = buildCommitHistogram(weeks, header);
      if (args[0] === 'log') {
        const logLines = snapshot.commits.map((c) => `* ${c.hash} (${c.date}) ${c.message}`).join('\n');
        appendLine(promptPrefix, trimmed, `${graph}\n\n${logLines}`);
      } else {
        appendLine(promptPrefix, trimmed, graph);
      }
      return;
    }

    if (low === 'cv') {
      appendLine(promptPrefix, trimmed, `Generating Zulfan_Nurrahman_Resume_${locale.toUpperCase()}.pdf ...`);
      void generateResumePDF(locale, () => undefined);
      return;
    }

    if (low === 'stack') {
      appendLine(
        promptPrefix,
        trimmed,
        'Frontend: Next.js 16 · React 19 · TypeScript · Vue/Vuex · Tailwind 4\nBackend: Cloudflare Workers · Node.js · Laravel · PHP MVC · REST API\nData: Cloudflare D1 · MySQL · PostgreSQL · Firebase · Drizzle ORM'
      );
      return;
    }

    if (low === 'projects') {
      appendLine(
        promptPrefix,
        trimmed,
        '12 Shipped Projects -> Rensa ID (CMS + Landing), SpendSense (1,200+ MAU), Apotikita (-65% load), Pancaran Kasih Abadi (16 branches), PLN Maps, Spice Route, Nusa Noir, RFID Manager, Wedding Inv, Jule Bot, Grow a Garden'
      );
      return;
    }

    if (low === 'socials') {
      appendLine(
        promptPrefix,
        trimmed,
        `Email: ${PROFILE.email}\nWhatsApp: ${PROFILE.phone}\nGitHub: ${PROFILE.github}\nLinkedIn: ${PROFILE.linkedin}`
      );
      return;
    }

    if (low === 'juleprod') {
      appendLine(promptPrefix, trimmed, `Opening studio bridge: ${STUDIO_URL}`);
      window.open(STUDIO_URL, '_blank', 'noopener,noreferrer');
      return;
    }

    const hint = suggestCommand(low);
    appendLine(
      promptPrefix,
      trimmed,
      hint ? `command not found: ${cmd} — did you mean "${hint}"?` : `command not found: ${cmd}. Run "help" to list commands.`
    );
  }

  function handleTerminalKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (selfDestructing) return;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setTerminalHistory([]);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = historyCursor === null ? cmdHistory.length - 1 : Math.max(0, historyCursor - 1);
      setHistoryCursor(next);
      setTerminalInput(cmdHistory[next] ?? '');
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor === null) return;
      const next = historyCursor + 1;
      if (next >= cmdHistory.length) {
        setHistoryCursor(null);
        setTerminalInput('');
      } else {
        setHistoryCursor(next);
        setTerminalInput(cmdHistory[next] ?? '');
      }
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const parts = terminalInput.split(/\s+/);
      if (parts.length <= 1) {
        const frag = (parts[0] ?? '').toLowerCase();
        const matches = SHELL_COMMANDS.filter((c) => c.startsWith(frag));
        if (matches.length === 1) setTerminalInput(`${matches[0]} `);
      }
    }
  }

  function handleTerminalSubmit(e: FormEvent) {
    e.preventDefault();
    if (selfDestructing) return;
    runVirtualCommand(terminalInput);
    setTerminalInput('');
  }

  const codeLines = activeFile.content.split('\n');

  function syncMinimapThumb() {
    const el = codeScrollRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    if (scrollHeight <= clientHeight) {
      setMinimapThumb({ topPct: 0, heightPct: 100 });
      return;
    }
    const heightPct = Math.max(14, (clientHeight / scrollHeight) * 100);
    const maxTop = 100 - heightPct;
    const topPct = (scrollTop / (scrollHeight - clientHeight)) * maxTop;
    setMinimapThumb({ topPct, heightPct });
  }

  function scrubCodeFromPointer(clientY: number) {
    const el = codeScrollRef.current;
    const map = minimapRef.current;
    if (!el || !map) return;
    const rect = map.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / Math.max(1, rect.height)));
    el.scrollTop = ratio * Math.max(0, el.scrollHeight - el.clientHeight);
    syncMinimapThumb();
  }

  useEffect(() => {
    if (codeScrollRef.current) {
      codeScrollRef.current.scrollTop = 0;
    }
    const id = requestAnimationFrame(syncMinimapThumb);
    return () => cancelAnimationFrame(id);
  }, [activeFile.path, edition, terminalOpen]);

  return (
    <>
      {crashed ? (
        <Bios404Screen
          locale={locale}
          variant="crash"
          onReboot={() => {
            setCrashed(false);
            setConfirmSelfDestruct(false);
            setTerminalHistory([
              {
                id: `reboot-${Date.now()}`,
                kind: 'out',
                text: 'System restored cleanly. Run "help" to continue.',
              },
            ]);
          }}
        />
      ) : null}

      <RepoScrollScaleStage
        header={
          <div className="mb-[28px] flex flex-col justify-between gap-[12px] px-[4px] lg:flex-row lg:items-end lg:px-[40px]">
            <div>
              <p className="font-mono text-caption-10 text-[#575a6b] uppercase">{copy.eyebrow}</p>
              <SplitLineReveal
                as="h2"
                text={copy.heading}
                className="text-headline-10 mt-[6px] font-medium text-[#111116]"
              />
            </div>
            <p className="text-body-10 max-w-[460px] text-[#575a6b]">{copy.subcopy}</p>
          </div>
        }
      >
        {(bleed) => (
          <CheckerFrame
            bleed={bleed}
            innerClassName={`relative flex flex-col text-white transition-[height] duration-300 ${
              bleed
                ? 'h-svh min-h-[600px]'
                : 'h-[82svh] min-h-[560px] lg:h-[calc(100svh-32px)]'
            }`}
          >
            <div className="relative flex h-[48px] shrink-0 items-center justify-center border-b border-white/10 px-[12px] lg:h-[34px]">
              <div className="absolute top-1/2 left-[8px] flex -translate-y-1/2 items-center gap-[4px]">
                <button
                  type="button"
                  aria-label="Open files"
                  onClick={() => setMobileFilesOpen((v) => !v)}
                  className="flex h-[32px] w-[32px] items-center justify-center rounded-[4px] text-white/75 hover:bg-white/10 hover:text-white lg:hidden"
                >
                  <Folder className="h-[15px] w-[15px]" />
                </button>

                <div className="relative isolate flex items-center gap-[2px] rounded-[4px] bg-white/5 p-[2px]">
                  <button
                    type="button"
                    onClick={() => switchEdition('portfolio-dossier')}
                    className={`relative cursor-pointer rounded-[4px] px-[8px] py-[4px] font-mono text-caption-10 tracking-wide uppercase transition-colors lg:py-[2px] ${
                      edition === 'portfolio-dossier'
                        ? 'bg-white/15 text-white'
                        : 'text-white/45 hover:text-white'
                    }`}
                  >
                    Portfolio Dossier
                  </button>
                  <button
                    type="button"
                    onClick={() => switchEdition('production-blueprints')}
                    className={`relative cursor-pointer rounded-[4px] px-[8px] py-[4px] font-mono text-caption-10 tracking-wide uppercase transition-colors lg:py-[2px] ${
                      edition === 'production-blueprints'
                        ? 'bg-white/15 text-white'
                        : 'text-white/45 hover:text-white'
                    }`}
                  >
                    Production Stack
                  </button>
                </div>
              </div>

              <span className="hidden max-w-1/3 truncate font-mono text-caption-10 tracking-wide text-white/40 uppercase lg:block">
                {copy.hint}
              </span>

              <div className="absolute top-1/2 right-[8px] flex -translate-y-1/2 items-center gap-[4px]">
                <button
                  type="button"
                  aria-label={terminalOpen ? 'Hide terminal' : 'Show terminal'}
                  onClick={() => setTerminalOpen((prev) => !prev)}
                  className={`flex h-[32px] cursor-pointer items-center justify-center gap-[6px] rounded-[4px] px-[8px] transition-colors lg:h-[24px] ${
                    terminalOpen
                      ? 'bg-white/10 text-white'
                      : 'text-white/45 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <TerminalIcon className="h-[13px] w-[13px]" aria-hidden="true" />
                  <kbd className="hidden rounded-[4px] border border-white/15 px-[5px] py-[1px] font-mono text-[11px] leading-none text-white/55 sm:inline-block">
                    Ctrl J
                  </kbd>
                </button>

                <button
                  type="button"
                  aria-label={copy.searchFiles}
                  onClick={() => setSearchOpen(true)}
                  className="flex h-[32px] cursor-pointer items-center justify-center gap-[6px] rounded-[4px] px-[8px] text-white/45 transition-colors hover:bg-white/10 hover:text-white lg:h-[24px]"
                >
                  <Search className="h-[13px] w-[13px]" aria-hidden="true" />
                  <kbd className="hidden rounded-[4px] border border-white/15 px-[5px] py-[1px] font-mono text-[11px] leading-none text-white/55 sm:inline-block">
                    Ctrl K
                  </kbd>
                </button>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1">
              <aside
                aria-label="Repository file tree"
                style={{ width: `${sidebarWidth}px` }}
                className={`${
                  mobileFilesOpen ? 'absolute inset-y-0 left-0 z-20 flex bg-[#111116] shadow-2xl' : 'hidden lg:flex'
                } shrink-0 flex-col border-r border-white/10 lg:static`}
              >
                <div className="flex items-center justify-between border-b border-white/10 px-[14px] py-[10px] font-mono text-caption-10 tracking-wide text-white/40 uppercase">
                  <span className="truncate">{snapshot.repoName}</span>
                  <button
                    type="button"
                    onClick={() => setMobileFilesOpen(false)}
                    aria-label="Close files"
                    className="text-white/50 hover:text-white lg:hidden"
                  >
                    <X className="h-[14px] w-[14px]" />
                  </button>
                </div>
                <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto p-[8px] font-mono text-caption-10">
                  {groupedFolders.map(([folder, files]) => {
                    const isCollapsed = Boolean(collapsedFolders[folder]);
                    return (
                      <div key={folder} className="mb-[4px]">
                        {folder !== '/' ? (
                          <button
                            type="button"
                            onClick={() =>
                              setCollapsedFolders((prev) => ({ ...prev, [folder]: !prev[folder] }))
                            }
                            className="flex w-full cursor-pointer items-center gap-[6px] rounded-[4px] px-[8px] py-[5px] text-left text-white/50 hover:bg-white/5 hover:text-white"
                          >
                            {isCollapsed ? (
                              <Folder className="h-[13px] w-[13px] shrink-0" />
                            ) : (
                              <FolderOpen className="h-[13px] w-[13px] shrink-0" />
                            )}
                            <span className="truncate">{folder}</span>
                          </button>
                        ) : null}
                        {!isCollapsed ? (
                          <ul className={folder !== '/' ? 'ml-[12px] border-l border-white/10 pl-[6px]' : ''}>
                            {files.map((file) => {
                              const active = file.path === activeFile.path;
                              return (
                                <li key={file.path}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedPath(file.path);
                                      setMobileFilesOpen(false);
                                    }}
                                    className={`flex w-full cursor-pointer items-center gap-[6px] rounded-[4px] px-[8px] py-[5px] text-left transition-colors ${
                                      active
                                        ? 'bg-white/10 font-semibold text-white'
                                        : 'text-white/55 hover:bg-white/5 hover:text-white'
                                    }`}
                                  >
                                    <FileCode2 className="h-[12px] w-[12px] shrink-0 text-[#9fb6d6]" />
                                    <span className="truncate">{file.name}</span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </aside>

              <button
                type="button"
                aria-label="Resize file explorer"
                onPointerDown={(e) => {
                  dragModeRef.current = 'sidebar';
                  dragStartRef.current = { x: e.clientX, y: e.clientY, w: sidebarWidth, h: terminalHeight };
                }}
                className="group relative hidden w-[4px] shrink-0 cursor-col-resize touch-none outline-none lg:block"
              >
                <span className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/10 transition-colors group-hover:bg-white/40" />
              </button>

              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-[16px] py-[10px] font-mono text-caption-10 tracking-wide text-white/45 uppercase">
                  <span className="truncate text-white/80">{activeFile.path}</span>
                  <span className="hidden text-white/35 sm:inline">{activeFile.language}</span>
                </div>

                <div className="flex min-h-0 flex-1 bg-black/30">
                  <div
                    ref={codeScrollRef}
                    onScroll={syncMinimapThumb}
                    className="scrollbar-thin min-h-0 flex-1 overflow-auto p-[16px] font-mono text-caption-10 leading-[1.65]"
                  >
                    {codeLines.map((line, i) => (
                      <div key={i} className="flex gap-[16px]">
                        <span className="w-[28px] shrink-0 text-right text-white/25 select-none">
                          {i + 1}
                        </span>
                        <span className="min-w-0 whitespace-pre">{renderHighlightedLine(line)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="relative hidden w-[64px] shrink-0 overflow-hidden border-l border-white/10 bg-black/20 sm:block">
                    <button
                      ref={minimapRef}
                      type="button"
                      aria-label="Scroll via minimap"
                      onPointerDown={(e) => {
                        minimapDragRef.current = true;
                        e.currentTarget.setPointerCapture(e.pointerId);
                        scrubCodeFromPointer(e.clientY);
                      }}
                      onPointerMove={(e) => {
                        if (!minimapDragRef.current) return;
                        scrubCodeFromPointer(e.clientY);
                      }}
                      onPointerUp={(e) => {
                        minimapDragRef.current = false;
                        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                          e.currentTarget.releasePointerCapture(e.pointerId);
                        }
                      }}
                      className="relative flex h-full w-full cursor-pointer flex-col items-stretch justify-start touch-none p-[8px] text-left outline-none select-none"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 border-y border-white/25 bg-white/12 transition-[top] duration-75"
                        style={{
                          top: `${minimapThumb.topPct}%`,
                          height: `${minimapThumb.heightPct}%`,
                        }}
                      />
                      <span aria-hidden="true" className="relative z-10 flex flex-col gap-[3px]">
                        {codeLines.slice(0, 72).map((line, i) => {
                          const len = Math.min(100, Math.max(8, Math.round((line.trim().length / 64) * 100)));
                          const isKey = /^\s*(import|export|function|const|class|CREATE)/.test(line);
                          return (
                            <span
                              key={i}
                              className="block h-[2px] rounded-full"
                              style={{
                                width: `${len}%`,
                                marginLeft: `${Math.min(16, line.search(/\S|$/) * 1.5)}px`,
                                backgroundColor: isKey
                                  ? 'rgba(159, 182, 214, 0.58)'
                                  : 'rgba(255, 255, 255, 0.18)',
                              }}
                            />
                          );
                        })}
                      </span>
                    </button>
                  </div>
                </div>

                {terminalOpen ? (
                  <>
                    <button
                      type="button"
                      aria-label="Resize terminal"
                      onPointerDown={(e) => {
                        dragModeRef.current = 'terminal';
                        dragStartRef.current = {
                          x: e.clientX,
                          y: e.clientY,
                          w: sidebarWidth,
                          h: terminalHeight,
                        };
                      }}
                      className="group relative hidden h-[4px] shrink-0 cursor-row-resize touch-none outline-none lg:block"
                    >
                      <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/10 transition-colors group-hover:bg-white/40" />
                    </button>

                    <section
                      aria-label="Terminal"
                      style={{ height: `${terminalHeight}px` }}
                      className="flex min-h-[128px] shrink-0 flex-col border-t border-white/10 bg-[#1a1a22] lg:border-t-0"
                    >
                      <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-[16px] py-[6px] font-mono text-caption-10 tracking-wide text-white/40 uppercase">
                        <span>Terminal</span>
                        <div className="flex items-center gap-[6px]">
                          {['cv', 'stack', 'git', 'help'].map((quick) => (
                            <button
                              key={quick}
                              type="button"
                              onClick={() => runVirtualCommand(quick)}
                              className="cursor-pointer rounded-[2px] border border-white/15 px-[6px] py-[2px] text-[10px] text-white/60 hover:border-white/40 hover:text-white"
                            >
                              {quick}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div
                        ref={terminalScrollRef}
                        className="scrollbar-thin min-h-0 flex-1 overflow-y-auto px-[16px] py-[10px] font-mono text-caption-10 leading-relaxed"
                      >
                        {terminalHistory.map((item) => (
                          <pre
                            key={item.id}
                            className={`mb-[4px] font-mono whitespace-pre-wrap ${
                              item.kind === 'cmd'
                                ? 'text-[#9fb6d6]'
                                : item.kind === 'warn'
                                  ? 'text-[#9285ff]'
                                  : 'text-white/75'
                            }`}
                          >
                            {item.text}
                          </pre>
                        ))}
                        {!selfDestructing ? (
                          <form onSubmit={handleTerminalSubmit} className="mt-[4px] flex items-center gap-[8px]">
                            <span className="shrink-0 text-[#a5b4fc]">{promptPrefix}</span>
                            <label htmlFor="repo-terminal-input" className="sr-only">
                              Virtual terminal command
                            </label>
                            <input
                              id="repo-terminal-input"
                              type="text"
                              value={terminalInput}
                              onChange={(e) => setTerminalInput(e.target.value)}
                              onKeyDown={handleTerminalKeyDown}
                              placeholder={confirmSelfDestruct ? 'y / n' : 'help, ls, cv, stack, git...'}
                              className="flex-1 bg-transparent font-mono text-caption-10 text-white caret-[#9285ff] outline-none placeholder:text-white/25"
                            />
                          </form>
                        ) : null}
                      </div>
                    </section>
                  </>
                ) : null}
              </div>
            </div>

            <div className="flex h-[28px] shrink-0 items-center justify-between gap-[12px] border-t border-white/10 px-[16px] font-mono text-caption-10 tracking-wide text-white/45 uppercase">
              <div className="flex min-w-0 items-center gap-[10px]">
                <span className="flex shrink-0 items-center gap-[5px]">
                  <span className="text-white/30">⎇</span>
                  <span>{snapshot.branch}</span>
                </span>
                <span className="hidden h-[10px] w-px shrink-0 bg-white/10 sm:block" />
                <span className="flex min-w-0 items-center gap-[6px]">
                  <span className="h-[6px] w-[6px] shrink-0 animate-pulse rounded-full bg-[#a5b4fc] motion-reduce:animate-none" />
                  <span className="truncate">{snapshot.updatedLabel[locale]}</span>
                </span>
              </div>

              <button
                type="button"
                aria-label="Show the commit graph in the terminal"
                onClick={() => runVirtualCommand('git')}
                className="flex shrink-0 cursor-pointer items-center gap-[6px] rounded-[4px] px-[6px] py-[2px] leading-none transition-colors hover:bg-white/10 hover:text-white"
              >
                <GitBranch className="h-[12px] w-[12px] text-white/35" aria-hidden="true" />
                <span>{snapshot.commitCount} commits</span>
              </button>
            </div>

            <AnimatePresence>
              {searchOpen ? (
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Search project files"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-0 z-30 flex items-start justify-center bg-black/75 p-[16px] pt-[56px] backdrop-blur-[2px]"
                  onClick={(e) => {
                    if (e.target === e.currentTarget) setSearchOpen(false);
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: -8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-[540px]"
                  >
                    <CheckerFrame innerClassName="bg-[#111116]">
                      <div className="flex items-center gap-[8px] border-b border-white/10 px-[14px] py-[10px]">
                        <Search className="h-[14px] w-[14px] text-white/45" aria-hidden="true" />
                        <input
                          ref={searchInputRef}
                          type="text"
                          value={searchQuery}
                          onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setActiveSearchIdx(0);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'ArrowDown') {
                              e.preventDefault();
                              setActiveSearchIdx((i) => Math.min(filteredFiles.length - 1, i + 1));
                            } else if (e.key === 'ArrowUp') {
                              e.preventDefault();
                              setActiveSearchIdx((i) => Math.max(0, i - 1));
                            } else if (e.key === 'Enter' && filteredFiles[activeSearchIdx]) {
                              e.preventDefault();
                              setSelectedPath(filteredFiles[activeSearchIdx].path);
                              setSearchOpen(false);
                            }
                          }}
                          placeholder="Search project files..."
                          className="flex-1 bg-transparent font-mono text-caption-10 text-white caret-[#9285ff] outline-none placeholder:text-white/35"
                        />
                        <button
                          type="button"
                          onClick={() => setSearchOpen(false)}
                          aria-label="Close file search"
                          className="cursor-pointer rounded-[4px] p-[4px] text-white/50 hover:text-white"
                        >
                          <X className="h-[14px] w-[14px]" />
                        </button>
                      </div>

                      <ul
                        data-lenis-prevent
                        className="scrollbar-thin max-h-[280px] overflow-y-auto p-[6px] font-mono text-caption-10"
                      >
                        {filteredFiles.length === 0 ? (
                          <li className="px-[12px] py-[24px] text-center text-white/45">
                            No matching files in {snapshot.repoName}
                          </li>
                        ) : (
                          filteredFiles.map((file, idx) => (
                            <li key={file.path}>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedPath(file.path);
                                  setSearchOpen(false);
                                }}
                                className={`flex w-full cursor-pointer items-center justify-between gap-[12px] rounded-[4px] px-[12px] py-[8px] text-left transition-colors ${
                                  idx === activeSearchIdx
                                    ? 'bg-white/10 text-white'
                                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                                }`}
                              >
                                <span className="font-semibold text-white">{file.name}</span>
                                <span className="truncate text-[11px] text-white/40">{file.path}</span>
                              </button>
                            </li>
                          ))
                        )}
                      </ul>
                    </CheckerFrame>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </CheckerFrame>
        )}
      </RepoScrollScaleStage>
    </>
  );
}
```

- [ ] **Step 3: Create `src/components/PortfolioSection.tsx`**

```tsx
'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import projectsRaw from '@/content/projects.json';
import type { Locale, Messages } from '@/lib/i18n-types';
import { safeHref } from '@/lib/request-security';
import { AmbientDarkBackdrop } from './AmbientDarkBackdrop';
import { CheckerFrame } from './CheckerFrame';
import { ShowcaseMotionCard, SplitLineReveal } from './ScrollChoreography';

export interface ProjectRecord {
  id: string;
  name: string;
  category: string;
  categoryLabel: Record<Locale, string>;
  stack: string[];
  metric: Record<Locale, string>;
  image: string | null;
  url: string | null;
  github: string | null;
  challenge: Record<Locale, string>;
  result: Record<Locale, string>;
  description: Record<Locale, string>;
}

const PROJECTS = projectsRaw.projects as ProjectRecord[];

const OUTCOME_SLIDES = [
  {
    project: 'SpendSense',
    role: { en: 'Next.js · Firebase · AI Budget Advisor', id: 'Next.js · Firebase · Penasihat Budget AI' },
    metric: '1,200+ MAU · 90+ PageSpeed',
    initials: 'SS',
    quote: {
      en: 'Replaced manual spreadsheet budgeting with real-time Firebase sync (<500ms) and AI budget guidance — scaling cleanly past 1,200 monthly active users.',
      id: 'Menggantikan pelacakan spreadsheet manual dengan sinkronisasi Firebase real-time (<500ms) dan saran budget AI — melayani lebih dari 1.200 pengguna aktif bulanan.',
    },
  },
  {
    project: 'Apotikita',
    role: { en: 'Laravel · MySQL · Pharmacy Operations', id: 'Laravel · MySQL · Operasional Apotek' },
    metric: '65% Load-Time Win · 3.2s → 1.1s',
    initials: 'AP',
    quote: {
      en: 'Targeted query profiling, composite MySQL indexes, and eager loading cut pharmacy dashboard wait times from 3.2 seconds to 1.1 seconds without a risky rewrite.',
      id: 'Profiling query terarah, indeks komposit MySQL, dan eager loading memangkas waktu muat dashboard apotek dari 3,2 detik menjadi 1,1 detik tanpa rewrite berisiko.',
    },
  },
  {
    project: 'Rensa ID',
    role: { en: 'Laravel · Vue (Vuex) · REST API & CMS', id: 'Laravel · Vue (Vuex) · REST API & CMS' },
    metric: '12–15 REST APIs · 100% Uptime',
    initials: 'RN',
    quote: {
      en: 'Delivered an 8-module catalog CMS and 12–15 REST endpoints supporting web and mobile apps alongside a 1,500+ visitors/month landing page at 100% production uptime.',
      id: 'Menghadirkan CMS katalog 8 modul dan 12–15 endpoint REST untuk aplikasi web dan mobile bersama landing page 1.500+ pengunjung/bulan dengan 100% uptime produksi.',
    },
  },
];

const ASCII_RAMP = ' .:-=+*#%@';

function seedHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function AsciiShowcaseOverlay({
  imageSrc,
  seedId,
}: {
  imageSrc: string | null;
  seedId: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cancelled = false;
    let raf = 0;
    const cols = 54;
    const rows = 30;

    const renderLumGrid = (grid: Float32Array) => {
      if (cancelled) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      canvas.width = w;
      canvas.height = h;

      const cellW = w / cols;
      const cellH = h / rows;

      ctx.fillStyle = '#181818';
      ctx.fillRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `500 ${Math.max(8, Math.round(cellH * 0.92))}px ui-monospace, SFMono-Regular, Menlo, monospace`;

      const drawRow = (r: number) => {
        const cy = (r + 0.5) * cellH;
        for (let c = 0; c < cols; c++) {
          const lum = grid[r * cols + c] ?? 0;
          const idx = Math.min(
            ASCII_RAMP.length - 1,
            Math.max(0, Math.round(lum * (ASCII_RAMP.length - 1)))
          );
          const ch = ASCII_RAMP[idx];
          if (!ch || ch === ' ') continue;
          const alpha = 0.14 + Math.pow(lum, 0.85) * 0.78;
          ctx.fillStyle = `rgba(241, 238, 231, ${alpha.toFixed(3)})`;
          ctx.fillText(ch, (c + 0.5) * cellW, cy);
        }
      };

      if (reduced) {
        for (let r = 0; r < rows; r++) drawRow(r);
        return;
      }

      let curRow = 0;
      const step = () => {
        if (cancelled) return;
        for (let k = 0; k < 3 && curRow < rows; k++, curRow++) {
          drawRow(curRow);
        }
        if (curRow < rows) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const buildSyntheticGrid = () => {
      const seed = seedHash(seedId);
      const phaseA = (seed % 100) * 0.0628;
      const phaseB = ((seed >> 4) % 100) * 0.0628;
      const grid = new Float32Array(cols * rows);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = c / cols;
          const ny = r / rows;
          const wave =
            Math.sin(nx * 9 + phaseA) * 0.34 +
            Math.cos(ny * 7 - phaseB) * 0.32 +
            Math.sin((nx + ny) * 11 + phaseA * 0.5) * 0.2;
          const frame = r === 2 || r === rows - 3 || c === 3 || c === cols - 4 ? 0.32 : 0;
          const badge = r > rows - 10 && r < rows - 5 && c > 5 && c < 30 ? 0.25 : 0;
          grid[r * cols + c] = Math.min(1, Math.max(0.06, 0.38 + wave * 0.42 + frame + badge));
        }
      }
      renderLumGrid(grid);
    };

    if (imageSrc) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (cancelled) return;
        try {
          const off = document.createElement('canvas');
          off.width = cols;
          off.height = rows;
          const octx = off.getContext('2d');
          if (!octx) {
            buildSyntheticGrid();
            return;
          }
          octx.drawImage(img, 0, 0, cols, rows);
          const data = octx.getImageData(0, 0, cols, rows).data;
          const grid = new Float32Array(cols * rows);
          for (let i = 0; i < cols * rows; i++) {
            const p = i * 4;
            grid[i] = (0.2126 * (data[p] ?? 0) + 0.7152 * (data[p + 1] ?? 0) + 0.0722 * (data[p + 2] ?? 0)) / 255;
          }
          renderLumGrid(grid);
        } catch {
          buildSyntheticGrid();
        }
      };
      img.onerror = buildSyntheticGrid;
      img.src = imageSrc;
    } else {
      buildSyntheticGrid();
    }

    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
    };
  }, [imageSrc, seedId]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 size-full transition-opacity duration-500 ease-out group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none"
    />
  );
}

function InnerParallaxFrame({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div
      ref={frameRef}
      className="relative mb-[12px] aspect-video w-full overflow-hidden rounded-[4px] border border-white/10 bg-[#181818]"
    >
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className="h-full w-full scale-[1.09] will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function PortfolioSection({
  locale,
  copy,
  showLimit,
  headingAs = 'h2',
}: {
  locale: Locale;
  copy: Messages['showcase'];
  showLimit?: number;
  headingAs?: 'h1' | 'h2';
}) {
  const prefersReduced = useReducedMotion();
  const [category, setCategory] = useState<string>('all');
  const [slide, setSlide] = useState(0);
  const [hoveredProject, setHoveredProject] = useState<ProjectRecord | null>(null);
  const [isDraggingCarousel, setIsDraggingCarousel] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);
  const rubberRef = useRef(0);
  const [rubberOffset, setRubberOffset] = useState(0);
  const dragStateRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startScrollLeft: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    moved: false,
    startSlide: 0,
  });
  const glideRafRef = useRef(0);
  const settleTimerRef = useRef(0);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const springX = useSpring(rawX, { stiffness: 520, damping: 42, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 520, damping: 42, mass: 0.45 });

  const categories = [
    { id: 'all', label: copy.allFilter },
    { id: 'web-app', label: 'Web Apps' },
    { id: 'landing-page', label: 'Landing Pages' },
    { id: 'bot', label: 'Bots' },
    { id: 'game', label: 'Games' },
  ];

  const filtered = category === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === category);
  const visible = showLimit ? filtered.slice(0, showLimit) : filtered;

  function getSlideCenterScrollLeft(track: HTMLDivElement, idx: number): number {
    const nodes = track.querySelectorAll<HTMLElement>('[data-blossom-slide]');
    const node = nodes[idx];
    if (!node) return 0;
    const trackRect = track.getBoundingClientRect();
    const nodeRect = node.getBoundingClientRect();
    const nodeLeftInTrack = nodeRect.left - trackRect.left + track.scrollLeft;
    const raw = nodeLeftInTrack - (track.clientWidth - nodeRect.width) / 2;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    return Math.min(maxScroll, Math.max(0, raw));
  }

  function animateCarouselTo(targetIdx: number) {
    const clamped = Math.max(0, Math.min(OUTCOME_SLIDES.length - 1, targetIdx));
    const track = carouselRef.current;
    setSlide(clamped);
    if (rubberRef.current !== 0) {
      rubberRef.current = 0;
      setRubberOffset(0);
    }
    if (!track) return;

    if (glideRafRef.current) {
      cancelAnimationFrame(glideRafRef.current);
      glideRafRef.current = 0;
    }

    const targetLeft = getSlideCenterScrollLeft(track, clamped);
    if (prefersReduced) {
      track.scrollLeft = targetLeft;
      return;
    }

    const startLeft = track.scrollLeft;
    const distance = targetLeft - startLeft;
    if (Math.abs(distance) < 0.5) {
      track.scrollLeft = targetLeft;
      return;
    }

    const duration = Math.min(520, Math.max(260, 260 + Math.abs(distance) * 0.25));
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      track.scrollLeft = startLeft + distance * eased;
      if (t < 1) glideRafRef.current = requestAnimationFrame(step);
      else glideRafRef.current = 0;
    };
    glideRafRef.current = requestAnimationFrame(step);
  }

  useEffect(() => {
    const track = carouselRef.current;
    if (!track) return;
    let raf = 0;

    const findNearestIndex = () => {
      const nodes = track.querySelectorAll<HTMLElement>('[data-blossom-slide]');
      if (!nodes.length) return 0;
      const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
      let bestIdx = 0;
      let bestDist = Infinity;
      nodes.forEach((node, idx) => {
        const r = node.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - trackCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      return bestIdx;
    };

    const onScroll = () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          const bestIdx = findNearestIndex();
          setSlide((prev) => (prev === bestIdx ? prev : bestIdx));
        });
      }
      if (dragStateRef.current.active || glideRafRef.current) return;
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = window.setTimeout(() => {
        if (!dragStateRef.current.active && !glideRafRef.current) {
          animateCarouselTo(findNearestIndex());
        }
      }, 150);
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
      if (glideRafRef.current) cancelAnimationFrame(glideRafRef.current);
      window.clearTimeout(settleTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced]);

  function updateTooltipCoords(clientX: number, clientY: number, snap = false) {
    const maxX = Math.max(16, window.innerWidth - 312);
    const maxY = Math.max(16, window.innerHeight - 168);
    const tx = Math.min(maxX, clientX + 20);
    const ty = Math.min(maxY, clientY + 20);
    rawX.set(tx);
    rawY.set(ty);
    if (snap) {
      springX.jump(tx);
      springY.jump(ty);
    }
  }

  return (
    <section
      id="showcase"
      className="relative isolate overflow-x-clip bg-[#111116] px-[16px] pt-[180px] pb-[180px] text-white lg:px-[80px] lg:pt-[260px] lg:pb-[260px]"
    >
      <AmbientDarkBackdrop />

      <div className="mx-auto flex max-w-[1440px] flex-col gap-[80px]">
        <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end">
          <div className="flex max-w-[640px] flex-col gap-[16px]">
            <p className="font-mono text-caption-10 text-white/45 uppercase">{copy.eyebrow}</p>
            <SplitLineReveal
              as={headingAs}
              text={copy.heading}
              className="text-headline-10 font-medium text-balance"
            />
            <p className="text-body-20 text-[#d8dae3]">{copy.subcopy}</p>
          </div>

          <div className="flex flex-wrap gap-[6px]" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat.id)}
                  className={`relative cursor-pointer overflow-hidden rounded-[5px] border px-[12px] py-[6px] font-mono text-ui uppercase transition-colors ${
                    active
                      ? 'border-[#f4f4f7] font-semibold text-[#111116]'
                      : 'border-white/20 bg-transparent text-[#d8dae3] hover:border-white/55 hover:text-white'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="portfolio-cat-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#f4f4f7]"
                    />
                  ) : null}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-[24px] gap-y-[40px] lg:grid-cols-2 lg:gap-y-[64px]">
          {visible.map((project, idx) => {
            const liveUrl = safeHref(project.url);
            const repoUrl = safeHref(project.github);
            const targetHref = liveUrl || repoUrl;

            const pointerHandlers = {
              onPointerEnter: (e: React.PointerEvent) => {
                if (e.pointerType !== 'mouse') return;
                updateTooltipCoords(e.clientX, e.clientY, !hoveredProject);
                setHoveredProject(project);
              },
              onPointerMove: (e: React.PointerEvent) => {
                if (e.pointerType !== 'mouse') return;
                updateTooltipCoords(e.clientX, e.clientY);
              },
              onPointerLeave: () => {
                setHoveredProject((cur) => (cur?.id === project.id ? null : cur));
              },
            };

            const cardBody = (
              <>
                <InnerParallaxFrame>
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.name}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  ) : (
                    <div
                      className="relative flex h-full w-full flex-col justify-between bg-[#1a1a22] p-[24px] font-mono transition-colors duration-300 group-hover:bg-[#111116]"
                      style={{
                        backgroundImage: 'radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)',
                        backgroundSize: '14px 14px',
                      }}
                    >
                      <div className="flex items-center justify-between text-ui text-white/45 uppercase">
                        <span>
                          {String(idx + 1).padStart(3, '0')} / {project.categoryLabel[locale]}
                        </span>
                        <span>{project.stack.slice(0, 2).join(' · ')}</span>
                      </div>
                      <div>
                        <p className="text-headline-10 font-medium tracking-tight text-white">
                          {project.name}
                        </p>
                        <p className="mt-[6px] font-mono text-caption-10 text-[#a5b4fc]">
                          {project.metric[locale]}
                        </p>
                      </div>
                    </div>
                  )}
                  <AsciiShowcaseOverlay imageSrc={project.image} seedId={project.id} />
                </InnerParallaxFrame>

                <div className="flex flex-wrap items-baseline justify-between gap-[8px]">
                  <h3 className="font-mono text-caption-20 text-white uppercase">{project.name}</h3>
                  <span className="font-mono text-caption-10 text-white/50 uppercase">
                    {project.metric[locale]}
                  </span>
                </div>
                <p className="mt-[6px] text-body-10 text-[#d8dae3]/75">{project.result[locale]}</p>
                <div className="mt-[10px] flex flex-wrap gap-[14px] font-mono text-ui uppercase">
                  {liveUrl ? (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#9285ff] underline decoration-dashed underline-offset-4 hover:text-white"
                    >
                      Live Demo ↗
                    </a>
                  ) : null}
                  {repoUrl ? (
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white/60 underline decoration-dashed underline-offset-4 hover:text-white"
                    >
                      GitHub ↗
                    </a>
                  ) : null}
                  {!targetHref ? (
                    <span className="text-white/40">
                      {locale === 'id' ? 'Sistem Privat Produksi' : 'Private Production System'}
                    </span>
                  ) : null}
                </div>
              </>
            );

            return (
              <ShowcaseMotionCard key={project.id} index={idx}>
                <article
                  data-showcase-credits={project.id}
                  className="group block"
                  {...pointerHandlers}
                >
                  {cardBody}
                </article>
              </ShowcaseMotionCard>
            );
          })}
        </div>

        {showLimit && filtered.length > showLimit ? (
          <div className="flex justify-center">
            <Link
              href={`/${locale}/portfolio`}
              className="font-mono text-caption-20 text-[#d8dae3] uppercase underline decoration-dashed underline-offset-4 transition-colors hover:text-white"
            >
              {copy.viewAll} ({PROJECTS.length}) →
            </Link>
          </div>
        ) : !showLimit ? (
          <div className="flex justify-center">
            <Link
              href={`/${locale}`}
              className="font-mono text-caption-20 text-[#d8dae3] uppercase underline decoration-dashed underline-offset-4 transition-colors hover:text-white"
            >
              ← {copy.backHome}
            </Link>
          </div>
        ) : null}

        <div
          className="mx-auto w-full max-w-[1120px] pt-[32px]"
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              animateCarouselTo(slide - 1);
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              animateCarouselTo(slide + 1);
            }
          }}
        >
          <p className="mb-[16px] text-center font-mono text-caption-10 text-white/45 uppercase">
            {copy.outcomesTitle}
          </p>

          <div
            ref={carouselRef}
            role="region"
            aria-roledescription="carousel"
            aria-label={copy.outcomesTitle}
            tabIndex={0}
            onDragStart={(e) => e.preventDefault()}
            onPointerDown={(e) => {
              if (e.pointerType !== 'mouse' || e.button !== 0 || !carouselRef.current) return;
              if (glideRafRef.current) {
                cancelAnimationFrame(glideRafRef.current);
                glideRafRef.current = 0;
              }
              window.clearTimeout(settleTimerRef.current);
              e.currentTarget.setPointerCapture(e.pointerId);
              dragStateRef.current = {
                active: true,
                pointerId: e.pointerId,
                startX: e.clientX,
                startScrollLeft: carouselRef.current.scrollLeft,
                lastX: e.clientX,
                lastTime: performance.now(),
                velocity: 0,
                moved: false,
                startSlide: slide,
              };
              setIsDraggingCarousel(true);
            }}
            onPointerMove={(e) => {
              const d = dragStateRef.current;
              const track = carouselRef.current;
              if (!d.active || !track) return;
              const now = performance.now();
              const dt = Math.max(1, now - d.lastTime);
              d.velocity = d.velocity * 0.55 + ((e.clientX - d.lastX) / dt) * 0.45;
              d.lastX = e.clientX;
              d.lastTime = now;
              const dx = e.clientX - d.startX;
              if (Math.abs(dx) > 4) d.moved = true;

              const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
              const rawTarget = d.startScrollLeft - dx;
              if (rawTarget < 0) {
                track.scrollLeft = 0;
                const nextRubber = Math.min(54, Math.sqrt(-rawTarget) * 4.2);
                rubberRef.current = nextRubber;
                setRubberOffset(nextRubber);
              } else if (rawTarget > maxScroll) {
                track.scrollLeft = maxScroll;
                const nextRubber = -Math.min(54, Math.sqrt(rawTarget - maxScroll) * 4.2);
                rubberRef.current = nextRubber;
                setRubberOffset(nextRubber);
              } else {
                track.scrollLeft = rawTarget;
                if (rubberRef.current !== 0) {
                  rubberRef.current = 0;
                  setRubberOffset(0);
                }
              }
            }}
            onPointerUp={(e) => {
              const d = dragStateRef.current;
              const track = carouselRef.current;
              if (!d.active || !track) return;
              d.active = false;
              setIsDraggingCarousel(false);
              if (e.currentTarget.hasPointerCapture(d.pointerId)) {
                e.currentTarget.releasePointerCapture(d.pointerId);
              }
              const totalDx = e.clientX - d.startX;
              const firstSlide = track.querySelector<HTMLElement>('[data-blossom-slide]');
              const cardSpan = firstSlide ? firstSlide.offsetWidth : track.clientWidth * 0.8;
              const projected = track.scrollLeft - d.velocity * 220;
              let targetIdx = d.startSlide;
              let bestDist = Infinity;
              OUTCOME_SLIDES.forEach((_, idx) => {
                const dist = Math.abs(getSlideCenterScrollLeft(track, idx) - projected);
                if (dist < bestDist) {
                  bestDist = dist;
                  targetIdx = idx;
                }
              });
              if (targetIdx === d.startSlide) {
                if (d.velocity < -0.25 || totalDx < -cardSpan * 0.14) {
                  targetIdx = Math.min(OUTCOME_SLIDES.length - 1, d.startSlide + 1);
                } else if (d.velocity > 0.25 || totalDx > cardSpan * 0.14) {
                  targetIdx = Math.max(0, d.startSlide - 1);
                }
              }
              animateCarouselTo(targetIdx);
            }}
            onPointerCancel={(e) => {
              const d = dragStateRef.current;
              if (!d.active) return;
              d.active = false;
              setIsDraggingCarousel(false);
              if (e.currentTarget.hasPointerCapture(d.pointerId)) {
                e.currentTarget.releasePointerCapture(d.pointerId);
              }
              animateCarouselTo(slide);
            }}
            className={`no-scrollbar relative flex touch-pan-y gap-[16px] overflow-x-auto rounded-[8px] py-[8px] outline-none select-none before:w-[4%] before:shrink-0 after:w-[4%] after:shrink-0 focus-visible:outline-1 focus-visible:outline-white/25 lg:gap-[24px] lg:before:w-[9%] lg:after:w-[9%] ${
              isDraggingCarousel ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {OUTCOME_SLIDES.map((item, idx) => (
              <div
                key={item.project}
                data-blossom-slide=""
                aria-hidden={idx !== slide}
                onClick={() => {
                  if (!dragStateRef.current.moved && idx !== slide) animateCarouselTo(idx);
                }}
                style={{
                  transform:
                    rubberOffset !== 0
                      ? `translate3d(${rubberOffset}px, 0, 0) scale(${idx === slide ? 1 : 0.975})`
                      : `scale(${idx === slide ? 1 : 0.975})`,
                  transition: isDraggingCarousel
                    ? 'opacity 240ms ease-out'
                    : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease-out',
                }}
                className={`w-[92%] shrink-0 will-change-transform lg:w-[82%] ${
                  idx === slide ? 'opacity-100' : 'opacity-45 hover:opacity-70'
                }`}
              >
                <CheckerFrame innerClassName="flex min-h-[300px] flex-col justify-between gap-[24px] p-[24px] lg:min-h-[400px] lg:gap-[48px] lg:p-[48px]">
                  <blockquote>
                    <p className="text-body-30 lg:text-headline-10 font-normal text-white">
                      “{item.quote[locale]}”
                    </p>
                  </blockquote>
                  <div className="flex items-center gap-[16px]">
                    <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-caption-20 font-semibold text-[#f4f4f7] ring-1 ring-white/15">
                      {item.initials}
                    </div>
                    <div className="min-w-0 flex-1 font-mono text-caption-10 uppercase">
                      <p className="truncate text-white">
                        {item.project} — {item.metric}
                      </p>
                      <p className="truncate text-[#c4c7d4]/65">{item.role[locale]}</p>
                    </div>
                  </div>
                </CheckerFrame>
              </div>
            ))}
          </div>

          <div className="mt-[36px] flex items-center justify-center gap-[16px] lg:mt-[48px]">
            <button
              type="button"
              aria-label="Previous slide"
              disabled={slide === 0}
              onClick={() => animateCarouselTo(slide - 1)}
              className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center font-mono text-body-20 leading-none text-white/50 transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
            >
              [&lt;]
            </button>
            <p className="min-w-[56px] text-center font-mono text-caption-10 text-[#d8dae3] tabular-nums">
              <span className="text-white">{String(slide + 1).padStart(2, '0')}</span>
              <span className="px-[4px] text-white/30">/</span>
              {String(OUTCOME_SLIDES.length).padStart(2, '0')}
            </p>
            <button
              type="button"
              aria-label="Next slide"
              disabled={slide === OUTCOME_SLIDES.length - 1}
              onClick={() => animateCarouselTo(slide + 1)}
              className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center font-mono text-body-20 leading-none text-white/50 transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
            >
              [&gt;]
            </button>
          </div>
          <p className="sr-only">
            Slide {slide + 1} of {OUTCOME_SLIDES.length}
          </p>
        </div>
      </div>

      <AnimatePresence>
        {hoveredProject ? (
          <motion.div
            key="showcase-credits-tooltip"
            aria-hidden="true"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            style={{ x: springX, y: springY }}
            className="pointer-events-none fixed top-0 left-0 z-50 hidden w-[292px] will-change-transform lg:block"
          >
            <CheckerFrame innerClassName="bg-[#1a1a22]/95 p-[12px] backdrop-blur-sm">
              <div className="flex items-center justify-between gap-[8px] border-b border-white/10 pb-[6px] font-mono text-[10px] text-white/45 uppercase">
                <span>{hoveredProject.categoryLabel[locale]}</span>
                <span className="text-[#9285ff]">{hoveredProject.metric[locale]}</span>
              </div>
              <p className="mt-[8px] font-mono text-caption-10 font-semibold text-white uppercase">
                {hoveredProject.name}
              </p>
              <div className="mt-[6px] flex flex-wrap gap-[4px]">
                {hoveredProject.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[2px] bg-white/10 px-[5px] py-[2px] font-mono text-[10px] text-[#d8dae3] uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="mt-[8px] line-clamp-2 font-mono text-[11px] leading-snug text-white/65">
                {hoveredProject.challenge[locale]}
              </p>
            </CheckerFrame>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
```

- [ ] **Step 4: Create `src/components/ConnectTicketSection.tsx`**

```tsx
'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import type { Locale, Messages } from '@/lib/i18n-types';
import { PROFILE } from '@/content/profile';
import { STUDIO_URL } from '@/lib/request-security';
import { generateResumePDF } from '@/lib/resume-generator';
import { DiscordIcon } from './Icons';
import { OdometerText } from './OdometerText';
import { MotionReveal, SplitLineReveal } from './ScrollChoreography';
import { SplitConnectorButton } from './SplitConnectorButton';

export function ConnectTicketSection({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Messages['connect'];
}) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  const socialGrid = [
    { icon: Github, label: 'GitHub', value: '@juleskuy', href: PROFILE.github },
    { icon: Linkedin, label: 'LinkedIn', value: 'in/juleskuy', href: PROFILE.linkedin },
    { icon: Instagram, label: 'Instagram', value: '@zulfann22', href: PROFILE.instagram },
    { icon: DiscordIcon, label: 'Discord', value: 'juleskuy', href: PROFILE.discord },
  ];

  const resumeParts = (downloading ? '...' : copy.downloadResume).split(' ');
  const resumeLeft = resumeParts[0] || 'Download';
  const resumeRight = resumeParts.slice(1).join(' ') || 'Resume PDF';

  const studioParts = copy.visitStudio.split(' ');
  const studioLeft = studioParts[0] || 'Visit';
  const studioRight = studioParts.slice(1).join(' ') || 'juleprod.cloud';

  return (
    <section
      id="connect"
      className="relative z-10 bg-[#f4f4f7] px-[16px] pt-[96px] pb-[96px] text-[#111116] lg:px-[80px] lg:pt-[140px] lg:pb-[160px]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[48px]">
        <div className="flex flex-col gap-[16px] lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[660px]">
            <p className="mb-[12px] font-mono text-caption-10 text-[#575a6b] uppercase">
              {copy.eyebrow}
            </p>
            <SplitLineReveal
              as="h2"
              text={copy.heading}
              className="text-headline-10 font-medium text-balance text-[#111116]"
            />
          </div>
          <p className="text-body-20 max-w-[440px] text-[#575a6b]">{copy.subcopy}</p>
        </div>

        <MotionReveal>
          <div className="grid text-white lg:grid-cols-2 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            {/* Left Perforated Half: Direct Channels & Social Grid */}
            <div className="ticket-notches ticket-notch-left flex flex-col justify-between gap-[28px] rounded-t-[12px] bg-[#111116] px-[20px] pt-[24px] pb-[28px] lg:rounded-l-[12px] lg:rounded-tr-none lg:p-[40px]">
              <div className="flex flex-wrap items-center justify-between gap-[12px] border-b border-dashed border-white/20 pb-[14px] font-mono text-caption-10 uppercase">
                <span className="text-[#f4f4f7]">{copy.leftHeader}</span>
                <span className="text-[#9285ff]">{copy.leftTag}</span>
              </div>

              <div className="space-y-[16px]">
                <div className="flex flex-wrap items-center justify-between gap-[12px] rounded-[8px] border border-white/12 bg-white/[0.03] p-[16px]">
                  <div className="flex items-center gap-[14px]">
                    <Mail className="h-[18px] w-[18px] shrink-0 text-[#9285ff]" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-ui text-white/45 uppercase">Email</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="font-mono text-body-10 text-white hover:text-[#9285ff]"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleCopyEmail()}
                    className="inline-flex cursor-pointer items-center gap-[6px] rounded-[4px] border border-white/15 px-[10px] py-[6px] font-mono text-ui text-[#d8dae3] uppercase transition-colors hover:border-white/50 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-[13px] w-[13px] text-[#4ade80]" aria-hidden="true" />
                        <span className="text-[#4ade80]">{copy.copiedEmail}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-[13px] w-[13px]" aria-hidden="true" />
                        <span>{copy.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-[14px] rounded-[8px] border border-white/12 bg-white/[0.03] p-[16px] transition-colors hover:border-[#9285ff]/50"
                  >
                    <Phone className="h-[18px] w-[18px] shrink-0 text-[#9285ff]" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-ui text-white/45 uppercase">{copy.whatsappLabel}</p>
                      <p className="font-mono text-caption-20 text-white">{PROFILE.phone}</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-[14px] rounded-[8px] border border-white/12 bg-white/[0.03] p-[16px]">
                    <MapPin className="h-[18px] w-[18px] shrink-0 text-[#9285ff]" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-ui text-white/45 uppercase">{copy.locationLabel}</p>
                      <p className="font-mono text-caption-20 text-white">{PROFILE.location}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-[10px] sm:grid-cols-4">
                  {socialGrid.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex flex-col justify-between gap-[14px] rounded-[8px] border border-white/12 bg-black/30 p-[14px] transition-colors hover:border-white/45"
                    >
                      <div className="flex items-center justify-between">
                        <item.icon className="h-[16px] w-[16px] text-white/75 group-hover:text-[#9285ff]" />
                        <ArrowUpRight className="h-[13px] w-[13px] text-white/30 group-hover:text-white" aria-hidden="true" />
                      </div>
                      <div className="font-mono uppercase">
                        <p className="text-[10px] text-white/45">{item.label}</p>
                        <p className="truncate text-ui text-white">{item.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-[10px] border-t border-dashed border-white/15 pt-[16px] font-mono text-ui text-white/75 uppercase">
                <span className="relative flex h-[8px] w-[8px]" aria-hidden="true">
                  <span className="animate-status-ping absolute inline-flex h-full w-full rounded-full bg-[#4ade80]" />
                  <span className="relative inline-flex h-[8px] w-[8px] rounded-full bg-[#4ade80]" />
                </span>
                <span>
                  {copy.availabilityLabel}: {copy.availabilityValue}
                </span>
              </div>
            </div>

            {/* Right Perforated Half: Resume PDF + Studio Bridge */}
            <div className="ticket-notches ticket-notch-right relative -mt-px flex flex-col justify-between gap-[28px] rounded-b-[12px] bg-[#111116] px-[20px] pt-[28px] pb-[24px] lg:mt-0 lg:-ml-px lg:rounded-r-[12px] lg:rounded-bl-none lg:p-[40px]">
              <span
                aria-hidden="true"
                className="ticket-perforation pointer-events-none absolute inset-x-[24px] top-0 h-px text-white/25 lg:inset-x-auto lg:inset-y-[24px] lg:left-0 lg:h-auto lg:w-px"
              />

              <div className="space-y-[24px]">
                <div className="flex items-center justify-between border-b border-dashed border-white/20 pb-[14px] font-mono text-caption-10 uppercase">
                  <span className="text-[#9285ff]">{copy.rightHeader}</span>
                  <span className="text-white/45">{copy.rightTag}</span>
                </div>

                <div className="space-y-[12px] rounded-[8px] border border-white/12 bg-white/[0.03] p-[18px]">
                  <div className="flex items-center gap-[8px] font-mono text-caption-10 text-[#f4f4f7] uppercase">
                    <FileDown className="h-[15px] w-[15px] text-[#9285ff]" aria-hidden="true" />
                    <h3>{copy.resumeTitle}</h3>
                  </div>
                  <p className="text-body-10 text-[#d8dae3]/80">{copy.resumeBody}</p>
                  <div className="pt-[6px]">
                    <SplitConnectorButton
                      type="button"
                      disabled={downloading}
                      onClick={() => void generateResumePDF(locale, setDownloading)}
                      leftText={resumeLeft}
                      rightText={resumeRight}
                      variant="light"
                      pulseDot
                      fullWidth
                    />
                  </div>
                </div>

                <div className="space-y-[12px] rounded-[8px] border border-dashed border-[#9285ff]/35 bg-[#9285ff]/[0.06] p-[18px]">
                  <h3 className="font-mono text-caption-10 font-semibold text-white uppercase">
                    {copy.studioTitle}
                  </h3>
                  <p className="text-body-10 text-[#d8dae3]/80">{copy.studioBody}</p>
                  <div className="pt-[4px]">
                    <SplitConnectorButton
                      href={STUDIO_URL}
                      external
                      leftText={studioLeft}
                      rightText={studioRight}
                      variant="light"
                      fullWidth
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-dashed border-white/15 pt-[16px] font-mono text-ui text-white/55 uppercase">
                <a
                  href={`/${locale}/portfolio`}
                  className="odometer-trigger inline-flex items-center gap-[6px] text-white underline decoration-dashed underline-offset-4 hover:text-[#9285ff]"
                >
                  <OdometerText
                    text={locale === 'id' ? 'Lihat arsip 12 proyek →' : 'Inspect all 12 projects →'}
                  />
                </a>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Run `pnpm typecheck` and `pnpm lint`**

Run: `pnpm typecheck; if ($LASTEXITCODE -eq 0) { pnpm lint }`
Expected: Zero TypeScript errors, zero ESLint errors.

- [ ] **Step 6: Commit Task 6**

```bash
git add src/components/ExperienceToolkitSection.tsx src/components/RepoExplorerIDE.tsx src/components/PortfolioSection.tsx src/components/ConnectTicketSection.tsx
git commit -m "feat: add experience timeline, IDE shell, 12-project showcase, and contact ticket"
```

---

### Task 7: App Router Pages, Static Redirects, SEO & Final Verification

**Files:**
- Create: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/not-found.tsx`
- Create: `src/app/[locale]/layout.tsx`, `src/app/[locale]/page.tsx`, `src/app/[locale]/portfolio/page.tsx`, `src/app/[locale]/not-found.tsx`
- Create: `src/app/sitemap.ts`, `src/app/robots.ts`
- Test: `src/lib/__tests__/routes-and-assets.test.ts`

**Interfaces:**
- Consumes: All components from Tasks 4–6, `PROFILE`, `getCareerReceiptPhases` from `@/content/profile`, `getDictionary` from `@/content/i18n`, `buildLocaleMetadata` from `@/lib/metadata`, `LOCALES`, `isLocale` from `@/lib/i18n-types`, `SITE_URL`, `STUDIO_URL` from `@/lib/request-security`.
- Produces: Static export bundle under `out/` with `en/index.html`, `id/index.html`, `en/portfolio/index.html`, `id/portfolio/index.html`, `404.html`, `sitemap.xml`, `robots.txt`.

- [ ] **Step 1: Write failing route & asset verification test (`src/lib/__tests__/routes-and-assets.test.ts`)**

```ts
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
    ];
    for (const rel of required) {
      expect(fs.existsSync(path.join(root, rel))).toBe(true);
    }
    const discordToken = fs.readFileSync(path.join(root, 'public/.well-known/discord'), 'utf8');
    expect(discordToken.trim()).toBe('dh=d0421b750641267f0d040a7f336a034ee3a5c6fe');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test`
Expected: FAIL — missing `@/app/sitemap` and `@/app/robots`.

- [ ] **Step 3: Create `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/layout.tsx`, `src/app/page.tsx`, and `src/app/not-found.tsx`**

Create `src/app/sitemap.ts`:
```ts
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
```

Create `src/app/robots.ts`:
```ts
import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/request-security';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/_next/',
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
```

Create `src/app/layout.tsx`:
```tsx
import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { PROFILE } from '@/content/profile';
import { SITE_URL } from '@/lib/request-security';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#111116',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} (${PROFILE.handle}) — ${PROFILE.title.en}`,
    template: `%s | ${PROFILE.name} (${PROFILE.handle})`,
  },
  description: PROFILE.about.en,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-screen bg-bg text-text antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
```

Create `src/app/page.tsx` (static root locale detector redirecting cleanly to `/en` or `/id`):
```tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RootRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    const cookieMatch = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=(en|id)/);
    const browserLang = navigator.language?.toLowerCase().startsWith('id') ? 'id' : 'en';
    const target = cookieMatch ? cookieMatch[1] : browserLang;
    router.replace(`/${target}`);
  }, [router]);

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-[#111116] px-[16px] font-mono text-caption-10 text-white uppercase">
      <meta httpEquiv="refresh" content="0;url=/en" />
      <p>Routing to juleskuy.cloud/en ...</p>
      <div className="mt-[12px] flex gap-[16px] text-[#9285ff]">
        <a href="/en" className="underline">
          English (/en)
        </a>
        <a href="/id" className="underline">
          Indonesia (/id)
        </a>
      </div>
    </main>
  );
}
```

Create `src/app/not-found.tsx`:
```tsx
import { Bios404Screen } from '@/components/Bios404Screen';

export default function GlobalNotFound() {
  return <Bios404Screen locale="en" />;
}
```

- [ ] **Step 4: Create `src/app/[locale]/layout.tsx`, `src/app/[locale]/page.tsx`, `src/app/[locale]/portfolio/page.tsx`, and `src/app/[locale]/not-found.tsx`**

Create `src/app/[locale]/layout.tsx`:
```tsx
import { notFound } from 'next/navigation';
import { isLocale, LOCALES, type Locale } from '@/lib/i18n-types';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  const loc: Locale = locale;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-dark-bg focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-dark-text"
      >
        {loc === 'id' ? 'Lewati ke konten utama' : 'Skip to main content'}
      </a>
      {children}
    </>
  );
}
```

Create `src/app/[locale]/page.tsx`:
```tsx
import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/lib/i18n-types';
import { getDictionary } from '@/content/i18n';
import { getCareerReceiptPhases, PROFILE } from '@/content/profile';
import { buildLocaleMetadata } from '@/lib/metadata';
import { SITE_URL, STUDIO_URL } from '@/lib/request-security';
import { PageMinimapHud } from '@/components/PageMinimapHud';
import { SeamTransition } from '@/components/SeamTransition';
import { HeroDiveTrack, ImpactScrollLedger, SplitLineReveal } from '@/components/ScrollChoreography';
import { FloatingNavDock } from '@/components/FloatingNavDock';
import { HeroResumeAction } from '@/components/HeroResumeAction';
import { ProfileReadmeModal } from '@/components/ProfileReadmeModal';
import { ExperienceToolkitSection } from '@/components/ExperienceToolkitSection';
import { RepoExplorerIDE } from '@/components/RepoExplorerIDE';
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
    title:
      locale === 'id'
        ? `${PROFILE.name} (${PROFILE.handle}) — Full-Stack & Front-End Web Developer`
        : `${PROFILE.name} (${PROFILE.handle}) — Full-Stack & Front-End Web Developer`,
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
  const ledgerRows = getCareerReceiptPhases(locale);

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
        <HeroDiveTrack
          locale={locale}
          leftColumn={
            <div className="my-auto">
              <p className="mb-[20px] font-mono text-caption-20 text-[#111116] uppercase">
                {m.hero.eyebrow}
              </p>
              <SplitLineReveal
                as="h1"
                text={m.hero.headline}
                className="text-headline-20 mb-[24px] font-medium text-balance whitespace-pre-line text-[#111116]"
              />
              <p className="text-body-20 max-w-[480px] text-[#575a6b]">{m.hero.subcopy}</p>
              <HeroResumeAction locale={locale} copy={m.hero} />
            </div>
          }
          scrollCue={
            <a
              href="#impact"
              className="group inline-flex items-center gap-[10px] py-[12px] font-mono text-caption-10 whitespace-nowrap text-[#575a6b] uppercase"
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
              <span className="transition-colors group-hover:text-[#111116]">{m.hero.scrollHint}</span>
            </a>
          }
        />

        <ImpactScrollLedger
          eyebrow={m.impact.eyebrow}
          heading={m.impact.heading}
          subcopy={m.impact.subcopy}
          odometerLabel={m.impact.odometerLabel}
          receiptTitle={m.impact.receiptTitle}
          receiptFooterLeft={m.impact.receiptFooterLeft}
          receiptFooterRight={m.impact.receiptFooterRight}
          ledgerRows={ledgerRows}
        />

        <div className="pointer-events-none relative z-20 -mt-px -mb-[140px] lg:-mb-[220px]">
          <SeamTransition from="light" to="transparent" />
        </div>

        <ExperienceToolkitSection locale={locale} copy={m.experience} />

        <div className="pointer-events-none relative z-20 -mt-[140px] -mb-px lg:-mt-[220px]">
          <SeamTransition from="transparent" to="light" />
        </div>

        <RepoExplorerIDE locale={locale} copy={m.repo} />

        <div className="pointer-events-none relative z-20 -mt-px -mb-[140px] lg:-mb-[220px]">
          <SeamTransition from="light" to="transparent" />
        </div>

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

Create `src/app/[locale]/portfolio/page.tsx`:
```tsx
import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/lib/i18n-types';
import { getDictionary } from '@/content/i18n';
import { buildLocaleMetadata } from '@/lib/metadata';
import { PageMinimapHud } from '@/components/PageMinimapHud';
import { FloatingNavDock } from '@/components/FloatingNavDock';
import { PortfolioSection } from '@/components/PortfolioSection';
import { ProfileReadmeModal } from '@/components/ProfileReadmeModal';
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
    path: '/portfolio',
    title: locale === 'id' ? 'Arsip Portofolio (12 Proyek)' : 'Portfolio Archive (12 Projects)',
    description:
      locale === 'id'
        ? 'Seluruh 12 proyek aplikasi web, landing page, CMS, bot AI, dan aplikasi browser oleh Zulfan Nurrahman (juleskuy).'
        : 'All 12 shipped web applications, landing pages, CMS platforms, AI bots, and browser projects by Zulfan Nurrahman (juleskuy).',
  });
}

export default async function PortfolioArchivePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const m = getDictionary(locale);

  return (
    <div className="min-h-svh bg-[#111116] text-white">
      <FloatingNavDock locale={locale} labels={m.nav} statusTicker={m.brand.statusTicker} />
      <main id="main-content">
        <PortfolioSection locale={locale} copy={m.showcase} headingAs="h1" />
      </main>
      <PageMinimapHud />
      <ProfileReadmeModal
        locale={locale}
        triggerLabel={m.readmeModal.trigger}
        title={m.readmeModal.title}
        subtitle={m.readmeModal.subtitle}
      />
      <EditorialFooter locale={locale} copy={m.footer} />
    </div>
  );
}
```

Create `src/app/[locale]/not-found.tsx`:
```tsx
import { Bios404Screen } from '@/components/Bios404Screen';

export default function LocaleNotFound() {
  return <Bios404Screen locale="en" />;
}
```

- [ ] **Step 5: Run full verification suite (`pnpm test`, `pnpm typecheck`, `pnpm lint`, `pnpm build`)**

Run:
```powershell
pnpm test; if ($LASTEXITCODE -eq 0) { pnpm typecheck }; if ($LASTEXITCODE -eq 0) { pnpm lint }; if ($LASTEXITCODE -eq 0) { pnpm build }
```
Expected:
- `pnpm test` passes all unit tests across `portfolio-contracts.test.ts`, `resume-generator.test.ts`, and `routes-and-assets.test.ts`.
- `pnpm typecheck` exits 0.
- `pnpm lint` exits 0.
- `pnpm build` completes static export emitting `out/index.html`, `out/en/index.html`, `out/id/index.html`, `out/en/portfolio/index.html`, `out/id/portfolio/index.html`, `out/404.html`, `out/sitemap.xml`, `out/robots.txt`.

- [ ] **Step 6: Verify generated static `out/` structure and live browser smoke test**

Run quick file existence check on `out/`:
```powershell
Get-ChildItem -Path 'out' -Depth 2 | Select-Object FullName
```
Start static preview server (`npx serve out -p 4173`) and verify desktop + mobile screenshots, contrast, WebGL2 canvas rendering, language switch (`/en` -> `/id`), `Ctrl+K` / `cv` shell, and PDF resume trigger with zero console errors.

- [ ] **Step 7: Commit Task 7**

```bash
git add src/app src/lib/__tests__/routes-and-assets.test.ts
git commit -m "feat: wire static localized routes, portfolio archive, SEO, and build verification"
```

---

## Plan Self-Review

1. **Spec coverage**:
   - Static export (`output: 'export'`, `images: { unoptimized: true }`, `force-static` sitemap/robots, root redirect, `_headers`, `_redirects`, `.well-known/discord`): Covered in Tasks 1 & 7.
   - 1:1 Cold Avant-Garde palette, Geist fonts, `CheckerFrame`, `SplitConnectorButton`, `OdometerText`, `SeamTransition`, `TypographyVortexCanvas`, `AmbientDarkBackdrop` (`logo3d`), `PageMinimapHud`, `SmoothScrollProvider`, `AsciiRouteCurtain`, `Bios404Screen`: Covered in Tasks 1, 4, 5.
   - Merged profile + 5 experiences + 2 education entries + 4 toolkit layers + `info@juleprod.cloud` + `juleskuy.cloud` + `juleprod.cloud` bridge + 12 projects: Covered in Tasks 2 & 6.
   - Pure-vector `jsPDF` resume export replacing `html2canvas`: Covered in Task 3.
2. **Placeholder scan**: Zero `TBD`/`TODO`, zero `similar to Task N`, complete code in every step.
3. **Type consistency**: `Locale`, `Messages`, `PROFILE`, `EXPERIENCES`, `EDUCATION`, `TOOLKIT_LAYERS`, `getCareerReceiptPhases`, `REPO_SNAPSHOTS`, `buildResumeSections`, `generateResumePDF`, `openProfileReadme`, `safeHref`, `SITE_URL`, `STUDIO_URL` match identically across all tasks.
