# Site design references

Conventions and palette tokens for the Lead and Leylines mod browser (`site/`).

## Theme — Sanzo Wada + Lead & Leylines Duality

Built around **Combination #140** (*Slate Color*, *Antwerp Blue*, *Golden Yellow*) and **Combination #5** (*Cossack Green*), pairing archival mineral paper in light mode with a nocturne slate plate in dark mode, extended with the **Lead** (brass / blueprint grid) and **Leylines** (arcane violet-cyan) duality system. Tokens are defined in `src/app/globals.css` via CSS variables and `@theme inline`.

### Light Mode (Archival Mineral Paper, default)

| Role | Token | Value |
|---|---|---|
| Page | `bg-background` | `#edefea` |
| Surface | `bg-surface` | `#f7f8f5` |
| Inset / hover | `bg-surface-alt` | `#e2e6df` |
| Ink | `text-foreground`, `text-muted` | `#111e26`, `#4e5e66` |
| Hairlines | `border-rule`, `border-rule-strong` | `#cbd2cc`, `#9ba8ae` |
| Slate Color | `slate` | `#34454c` |
| Antwerp Blue (primary interactive / `client`) | `antwerp`, `bg-antwerp-soft` | `#007190`, `10%` |
| Yellow Ocher (pre-release / `server`) | `ocher`, `ocher-deep`, `bg-ocher-soft` | `#e2b540`, `#9c6808`, `18%` |
| Cossack Green (official release / `both`) | `cossack`, `bg-cossack-soft` | `#3b6e3a`, `12%` |
| Vermilion (reset / clear / removed) | `vermilion` | `#c45339` |
| Lead Brass (`[data-mode="lead"]`) | `brass`, `accent` | `#a87b1e`, `#8c6210` |
| Leyline Arcane (`[data-mode="leyline"]`) | `ley-violet`, `ley-cyan` | `#5b38b5`, `#007190` |

### Dark Mode (Nocturne Slate Plate, `[data-theme="dark"]`)

| Role | Token | Value |
|---|---|---|
| Page / Surface / Inset | `background`, `surface`, `surface-alt` | `#12191d`, `#192328`, `#212e35` |
| Ink | `foreground`, `muted` | `#e8ece9`, `#99aab2` |
| Antwerp Blue | `antwerp` | `#39a4c2` |
| Yellow Ocher | `ocher`, `ocher-deep` | `#e2b540`, `#f0c65a` |
| Cossack Green | `cossack` | `#64ad62` |
| Lead Brass | `brass`, `accent` | `#d4a84f` |
| Leyline Arcane | `ley-violet`, `ley-cyan` | `#a78bfa`, `#22d3ee` |

Type: `font-display` (`Newsreader`), `font-sans` (`IBM Plex Sans`), `font-mono` (`IBM Plex Mono`).

## Primitives & Architecture

- `src/components/ui/` — `Badge` (`default`, `cossack`, `antwerp`, `ocher`, `muted`, `outline`), `Button`, `Input`, `ScrollArea`, `Sheet`, `ToggleGroup`. Compose with `cn` from `@/lib/utils`.
- **Virtualization**: `VirtualizedModGrid` + `ModList` (`@tanstack/react-virtual` `useWindowVirtualizer`) across all 623 mods in Cards / List / Grouped views.
- **3D & Motion**: Desktop idle-hydrated R3F `LeylineGraphHero` (3D force-directed dependency graph with selective Bloom) and `CategoryCarousel` (curved plaque arc + category-reactive ambient particle presets), with interactive 2D SVG/scroll fallbacks on mobile (`< 768px`) and when `[data-reduced-motion="true"]` or `prefers-reduced-motion: reduce` is active.
- **Command & Diff**: `CommandPalette` (`cmdk` + lazy `Fuse.js` on `⌘K`), `ReleaseTimeline` (`/api/releases` diffing git-tag catalogs), `EnchantedText` & `AnimatedCounter` (`animejs`), and shared `MinecraftTooltip`.
