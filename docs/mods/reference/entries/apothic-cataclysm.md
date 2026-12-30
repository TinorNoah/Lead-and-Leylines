+++
path = "mods/apothic-cataclysm.pw.toml"
kind = "integration"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Apothic Cataclysm

Apothic Cataclysm (`apothic_cataclysm`, `apothic_cataclysm-1.2.0.jar`, `both` sides, LGPL-2.1, author `lcy0x1`) lets [apotheosis](apotheosis.md) bosses spawn wielding [lendercataclysm](lendercataclysm.md) weapons once the nearby player has earned the matching boss kill advancements. It registers **3** runtime items — all internal placeholder items from bundled JarJar library `mob_weapon_api` (`3` empty-obtain rows).

Required dependencies: `neoforge` `[21.1.61,)`, `minecraft` `[1.21.1,1.22)`, `cataclysm` `[0,)`, `apotheosis` `[0,)`. Bundled JarJar libraries: `l2core` (`3.0.8+8`), `l2serial` (`3.1.1`), `Registrate` (`MC1.21-1.3.0+63`), `mob_weapon_api` (`3.0.2`). `apothic_cataclysm.mixins.json` is empty (`0` mixins).

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Default config (`.cache/mod-reference/server-config/apothic_cataclysm-common.toml`, no pack override):**
  - `[spawn]`: `chanceToReplaceBossWeapon = 0.05`, `chanceToReplaceNormalWeapon = 0.5`, `dropChanceOverride = 0.1`.
  - `[weapon_toggles]`: `enableLaserGatling = false`, `enableGauntletOfMaelstrom = false`; all other 9 toggles `true` (`enableAncientSpear`, `enableCursedBow`, `enableWrathOfTheDesert`, `enableWitherAssultShoulderWeapon`, `enableVoidAssultShoulderWeapon`, `enableMeatShredder`, `enableSoulRender`, `enableInfernalForge`, `enableVoidForge`).
- **Upstream tag typo:** `ACTagGen.VALID_RANGED_TARGET` creates `apothic_cataclysm:valid_raged_bosses` (missing `n`), matching the shipped JSON tag `data/apothic_cataclysm/tags/entity_type/valid_raged_bosses.json`.

## Technical behaviour

- **Boss weapon replacement (`MobSpawnEventHandler`, `GroupPreset`, `WeaponSettings`):** On `EntityJoinLevelEvent` for mobs carrying persistent tag `apoth.boss`, tags the entity `apothic_cataclysm_checked`, checks weapon replacement chance (`1.0` if empty-handed, `chanceToReplaceBossWeapon` for existing Apothic weapons, `chanceToReplaceNormalWeapon` otherwise), validates the player's `cataclysm` kill advancements, and attaches AI goals via `VanillaMobManager.attachGoal`.
- **Eligible boss entity tags (`data/apothic_cataclysm/tags/entity_type/`):**
  - `valid_melee_bosses`: `zombie`, `drowned`, `husk`, `vindicator`, `zombified_piglin`, `wither_skeleton`.
  - `valid_raged_bosses`: `skeleton`, `stray`, `wither_skeleton`.
- **Lang:** 0 keys.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Bundled `mob_weapon_api` item (3) | `mob_weapon_api:laser_gatling` | Internal bundled-library placeholder item; no recipe/loot in runtime data. |
| Bundled `mob_weapon_api` item (3) | `mob_weapon_api:lifedrain_wand` | Internal bundled-library placeholder item; no recipe/loot in runtime data. |
| Bundled `mob_weapon_api` item (3) | `mob_weapon_api:twilight_wand` | Internal bundled-library placeholder item; no recipe/loot in runtime data. |

## Integrations

- **Required dependencies:** [apotheosis](apotheosis.md) and [lendercataclysm](lendercataclysm.md).
- **Bundled libraries:** `l2core`, `l2serial`, `Registrate`, `mob_weapon_api`.

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `apothic_cataclysm-1.2.0.jar` (`META-INF/neoforge.mods.toml`, `apothic_cataclysm.mixins.json`, `data/apothic_cataclysm/tags/entity_type/`).
- Decompiled source: `.cache/mod-reference/src/apothic-cataclysm/main/dev/xkmc/apothic_cataclysm/` (`init/ACModConfig.java`, `init/ACTagGen.java`, `content/group/WeaponSettings.java`, `event/MobSpawnEventHandler.java`).
- Config defaults: `.cache/mod-reference/server-config/apothic_cataclysm-common.toml`.
- Runtime data: `docs/mods/reference/data/apothic-cataclysm.tsv` (3 rows).
