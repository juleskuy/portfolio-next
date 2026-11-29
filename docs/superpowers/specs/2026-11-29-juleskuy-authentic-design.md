# Design Spec — `juleskuy` Authentic Personal Portfolio (Simplified M17)

**Date:** 2026-11-29  
**Target Directory:** `c:\Users\zulfa\Documents\2026-project\juleskuy`  
**Primary Domain:** `https://juleskuy.cloud`  
**Studio Bridge:** `https://juleprod.cloud`  
**Contact Email:** `info@juleprod.cloud`  
**Reference Sources (Read-Only):**
- Authentic personal portfolio flow: `d:\backup v1\Documents\2026-project\Portfolio\portfolio-next`
- M17 visual system & selected UI primitives: `c:\Users\zulfa\Documents\2026-project\juleprod`

---

## 1. Purpose & Design Shift

Earlier work in `juleskuy` mirrored `juleprod.cloud` section-for-section (sticky WebGL2 typography vortex hero, 180svh career ledger, interactive IDE shell, agency outcomes carousel, and 180svh sticky WebGL footer), which diluted personal identity and felt over-engineered for an individual engineer portfolio.

This redesign restores the **simple, personal, scannable flow of the original `juleskuy.cloud`** (centered portrait Hero -> About + Stats -> Work Experience & Education -> Technical Toolkit -> Projects Grid -> Contact & Footer) while retaining the **clean M17 visual craft and select components from JuleProd** (`FloatingNavDock`, `CheckerFrame`, `SeamTransition`, `SplitConnectorButton`, `OdometerText`, `AmbientDarkBackdrop` `3D ASCII J`, `ConnectTicketSection`, `ProfileReadmeModal`, `AsciiRouteCurtain`, `PageMinimapHud`, `Bios404Screen`) and explicitly **removing the IDE shell and WebGL vortex sticky tracks**.

---

## 2. Explicit Scope Decisions

### Retained from JuleProd / Current Build
- Palette (`#f4f4f7`, `#111116`, `#000000`, `#575a6b`, `#d8dae3`, `#c4c7d4`, `#9285ff`, `#4e3bc9`), `Geist Sans` & `Geist Mono` (`next/font/google`).
- Static export (`output: 'export'`, `images: { unoptimized: true }`), bilingual `EN` / `ID` routes (`/`, `/en`, `/id`, `/en/portfolio`, `/id/portfolio`, `404`), sitemap, robots, `_headers`, `_redirects`, and `.well-known/discord`.
- Shared UI & utility modules:
  - `FloatingNavDock` (updated anchors & without `repoBleed` state)
  - `CheckerFrame`, `SeamTransition`, `SplitConnectorButton`, `OdometerText`
  - `AmbientDarkBackdrop` (`centerPiece="logo3d"` — 3D ASCII `J` in Experience/Toolkit section)
  - `ConnectTicketSection` (`info@juleprod.cloud`, copy email, socials, availability, vector PDF download, `juleprod.cloud` link)
  - `ProfileReadmeModal` (tabbed quick bio modal with focus trap)
  - `AsciiRouteCurtain`, `PageMinimapHud`, `SmoothScrollProvider`, `Bios404Screen` + `bios-audio.ts`, `resume-generator.ts`, `metadata.ts`, `request-security.ts`.

### Removed Completely
- `src/components/RepoExplorerIDE.tsx` (`IDE shell` excluded completely)
- `src/content/repo-snapshots.ts`
- `src/lib/__tests__/shell-path-complete.test.ts`
- `src/components/TypographyVortexCanvas.tsx` (WebGL2 vortex overlay)
- `HeroDiveTrack`, `ImpactScrollLedger`, and `FooterResurfaceStage` in `src/components/ScrollChoreography.tsx`
- Outcome Carousel (`OUTCOME_SLIDES` and horizontal drag/button slider) inside `src/components/PortfolioSection.tsx`
- Dead `jule:repo-bleed` custom events and `Messages['repo']` / `Messages['impact']` dictionary keys.

---

## 3. Page Architecture & Visual Rhythm (`/[locale]`)

The homepage uses three clean tonal bands with concise vertical pacing:

