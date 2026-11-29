# Juleskuy Personal Portfolio Revamp — Design Specification

- **Date**: 2026-11-29
- **Target Workspace**: `c:\Users\zulfa\Documents\2026-project\juleskuy`
- **Source Portfolio**: `d:\backup v1\Documents\2026-project\Portfolio\portfolio-next`
- **Design Reference**: `c:\Users\zulfa\Documents\2026-project\juleprod`
- **Primary Domain**: `https://juleskuy.cloud` (sibling studio: `https://juleprod.cloud`)

---

## 1. Overview & Objectives

Revamp Zulfan Nurrahman's personal developer portfolio (`portfolio-next`) into a fresh project at `c:\Users\zulfa\Documents\2026-project\juleskuy` that mirrors JuleProd's **Cold Avant-Garde** visual identity, motion choreography, and interactive craft 1:1 while keeping a personal portfolio focus:

- **Static-Export First**: Zero runtime server, zero Cloudflare D1/API database dependency (`output: 'export'`), deployable directly to Cloudflare Pages or Netlify.
- **Bilingual EN & ID**: Pre-rendered static routes under `/en` and `/id` with full translation parity.
- **Synchronized Content**: Merges Zulfan's personal CV history (`portfolio-next`: 5 work experiences, 2 education credentials, profile photo, social links, stats) with the updated 12-project portfolio catalog from `juleprod`.
- **Ecosystem Twin**: Shares JuleProd's exact Cold Avant-Garde palette, typography, checkered frames, ASCII terrain seams, WebGL2 typography vortex, 3D ASCII sculpt backdrop, IDE explorer, live DOM minimap, and BIOS 404 easter egg, while cross-linking hiring/project-quoting inquiries to `https://juleprod.cloud`.

---

## 2. Architecture & Static Bilingual Routing

### 2.1 Why Typed Static Dictionaries (Option A)

Because `output: 'export'` emits static HTML/JS/CSS into `out/`, Next.js `middleware.ts` does not execute at request time. Instead of coupling static export to runtime `next-intl` request headers:

