+++
path = "mods/tacz-turrets.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# TACZ Turrets

TACZ Turrets (`tacz_turrets`, `tacz_turrets-neoforge-4.7.0-1.21.1.jar`, `both` sides) adds placeable automated turrets that mount TaCZ guns, draw ammo from storage beneath them, and support camo skins, dyes, banners, and a Laser Designator. It registers 35 TSV IDs: 1 block (`tacz_turrets:turret_workbench`), 2 entities (`tacz_turrets:sentry_turret`, `tacz_turrets:turret`), and 32 items.

Required dependencies: `geckolib`, `smartbrainlib`, `tacz`. Bundled JarJar libraries (2): `geckolib-neoforge-1.21.1-4.9.4`, `SmartBrainLib-neoforge-1.21.1-1.16.11`.

## In this pack

- **No pack overrides or KubeJS rules:** Uses generated defaults.
- **Common config (`.cache/mod-reference/server-config/tacz_turrets-common.toml`):** `identicalTurrets = false`. All 10 available tiers are enabled (`modern`, `industrial`, `scrap`, `tactical`, `brass`, `basic`, `advanced`, `elite`, `ultimate`, `oritech`). `steel` is omitted because `immersiveengineering` is not installed.
- **Server config (`.cache/mod-reference/server-config/tacz_turrets-server.toml`):**
  - **Ammo & damage:** `consumeAmmo = true`, `pullAmmoFromStorage = true`, `turretsTakeDamage = true`, `dropItemsOnDeath = true`, `dropTurretOnDeath = false`, `repairItems = ["minecraft:iron_bars"]`, `turretDamageMultiplier = 1.0`, `pvpDamageMultiplier = 1.0`, `damagePlayers = true`, `creditKillsToOwner = true`, `maxTurretsPerPlayer = 0` (unlimited).
  - **Permissions & targeting:** `alliesHavePerms = true`, `alliesCannotBeDamaged = true`, `ownerTakesNoDamage = true`, `opBypass = true`, `respectTeams = true`, `protectOwner = true`, `betterTargeting = true`, `targetAllMobs = false`, `targetNeutralMobs = true`, `targetInvisible = false`, `lockOnDelay = true`, `retaliateTargeting = "CLEAR_ON_DEATH"`, `retaliationTimer = 30`, `fireRateStats = false`, `rotationFireRate = true` (`fullFireRateRotation = 64` RPM for Brass turrets), `laserLockOn = false`.
  - **Sentries:** `surfaceSentrySpawns = false`, `caveSentrySpawns = false`, `moddedSentryTurrets = false`, `sentriesTargetTurrets = true`, `sentriesTargetMobs = false`, `sentryMaterialDrops = true`, `sentryExperience = 0`.
  - **Immunities:** `fireImmune = true`, `lavaImmune = false`, `explosionImmune = false`; immune to 9 debuffs (`poison`, `wither`, `weakness`, `blindness`, `darkness`, `hunger`, `mining_fatigue`, `nausea`, `slowness`).
- **Empty `obtain` items (2 in TSV; 30 crafted via `tacz:gun_smith_table_crafting`):**
  - `tacz_turrets:sentry_turret_spawn_egg` — creative-only spawn egg.
  - `tacz_turrets:steel_turret` — recipe (`data/tacz_turrets/recipe/steel_turret.json`) requires `immersiveengineering` components and is gated by `tacz_turrets:turret_enabled` (`steel`, omitted from config).
- **Note on dossier vs TSV:** The automated dossier reported `32` items with no recipe/loot/trade because it missed `tacz:gun_smith_table_crafting`; the final runtime TSV records `30` craftable items and `2` empty.

### Problems found

- **Unobtainable `steel_turret` registered in item pool:** `tacz_turrets:steel_turret` requires `immersiveengineering` items (not installed) and has no enabled config entry.
- **No per-player turret cap:** `maxTurretsPerPlayer = 0` allows unlimited turrets per player.

## Technical behaviour

- **Mixins (`mixins.tacz_turrets.json`):** 11 common (`AmmoCheckMixin`, `BulletProtectionMixin`, `ChunkGeneratorMixin`, `CreativeModeTabsAccessor`, `DeathMessageMixin`, `FireRateMixin`, `InaccuracyMixin`, `ReloadSpeedMixin`, `ShootSoundMixin`, `StructureStartMixin`, `TurretWorkbenchBlockMixin`) and 3 client (`BlockModelShaperMixin`, `GunSmithTableScreenMixin`, `HumanoidModelMixin`).
- **Turret Workbench recipe:** `data/tacz_turrets/recipe/turret_workbench.json` crafts `tacz:workbench_b` with `minecraft:custom_data` `{BlockId: "tacz_turrets:turret_workbench"}` (`iron_bars` + `crafting_table` + `#c:ingots/iron`).
- **Turret tier stats (from `.cache/mod-reference/server-config/tacz_turrets-server.toml`):**

