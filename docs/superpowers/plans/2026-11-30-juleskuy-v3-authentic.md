# juleskuy.cloud Authentic v3 Overhaul — Implementation Plan

> **For agentic workers:** Execute tasks cleanly in order, verifying tests, types, lint, and static build after code changes before deploying to Cloudflare (`juleskuy.cloud`) and running live browser verification.

**Goal:** Upgrade `juleskuy.cloud` with every authentic v3 visual, architectural, media, and portfolio improvement from `juleprod.cloud`, while preserving `juleskuy`'s streamlined full-screen Hero personal portfolio structure and strict Full-Stack-Only guarantee.

**Tech Stack:** Next.js 16 (Static Export), React 19, TypeScript, Tailwind CSS 4, Framer Motion, WebGL2 + Canvas 2D, Vitest, Wrangler (`juleskuy` Worker).

---

### Task 1: Media Sync, Curated 10-Project Data, i18n Copy, & Contracts
**Files:**
- Copy into: `public/images/projects/*.webp` (10 full + 10 `-sm.webp`)
- Copy into: `public/videos/projects/*.webm` (4 videos: `publikasi-in.webm`, `noir-studio.webm`, `sman23-bandung.webm`, `passly-live.webm`)
- Modify: `src/content/projects.json`
- Modify: `src/content/i18n/en.ts`, `src/content/i18n/id.ts`
- Modify: `src/lib/__tests__/portfolio-contracts.test.ts`

1. Copy all 20 `.webp` images and 4 `.webm` videos from `juleprod/public/{images,videos}/projects/` to `juleskuy/public/{images,videos}/projects/`.
2. Update `src/content/projects.json` with the 10 curated projects + `linkType` + `video`, rewriting `nusa-noir` EN description from `"Frontend luxury..."` to `"Interactive luxury local fashion storefront demonstration with smooth transitions, lookbook filtering, and instant checkout simulation."` so zero `Front-End`/`Frontend` words exist.
3. Update `en.ts` & `id.ts`: `nav.archive` from `'12 Projects'`/`'12 Proyek'` to `'10 Projects'`/`'10 Proyek'`, and refine `showcase.subcopy` to reflect the authentic full-stack web apps, portals, online stores, and internal operations systems.
4. Update `portfolio-contracts.test.ts`: validate 10 projects, `linkType` enum, filesystem presence of every `.webp`, `-sm.webp`, and `.webm` asset in `public/`, and include `projectsRaw` inside the zero-`Front-End` regex check.

### Task 2: Concept 05 Styles & Architectural Primitives
**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/CheckerFrame.tsx`
- Modify: `src/components/SplitConnectorButton.tsx`
- Modify: `src/components/SeamTransition.tsx`
- Modify: `src/components/AmbientDarkBackdrop.tsx`
- Modify: `src/components/PageMinimapHud.tsx`

1. Update `.checker-frame` (`101deg` diagonal hatch), `.ticket-notches` (`45deg`/`-45deg` diamond chamfers), and `.ticket-perforation` (`rgba(146,133,255,0.55)`) in `src/app/globals.css`.
2. Upgrade `CheckerFrame.tsx` with `ring-[#9285ff]/25` and 4 corner L-bracket accents.
3. Upgrade `SplitConnectorButton.tsx`: Concept 05 inlaid-slash `HorizontalConnector`/`VerticalConnector` SVGs, plus the slanted-chamber primary CTA chassis (`polygon(10px 0, 100% 0, 100% 100%, 0 100%)`), keeping `href`, `external`, `onClick`, `pulseDot`, and `fullWidth` support cleanly (`onClick` works even when `href` is also set).
4. Upgrade `SeamTransition.tsx` to the Swiss Typographic `GlyphSeam` (`8×14px` grid, 4-row atlas with Electric/Deep Iris slashes), exporting shared glyph atlas & noise helpers (`getSeamGlyphAtlas`, `getRowChar`, `hash2d`, `smoothNoise2d`) so `AmbientDarkBackdrop.tsx` consumes them cleanly without duplication.
5. Upgrade `AmbientDarkBackdrop.tsx` to `createUnifiedAsciiRenderer` (`mapConcept05` 3D `//J`, `[data-ascii-quiet]` cell parting, `[data-ascii-stage]` right-half stage alignment, interactive hover/pulse, and `bottomSeam` destination-out fade using shared seam helpers).
6. Upgrade `PageMinimapHud.tsx` to the `//J` + `44×168` Iris reticle + `00%`–`100%` telemetry pill (`xl:flex` only).

### Task 3: Split-Island Navigation, Sections, & Interactive Case Study Modal
**Files:**
- Modify: `src/components/FloatingNavDock.tsx`
- Modify: `src/components/ExperienceToolkitSection.tsx`
- Modify: `src/components/PortfolioSection.tsx`
- Modify: `src/components/ConnectTicketSection.tsx`
- Modify: `src/components/EditorialFooter.tsx`
- Modify: `src/app/[locale]/portfolio/page.tsx`

1. Rewrite `FloatingNavDock.tsx` with the Split-Island architecture (`IslandBezel`): Left Island (`//J` emblem + `JULESKUY` + live `BDG HH:MM WIB` clock + emerald `OPEN`/`TERBUKA` pulse); Right Island (`About`, `Experience`, `Toolkit`, `Projects`, `10 Projects`, external `JuleProd ↗`, `ID/EN` switcher, **`11deg` slanted Electric Iris `Contact` / `Kontak` `#connect` blade**, scroll progress bar); Mobile (`< lg`) toggle + `//01..//06` drawer.
2. Add `data-ascii-stage=""` right-column stage spacer and `data-ascii-quiet=""` wrappers in `ExperienceToolkitSection.tsx`.
3. Overhaul `PortfolioSection.tsx`: `all` / `landing-page` / `web-app` filter tabs, `16:9` uncropped `object-contain` frames w/ `-sm.webp` `srcSet`, `01..10` index & `VIDEO DEMO` / `VIDEO PREVIEW` badges, `linkType` pills with first-person Zulfan/juleskuy honesty notices, hover tooltip, and clickable cards opening the Case Study & Looping Video Modal (closing cleanly via Backdrop/ESC/`X`, footer `SplitConnectorButton` linking to `/${locale}#connect`), plus optional `bottomSeam` prop.
4. Update `ConnectTicketSection.tsx`, `EditorialFooter.tsx`, and `app/[locale]/portfolio/page.tsx` archive references (`12` -> `10`) and pass `bottomSeam` on `/[locale]/portfolio`.

### Task 4: Verification, Cloudflare Deploy, & Live Browser QA
**Commands:**
- `pnpm --dir c:\Users\zulfa\Documents\2026-project\juleskuy test`
- `pnpm --dir c:\Users\zulfa\Documents\2026-project\juleskuy typecheck`
- `pnpm --dir c:\Users\zulfa\Documents\2026-project\juleskuy lint`
- `pnpm --dir c:\Users\zulfa\Documents\2026-project\juleskuy run build`
- `pnpm --dir c:\Users\zulfa\Documents\2026-project\juleskuy run deploy`
- Live Playwright inspection on `https://juleskuy.cloud` (`/id`, `/en`, `/id/portfolio`, Case Study modal + video, mobile viewport `390×844`, `1024×768`, `1440×900`, console error check, asset status 200 check).
