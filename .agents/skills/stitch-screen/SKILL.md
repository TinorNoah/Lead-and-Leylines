---
name: stitch-screen
description: Turn a Stitch screen into a working, browser-verified surface on the mod-browser site (site/). Use when a screen is generated or edited in Stitch, or a site surface must be checked against its Stitch reference. Not for pack, mod, or release work.
---

# Stitch a screen

One surface per pass: design in Stitch, build with the site's theme, check in a browser.

The site has two identities, set by `data-mode`: **Lead** (engineering blueprint) and **Leylines** (grimoire). Each has a light and a dark theme, set by `data-theme`. A surface must work in all four. `site/src/app/globals.css` is the source of truth for tokens; where `site/design/README.md`, `REDESIGN_PLAN.md`, or a mock disagrees with it, the CSS wins.

## Steps

1. **Generate.** One screen per call with the `stitch` MCP, named for the surface (`detail-drawer`, `mobile-filters`), stating the breakpoint and the identity.
2. **Save the reference** to `site/design/stitch/<name>.png`, replacing the old one. The four screens saved in September 2026 predate the two-identity redesign; do not match the current site to them.
3. **Build.** Recreate the layout; never paste Stitch's HTML or CSS. Look for an existing component in `site/src/components/` first. Use token classes (`bg-surface`, `text-foreground`, `text-muted`, `border-rule`, `text-accent-text`, `bg-accent-soft`), not hex values. Icons: `lucide-react`.
4. **Run.** `cd site && bun run dev`, then http://localhost:3000. First-time setup: [site/README.md](../../../site/README.md).
5. **Check in a browser** (the built-in browser, or Playwright if connected) at 390x844 and 1440x900, in both identities and both themes. Test keyboard use, reduced motion, and empty and loading states. Console errors fail this step.
6. **Compare** with the reference. Fix differences in layout, hierarchy, and missing states, not Stitch's quirks.
7. **Gate** from `site/`: `bun run lint && bun run test && bun run check:contrast && bun run build`.

## Rules

- Player-first mod browser, not a SaaS dashboard, even when the mock looks like one.
- Real catalog data only. Never invent mods to fill a layout.
- Animation must respect `prefers-reduced-motion` and the site's own motion setting.
- Bun only, never npm.