- Locale dictionaries live in `src/content/i18n/en.ts` and `src/content/i18n/id.ts`, constrained by a shared TypeScript `Messages` interface so missing keys fail `tsc --noEmit` immediately.
- Dynamic locale routes live under `src/app/[locale]/` with `generateStaticParams()` returning `[{ locale: 'en' }, { locale: 'id' }]`.
- `src/app/page.tsx` renders a static root redirect screen (`<meta http-equiv="refresh" content="0;url=/en" />` plus client-side `NEXT_LOCALE` cookie / `navigator.language` check routing Indonesian browsers to `/id` and others to `/en`).
- `public/_redirects` provides instant edge redirects on Cloudflare Pages / Netlify (`/` -> `/en` fallback when static HTML hasn't executed JS yet, plus clean 404 fallback).

### 2.2 Route Map

| Route | Output File | Purpose |
| --- | --- | --- |
| `/` | `out/index.html` | Client/meta locale detector redirecting to `/en` or `/id` |
| `/en`, `/id` | `out/en/index.html`, `out/id/index.html` | Full 7-band personal portfolio home (Hero, Impact, Experience + Toolkit, Repo IDE, 6 Featured Projects, Connect + CV Ticket, Vortex Footer) |
| `/en/portfolio`, `/id/portfolio` | `out/en/portfolio/index.html`, `out/id/portfolio/index.html` | Full 12-project interactive archive with category filter and outcomes carousel |
| `/404` | `out/404.html` | `Bios404Screen` (`JULEBIOS v2.0` interactive POST / Setup / Boot Menu) |
| `/sitemap.xml` | `out/sitemap.xml` | `export const dynamic = 'force-static'` listing `/en`, `/id`, `/en/portfolio`, `/id/portfolio` with `hreflang` alternates |
| `/robots.txt` | `out/robots.txt` | `export const dynamic = 'force-static'` pointing to `https://juleskuy.cloud/sitemap.xml` |

---

## 3. Visual System & Motion Primitives

### 3.1 Cold Avant-Garde Design Tokens (`src/app/globals.css`)

- **Light Surfaces (Frost Paper)**: `--color-off-white: #f4f4f7`, `--color-surface: #ffffff`, `--color-surface-subtle: #e7e8ee`, `--color-dark-grey: #575a6b`, `--color-ghost-grey: #d8dae3`, `--color-accent: #4e3bc9` (Indigo)
- **Dark Surfaces (Obsidian)**: `--color-obsidian: #111116`, `--color-black-deep: #000000`, `--color-dark-surface: #1a1a22`, `--color-dark-elevated: #24242f`, `--color-signal: #9285ff` (Electric Iris)
- **Typography**: `GeistSans` (`--font-geist-sans`) & `GeistMono` (`--font-geist-mono`) loaded via `geist/font/*`, plus JuleProd's fluid clamp utilities (`--text-display-10` through `--text-ui`).
- **Accessibility**: `prefers-reduced-motion: reduce` disables Lenis smooth wheel, freezes WebGL/ASCII animations onto clean static resting frames, and skips `AsciiRouteCurtain`. Visible `#9285ff` focus outlines on interactive controls.

### 3.2 Core Visual & Motion Components

Ported and tailored from `juleprod`:
- `CheckerFrame`: 4×4px checkered bezel wrapping `FloatingNavDock`, `RepoExplorerIDE`, Toolkit Matrix, Modals, and Carousel slides.
- `SplitConnectorButton` & `OdometerText`: Hourglass-bridged notched buttons with per-character scramble roll on hover.
- `SeamTransition`: Scroll-quantized ASCII terrain canvas seams separating alternating `#f4f4f7` and `#111116` bands.
- `TypographyVortexCanvas`: WebGL2 instanced orbital glyph canvas (`ZULFAN NURRAHMAN · JULESKUY · `), supporting cursor dissolution brush, click-and-hold radial tension + shockwave release, Hero circular portal punch-through, and Footer 472px cream eye resurface.
- `AmbientDarkBackdrop`: Sticky dark code-wall + interactive 3D raymarched ASCII `J` centerpiece (`logo3d`) + click shockwave.
- `SmoothScrollProvider` + `AsciiRouteCurtain`: Global Lenis inertia + Framer Motion `MotionConfig reducedMotion="user"` + cross-route ASCII glyph dissolve curtain (e.g. `/en` <-> `/id`, `/` <-> `/portfolio`).
- `PageMinimapHud`: Top-right live DOM wireframe scanner (auto-hides during `#the-repo` full-bleed lock).
- `Bios404Screen` + `bios-audio.ts`: Royal-blue CRT POST screen (`JULEBIOS v2.0`) with 800Hz Web Audio square-wave beep, `F1: Setup`, `ESC: Boot Menu`, and `rm -rf /` terminal crash easter egg.

---

## 4. Synchronized Data & Content Model

### 4.1 Personal Profile & Career Data (`src/content/profile.ts`)

Combines verified details from `portfolio-next/src/data/portfolio.ts` and `juleprod`:
- **Identity**: `Zulfan Nurrahman` (`juleskuy` / `Jule`), `Full-Stack & Front-End Web Developer`, Bandung, West Java, Indonesia (`6.9175° S · 107.6191° E`).
- **Contacts & Socials**:
  - Email: `zulfann2299@gmail.com`
  - WhatsApp / Phone: `+62 812 2217 9661` (`https://wa.me/6281222179661`)
  - Website: `https://juleskuy.cloud`
  - Studio: `https://juleprod.cloud`
  - GitHub: `https://github.com/juleskuy`
  - LinkedIn: `https://www.linkedin.com/in/juleskuy`
  - Instagram: `https://www.instagram.com/zulfann22/`
  - Discord: `https://discord.com/users/344847173386502149`
- **Stats**: `35+` total projects built, `12+` production systems shipped since 2020, `8+` clients served, `< 4h WIB` reply SLA.
- **Work Experience (5 bilingual entries)**:
  1. `Backend & Web CMS Developer (Freelance)` — Rensa ID, Bandung (`Jan 2026 – Present`)
  2. `Front-End Web Developer (Freelance)` — Pancaran Kasih Abadi, Bekasi (`Jul 2025 – Sep 2025`)
  3. `Full Stack Web Developer (Freelance)` — Rensa ID, Bandung (`Apr 2025 – Sep 2025`)
  4. `Social Media Specialist` — Jaeda, Bandung (`Apr 2024 – Aug 2024`)
  5. `Front-End Web Developer` — PLN Kota Bandung, Bandung (`Aug 2020 – Nov 2020`)
- **Education (2 bilingual entries)**:
  1. `Bachelor of Computer Science (S.Kom.)` — Universitas Komputer Indonesia (UNIKOM), Bandung (`2019 – 2023`)
  2. `Software Engineering (RPL)` — SMKN 4 Bandung, Bandung (`2014 – 2017`)
- **Technical Toolkit (4 layers)**:
  1. `Frontend`: Next.js 16, React 19, TypeScript, JavaScript (ES6+), Vue / Vuex, Tailwind CSS 4, Bootstrap, HTML5/CSS3
  2. `Backend & API`: Cloudflare Workers, Node.js, Laravel, PHP (MVC), REST API, OpenAPI 3.1
  3. `Data & Cloud`: Cloudflare D1, MySQL, MariaDB, PostgreSQL, Firebase, Drizzle ORM
  4. `AI & Workflow`: Gemini AI, OpenAI, Claude, Git / GitHub, CI/CD, Agile / Scrum, NPM / pnpm

### 4.2 Shipped Projects Catalog (`src/content/projects.json`)

Synchronized all 12 projects from `juleprod/src/content/projects.json` with bilingual `categoryLabel`, `metric`, `challenge`, `result`, `description`, `stack`, `url`, `github`, and local preview images (`/images/projects/spendsense.webp`, `/images/projects/rensa-id.webp`, plus typographic blueprint placeholders with `AsciiShowcaseOverlay` for the rest).

### 4.3 Interactive Blueprint Snapshots (`src/content/repo-snapshots.ts`)

Two switchable snapshots tailored to Zulfan's portfolio:
1. `portfolio-dossier` (`juleskuy-dossier`, `main`): `README.md`, `profile.config.ts`, `experience.json`, `skills.ts`, `resume-pdf.ts`.
2. `production-blueprints` (`production-stack`, `edge`): Next.js 16 Edge + Laravel/Vue CMS architectural snippets.

Interactive terminal supports `help`, `ls`, `cd`, `tree`, `cat`, `open`, `grep`, `cv` (triggers PDF resume download), `stack`, `projects`, `socials`, `juleprod`, `whoami`, `history`, `pwd`, `echo`, `clear`, and `rm -rf /` (`Bios404Screen` crash mode).

---

## 5. Page & Section Choreography

### 5.1 Floating Chrome
- **`FloatingNavDock`**: Centered checkered pill with `BrandMark`, section anchors (`Experience`, `IDE`, `Work`, `Connect`), `12 Projects` link (`/${locale}/portfolio`), external `JuleProd ↗` link (`https://juleprod.cloud`), `EN→ID` / `ID→EN` switch (persisting `NEXT_LOCALE` cookie), and marquee availability ticker.
- **`PageMinimapHud`**: Top-right live DOM wireframe scanner.
- **`ProfileReadmeModal`**: Bottom-right notched `Learn more +` trigger opening a 3-tab dossier modal (`001 / WHO IS JULE`, `002 / EXPERIENCE & EDUCATION`, `003 / TOOLKIT & STUDIO`) with `/images/profile.png` and direct `Download CV` + `juleprod.cloud` actions.

### 5.2 Home Page (`/[locale]`) — 7 Alternating Bands
1. **Band 1 — Hero (`HeroDiveTrack`, Frost Paper `#f4f4f7`)**:
   - Left column: Availability eyebrow, `SplitLineReveal` H1 (`Zulfan Nurrahman — Full-Stack Web Engineer.`), concise personal manifesto, primary `SplitConnectorButton` (`Download CV` / `Unduh CV` triggering vector PDF generation), secondary `Quick Bio` button opening the README modal, and compact social icon row (GitHub, LinkedIn, Instagram, Discord, Email).
   - Right column: WebGL2 `TypographyVortexCanvas` dissolving into Band 2 on scroll.
2. **Band 2 — Measured Outcomes & Career Receipt (`ImpactScrollLedger`, Frost Paper `#f4f4f7`)**:
   - Left: Giant rolling digit odometer (`~65%`) highlighting real production speed gains (`Apotikita 3.2s -> 1.1s`) plus summary telemetry (`35+ PROJECTS · 12+ SYSTEMS · 8+ CLIENTS · SINCE 2020`).
   - Right: Thermal line-printer receipt scanning Zulfan's 2014–2026 milestones across education, PLN, Jaeda, Rensa ID, Pancaran Kasih Abadi, and JuleProd.
3. **Band 3 — Experience, Education & Toolkit (`#experience`, Obsidian `#111116`)**:
   - `AmbientDarkBackdrop` with interactive 3D ASCII `J` sculpt on the right.
   - Left diagonal staircase timeline presenting all 5 work experiences and 2 education credentials with period badges and bulleted deliverables.
   - Bottom full-width `CheckerFrame` 4-column Technical Toolkit Matrix.
4. **Band 4 — Interactive Career & Architecture IDE (`#the-repo`, Frost Paper `#f4f4f7`)**:
   - `RepoScrollScaleStage` edge-to-edge expansion housing `RepoExplorerIDE` (`Ctrl+K`, `Ctrl+J`, commit graph).
5. **Band 5 — Shipped Work & Outcomes Carousel (`#showcase`, Obsidian `#111116`)**:
   - Category-filtered 16:9 showcase grid (6 featured items on home + `View all 12 projects →` linking to `/${locale}/portfolio`), `AsciiShowcaseOverlay`, `InnerParallaxFrame`, floating `CheckerFrame` cursor credits tooltip, and draggable `Outcomes` momentum carousel.
6. **Band 6 — Connect, Resume Ticket & JuleProd Bridge (`#connect`, Frost Paper `#f4f4f7`)**:
   - Perforated 2-part architectural ticket on Obsidian card:
     - Left half: Direct contact channels (`Email` with one-click copy + feedback, `WhatsApp`, Bandung location, live green `Available for Full-Stack Roles & Freelance` status) + 4 social cards (`GitHub`, `LinkedIn`, `Instagram`, `Discord`).
     - Right half: **Resume PDF Dossier** (`Download Resume PDF` button with loading state) + **JuleProd Studio Bridge** card pointing clients who want full project scoping, transparent IDR packages, or retainers directly to `https://juleprod.cloud`.
7. **Band 7 & Footer — Resurface Vortex & Editorial Footer**:
   - `FooterResurfaceStage`: Sticky 472px circular Frost Paper eye inside Obsidian typography vortex with `Start on JuleProd` / `Download CV` CTA.
   - `EditorialFooter`: Clean Frost Paper footer (`BrandMark` + `juleskuy`, Navigation anchors, Direct channels, `JuleProd Studio`, Bandung copyright & reply SLA — omitting JuleProd's backend newsletter form).

---

## 6. Pure-Vector Resume PDF Generator (`src/lib/resume-generator.ts`)

Replaces `portfolio-next`'s blurry `html2canvas` screenshot approach with native `jsPDF` vector drawing:
- Selectable, ATS-readable text (zero `html2canvas` dependency).
- Clean single/multi-page A4 layout aligned with Cold Avant-Garde monochrome hierarchy + `#4e3bc9` Indigo section accents.
- Includes header (name, title, email, phone, Bandung, `juleskuy.cloud`, `github.com/juleskuy`, `linkedin.com/in/juleskuy`), summary, 5 work experiences with deliverables, 4-group technical toolkit, 2 education items, and key production metrics.
- Supports localized section labels (`en` / `id`) matching the active page locale and exposes pure helper formatting functions testable under Vitest.

---

## 7. Static Assets, Security & Verification

### 7.1 Public Assets & Hosting Files
- Favicons & manifest adapted for `juleskuy` (`favicon.ico`, `favicon.svg`, `favicon-96x96.png`, `apple-touch-icon.png`, `web-app-manifest-192x192.png`, `web-app-manifest-512x512.png`, `site.webmanifest`).
- Profile & showcase images: `public/images/profile.png`, `public/images/profile-casual.webp`, `public/images/projects/rensa-id.webp`, `public/images/projects/spendsense.webp` (plus fallback `profile-img-1x1.png` if needed).
- Preserve `public/.well-known/discord` (`dh=d0421b750641267f0d040a7f336a034ee3a5c6fe`).
- Static hosting headers & redirects: `public/_headers` (security headers + immutable static caching) and `public/_redirects`.

### 7.2 Verification Gate
- **Vitest (`pnpm test`)**: Tests covering i18n dictionary key parity (`en` vs `id`), 12-project catalog schema & `safeHref` sanitization, profile/experience completeness, and pure resume PDF builder helpers.
- **Typecheck & Lint (`pnpm typecheck && pnpm lint`)**: Zero TypeScript or ESLint errors.
- **Static Build (`pnpm build`)**: Succeeds cleanly with `output: 'export'` generating `out/en/index.html`, `out/id/index.html`, `out/en/portfolio/index.html`, `out/id/portfolio/index.html`, `out/404.html`, `out/sitemap.xml`, and `out/robots.txt`.
- **Browser Visual Check**: Inspect rendered desktop/mobile pages in `out/` or local static server for layout, contrast, ASCII canvas rendering, CV download, and EN/ID switching.
