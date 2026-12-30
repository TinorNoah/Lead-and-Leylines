+++
path = "mods/ftb-xmod-compat.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# FTB XMod Compat

FTB XMod Compat (`ftbxmodcompat`, `ftb-xmod-compat-neoforge-21.1.15.jar`, `both` sides, All Rights Reserved, author `FTB Team`) supplies cross-mod compatibility bridges for the FTB suite (`0` TSV rows, `0` lang keys, `0` mixins).

## In this pack

- **Build:** `ftb-xmod-compat-neoforge-21.1.15.jar` (`sha1:8c5fe7c6f070ef82603a9a95ee84bd6bfac4e38f`, CurseForge `889915` / file `10118842`, `side = "both"`, `pack/mods/ftb-xmod-compat.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):**
  - Required: `neoforge` (`[21.1.0,)`), `minecraft` (`[1.21.1,)`), `architectury` (`[13.0.8,)`, `AFTER`), [FTB Library](ftb-library-forge.md) (`ftblibrary` `[2101.1.41,)`, `AFTER`).
  - Explicitly `type = "optional"`: [FTB Quests](ftb-quests-forge.md), [FTB Chunks](ftb-chunks-forge.md), [FTB Ranks](ftb-ranks-forge.md), `ftbeconomy`, `jei`, `kubejs`, `luckperms` (`SERVER`), [Waystones](waystones.md), `sg_economy`.
- **Mixins / overrides:** None.
- **Runtime config (`ftbxmodcompat.snbt`):** `currency_selector = "default"`, `only_show_known_waystones = true`, `permission_selector = "default"`, `stage_selector = "default"`.

## Technical behaviour

- **Doc drift (`docs/mods/utility.md:84`):** Still lists `21.1.12`; the pack installs `21.1.15`.
- **Doc drift (`docs/mods/phase2-followups.md:18`, `docs/mods/configs.md:11`):** Both state `ftbxmodcompat` requires `kubejs`; in `21.1.15`'s `META-INF/neoforge.mods.toml`, `kubejs` explicitly declares `type = "optional"`.
- **Metadata note:** `pack.mcmeta` ships template `"Example Mod"` with legacy `pack_format = 9`.

## Integrations

- **Required:** `architectury` and [FTB Library](ftb-library-forge.md).
- **Optional bridges installed:** [FTB Quests](ftb-quests-forge.md), [FTB Chunks](ftb-chunks-forge.md), [FTB Ranks](ftb-ranks-forge.md), [Waystones](waystones.md), `jei`, `kubejs`.
- **Optional bridges not installed:** `ftbeconomy`, `luckperms`, `sg_economy`.

## Evidence

- `pack/mods/ftb-xmod-compat.pw.toml` (`ftb-xmod-compat-neoforge-21.1.15.jar`, sha1 `8c5fe7c6f070ef82603a9a95ee84bd6bfac4e38f`, CurseForge `889915` / `10118842`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`.
- Runtime config: `ftbxmodcompat.snbt`.
