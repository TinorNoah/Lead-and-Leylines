# Lead & Leylines Website Redesign Plan

> Working branch: `redesign/two-identities` (branched from `main` @ `58d510f`)

---

## 1. Current Component & Architecture Map (`site/`)

| Area | Files | Current Role |
|---|---|---|
| **App Routes** | [`site/src/app/layout.tsx`](site/src/app/layout.tsx), [`page.tsx`](site/src/app/page.tsx), [`category/[slug]/page.tsx`](site/src/app/category/[slug]/page.tsx), [`opengraph-image.tsx`](site/src/app/opengraph-image.tsx), [`icon.svg`](site/src/app/icon.svg) | Single-route app (`/`) rendering `SiteHeader` + `CatalogBrowser` directly; `Newsreader`, `IBM Plex Sans`, `IBM Plex Mono` fonts; pre-paint theme/mode/reduced-motion init script. |
| **API Routes** | [`api/health/route.ts`](site/src/app/api/health/route.ts), [`api/mods/route.ts`](site/src/app/api/mods/route.ts), [`api/releases/route.ts`](site/src/app/api/releases/route.ts), [`api/revalidate/route.ts`](site/src/app/api/revalidate/route.ts) | Live GitHub release + CurseForge/Modrinth metadata hydration and disk snapshot caching (`catalog.json` seed fallback). |
| **Header / Controls** | [`SiteHeader.tsx`](site/src/components/SiteHeader.tsx), [`ThemeToggle.tsx`](site/src/components/ThemeToggle.tsx), [`EnchantedText.tsx`](site/src/components/EnchantedText.tsx), [`EasterEggOverlay.tsx`](site/src/components/EasterEggOverlay.tsx) | Header with emblem easter egg (5 clicks -> `level-30`), release pills, `Lead / Leyline` toggle, Settings menu (`Motion`, `Paper/Slate`). |
| **Dependency Hero** | [`LeylineGraphHero.tsx`](site/src/components/LeylineGraphHero.tsx), [`LeylineGraphScene.tsx`](site/src/components/LeylineGraphScene.tsx), [`LeylineGraph2D.tsx`](site/src/components/LeylineGraph2D.tsx) | 3D React Three Fiber + instanced shader constellation over 2D SVG poster; top 12 ecosystem hubs, chain hover highlighting. |
| **Catalog & Views** | [`CatalogBrowser.tsx`](site/src/components/CatalogBrowser.tsx), [`CategoryCarousel.tsx`](site/src/components/CategoryCarousel.tsx), [`FilterSidebar.tsx`](site/src/components/FilterSidebar.tsx), [`MobileFilterSheet.tsx`](site/src/components/MobileFilterSheet.tsx), [`VirtualizedModGrid.tsx`](site/src/components/VirtualizedModGrid.tsx), [`ModCard.tsx`](site/src/components/ModCard.tsx), [`ModList.tsx`](site/src/components/ModList.tsx), [`ModDetailDrawer.tsx`](site/src/components/ModDetailDrawer.tsx), [`MinecraftTooltip.tsx`](site/src/components/MinecraftTooltip.tsx), [`CommandPalette.tsx`](site/src/components/CommandPalette.tsx), [`ReleaseTimeline.tsx`](site/src/components/ReleaseTimeline.tsx) | Full 623-mod browser: coverflow carousel, sticky search/filter/sort/view/density toolbar, tag sidebar, virtualized Cards/List/Grouped views, `⌘K` palette, `?mod=` URL drawer, and interactive Release Diff modal. |
| **Libs & Data** | [`catalog.ts`](site/src/lib/catalog.ts), [`search.ts`](site/src/lib/search.ts), [`dependencies.ts`](site/src/lib/dependencies.ts), [`categoryThemes.ts`](site/src/lib/categoryThemes.ts), [`preferences.ts`](site/src/lib/preferences.ts), [`sga.ts`](site/src/lib/sga.ts), [`format.ts`](site/src/lib/format.ts), [`releaseDiff.ts`](site/src/lib/releaseDiff.ts), [`data/release-history.json`](site/src/data/release-history.json) | Static/cached snapshot loading, multi-signal ranked search, dependency edge parser, deterministic graph clustering, localStorage/DOM-attribute preference store. |

---

## 2. Two-Identity Token Architecture (`site/src/app/globals.css` + `layout.tsx`)

Both identities (`data-mode="lead" | "leyline"`) and both themes (`data-theme="dark" | "light"`) are driven completely by semantic CSS custom properties mapped into Tailwind `@theme inline`:

