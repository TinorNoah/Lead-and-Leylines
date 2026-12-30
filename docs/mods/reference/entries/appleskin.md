+++
path = "mods/appleskin.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# AppleSkin

AppleSkin (`appleskin`, `appleskin-neoforge-mc1.21-3.0.9.jar`, `both` sides, The Unlicense, author `squeek`) adds hunger, saturation, exhaustion, and estimated health-restore HUD overlays and food tooltips (`0` TSV rows, `0` mixins, `22` lang keys).

## In this pack

- **Build:** `appleskin-neoforge-mc1.21-3.0.9.jar` (`sha1:81cf0e668f991f83ac8820c386fbd6c9c3602246`, CurseForge `248787` / file `7854442`, `side = "both"`, `pack/mods/appleskin.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** `neoforge` (`[21.0.0-beta,)`, `side = "CLIENT"`), `version = "${file.jarVersion}"`. The pack ships `side = "both"` so the server syncs exact saturation and exhaustion values to clients.
- **Mixins:** None.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`appleskin-client.toml`):** All `9` HUD/tooltip toggles default `true` (`showFoodValuesInTooltip`, `showFoodValuesInTooltipAlways`, `showSaturationHudOverlay`, `showFoodValuesHudOverlay`, `showFoodValuesHudOverlayWhenOffhand`, `showFoodExhaustionHudUnderlay`, `showFoodStatsInDebugOverlay`, `showFoodHealthHudOverlay`, `showVanillaAnimationsOverlay`); `maxHudOverlayFlashAlpha = 0.65`.

## Technical behaviour

- `pack.mcmeta` declares `pack_format = 9`.
- Matches `docs/mods/utility.md:54`.

## Evidence

- `pack/mods/appleskin.pw.toml` (`appleskin-neoforge-mc1.21-3.0.9.jar`, sha1 `81cf0e668f991f83ac8820c386fbd6c9c3602246`, CurseForge `248787` / `7854442`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and `pack.mcmeta`.
- Runtime config: `appleskin-client.toml`.
