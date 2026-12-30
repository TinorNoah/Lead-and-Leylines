+++
path = "mods/bosses-of-mass-destruction-forge.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-28
gaps = []
+++

# Bosses of Mass Destruction

Adds four bosses (Night Lich, Nether Gauntlet, Obsidilith, and Void Blossom), their four arenas, two locator items (`soul_star` and `void_lily`), a structure-reset potion (`brimstone_nectar`), three utility blocks (`mob_ward`, `levitation_block`, `monolith_block`), and two movement items (`earthdive_spear`, `charged_ender_pearl`). Its drops gate major tech and progression recipes in this pack.

## In this pack

- Build `BOMD-NeoForge-1.21-1.3.3.jar`, both sides, requires [CERBON's API](cerbons-api.md), [Cloth Config](cloth-config.md), and [GeckoLib](geckolib.md). Runtime config (`.cache/mod-reference/server-config/bosses_of_mass_destruction.json5`) uses defaults.
- **Pack recipes** (`pack/kubejs/server_scripts/fractured_realities_recipes.js`):
  - `bosses_of_mass_destruction:obsidian_heart` is required for `lead_leylines:gated_alchemistry_combiner`, `lead_leylines:gated_tempad`, `lead_leylines:cross_wanderers_fallen_shard`, `lead_leylines:keystone_6_apex`, and `kubejs:fracture_seal_voiderite`.
  - `bosses_of_mass_destruction:blazing_eye` is required for `lead_leylines:cross_fiery_wither_skull`, `lead_leylines:keystone_3_crucible`, and `kubejs:fracture_seal_netherite`.
  - `bosses_of_mass_destruction:void_lily` is required for `lead_leylines:keystone_4_chromatic`.
- **Quests**: `pack/config/ftbquests/quests/chapters/act1_scorched_crucible.snbt` asks for `blazing_eye`; `act1_astral_shatter.snbt` asks for `obsidian_heart`.
- **Structure spacing**: [Structurify](structurify.md) doubles spacing and separation across the pack, reflected in the runtime values below.
- **Hardmode**: BOMD bosses are **not** exempt from [Armageddon](armageddon.md)'s Hardmode scaling after the Bringer of Doom's second form dies (2.5× health, 2× damage).
- **No villager trades**: neither `VillagerTradesEvent` nor `WandererTradesEvent` appears in the jar.
- **No Armageddon tier locks**: `earthdive_spear` (+8 AD) is not in `armageddon_gear_tags.js`.

### Problems found

1. **Test mixins remain enabled in production.** Both `bosses_of_mass_destruction-common.mixins.json` and `bosses_of_mass_destruction.mixins.json` register `test.TestMixin` targeting `Minecraft.<init>` solely to log `"Common mixins are working..."` / `"NeoForge only mixins are working..."`.
2. **Global `ServerLevel.explode` and `NaturalSpawner` hooks.** `ExplosionMixin` queries nearby `monolith_block` entities/blocks on every server explosion (`±64` blocks), and `NaturalSpawnerMixin` checks nearby `mob_ward` blocks (`±64` blocks) on every natural mob spawn check.
3. **Unobtainable structure blocks.** `chiseled_stone_altar`, `gauntlet_blackstone`, `obsidilith_end_frame`, `obsidilith_rune`, `sealed_blackstone`, `vine_wall`, `void_blossom`, and `void_blossom_block` are structure blocks with no recipe or mined drop.

## Bosses, raids and events

| Boss | ID | Health / dmg / armor | Arena / summon / respawn | Notable attacks and drops |
|---|---|---|---|---|
| Night Lich | `bosses_of_mass_destruction:lich` | 300 / 9 / 0 (1500 XP, 0.2 HP/t idle) | `lich_tower`. Light 4 `chiseled_stone_altar` blocks with `soul_star` (dropped every 50 kills of 14 undead mob types) | Sets eternal night while alive (`eternalNighttime = true`). Fires `blue_fireball` (9 dmg + Slowness III 100 ticks) and `comet` (explosion 4.0). Drops `ancient_anima`, bone, book, diamond |
| Nether Gauntlet | `bosses_of_mass_destruction:gauntlet` | 250 / 16 / 8 (1000 XP, 0.5 HP/t idle) | `gauntlet_arena` (inside `sealed_blackstone`) | Energized punch (explosion 4.5), normal punch (`1.5×` explosion). Spawns ancient debris on death. Arena chest (`chests/gauntlet`) holds **`blazing_eye`** |
| Obsidilith | `bosses_of_mass_destruction:obsidilith` | 300 / 16 / 14 (1000 XP, 0.5 HP/t idle) | `obsidilith_arena`. Use an Ender Eye on `obsidilith_end_frame` (`EnderEyeUseMixin`) | Anvil attack (explosion 4.0). Spawns pillar on death (`spawnPillarOnDeath = true`). Arena chest (`chests/obsidilith`) holds **`obsidian_heart`** |
| Void Blossom | `bosses_of_mass_destruction:void_blossom` | 350 / 12 / 4 (1000 XP, 0.5 HP/t idle) | `void_blossom` structure (`void_blossom_block` spawner; heals via `void_blossom` blocks) | Fires `petal_blade` and `spore_ball`. Drops `void_thorn`, `crystal_fruit` |

- Any boss structure can be reset for refighting by drinking/using `bosses_of_mass_destruction:brimstone_nectar` nearby (80 tick / 4 s cd).
- Projectiles: `bosses_of_mass_destruction:{blue_fireball,charged_ender_pearl,comet,petal_blade,soul_star,spore_ball}`.

## Dimensions, biomes and structures

Final runtime spacing/separation values reflect [Structurify](structurify.md)'s 2× doubling.

| Structure | ID | Spacing / separation | Biomes | Boss / loot |
|---|---|---|---|---|
| Lich Tower | `bosses_of_mass_destruction:lich_tower` | 200 / 100 | 7 cold/snowy biomes | Night Lich; `ice` broken inside without Silk Touch is cleared to air (`IceBlockMixin`) |
| Gauntlet Arena | `bosses_of_mass_destruction:gauntlet_arena` | 64 / 32 | 37 Nether/BetterNether biomes | Nether Gauntlet; `chests/gauntlet` (`blazing_eye`, [Simply Swords](simply-swords.md) / [Simply More](simply-more.md) weapons) |
| Obsidilith Arena | `bosses_of_mass_destruction:obsidilith_arena` | 128 / 64 | 4 End biomes | Obsidilith; `chests/obsidilith` (`obsidian_heart`, [Simply Swords](simply-swords.md) / [Simply More](simply-more.md) weapons) |
| Void Blossom | `bosses_of_mass_destruction:void_blossom` | 128 / 48 | 167 Overworld/modded biomes | Void Blossom |

## Items and gear

| Name | ID | Stats / effect | Source |
|---|---|---|---|
| Ancient Anima | `bosses_of_mass_destruction:ancient_anima` | Crafting material (6 `bomd_nouveau` glyph recipes, `levitation_block`, `mob_ward`) | Night Lich drop |
| Blazing Eye | `bosses_of_mass_destruction:blazing_eye` | Crafting material (`blast_amplifier`, `levitation_block`, 6 `bomd_nouveau`/pack recipes) | `chests/gauntlet` |
| Obsidian Heart | `bosses_of_mass_destruction:obsidian_heart` | Crafting material (`earthdive_spear`, `mob_ward`, `blast_amplifier`, 11 recipes including 5 pack gates) | `chests/obsidilith` |
| Void Thorn | `bosses_of_mass_destruction:void_thorn` | Crafting material (`charged_ender_pearl`, `earthdive_spear`, 5 `bomd_nouveau` recipes) | Void Blossom drop |
| Crystal Fruit | `bosses_of_mass_destruction:crystal_fruit` | Food (4 nut / 9.6 sat); grants brief Regeneration and Resistance | Void Blossom drop |
| Soul Star | `bosses_of_mass_destruction:soul_star` | Locates `lich_tower` (100-cell search) and lights `chiseled_stone_altar` to summon Night Lich | Code drop every 50 kills of tagged undead mobs (`summonMechanic`) |
| Void Lily | `bosses_of_mass_destruction:void_lily` | Pollen points toward nearest Void Blossom arena. Used in `keystone_4_chromatic` | Craft (`lily_of_the_valley` + `amethyst_shard`) |
| Brimstone Nectar | `bosses_of_mass_destruction:brimstone_nectar` | Resets nearby boss structures on use (80 tick / 4 s cd) | Craft (`netherite_scrap`, `dragon_breath`, etc.) |
| Charged Ender Pearl | `bosses_of_mass_destruction:charged_ender_pearl` | Reusable ender pearl (180 tick / 9 s cd); grants brief Resistance after teleport | Craft (`void_thorn` + `ender_pearl`) |
| Earthdive Spear | `bosses_of_mass_destruction:earthdive_spear` | +8 AD / -2.9 spd / 250 dur. Short-range teleport through solid blocks | Craft (`obsidian_heart`, `void_thorn`, stick) |
| Table of Elevation | `bosses_of_mass_destruction:levitation_block` | Grants creative flight inside a `7×7` column (radius `3`, `tableOfElevationRadius`) | Craft |
| Staff of Suppression | `bosses_of_mass_destruction:mob_ward` | Blocks natural mob spawning in `±64` blocks (`NaturalSpawnerMixin`) | Craft |
| Blast Amplifier | `bosses_of_mass_destruction:monolith_block` | Multiplies explosion power by `1.3×` within `±64` blocks, non-stackable (`ExplosionMixin`) | Craft |
| Structure-only blocks (8) | `bosses_of_mass_destruction:{chiseled_stone_altar,gauntlet_blackstone,obsidilith_end_frame,obsidilith_rune,sealed_blackstone,vine_wall,void_blossom,void_blossom_block}` | Boss arena altars, frames, seals, barriers, and spawners (no survival recipe or drop) | Structure placement |

## Technical behaviour

- **Mixins**: `BossHealthOverlayMixin` (phase divider notches for Lich, Void Blossom, Obsidilith), `EnderEyeUseMixin` (activates `obsidilith_end_frame`), `ExplosionMixin` (`monolith_block` `1.3×` radius multiplier), `IceBlockMixin` (clears Lich Tower ice broken without Silk Touch), `LivingEntityMixin` (`bmd_makeShieldPiercingUnshieldable`), `NaturalSpawnerMixin` (`mob_ward` spawn blocking), and leftover `test.TestMixin` loggers.

## Integrations

| Mod | Connection |
|---|---|
| [CERBON's API](cerbons-api.md), [Cloth Config](cloth-config.md), [GeckoLib](geckolib.md) | Hard dependencies |
| [BOMD Nouveau](bomd-nouveau.md) | 11 Ars Nouveau glyph recipes consume BOMD boss drops |
| [Alchemistry](alchemistry.md), [Tempad](tempad.md), [Armageddon](armageddon.md) | Pack scripts gate Alchemistry Combiner, Tempad, and 6 Act I/II recipes on `obsidian_heart`, `blazing_eye`, and `void_lily`; bosses scale in Hardmode |
| [Simply Swords](simply-swords.md), [Simply More](simply-more.md) | Weapons appear in `gauntlet` and `obsidilith` chests |
| [Structurify](structurify.md) | Doubles structure spacing |

## Needs a runtime test

- Confirm whether `soul_star` counter progress is per-player or global in multiplayer.

## Evidence

- Jar `BOMD-NeoForge-1.21-1.3.3.jar` (`sha1:446ff63afb858ad49149d24b72541739de83d38d`), `.cache/mod-reference/server-config/bosses_of_mass_destruction.json5`.
- Code: `SoulStarItem.java`, `BrimstoneNectarItem.java`, `ChargedEnderPearlItem.java:39`, `MonolithBlock.java:161-164`, `MobWardBlock.java:232-234`, `ObsidilithSummonBlock.java`, `VoidBlossomBlock.java`, mixins (`BossHealthOverlayMixin`, `EnderEyeUseMixin`, `ExplosionMixin`, `IceBlockMixin`, `LivingEntityMixin`, `NaturalSpawnerMixin`, `TestMixin`).
- Pack overrides: `pack/kubejs/server_scripts/fractured_realities_recipes.js:43,112,292,324,402,421,448,490,492`, `pack/config/ftbquests/quests/chapters/act1_{scorched_crucible,astral_shatter}.snbt`, runtime `recipes.json`, `loot.json`, `structure_sets.json`.
