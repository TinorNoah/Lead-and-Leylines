+++
path = "mods/hpslib.pw.toml"
kind = "library"
status = "verified"
evidence = ["decompiled", "data", "runtime-data", "config", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# HPSlib

HPSlib (`hpslib`, `hpslib-1.21.1-neoforge-1.10.0.jar`, `both` sides, All Rights Reserved, author `hp`) is a shared UI/VFX/music library required by [JEI Structures](jei-structures.md) (`1` `item` TSV row, `51` lang keys).

## In this pack

- **Build:** `hpslib-1.21.1-neoforge-1.10.0.jar` (`sha1:ce410b59b63dff91de5ed0299bef2239e7aaf706`, CurseForge `1852767` / file `10574795`, `side = "both"`, `pack/mods/hpslib.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[0.0.1,)`) and `minecraft` (`[1.21.1,)`).
- **Conditional mixins (`4` client across `2` configs):**
  - `hpslib.emi.mixins.json` (`requiredMods = ["emi"]`, dormant): `RecipeScreenMixin`.
  - `hpslib.ftbquests.mixins.json` (`requiredMods = ["ftbquests", "ftblibrary"]`, active): `MultilineTextEditorScreenMixin`, `MultilineTextEditorToolbarMixin`, `MultilineTextEditorToolbarLayoutMixin`.
- **Pack overrides:** None under `pack/`.
- **Runtime configs (`config/hpslib/*.toml`, auto-reloading every ~0.5 s):**
  - `music.toml`: `enabled = true`, `volume = 1.0`, `fade_ticks = 30`.
  - `screen_fx.toml`: `enabled = true`, `intensity = 1.0`, `max_flash_alpha = 0.75`, `allow_vignette = true`, `allow_pulse = true`.
  - `vfx.toml`: `enabled = true`, `max_effects = 384`, `render_distance_scale = 1.0`.

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| Duel Stick | `hpslib:duel_stick` | No recipe, loot, or trade; debug/testing item (`DuelStickItem.java`) that selects two mobs to duel |

## Technical behaviour

- **Command (`HpTestCommands.java`, permission level `2`):** `/hptest protect`.
- `pack.mcmeta` declares `pack_format = 34`.

## Integrations

- **Consumers:** Required library for [JEI Structures](jei-structures.md) (`docs/mods/content.md:87`).
- **Conditional mixins:** Active against [FTB Quests](ftb-quests-forge.md) + [FTB Library](ftb-library-forge.md); dormant against `emi`.

## Evidence

- `pack/mods/hpslib.pw.toml` (`hpslib-1.21.1-neoforge-1.10.0.jar`, sha1 `ce410b59b63dff91de5ed0299bef2239e7aaf706`, CurseForge `1852767` / `10574795`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and decompiled `DuelStickItem.java`, `HpTestCommands.java`.
- Runtime configs: `config/hpslib/{music,screen_fx,vfx}.toml`.
- Runtime inventory: `docs/mods/reference/data/hpslib.tsv` (`1` item).