| Token Dimension | **Lead** (*Field Service Manual / Engineering Blueprint*) | **Leylines** (*Grimoire / Star Chart*) |
|---|---|---|
| **Dark Ground / Surface** | `#111417` gunmetal / `#181d21` steel plate / `#21282e` | `#0c0b18` deep indigo / `#141226` astral / `#1d1a36` |
| **Light Ground / Surface** | `#eae8e0` blueprint stock / `#f5f3ec` | `#f3efe6` warm vellum / `#faf7f0` |
| **Accents & Signals** | Brass `#d6a642` (`#8a5d0c` light), Oxidized Copper `#4f9e87`, Hazard Orange `#ea6b2b` | Arcane Violet `#a685ff` (`#5a36b8` light), Aurora Teal `#4fdcc7`, Pale Gold `#e7c774` |
| **Display Typography** | `Barlow Condensed` (600–700, uppercase stencil tracking) | `Cormorant Garamond` (500–700, expressive italic + drop caps) |
| **Body & Mono** | `IBM Plex Sans` + `IBM Plex Mono` | `IBM Plex Sans` + `IBM Plex Mono` |
| **Geometry & Shadows** | `2px` card radius, `1px` badge radius, hairline rules, corner rivets/ticks, stamped edge shadow (`0 2px 0 #090b0d`) | `14px` card radius, `999px` pill badges, ornamental frames & star runes, soft ambient violet shadow |
| **Backdrop Texture** | 24px / 96px millimeter blueprint grid | Drifting radial aurora/violet nebula (no grid) |
| **Motion Tokens** | `--motion-fast: 110ms`, `--motion-base: 190ms`, `--motion-slow: 320ms`, `--ease-mode: cubic-bezier(0.2, 0.9, 0.2, 1)` (snappy mechanical shutters & stepped gear counters) | `--motion-fast: 200ms`, `--motion-base: 380ms`, `--motion-slow: 620ms`, `--ease-mode: cubic-bezier(0.22, 1, 0.36, 1)` (fluid spring & mask-bleed reveals) |
| **Dependency Graph** | Right-angled orthogonal schematic traces + chamfered/octagonal nodes | Curved Bezier astral links with traveling pulse + glowing star nodes |
| **Spacing & Type Scale** | Strict 8px grid (`--space-1: 8px` … `--space-12: 96px`), min `12px` mono-meta, `13px` UI, `15px` body, responsive clamp display hierarchy | Same 8px structural base with higher vertical breathing room (`--section-pad`) |

---

## 3. Route Map

