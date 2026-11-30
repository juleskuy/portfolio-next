# juleskuy.cloud — Authentic v3 Overhaul Design Spec

**Date:** 2026-11-30
**Workspace:** `c:\Users\zulfa\Documents\2026-project\juleskuy`
**Reference:** `c:\Users\zulfa\Documents\2026-project\juleprod` (JuleProd v3 — Concept 05 `//J`, M17 Pitch Slate / Electric Iris)
**Deploy Target:** Cloudflare Workers Static Assets (`https://juleskuy.cloud`)

---

## 1. Purpose & Design Invariants

Bring `juleskuy.cloud` in line with the recent authentic v3 overhaul shipped on `juleprod.cloud`, replacing legacy M17 cloned scaffolding (dual-pill bowtie buttons, square checkerboard frames, circular ticket cutouts, centered ticker bar, and unillustrated showcase cards) with the authentic **Concept 05 (`//J`)** architectural system and verified project showcase media—while strictly preserving what makes `juleskuy.cloud` an authentic personal portfolio for **Zulfan Nurrahman (`juleskuy`)**.

### Hard Invariants (Must Never Break)
1. **Personal Portfolio Layout Only:** Retain `juleskuy`'s streamlined 6-band single-page flow (`HeroSection` -> `AboutSection` -> `ExperienceToolkitSection` -> `PortfolioSection` -> `ConnectTicketSection` -> `EditorialFooter`) plus `/[locale]/portfolio`. No IDE shell (`RepoExplorerIDE`), no sticky scroll-vortex hero/footer stages (`HeroDiveTrack`, `FooterResurfaceStage`), and no agency outcome carousel (`showOutcomes`).
2. **Full-Screen `min-h-svh` Hero:** Centered portrait + headline + role + primary/secondary actions fit cleanly inside the initial 100svh viewport.
3. **Full-Stack Only:** Zero occurrences of `Front-End`, `Front End`, or `Frontend` in any copy, component label, metadata, project record, or generated resume (verified by automated contract test).
4. **Authentic First-Person Voice:** Personal copy speaks as Zulfan Nurrahman (`I` / `Saya`), clearly separating personal full-stack engineering roles (`juleskuy.cloud`), studio storefront cross-links (`juleprod.cloud`), and verified contact `info@juleprod.cloud`.

---

## 2. Visual & Architectural Primitive Upgrades (Concept 05 `//J`)

| Primitive / Surface | Legacy (`juleskuy` current) | Authentic v3 Target |
| --- | --- | --- |
| **Outer Frame Bezel** (`.checker-frame` & `CheckerFrame`) | 4×4px `repeating-conic-gradient` square checker on `#000000`, no corner brackets | `101deg` diagonal slash hatch (`#9285ff` + `#f4f4f7` lines on `#09090f`), `ring-[#9285ff]/25`, and 4 Iris corner L-brackets (`9px`) |
| **Primary CTA Button** (`SplitConnectorButton`) | Split dual-pill bowtie with concave horizontal pinch connector | Single slanted-chamber precision chassis (`#14141e` dark / `#f4f4f7` light), top-left corner tick, optional live ping beacon, `OdometerText`, and `11deg` clipped Electric/Deep Iris arrow blade (`polygon(10px 0, 100% 0, 100% 100%, 0 100%)`). Supports both `href` + `onClick` callback (for modal closing) and button mode |
| **Ticket Notches & Perforation** (`.ticket-notches`, `.ticket-perforation`) | Circular radial-gradient cutouts + plain white dashed line | `45deg` / `-45deg` (`135deg` / `-135deg`) diamond-chamfered corners (`11px` mobile / `13px` desktop) + `rgba(146,133,255,0.55)` Iris tear perforation on `ConnectTicketSection` |
| **Floating Header** (`FloatingNavDock`) | Centered checker box + full-width light marquee ticker row | **Floating Split-Island Header** wrapped in 3px `IslandBezel` micro-hatch shells with Iris corner L-brackets: **Left Island** (`//J` slanted Iris bay + `JULESKUY` + `11deg` separator + green live dot `OPEN`/`TERBUKA` + `BDG HH:MM WIB`); **Right Island (desktop)** (`About`, `Experience`, `Toolkit`, `Projects`, `Archive`, external `JuleProd ↗` + slanted divider + `ID/EN` pill + **`11deg` slanted Electric Iris `#9285ff` primary blade -> `Contact` / `Kontak` `#connect`** + GPU `scaleX` scroll progress hairline); **Mobile** (`ID→EN` + slanted `MENU +` blade + spring-animated drawer numbered `//01..//06`) |
| **Section Transitions** (`SeamTransition`) | Plain 10px phrase text without Iris glyph accents | **Swiss Typographic `GlyphSeam`** (`8×14px` character grid, non-readable technical glyph pool, 4-row offscreen atlas including `#9285ff` / `#4e3bc9` Iris slashes, multi-column hillside silhouette, responsive `IntersectionObserver` + `ResizeObserver` draw) |
| **Dark Surface GPU Backdrop & Interactive 3D `//J`** (`AmbientDarkBackdrop`) | Legacy 2D composited canvas + per-instance baked walls (`createAsciiLogo3D`), no `[data-ascii-quiet]` parting | **Unified WebGL2 `createUnifiedAsciiRenderer`** (`mapConcept05` 3D extruded `//J` SDF + scrolling matrix + `[data-ascii-stage]` desktop right-column framing on `#experience` + `[data-ascii-quiet]` smooth cell parting around staircase experience cards, toolkit matrix, headers, and project captions + `bottomSeam` transparent fade support) |
| **Minimap Telemetry HUD** (`PageMinimapHud`) | Legacy `96x54` box without telemetry badge or iris framing | Compact `44×168` vertical architectural reticle with `//J` top tag, Iris border + corner ticks, animated scanner beam, live `00%`–`100%` bottom telemetry badge, and zero layout scans below `xl` (`1280px`) |
| **Profile Modals & Buttons** (`ProfileReadmeModal`) | Legacy dark dialog + connector icon button | Updated with Concept 05 inlaid-slash `VerticalConnector` trigger button (`CheckerFrame` w/ diagonal hatch + Iris corner ticks inside dialog) |

