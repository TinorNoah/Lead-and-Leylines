+++
path = "mods/born-in-configuration.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Born In Configuration

Born In Configuration (`borninconfiguration`, `borninconfig-NEO.jar`, `both` sides, MIT License, author `The Crimson`) adds configuration toggles and per-item stat overrides for [Born in Chaos](born-in-chaos.md) (`0` TSV rows, `1` data file, `1` asset file, `12` lang keys, `40` main decompiled source files).

## In this pack

- **Build:** `borninconfig-NEO.jar` (`sha1:5e92e6a56a28a131bfb2a70f820f2d8777123624`, CurseForge `1019091` / file `9088938`, `side = "both"`, `pack/mods/born-in-configuration.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "borninconfiguration"`, `version = "4.0"`, no `pack.mcmeta`.
- **Dependencies:** Requires `neoforge` (`[21,)`, `BOTH`), `minecraft` (`[1.21.1,1.22)`, `BOTH`), and `born_in_chaos_v1` (`[1.7.6,)`, `BEFORE`, `BOTH`).
- **Bundled jar-in-jar:** `mixinextras-neoforge-0.5.4` (`353` decompiled files).
- **Mixins (`borninconfiguration.mixins.json`, `defaultRequire = 1`):** `23` common mixins (`AxeAttackMixin`, `CursedMarkAttack`, `HenchmanAttackMixin`, `InfestedDiamonds`, `MissionerRain`, `RottenConsumption`, `SoulStratisfaction`, `SpiritsDissapearInSun`, and related Born in Chaos patches), `0` client, `0` server.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/borninconfiguration-general.toml`):**
  - `[General]`: `ROTTEN_CONSUMPTION_ENABLED = true`, `SOUL_STRATIFICATION_EFFECT_ENABLED = true`, `SPIRIT_DISSAPPEAR_IN_SUN_ENABLED = true`, `RETALLIATION_ENABLED = true`, `INFESTED_DIAMONDS_ENABLED = true`, `WARNING_SPAWN_ENABLED = true`, `NAUGHTINESS_ENABLED = true`, `CHILLING_HORROR_ENABLED = false`, `CHAOTIC_SPRING_ENABLED = false`.
  - `[Weapons]`: `PHANTOM_BOMB_COUNT = 2`, `UPGRADED_PUMPKIN_PISTOL_COOLDOWN = 1`, `PUMPKIN_PISTOL_COOLDOWN = 2`, `PUMPKIN_STAFF_SUMMON_AMOUNT = 1`.
  - Per-weapon and per-armor override sections (`[Weapons.*]`, `[Armor.*]`) remain at `-1` (keeping Born in Chaos defaults).

## Technical behaviour

- All runtime flags stay at Born in Chaos's default behavior, leaving the mod as an available tuning layer without altering weapon/armor stats out of the box.

## Integrations

- **Required:** [Born in Chaos](born-in-chaos.md) (`born_in_chaos_v1` `[1.7.6,)`, loaded `BEFORE`).

## Evidence

- `pack/mods/born-in-configuration.pw.toml` (`borninconfig-NEO.jar`, sha1 `5e92e6a56a28a131bfb2a70f820f2d8777123624`, CurseForge `1019091` / `9088938`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `borninconfiguration.mixins.json`, and runtime `.cache/mod-reference/server-config/borninconfiguration-general.toml`.