### Band 1 — Light `#f4f4f7`
1. **Centered Personal Hero (`src/components/HeroSection.tsx`, `#hero`)**
   - Full-first-fold centered layout (`min-h-[88svh] pt-[108px] pb-[56px]`, no sticky container).
   - **Portrait (`public/images/profile.png`):** Displayed directly in the hero center inside a subtle `CheckerFrame` avatar mount (`128x128` to `152x152`, crisp border, online status pill).
   - **Identity & Pitch:** Handle/location eyebrow (`@juleskuy · Bandung, Indonesia`), prominent name headline (`Zulfan Nurrahman`), role line (`Full-Stack & Front-End Web Developer`), and concise 1–2 sentence bio.
   - **Social Icon Row:** 5 crisp buttons for GitHub (`@juleskuy`), LinkedIn (`in/juleskuy`), Instagram (`@zulfann22`), Discord (`juleskuy`), and Email (`info@juleprod.cloud`).
   - **Primary CTA Row (`HeroResumeAction`):** `SplitConnectorButton` (`Download CV` -> `generateResumePDF`), secondary `Quick bio` trigger (`openProfileReadme()`), and direct subtle link `juleprod.cloud ↗`.
   - **Scroll Cue:** Concentric dotted scroll ring pointing to `#about`.

2. **About Me & Career Stats (`src/components/AboutSection.tsx`, `#about`)**
   - Concise centered editorial block (`max-w-[960px]`) directly honoring `portfolio-next/src/components/About.tsx`.
   - Contains localized heading (`About Me` / `Tentang Saya`), `PROFILE.about[locale]`, credential pill (`S.Kom., UNIKOM · Bandung · Since 2020`), and a **3-card M17 statistics strip** (`ABOUT_STATS`):
     - `4+` Years Experience / Tahun Pengalaman
     - `12+` Projects Shipped / Proyek Dirilis
     - `15+` Core Technologies / Teknologi Inti

- **Divider:** `<SeamTransition from="light" to="transparent" />` entering Band 2.

### Band 2 — Dark `#111116`
3. **Experience, Education & Technical Toolkit (`src/components/ExperienceToolkitSection.tsx`, `#experience` & `#toolkit`)**
   - Preserves interactive **`AmbientDarkBackdrop interactive centerPiece="logo3d"` (`3D ASCII J`)** behind the experience staircase.
   - Tightened vertical spacing (`pt-[112px] pb-[96px] lg:pt-[148px] lg:pb-[128px]`) so scrolling stays crisp.
   - Renders all **5 `EXPERIENCES`**, **2 `EDUCATION`** items, and **4 `TOOLKIT_LAYERS`** (`id="toolkit"` sub-section inside `CheckerFrame`).

4. **Featured Projects Grid (`src/components/PortfolioSection.tsx`, `#showcase`)**
   - Compact header, optional category filter tabs, and 2-column M17 showcase grid (`showLimit={6}` on homepage + CTA `<Link href="/${locale}/portfolio">` to view all **12 projects** on `/[locale]/portfolio`).
   - Outcome Carousel (`OUTCOME_SLIDES`) removed for simplicity and focus on actual shipped projects (`Live Demo`, `Source`, challenge/result metadata, hover dossier tooltip).

- **Divider:** `<SeamTransition from="transparent" to="light" />` entering Band 3.

### Band 3 — Light `#f4f4f7`
5. **Direct Contact & Resume Ticket (`src/components/ConnectTicketSection.tsx`, `#connect`)**
   - Existing perforated dark ticket floating cleanly on `#f4f4f7`, with `info@juleprod.cloud`, copy email (`useRef` timer cleanup), WhatsApp, Location, 4 social cards, availability badge, vector `Download Resume PDF`, `Visit juleprod.cloud`, and `<Link href="/${locale}/portfolio">`.

6. **Simple Editorial Footer (`src/components/EditorialFooter.tsx`)**
   - Direct light `#f4f4f7` footer (`border-t border-[#111116]/15`), retaining `juleskuy` BrandMark + bio + coordinates/`info@juleprod.cloud` + 3 link columns + copyright (`suppressHydrationWarning` year) and removing `FooterResurfaceStage` sticky WebGL stage (`showFinalCta` overlay removed).

---

## 4. Secondary Routes & Contracts

- **`/` (`src/app/page.tsx`):** Unchanged client `NEXT_LOCALE` / browser language router with `<noscript>` refresh fallback.
- **`/[locale]/portfolio` (`src/app/[locale]/portfolio/page.tsx`):** Displays all 12 projects on `#111116`, transitions cleanly to the simplified `EditorialFooter` via `<SeamTransition from="transparent" to="light" />`.
- **404 Routes (`not-found.tsx` & `[locale]/not-found.tsx`):** Retain `Bios404Screen` (`JULEBIOS v2.0`).
- **Tests:** Update `portfolio-contracts.test.ts` to assert `ABOUT_STATS` (3 entries) & `EXPERIENCES` (5 entries) & `TOOLKIT_LAYERS` (4 entries) & 12 projects without `REPO_SNAPSHOTS` or `getCareerReceiptPhases`; remove `shell-path-complete.test.ts`; keep `resume-generator.test.ts`, `bios-keys.test.ts`, `bios-audio.test.ts`, and `routes-and-assets.test.ts`.