---

## 3. Curated Portfolio Roster, Real Media & Case Study Modal

### Project Roster Sync (`src/content/projects.json` + Media Assets)
Sync the showcase catalog to the **10 verified builds** from `juleprod.cloud` v3 so every card displays an uncropped `1280×720` real screenshot (`srcSet` using `-sm.webp` + `.webp`) and 4 flagship cards feature real `.webm` video demos:

1. `publikasi-in` (`demo`, `/videos/projects/publikasi-in.webm`, `/images/projects/publikasi-in.webp`)
2. `rensa-id-landing` (`client`, `https://rensa.id/`, `/images/projects/rensa-id.webp`)
3. `rensa-id-cms` (`app-store`, Google Play URL, `/images/projects/rensa-cms.webp`)
4. `noir-studio` (`demo`, `/videos/projects/noir-studio.webm`, `/images/projects/noir-studio.webp`)
5. `sman23-bandung` (`demo`, `/videos/projects/sman23-bandung.webm`, `/images/projects/sman23-bandung.webp`)
6. `passly` (`live`, `https://passly-production.tech`, `/videos/projects/passly-live.webm`, `/images/projects/passly-live.webp`)
7. `nusa-noir` (`demo`, `/images/projects/nusa-noir.webp`) — **copy scrubbed to avoid `"Frontend"` -> `"Interactive luxury local fashion storefront..."`**
8. `spice-route` (`demo`, `/images/projects/spice-route.webp`)
9. `spendsense` (`demo`, public `https://github.com/juleskuy/SpendSense`, `/images/projects/spendsense.webp`)
10. `pancaran-kasih-abadi` (`internal`, `null` public URL/GitHub, `/images/projects/pancaran-kasih.webp`)

> **Career Continuity Note:** Legacy roles (`PLN Kota Bandung (2020)`, `Jaeda (2024)`, etc.) and career metric `12+ Proyek Dirilis / Shipped Projects` remain preserved inside `src/content/profile.ts` (`EXPERIENCES`, `ABOUT_STATS`) and downloadable Resume PDF (`src/lib/resume-generator.ts`), while showcase archive counts (`10 Proyek` / `10 Projects`) and links accurately match `projects.json` (`length === 10`).

### Showcase UI & Modal (`PortfolioSection.tsx`)
- Replace old 5-pill filter (`web-app`, `landing-page`, `bot`, `game`) with the clean 3-tab filter matching the roster (`All`, `Websites & Profiles`, `Web Apps & Stores`).
- Render `16:9` frames (`InnerParallaxFrame` w/ `object-contain bg-[#0e0e14]`), index pill (`01`..`10`), `VIDEO DEMO` / `VIDEO PREVIEW` pill when `.webm` exists, `AsciiShowcaseOverlay` hover peel (generated from `-sm.webp`), `linkType` honesty pill (`Website Resmi Klien`, `Platform Live`, `Aplikasi Google Play`, `Demo Interaktif`, `Sistem Internal` phrased in Zulfan's first-person voice), and clickable card button opening the **Case Study & Looping Video Modal** (`16:9` `<video autoPlay loop muted playsInline controls>` or full `.webp`, transparency URL notice banner, Challenge vs Solution & Impact 2-column grid, tech stack tags, optional GitHub/Live/Demo/Google Play external buttons, and primary `SplitConnectorButton` linking to `/${locale}#connect`).

---

## 4. Verification Strategy

1. Update unit contract tests (`src/lib/__tests__/portfolio-contracts.test.ts`):
   - Keep `info@juleprod.cloud`, `juleskuy.cloud`, `5` experiences, `2` education, `4` toolkit layers, `3` stats, exact `en`/`id` dictionary key parity, and zero `Front-End`/`Frontend` across `PROFILE`, `EXPERIENCES`, `TOOLKIT_LAYERS`, `en`, `id`, AND **now also serialize `projectsRaw` inside the Full-Stack-Only regex assertion**.
   - Update project count assertion from `12` to `10`, validate `linkType` enum (`client | live | app-store | demo | internal`), and assert every project has a non-null `.webp` path + existing `.webp` and `-sm.webp` files (and `.webm` where set) in `public/`.
2. Run `pnpm test`, `pnpm typecheck`, `pnpm lint`, and `pnpm run build` (static export -> `out/`).
3. Deploy to Cloudflare Workers Static Assets (`pnpm run deploy`) and run headless browser QA directly against `https://juleskuy.cloud` on desktop & mobile viewports:
   - Hero fits in 100svh with Concept 05 CTA & diagonal checker frame
   - Split-Island Nav clock, active `//` highlights, language switch (`EN <-> ID`), and slanted `Contact` action
   - `#experience` 3D Concept 05 `//J` backdrop parting cleanly around staircase cards
   - `#showcase` real captures + opening interactive Video/Case Study Modal (verifying `<video>` playback + modal close -> `#connect`)
   - `#connect` chamfered ticket notches & PDF download trigger
   - Zero console errors, zero broken images/videos, zero `Front-End` strings in rendered DOM.