- `/` — **Narrative Showcase Homepage**: 8 scroll-driven sections (Hero, Interactive Two-Paths Switcher, 6 Gameplay Pillars, 10-Tier Tri-Act Progression with spoiler guard, Getting Started & Launcher Install Guide, v0.3.0 What's New, Lazy Dependency Graph Showpiece + Index Teaser, FAQ & Credits). Bookmark compatibility: legacy query links (`/?q=`, `/?category=`, `/?side=`, `/?tags=`, `/?mod=`) server-redirect to `/mods?...`.
- `/mods` — **Full 623-Mod Catalog & Dependency Index**: Existing search, filter chips, Realm Carousel, single-row `>= 1024px` toolbar, exception-only side badges (`client-only` / `server-only`), curated player-facing descriptions, virtualized Cards/List/Grouped views, `⌘K` palette, `?mod=` drawer, plus `/mods/loading.tsx` skeleton.
- `/category/[slug]` — Redirects to `/mods?category=<slug>`.
- `/api/og?mode=lead|leyline` — Mode-specific dynamic Open Graph images + static `/opengraph-image`.
- `/favicon-lead.svg` & `/favicon-leyline.svg` — Dynamic favicon synced to active mode (`ModeHeadSync` + inline pre-paint script).

---

## 4. Verified Modpack Facts (with File References)

- **Pack identity & versions**: `Lead and Leylines` v`0.3.0`, Minecraft `1.21.1`, `NeoForge 21.1.267`, packwiz `1.1.0`, author `TinorNoah`, MIT pack files ([`pack/pack.toml`](pack/pack.toml), [`README.md`](README.md)).
- **Catalog size**: `623` installed mods across `30` categories ([`docs/installed/catalog.json`](docs/installed/catalog.json)).
- **Quests**: `20` FTB Quests chapters (`177` quests) across `9` chapter groups covering `Bastion Zero`, `Act I: The Repair`, `Act II: Dominion` (hidden until Act I failure), `Act III: The Ark` (hidden until Sovereign's Crown), `Science & Industry`, `Arcane & Forbidden`, `Arsenal, Bosses & Worlds`, `Fracture Powers`, and `Lore Codex & Museum` ([`pack/config/ftbquests/quests/chapter_groups.snbt`](pack/config/ftbquests/quests/chapter_groups.snbt), [`docs/plan/quests-and-content-map.md`](docs/plan/quests-and-content-map.md)).
- **Progression & Locks**: `10` linear tiers (`Tier 0`–`Tier 9`) gated by Armageddon Keepers, `20+` locked dimensions via `EntityTravelToDimensionEvent`, `6` Reality Keystones -> `Convergence Breach` -> **Anchor Collapse Twist** -> `12` Fracture Seals -> `Gauntlet of Rupture` -> `4` Ark Subsystems across `11` Reinhardt's HBM planetary bodies + Singulo black hole -> `Zero-Point Purge` -> `Omniversal Core`, plus `29` custom KubeJS items and `8` collectible lore logs ([`docs/plan/story-and-realities.md`](docs/plan/story-and-realities.md), [`docs/plan/progression-and-gates.md`](docs/plan/progression-and-gates.md), [`docs/plan/endgame-tri-act.md`](docs/plan/endgame-tri-act.md)).
- **Requirements & JVM**: **Java 21**; **8–9 GB** RAM on 16 GB machines, **10–12 GB** on 24–32 GB+ or with shaders (never 12 GB on 16 GB systems; dedicated server reserves 2 GB below container cap); exact G1GC tuning flags with `5×` login/read timeouts (`-Dfml.loginTimeout=150 -Dfml.readTimeout=150`) ([`README.md`](README.md), [`pack/user_jvm_args.txt`](pack/user_jvm_args.txt)).
- **v0.3.0 Highlights**: Added Deeper and Darker (`The Otherside`), Eternal Starlight (`Starlight`), L_Ender's Cataclysm, Towns and Towers, Medieval Buildings, Easy NPC, Marvel Superheroes, In Control!, full Fractured Realities campaign, Lost Cities `rarecities` Overworld profile, Apotheosis Keeper-gated World Tiers, and 60 mod updates ([`CHANGELOG.md`](CHANGELOG.md)).

---

## 5. Assets & Owner-Input TODOs (Pass 2 Updated)

1. **Bespoke Brand SVGs** (`site/public/assets/` & `site/public/`):
   - `site/public/assets/seal-lead.svg` & `site/public/assets/seal-leyline.svg` + live `MorphingEmblem` component (`svg.morphTo`)
   - `site/public/favicon-lead.svg` & `site/public/favicon-leyline.svg`
2. **Missing Real In-Game Capture Slots** (`site/src/lib/mediaSlots.ts` + `site/src/lib/mediaSlots.server.ts`):
   - AI-generated illustrations were removed per Pass 2 feedback; components automatically render `<Image>` once real captures are dropped at:
     - `/public/screens/hero-lead.webp` (Lead hero industrial / ballistics capture)
     - `/public/screens/hero-leyline.webp` (Leylines hero magic / realm vista)
     - `/public/screens/pillar-automation.webp`
     - `/public/screens/pillar-firearms.webp`
     - `/public/screens/pillar-combat.webp`
     - `/public/screens/pillar-magic.webp`
     - `/public/screens/pillar-storage.webp`
     - `/public/screens/pillar-farming.webp`
   - Trailer video slot in `HeroSection.tsx` (currently renders a styled trailer poster-frame `"Coming Soon"` state):
     - `/public/screens/trailer.mp4` or a hosted YouTube embed URL
3. **Copy & Details Needing Owner Input (Unconfirmed / Absent in Repos)**:
   - Public multiplayer server IP / hostname (`Coming soon` badge in `#server-info` & FAQ; private test server details are intentionally excluded from public copy per repo policy)
   - Official community Discord server invite URL (`Coming soon` badge in `#server-info` & FAQ)
   - Public CurseForge modpack listing URL (currently `Coming Soon` badge in `LAUNCHER_GUIDES`)
   - Co-author / contributor credits list beyond `TinorNoah`

---

## 6. Pass 2 Summary

- **Bug Fixes**: Fixed Hero stats collision at `768px` (`grid-cols-2 lg:grid-cols-4`, responsive `clamp()`), audited all 42+ `<ModIcon>` & `<Image>` elements (`alt="{Mod name} icon"` for standalone icons, `alt="" aria-hidden="true"` when adjacent to mod names), expanded truncated descriptions to 3 lines (`line-clamp-3`) across cards/teasers/rows with full copy in `ModDetailDrawer`, added the dev-only `/motion-lab` workbench (`NODE_ENV !== "production"` -> 404 in prod, 200 in dev with 14 individual Replay + Reduced-motion controls), and wired an interruptible ~820ms `animejs` theme switch (`ModeTransitionLayer` + `MorphingEmblem` `svg.morphTo`, 150ms reduced-motion cross-fade).
- **Pillars & Structural Divergence**: Replaced Lead's Pillars stack with a `lg:grid-cols-12` engineered bento grid (`2 large + 4 compact`) and Leylines with a pinned horizontal grimoire scroll (`animejs` `onScroll`, vertical ornament stack on `<1024px` or reduced motion); separated Lead's blueprint spec sheet Hero + bus-rail Progression from Leylines' borderless editorial Hero + winding constellation timeline; added idle-initialized `AmbientBackdrop` (rotating gears/dust vs drifting stars/aurora, paused on hidden tab / disabled on reduced motion) and `SectionOrnament` dividers; unified dependency graph colors and hover pulses (`brass spark` vs `ley-light` arcs) behind `readGraphTokens()`; added plain-language sub-labels to primary CTAs and nav links; verified before/after screenshots and `theme-switch.gif` in `docs/screens/pass-2/`.

---

## 7. Pass 3: Fixes, Signature Cards, Creative Upgrades & `/design-lab`

### Design Rationale per Component
- **Navigation & Compact Media Frames (`SiteHeader.tsx`, `ThemeToggle.tsx`, `PillarsSection.tsx`, `MediaSlotFrame.tsx`)**: Separated primary navigation out of the Settings gear (Settings now holds only Motion, Light/Dark, UI Sound, and small-screen Releases) with 2 primary links visible from `768px` and an explicit `Menu` button `<1024px` opening a Lead Index Drawer or Leylines Folio Overlay; gave Lead Pillars `md:grid-cols-2` at tablet widths and compact empty pillar media frames (`76px`/`108px`, expanding cleanly to `aspect-[16/9]` once real captures are dropped in) keeping desktop Pillars height compact (`958px`–`1105px`).
- **Hero Counters & Constellation Graph (`HeroSection.tsx`, `dependencies.ts`, `LeylineGraph2D.tsx`, `LeylineGraphScene.tsx`)**: Restored display-size animated counters (`clamp(1.85rem, 3vw, 2.65rem)`) distinguishing Lead condensed engineering readouts from Leylines serif old-style numerals, and gave Leylines its own curved Bezier constellation coordinate layer with dependent-sized star halos and idle twinkle (`aNodePhase`/`uTime`).
- **Signature Mod Cards (`LeadSpecPlateCard.tsx`, `LeylineArcanaCard.tsx`, `ModCard.tsx`, `VirtualizedModGrid.tsx`)**: Unified card metadata via `site/src/lib/modMeta.ts` so every mod renders a mechanical Lead Spec Plate (stamped part serial, left category hazard stripe, 4-rivet socket, 8-seg load gauge, client-only monitor glyph, barcode strip, role surface variants, brass glint sweep) or a Leylines Arcana Tarot Card (Roman numeral, school sigil, rotating filigree arch, 5-star constellation dots, <=8deg tilt + holographic foil, click/Enter 180deg flip to lore/tags/`Open tome` back face). Featured 2-column legendary mods (`isFeaturedLegendary`) pack into flush 3-col rows with lookahead filler items and `<360ms` center-outward filter staggers.
- **Mode Drawers & Lists (`ModDetailDrawer.tsx`, `ModList.tsx`)**: Lead opens a keyboard-navigable Technical Datasheet (`Spec` / `Linkage` / `Notes` tabs); Leylines widens to an Open-Book 2-page spread (`Recto` icon crest & store link + `Verso` constellation links & runes). List view adapts between a Lead Parts BOM table and a Leylines Codex Index.
- **Creative World Systems (`DoctrineQuizSection.tsx`, `RealmMapSection.tsx`, `KeeperBestiarySection.tsx`, `PullAModWidget.tsx`, `WhatsNewSection.tsx`, `ScrollProgressIndicator.tsx`, `ScreenshotGallerySection.tsx`, `sound.ts`)**: Interactive 3-step Doctrine Quiz (`LL-01` requisition stamp vs tarot draw), 20-Realm Interactive Map and 10-Keeper Bestiary synchronized via shared `showSpoilers` state in `HomeShowcase.tsx`, Pull-a-Mod random discovery engine on `/` and `/mods`, multi-version Changelog Dispatch/Annals showcase (`0.3.0`–`0.2.7`), header Scroll Progress pressure/moon indicator, opt-in Web Audio UI sound (`off` by default), 7× rapid mode-switch `"Fused"` easter egg (`data-fused="true"` + Reset mode), auto-gated Screenshot Gallery (`>= 4` captures required), and mode-aware `not-found.tsx` / `loading.tsx`.
- **Dev-Only `/design-lab` & Stretch Prototypes (`DesignLabClient.tsx`, `proxy.ts`)**: 4-cell `Lead/Leyline × Light/Dark` token-isolated comparison matrix with Replay and Reduced-motion controls, plus prototyped Cursor Reticle Halo, 3-Mod Starter Loadout Builder, Live Server Status mock card (`Awaiting public IP`), and Sound/Fused test triggers. Protected in production via `site/src/proxy.ts` (`404`) + `notFound()`.

### Build Asset Reporter & Missing Asset Ledger
- Added `site/scripts/check-assets.ts` (`bun run check:assets`) wired into `site/next.config.ts` so every production build reports missing captures cleanly:
  - Current status: `0/9` captures present under `site/public/screens/` (`hero-lead.webp`, `hero-leyline.webp`, `pillar-automation.webp`, `pillar-firearms.webp`, `pillar-combat.webp`, `pillar-magic.webp`, `pillar-storage.webp`, `pillar-farming.webp`, `trailer.mp4`).
- Owner copy TODOs remain unchanged in Section 5 above (public server IP, Discord invite, CurseForge listing URL, contributor credits).

### Verified Pass 3 Checks, Captures & Lighthouse Scores (`127.0.0.1:3001`)
- **Tooling & Build**: `bun run check:assets`, `bun run test`, `bun run lint`, `./node_modules/.bin/tsc --noEmit`, `bun run build`, and `./node_modules/.bin/next build --webpack` all exited `0`.
- **Route Gating**: Production `/design-lab` -> `404`, `/motion-lab` -> `404`, `/nonexistent-404-check` -> `404`, `/` -> `200`, `/mods` -> `200`; Dev server (port `3000`) `/design-lab` & `/motion-lab` -> `200`.
- **Playwright QA (`pass3-qa.mjs`)**: `0` console errors, `0` page errors, `0` horizontal overflow across `360/768/1024/1440/1920` × `/`, `/mods` × `lead/leyline`; Lead Pillars height `1105px` (`1024`), `1000px` (`1280`), `958px` (`1440`), `958px` (`1920`) and 2-col at `768px`; Menu drawer, Settings gear isolation, Lead Datasheet tabs, Leylines 180° flip, Pull-a-Mod, Doctrine Quiz, synced spoiler state across Realm Map & Keeper Bestiary, 7× Fused toggle, and `prefers-reduced-motion` all verified.
- **Lighthouse (Production Standalone)**:
  - `/` Mobile: Performance **95**, Accessibility **97**, Best Practices **100**, SEO **100**
  - `/` Desktop: Performance **100**, Accessibility **97**, Best Practices **100**, SEO **100**
  - `/mods` Mobile: Performance **97**, Accessibility **97**, Best Practices **100**, SEO **100**
  - `/mods` Desktop: Performance **100**, Accessibility **97**, Best Practices **100**, SEO **100**
- **Pass 3 Visual Captures (`docs/screens/pass-3/`)**: `before-*` and `after-*` PNGs across `/` (`1440`, `768`, `360`), `/mods`, drawers, `404`, `/design-lab`, plus 4 interaction GIFs (`card-hover-click.gif`, `doctrine-quiz.gif`, `realm-map.gif`, `pull-a-mod.gif`).

---

## 8. Pass 4: Sigil Circuit & Machine Module Cards + Homepage Review Fixes

### Metadata Audit (`site/scripts/generate-mod-meta.ts`, `site/scripts/audit-mod-meta.ts`, `site/src/data/mod-meta.ts`)
- Generated deterministic `MOD_META_BY_FILE` (`MOD_META_TOTAL = 623`) with manifest `index` (`1..623`), `role` (`core: 239`, `addon: 182`, `client: 107`, `library: 95`), `side`, `category`, `school` (`Craft: 223`, `Arcana: 183`, `Relics: 91`, `Realms: 80`, `Wild: 46`), resolved `dependsOn[]`, `dependents[]`, `parent`, `version`, and FNV-1a 32-bit `seed` (always shifted with unsigned `>>>`).
- Verified `bun run audit:mod-meta` findings across all 623 entries:
  - `Missing from MOD_META_BY_FILE`: `0` | `Duplicate indexes`: `0` | `Duplicate seeds`: `0`
  - `Libraries mapped to Wild`: `0` (all 95 library mods mapped to deterministic non-Wild schools)
  - `Unversioned filenames`: `4` (`epic-fight-x-punchy-neo.pw.toml`, `born-in-configuration.pw.toml`, `mob-grinding-utils-vanillafied.pw.toml`, `better-sophisticated-backpack-upgrades-bsbu.pw.toml`)
  - `Addons without resolved parent`: `2` (`awesome-dungeon-the-end-neoforge.pw.toml`, `lc2h.pw.toml`)
  - `Short/terse descriptions (<24 chars)`: `122` (surfaced cleanly in `audit:mod-meta` output for future copy passes)

### Design Rationale: Data-to-Visual Encoding
- **Uniform Grid & Featured Rail (`FeaturedShowcaseRow.tsx`, `VirtualizedModGrid.tsx`, `ModCard.tsx`, `CatalogBrowser.tsx`, `ExploreModsSection.tsx`)**: Extracted featured keystone mods into a separate horizontal rail (`Core Pillars` in Lead / `Major Arcana` in Leylines) above a strictly uniform 1/2/3/4-column `@tanstack/react-virtual` grid (`<640` / `>=640` / `>=1024` / `>=1440`, `0px` row height variance). Eliminated unlabelled fake gauges and arbitrary text stamps (`CH //`, `CAL //`, `CAT //`) and clamped card copy to 2 lines.
- **Leylines "Sigil Circuit" (`SigilCircuitCard.tsx`, `SigilCircuitSvg.tsx`, `sigilSvg.ts`, `sgaGlyphs.ts`)**: `aspect-[4/5]` living magic circle parameterized from `seed`, `role`, `school`, `dependsOn`, and `dependents` — outer Roman `toRoman(index)` (`Tome N of 623`), concentric rings (`core`: 3, `addon`: 2, `library`/`client`: 1), inscribed school polygon (Arcana triangle, Craft hexagram, Realms heptagon, Relics diamond, Wild pentagon), geometric chord spokes + orbital nodes per link, subtle SGA glyphs, optional `+addons` orbit badge, hover rotation + ember/leyline sparks, and bottom 1-line transmutation formula (`formulaShort`, full names in tooltip) inside CSS container tokens `--mat-gold-leaf` and `--school-*`.
- **Lead "Machine Module" (`MachineModuleCard.tsx`, `GearTrainSvg.tsx`, `gearSvg.ts`)**: `aspect-[5/4]` precision modular spec enclosure with housing variants (`core`: brushed aluminum + 4 screws + corner bevel, `addon`: side seam + `COUPLING -> parent` strap + `SHAFT LOCK`, `library`: bare PCB substrate + silkscreen trace aesthetic, `client`: dashed CRT bezel ghosting), status LED (`both` phosphor vs `client` amber), 270° RPM dependents dial + accessible label, OLED version pill, top-right `#index` + heatsink bars, left-rail input pins + right-rail output pin header (`<= 7` + `+N`), meshing `1..3` involute `<GearTrainSvg>` driving the mod name's dependency complexity, and role/category/parent tag pills.
- **Mode List & Drawer (`ModList.tsx`, `ModDetailDrawer.tsx`)**: Simplified Lead BOM rows and Leylines Codex Index rows to crisp single-line summaries without fake gauges, and updated the Leylines drawer header with an animated `<SigilCircuitSvg>` crest alongside Lead's Technical Datasheet.
- **Homepage Review Fixes (`DoctrineQuizSection.tsx`, `RealmMapSection.tsx`, `KeeperBestiarySection.tsx`, `PillarsSection.tsx`, `packWorld.ts`)**:
  - Replaced plain quiz buttons with 3 face-down tarot sigil card flips in Leylines and latching mechanical rocker-switch bays in Lead.
  - Expanded `FRACTURED_REALMS` to all `21` real dimensions (`docs/plan/progression-and-gates.md`) plotted on a Golden Spiral star chart with curved ley-lines & mist-veiled spoiler zones (Leylines) and a tactical 7-column radar grid (Lead), matching displayed realm counts (`21`).
  - Hid raw `armageddon_mod:*` advancement strings behind dev-only tooltips while adding Threat-Plate Emblems (Lead) and Keeper Sigils (Leylines).
  - Replaced empty Leylines pillar frames with procedural `LeylineChapterSigil` emblems.

### Verified Pass 4 Checks, Captures & Lighthouse Scores (`127.0.0.1:3001`)
- **Tooling & Build**: `bun run audit:mod-meta`, `bun run test`, `bun run lint`, `./node_modules/.bin/tsc --noEmit`, and `./node_modules/.bin/next build --webpack` all exited `0`.
- **Route Gating**: Production `/design-lab` -> `404`, `/motion-lab` -> `404`; Dev server (`/design-lab` & `/motion-lab`) -> `200`.
- **Playwright QA (`pass4-qa.mjs`)**: `0` console errors, `0` page errors, `0` horizontal overflow across `360/768/1024/1440/1920` × `/` & `/mods` × `lead/leyline`, uniform card heights verified (`0px` delta across both modes), responsive grid columns `1/2/3/4` at `360/768/1024/1440`, `reducedMotionStatic: true`, interactive tarot flip & rocker switches verified, and zero raw advancement IDs or legacy fake stamps present.
- **Lighthouse (Production Standalone)**:
  - `/` Mobile: Performance **98**, Accessibility **97**, Best Practices **100**, SEO **100**
  - `/` Desktop: Performance **100**, Accessibility **97**, Best Practices **100**, SEO **100**
  - `/mods` Mobile: Performance **98**, Accessibility **97**, Best Practices **100**, SEO **100**
  - `/mods` Desktop: Performance **100**, Accessibility **97**, Best Practices **100**, SEO **100**
- **Pass 4 Visual Captures (`docs/screens/pass-4/`)**: `card-machine-module-closeup.png`, `card-sigil-circuit-closeup.png`, `design-lab-4theme-1440.png`, `home-fixes-lead-1440.png`, `home-fixes-leyline-1440.png`, `mods-lead-dark-1440.png`, `mods-lead-light-1440.png`, `mods-leyline-dark-1440.png`, `mods-leyline-light-1440.png`, plus `machine-module-hover-click.gif` and `sigil-card-hover-click.gif`.

---

## 9. Pass 5: Runestone Conduit Cards, Reveals/Transitions, Audit Fixes & Performance

### Audit Fixes
- **Hydration & Cookie SSR (`layout.tsx`, `preferences.ts`, `LeylineGraph2D.tsx`, `LeylineGraphHero.tsx`, `AmbientBackdrop.tsx`, `ScrollProgressIndicator.tsx`, `ExploreModsSection.tsx`, `CategoryCarousel.tsx`)**: Replaced every JS-computed theme/mode color in SVG and DOM render paths with CSS custom properties (`--graph-cat-*`, `--graph-link`, `--accent`, etc.), persisted `ll-mode` and `ll-theme` cookies alongside a blocking inline fallback script in `<head>`, and read those cookies dynamically in `RootLayout` so SSR and client hydration match cleanly (`0` hydration warnings).
- **Hero Scramble Removal & Lead Card Body Fix (`HeroSection.tsx`, `EnchantedText.tsx`, `MachineModuleCard.tsx`)**: Removed the ~1s garbled ASCII scramble from Lead hero headlines and titles, and restored the 2-line description and tag chips (removing forced `aspect-[5/4]` dead bottom space) inside `MachineModuleCard`.
- **Featured Rail & 900px Grid Density (`FeaturedShowcaseRow.tsx`, `CatalogBrowser.tsx`, `VirtualizedModGrid.tsx`)**: Hid scrollbar chrome with active Left/Right scroll-snap arrow buttons and edge fades, excluded `FEATURED_PILLAR_FILES` from the unfiltered grid directly below, and configured `VirtualizedModGrid` to render 3 columns starting at `900px` (`2` at `>=600px`, `4` at `>=1440px`).
- **Floating UI Tooltip System (`MinecraftTooltip.tsx`, `SiteTooltipLayer.tsx`)**: Lazy-loaded `@floating-ui/dom` (`flip`, `shift`, `offset`) with 250ms hover delay, optional cursor-follow virtual reference, instant focus activation (guarded against focus scroll-into-view), touch long-press support, purple arcane border in Leylines, and amber terminal scanline readout in Lead.
- **Realm Map Veiled Chip Collapse (`RealmMapSection.tsx`)**: Collapsed the 13 Act II–III spoiler realms into one interactive `+13 veiled realms` button chip.
- **Subsetted Fonts & Lazy Mode Fonts (`fontLoader.ts`, `generate-sga-font.ts`, `site/fonts/`, `site/public/fonts/`)**: Reduced initial registered fonts from `77` to `8` (`<= 10`) using Latin subsets, metric-matched display font fallbacks, `<link rel="preload">` for the active display font, a 3.3 KB `sga-subset.ttf` (28 glyphs), and hover/idle registration of the inactive doctrine's display faces.

### New Leylines Architecture & Surface Expansion
- **Runestone Conduit Cards (`RunestoneConduitCard.tsx`, `RunestoneConduitSvg.tsx`, `generate-svg-sprites.ts`, `stone-grain.png`)**: Replaced `SigilCircuitCard` across `/mods` cards, compact/list codex rows, `ModDetailDrawer` (WAAPI/anime.js crystal flight + open-tome spread), `DoctrineQuizSection`, `KeeperBestiarySection` (10 unique Threat Plate & Runestone Keeper emblems), and `PillarsSection`, introducing a 6th `Lore` school (`95` library mods mapped cleanly in `mod-meta.ts`) across 30 deterministic groove templates and 4 rarities (`core` gold-leaf inlay, `library` dormant stone, `addon` edge-exit parent groove, `client` translucent ghost-glass).
- **Session-Once Load Reveals & View Transitions (`loadReveal.ts`, `LoadRevealOverlay.tsx`, `modeTransition.ts`, `ModeTransitionLayer.tsx`)**: Added skippable Lead "Blueprint Ignition" (`<= 1.6s`, native WAAPI) and Leylines "Rift Opening" (`<= 1.8s`, native WAAPI) keeping SSR `<h1>` visible within `<= 300ms`, plus interruptible `document.startViewTransition` + single-canvas `animejs` bidirectional switches ("Transmutation" & "Forge Press") that leave React trees unmounted/re-rendered only via `data-mode`.
- **Navigation & Closing Bands (`SectionProgressRail.tsx`, `ClosingSceneSection.tsx`, `check-assets.ts`, `media-manifest.json`)**: Added a fixed right-side scroll-spy rail hidden below `1024px` (Lead index tabs `00`–`11` vs Leylines connected constellation dots), full-bleed closing launch/rift CTAs before the footer, and build-time `/public/screens/` manifest generation (`0/9` real captures present — remaining owner asset TODOs documented in Section 5).

### Contrast, Performance & QA Results (`docs/screens/pass-5/`)
- **WCAG AA Tokens (`check-contrast.ts` -> `docs/screens/pass-5/contrast-report.md`)**: **80/80** token pairs passed across all 4 `mode × theme` sets (including `metal`, `rarity-core`, `mode-secondary-text`, `mode-signal-text`, and all 6 school accents).
- **Performance Optimization & Audit (`perf-audit.ts` -> `docs/screens/pass-5/perf-report.md`)**: Precomputed `graph-layout.json` + off-main-thread `graphPhysics.worker.ts` 2D `<canvas>` + static `LeylineGraph2D` (`<= 300` nodes), removed `three` / `@react-three/*` / `motion` / `fuse.js` / unused Radix packages, lazy-loaded `animejs` + `@floating-ui/dom` + drawers/graph canvas, split `homeModes.ts` & `credits.ts`, and compacted `mod-meta.ts`:
  - `/` initial `<script>` JS: `311.08 KB` (19 chunks) -> **249.07 KB** gz (14 chunks, `-62.01 KB`, PASS `<= 250 KB`)
  - `/mods` initial `<script>` JS: `388.53 KB` (21 chunks) -> **248.71 KB** gz (15 chunks, `-139.82 KB`, PASS `<= 250 KB`)
  - Lighthouse Mobile (`/` & `/mods`): Perf **100** / **100**, A11y **97** / **97**, BP **100** / **100**, SEO **100** / **100**, LCP **1354 ms** / **1353 ms** (`< 2000ms`), CLS **0** / **0** (`< 0.05`), TBT **11 ms** / **7 ms** (`< 200ms`)
  - Lighthouse Desktop (`/` & `/mods`): Perf **100** / **100**, LCP **323 ms** / **323 ms**, CLS **0** / **0**, TBT **0 ms** / **0 ms**
- **Browser QA & Captures (`docs/screens/pass-5/`)**: Verified `/design-lab` & `/motion-lab` `404` in production (`200` dev), `0` console/hydration errors and `0` horizontal overflow across `4` themes × `6` widths (`360–1920px`), `3` columns from `900px`, keyboard focus tooltip/Enter drawer/Escape cycle, `SGA-Subset` glyph load, View Transitions fallback, double-click interruption, reduced motion, and saved PNG/GIF evidence (`lead-load-reveal.gif`, `leyline-load-reveal.gif`, `transition-lead-to-leyline.gif`, `transition-leyline-to-lead.gif`, `runestone-card-hover-click.gif`, `design-lab-pass5-4theme.png`, `mods-lead-dark-1440.png`, `mods-leyline-dark-950.png`, `mods-leyline-light-1440.png`, `home-closing-lead.png`, `home-closing-leyline.png`).