| Tier | Power | HP | Armor | Range (Sniper) | Inaccuracy | Reload | Fire rate |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `scrap` | None | `120` | `2.0` | `48` (`96`) | `2.0` | `1.0` | `0.8` |
| `modern` | None | `200` | `6.0` | `64` (`128`) | `1.0` | `1.0` | `1.0` |
| `industrial` | None | `300` | `10.0` | `56` (`112`) | `1.5` | `1.1` | `0.9` |
| `tactical` | None | `220` | `8.0` | `72` (`144`) | `0.75` | `1.25` | `1.15` |
| `brass` | Create cogwheel | `200` | `6.0` | `64` (`128`) | `1.0` | `1.0` | `1.0` |
| `basic` | FE (`10`/shot, `1`/t idle) | `200` | `6.0` | `64` (`128`) | `1.0` | `1.0` | `1.0` |
| `advanced` | FE (`10`/shot, `1`/t idle) | `250` | `8.0` | `72` (`144`) | `0.8` | `1.1` | `1.05` |
| `elite` | FE (`10`/shot, `1`/t idle) | `300` | `10.0` | `80` (`160`) | `0.6` | `1.2` | `1.1` |
| `ultimate` | FE (`10`/shot, `1`/t idle) | `400` | `14.0` | `96` (`192`) | `0.4` | `1.35` | `1.2` |
| `oritech` | FE (`10`/shot, `1`/t idle) | `200` | `6.0` | `64` (`128`) | `1.0` | `1.0` | `1.0` |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Turret entities | `tacz_turrets:{sentry_turret,turret}` | Base stats `200` HP, `6` armor; `sentry_turret` surface/cave spawns disabled in config. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Block | `tacz_turrets:turret_workbench` | Crafted as `tacz:workbench_b` with `BlockId` custom data component. |
| Turret items | `tacz_turrets:{advanced_turret,basic_turret,brass_turret,elite_turret,industrial_turret,modern_turret,oritech_turret,scrap_turret,steel_turret,tactical_turret,ultimate_turret}` | 11 items (`10` craftable via Turret Workbench; `steel_turret` requires uninstalled `immersiveengineering`). |
| Camo skins | `tacz_turrets:{acacia_camo,autumn_camo,badlands_camo,birch_camo,cherry_camo,dark_oak_camo,desert_camo,end_camo,forest_camo,jungle_camo,mangrove_camo,nether_camo,night_camo,oak_camo,ocean_camo,snow_camo,spruce_camo,swamp_camo,urban_camo}` | 19 consumable camo items (`consumeCamos = true`), all craftable via `tacz:gun_smith_table_crafting`. |
| Utility & spawn egg | `tacz_turrets:{laser_designator,sentry_turret_spawn_egg}` | `laser_designator` craftable; `sentry_turret_spawn_egg` creative-only. |

## Integrations

- **Required dependencies:** [timeless-and-classics-zero](timeless-and-classics-zero.md), [geckolib](geckolib.md) (bundled `4.9.4`), `smartbrainlib` (bundled `1.16.11`).
- **Power / tier integrations:** [create](create.md) (`brass_turret` uses rotational power from adjacent small cogwheel), [oritech](oritech.md) (`oritech_turret` uses `oritech` machine plating, motor, and processing unit).

## Needs a runtime test

- Confirm `respectTeams = true` and `alliesCannotBeDamaged = true` properly spare FTB Teams / Open Parties and Claims allies.
- Verify the `tacz:workbench_b` Turret Workbench recipe appears cleanly in JEI/EMI and places the turret crafting table.

## Evidence

- Jar metadata & data: `tacz_turrets-neoforge-4.7.0-1.21.1.jar` (`mixins.tacz_turrets.json`, `data/tacz_turrets/recipe/{turret_workbench,steel_turret,steel_turret_identical,oritech_turret}.json`).
- Configs: `.cache/mod-reference/server-config/tacz_turrets-{common,server}.toml`.
- Runtime data: `docs/mods/reference/data/tacz-turrets.tsv` (35 rows).
