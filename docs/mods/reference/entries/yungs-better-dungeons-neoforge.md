+++
path = "mods/yungs-better-dungeons-neoforge.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# YUNG's Better Dungeons

YUNG's Better Dungeons (`betterdungeons`, `both` sides, `LGPLv3`, authors `YUNGNICKYOUNG, Acarii`) overhauls the corresponding vanilla structure (`5` TSV row(s), `389` jar files, `307` data, `7` assets, `58` decompiled Java files).

## In this pack

- **Build:** `YungsBetterDungeons-1.21.1-NeoForge-5.1.4.jar` (`sha1:73a660c13063450e555e5e2c015ae24d606b32b4`, CurseForge `1015112` / file `5954804`, `side = "both"`, `pack/mods/yungs-better-dungeons-neoforge.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "betterdungeons"`, `version = "1.21.1-NeoForge-5.1.4"`.
- **Dependencies:** Requires `minecraft`, `neoforge`, and `yungsapi`.
- **Mixins (`betterdungeons.mixins.json`):** `3` common.
- **Runtime config:** `config/betterdungeons-neoforge-1_21.toml`.

## Dimensions, biomes and structures

| Name | ID | Notes |
|---|---|---|
| Skeleton Dungeon | `betterdungeons:skeleton_dungeon` | yungsapi:yung_jigsaw, underground_structures; Obtain: betterdungeons:skeleton_dungeons spacing 92/46; 148 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+145) |
| Small Dungeon | `betterdungeons:small_dungeon` | yungsapi:yung_jigsaw, underground_structures; Obtain: betterdungeons:small_dungeons spacing 20/12; 148 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+145) |
| Small Nether Dungeon | `betterdungeons:small_nether_dungeon` | betterdungeons:small_nether_dungeon, underground_structures; Obtain: betterdungeons:small_nether_dungeons spacing 32/20; 37 biomes: betternether:bone_reef, betternether:crimson_glowing_woods, betternether:crimson_pinewood (+34) |
| Spider Dungeon | `betterdungeons:spider_dungeon` | betterdungeons:spider_dungeon, underground_structures; Obtain: betterdungeons:spider_dungeons spacing 88/44; 148 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+145) |
| Zombie Dungeon | `betterdungeons:zombie_dungeon` | yungsapi:yung_jigsaw, underground_structures; Obtain: betterdungeons:zombie_dungeons spacing 96/48; 148 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+145) |

## Integrations

- **Required library:** [YUNG's API](yungs-api-neoforge.md).

## Evidence

- `pack/mods/yungs-better-dungeons-neoforge.pw.toml` (`YungsBetterDungeons-1.21.1-NeoForge-5.1.4.jar`, sha1 `73a660c13063450e555e5e2c015ae24d606b32b4`, CurseForge `1015112` / file `5954804`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `betterdungeons.mixins.json`, and `docs/mods/reference/data/yungs-better-dungeons-neoforge.tsv` (`5` row(s)).
