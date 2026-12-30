+++
path = "mods/bclib-neoforge.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "config", "pack-override", "data"]
checked = 2026-12-30
gaps = []
+++

# BCLib: New Dawn

BCLib (`bclib`, `bclib-21.0.35.jar`, `both` sides, `MIT (CC BY-NC-SA 4.0 for some Assets)`, authors `Quiqueck, paulevs, Bulldog83, Raijin2312`) is the BetterX library supporting BetterNether and BetterEnd (`1` TSV row, `5` data files, `105` asset files, `134` lang keys including `38` tooltip/description/message/advancement keys).

## In this pack

- **Build:** `bclib-21.0.35.jar` (`sha1:80c9cd2365d85b65dc32a751a17a8e15cfe12795`, CurseForge `1422283` / file `10307133`, `side = "both"`, `pack/mods/bclib-neoforge.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "bclib"`, `version = "21.0.35"`, no `pack.mcmeta`.
- **Dependencies:** Declares `neoforge` (`[21.1.176,)`, `BOTH`), `minecraft` (`[1.21.1]`, `BOTH`), `wunderlib` (`[21.0,)`, `BOTH`), and `wover` (`[21.0,)`, `BOTH`) using legacy Forge `mandatory = true` syntax.
- **Bundled jar-in-jar (`META-INF/jarjar/metadata.json`):** `io.github.llamalad7:mixinextras-neoforge` `0.5.0` (`350` decompiled files).
- **Access transformer (`META-INF/accesstransformer.cfg`):** `47` lines opening surface rules, noise router data, registries, wood types, loot pools, POI types, and ingredients.
- **Mixins (`35` common, `13` client, `0` server across `3` configs):** `bclib.mixins.common.json` (`35` common), `bclib.mixins.client.json` (`13` client), `ui.mixins.client.json` (empty).
- **Jar data (`5` files):** `data/bclib/config/recipes.json` and `4` bonemeal block tags (`source/netherrack`, `target/end_stone`, `target/netherrack`, `target/obsidian`).
- **Pack override (`pack/config/bclib/client.json`, `modify_version = "21.0.26"`):** Sets `didShowWelcome = true`, `version.check = false`, `ui.showUpdateInfo = false`, `ui.forceBetterXPreset = false`, `ui.suppressExperimentalDialogOnLoad = true`, `ui.survives_on_hint = false`, and `auto_sync.displayModInfo = false`; retains `customFogRendering = true`, `netherThickFog = true`, and `FogDensity = 1.0`.
- **Runtime config (`config/bclib/main.json`):** `apply_patches = true`, `wooden_furniture = true`, `wooden_utility_blocks = true`, `vanilla_wooden_utility_blocks = true`.

## Creatures and NPCs

| Name | ID | Notes |
|---|---|---|
| Chair | `bclib:chair` | Internal seating entity (`entity.bclib.chair`) used by BetterX chairs and stools. |

## Technical behaviour

- Uses legacy Forge `mandatory = true` dependency entries in `META-INF/neoforge.mods.toml` rather than NeoForge `type = "required"`.
- `pack/config/bclib/client.json` suppresses BCLib's welcome screen, update prompts, experimental warning dialog, and forced BetterX world preset while keeping custom fog rendering enabled.

## Integrations

- **Required:** `wover` (`[21.0,)`), `wunderlib` (`[21.0,)`).
- **Used by:** [BetterNether](betternether-neoforge.md) and [BetterEnd](betterend-neoforge.md).

## Evidence

- `pack/mods/bclib-neoforge.pw.toml` (`bclib-21.0.35.jar`, sha1 `80c9cd2365d85b65dc32a751a17a8e15cfe12795`, CurseForge `1422283` / `10307133`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg` (`47` lines), `META-INF/jarjar/metadata.json`, and mixin config lists from dossier.
- `docs/mods/reference/data/bclib-neoforge.tsv` (`1` row).
- `pack/config/bclib/client.json` and runtime `.cache/mod-reference/server-config/bclib/main.json`.
