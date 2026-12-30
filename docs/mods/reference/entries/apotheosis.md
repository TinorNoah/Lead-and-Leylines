+++
path = "mods/apotheosis.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Apotheosis

Apotheosis (`apotheosis`, `Apotheosis-1.21.1-8.9.1.jar`, `both` sides) adds World Tiers (`haven`, `frontier`, `ascent`, `summit`, `pinnacle`), affix loot with rarities, socketable gems, Apothic Invaders (mini-bosses), Rogue Spawners, Boss Towers, sigils, potion charms, and tiered Gateways to Eternity. It registers 213 TSV IDs: 99 affixes, 1 block (`boss_spawner`), 1 helper entity (`tiered_gateway`), 5 gateways, 23 gems, 31 invaders, 49 items/blocks, and 4 structures.

Required dependencies: `apothic_attributes`, `placebo`. Includes 823 Patchouli guide files (`apoth_chronicle`).

## In this pack

- **World Tier progression gated to Armageddon (`pack/global_packs/required_data/lead-leylines-fractured-realities/data/apotheosis/advancement/progression/{frontier,ascent,summit,pinnacle}.json` + `pack/kubejs/server_scripts/dimension_locks_and_collisions.js:121-136`):** Overrides four tier advancements to add a required `keeper_gate` criterion granted when the player earns the corresponding Keeper/story advancement:
  - `frontier` ← `armageddon_mod:the_gold_keeper` (plus wearing Common+ gear in all 5 slots).
  - `ascent` ← `armageddon_mod:overworld_conqueror` (plus Uncommon+ gear and killing an Apothic Invader).
  - `summit` ← `armageddon_mod:the_elvenite_keeper` (plus Rare+ gear and killing the Wither).
  - `pinnacle` ← `lead_leylines:act1_anchor_failed` (plus Epic+ gear and killing the Ender Dragon).
  - `apotheosis.cfg` keeps `"Enable Manual World Tier Changes" = true`, which only allows switching between tiers where `WorldTier.isUnlocked` (`ApothMiscUtil.hasAdvancement`) returns `true`.
- **Loot category overrides & overlap fix (`pack/global_packs/required_data/lead-leylines-load-fixes/`):**
  - `data/apotheosis/data_maps/item/loot_category_overrides.json`: maps `born_in_chaos_v1:pumpkinhandgun`, `twilightforest:block_and_chain`, and `twilightforest:cube_of_annihilation` to `apotheosis:bow`.
  - `data/apotheosis_modern_ragnarok/extra_gem_bonuses/core/brawlers_classic.json`: disabled via `neoforge:false` to avoid overlapping gem bonus categories.
- **Flight disabled by addon:** `apotheosis-no-flight` (`apotheosisnoflight-1.21.1-1.0.0.jar`) disables Apotheosis flying potions, flying potion charms, creative flight affixes, hides flying items from creative tabs, and strips flying loot (all 5 config toggles default to `true`).
- **Config overrides:**
  - `pack/config/apotheosis/apothic_enchanting.cfg`: sets `"Enable Inlined Enchantment Descriptions" = true` (default `false`).
  - `pack/config/grimsoul-common.toml:164`: `apotheosisGearChance = 0.05`.
- **Progression recipes & quests:** `pack/kubejs/server_scripts/fractured_realities_recipes.js:495` uses `apotheosis:godforged_pearl` in `kubejs:fracture_seal_blood`. `pack/config/ftbquests/quests/chapters/magic_arcane_schools.snbt:196` tracks `godforged_pearl`; `reward_tables/fracture_mastery_cache.snbt:34` rewards `gem_dust`.
- **Key server configs:**
  - `.cache/mod-reference/server-config/apotheosis/apotheosis.cfg`: `Generation Dimension Whitelist = [overworld]`, `Boss Spawn Cooldown = 3600`, `Boss Announcement Range = 140.0`, `Boss Glowing On Spawn = true`, `Boss Auto-Aggro = false`, `Invader Wing Chance = 0.33`, `Elite Wing Chance = 0.15`, `Spawner Value Chance = 0.11`, `Underground Trader = true`, `Upgrade Sigil Cost = 2` (`225` levels), `Reroll Sigil Cost = 1` (`175` levels), `Restrict Charms to Curios = false`, `Cleave Players = false`, `Curse Boss Items = false`, `Enable Manual World Tier Changes = true`.
  - `.cache/mod-reference/server-config/apotheosis_balance-common.toml`: `apotheosisMultiplier = 1.0`, `affixRollChance = 1.0`, `dropLowestRarities = 0`, `dropHighestRarities = 0`, all 4 balance toggles `true` (`enchantmentRounding = "ALWAYS_CEIL"`, `potionRounding = "ALWAYS_CEIL"`).
- **Empty `obtain` items (4 in TSV):**
  - `apotheosis:potion_charm`: crafted via custom `PotionCharmRecipe` (`ApothRecipeProvider.java:434`) and `CharmInfusionRecipe` (flying variants blocked by `apotheosis-no-flight`).
  - `apotheosis:sigil_of_supremacy`: rewarded every 100 waves (`OnlyOnEveryNWaves(100)`) of `apotheosis:endless_invader` (`ApothGateProvider.java:504-505`).
  - `apotheosis:sigil_of_malice`: drops from `data/apotheosis/loot_table/entity/{boss_drops,rare_boss_drops}.json` (not linked to a static entity table in TSV) and is used in `MaliceRecipe`, `summit_spawner_upgrade_rune`, and `tiered/pinnacle` gateway recipes (`ApothRecipeProvider.java:555-571`).
  - `apotheosis:boss_summoner`: creative/tab item (`Apotheosis.java:207`) with no survival recipe or loot table in the jar.

### Problems found

- **Stale pin note in `docs/mods/rules.md:52`:** Lists `Apotheosis 8.9.0` while the installed build is `Apotheosis-1.21.1-8.9.1.jar`.
- **Contradiction in `docs/mods/deferred.md:33`:** States `Apothic Category Compat` was removed on 2026-09-27, yet `pack/mods/apothic-category-compat.pw.toml` (`apothic_category_compat-2.1.0.jar`) is currently installed alongside `lead-leylines-load-fixes`'s `loot_category_overrides.json`.

## Technical behaviour

- **Mixins (`apotheosis.mixins.json`, `JAVA_21`):** 18 common mixins (`AbstractSkeletonMixin`, `AnyHolderSetMixin`, `AttributeInstanceMixin`, `BaseSpawnerAccessor`, `DamageSourceMixin`, `EnchantmentHelperMixin`, `EndDragonFightMixin`, `EntityMixin`, `GLMProviderMixin`, `GoldToolsHaveFortuneModuleMixin`, `ItemStackMixin`, `LivingEntityInvoker`, `LivingEntityMixin`, `MHFMixinLivingEntity`, `MobMixin`, `SmithingMenuMixin`, `WandererSpawnerMixin`, `WitherSkullBlockMixin`) and 5 client mixins.
- **Global Loot Modifiers (6):** `affix_conversion`, `affix_hook`, `affix_loot_injection`, `gem_entity_drops`, `gem_entity_drops_from_real_players`, `gem_loot_injection` (registered via `data/neoforge/loot_modifiers/global_loot_modifiers.json`).
- **Worldgen:** `Generation Dimension Whitelist` restricts Apotheosis bosses/towers to `overworld`. `apotheosis` also bundles `data/apothic_spawners/` recipes and loot tables.

## Bosses, raids and events

| Group | IDs | Notes |
| --- | --- | --- |
| Apothic Invaders | `apotheosis:{overworld/bogged,overworld/bogged_in_wet,overworld/breeze,overworld/enderman,overworld/husk,overworld/husk_in_dry,overworld/skeleton,overworld/stray,overworld/stray_in_cold,overworld/vindicator,overworld/wolf,overworld/zombie,the_end/enderman,the_end/endermite,the_end/evoker,the_end/phantom,the_end/shulker,the_nether/blaze,the_nether/piglin,the_nether/piglin_brute,the_nether/wither_skeleton,the_nether/zoglin,the_nether/zombified_piglin,twilight/carminite_golem,twilight/goblin_knight,twilight/helmet_crab,twilight/kobold,twilight/redcap,twilight/redcap_sapper,twilight/skeleton,twilight/skeleton_druid}` | 31 tiered boss invader templates across Overworld, Nether, and The End (`overworld/*`, `the_nether/*`, `the_end/*`, plus wet/dry/cold variants). |
| Gateways | `apotheosis:{endless_invader,tiered/ascent,tiered/frontier,tiered/pinnacle,tiered/summit}` | `endless_invader` (drops `sigil_of_supremacy` every 100 waves) and 4 tiered gateways (`frontier`, `ascent`, `summit`, `pinnacle`). |
| Gateway entity | `apotheosis:tiered_gateway` | Helper entity hosting Apotheosis tiered gateways. |

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Structures | `apotheosis:{tower_leaf,tower_main,tower_sand,tower_spruce}` | 4 boss tower structures (`tower_leaf`, `tower_main`, `tower_sand`, `tower_spruce`), generated in `overworld`. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Affixes (1) | `apotheosis:{armor/attribute/adamantine,armor/attribute/aquatic,armor/attribute/blessed,armor/attribute/elastic,armor/attribute/fireproof,armor/attribute/fortunate,armor/attribute/gravitational,armor/attribute/ironforged,armor/attribute/oxygenated,armor/attribute/spiritual,armor/attribute/stalwart,armor/attribute/steel_touched,armor/attribute/timekeeping,armor/attribute/unbound,armor/attribute/windswept,armor/attribute/winged,armor/dmg_reduction/blast_forged,armor/dmg_reduction/blockading,armor/dmg_reduction/deflective,armor/dmg_reduction/feathery,armor/dmg_reduction/grounded,armor/dmg_reduction/runed,armor/mob_effect/blinding,armor/mob_effect/bolstering,armor/mob_effect/bursting,armor/mob_effect/nimble,armor/mob_effect/revitalizing,boots/ability/steadfast,boots/ability/surefooted,boots/ability/unhurried,breaker/ability/enlightened,breaker/ability/sandforming,breaker/ability/stoneforming,breaker/ability/supermassive,breaker/attribute/destructive,breaker/attribute/experienced,breaker/attribute/lengthy,breaker/attribute/submerged,breaker/effect/omnetic,breaker/effect/radial,breaker/enchantment/prosperous,breaker/mob_effect/spelunkers,breaker/mob_effect/swift,generic/attribute/lucky,generic/telepathic,melee/attribute/berserking,melee/attribute/forceful,melee/attribute/giant_slaying}` | 99 affix definitions across armor, weapons, bows, breakers, and shields; full stats in `apotheosis.tsv`. |
| Affixes (2) | `apotheosis:{melee/attribute/glacial,melee/attribute/graceful,melee/attribute/infernal,melee/attribute/intricate,melee/attribute/lacerating,melee/attribute/lengthy,melee/attribute/murderous,melee/attribute/piercing,melee/attribute/vampiric,melee/attribute/violent,melee/cleaving,melee/executing,melee/festive,melee/mob_effect/bloodletting,melee/mob_effect/caustic,melee/mob_effect/elusive,melee/mob_effect/omniscient,melee/mob_effect/sophisticated,melee/mob_effect/weakening,melee/thunderstruck,ranged/attribute/agile,ranged/attribute/elven,ranged/attribute/streamlined,ranged/attribute/windswept,ranged/enchantment/prosperous,ranged/magical,ranged/mob_effect/acidic,ranged/mob_effect/blighted,ranged/mob_effect/deathbound,ranged/mob_effect/ensnaring,ranged/mob_effect/fleeting,ranged/mob_effect/grievous,ranged/mob_effect/ivy_laced,ranged/mob_effect/shulkers,ranged/spectral,shears/effect/gardening,shears/effect/leafforming,shield/attribute/ironforged,shield/attribute/stalwart,shield/attribute/steel_touched,shield/catalyzing,shield/mob_effect/devilish,shield/mob_effect/galvanizing,shield/mob_effect/reinforcing,shield/mob_effect/venomous,shield/mob_effect/withering,shield/psychic,shield/retreating}` | 99 affix definitions across armor, weapons, bows, breakers, and shields; full stats in `apotheosis.tsv`. |
| Affixes (3) | `apotheosis:{weapon/attribute/nullifying,weapon/attribute/runebreaking,weapon/attribute/shredding}` | 99 affix definitions across armor, weapons, bows, breakers, and shields; full stats in `apotheosis.tsv`. |
| Gems | `apotheosis:{core/ballast,core/brawlers,core/breach,core/combatant,core/guardian,core/lightning,core/lunar,core/samurai,core/slipstream,core/solar,core/splendor,core/tyrannical,core/warlord,overworld/earth,overworld/royalty,overworld/verdant_ruin,the_end/endersurge,the_end/mageslayer,the_nether/blood_lord,the_nether/inferno,the_nether/molten_breach,twilight/forest,twilight/queen}` | 23 socketable gems (`core/*`, `overworld/*`, `the_nether/*`, `the_end/*`). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Boss spawner block | `apotheosis:boss_spawner` | Technical spawner block inside Boss Towers. |
| Items, stations, sigils & gems | `apotheosis:{arcane_sands,ascent_spawner_upgrade_rune,augmenting_table,boss_summoner,burning_spawner_rune,diamond_upgrade_smithing_template,echoing_spawner_rune,ender_gem_case,frontier_spawner_upgrade_rune,gem,gem_case,gem_cutting_table,gem_dust,gem_fused_slate,god_fused_pearl,godforged_pearl,gold_upgrade_smithing_template,ignore_conditions_spawner_rune,ignore_light_spawner_rune,ignore_players_spawner_rune,infused_spawner_rune,initial_health_spawner_rune,iron_upgrade_smithing_template,luminous_crystal_shard,music_disc_flash,music_disc_glimmer,music_disc_shimmer,mysterious_scrap_metal,no_ai_spawner_rune,pinnacle_spawner_upgrade_rune,potion_charm,redstone_control_spawner_rune,reforging_table,salvaging_table,sigil_of_enhancement,sigil_of_malice,sigil_of_rebirth,sigil_of_socketing,sigil_of_supremacy,sigil_of_unnaming,sigil_of_withdrawal,silent_spawner_rune,simple_reforging_table,spawn_range_spawner_rune,spawner_chain,spawner_rune,summit_spawner_upgrade_rune,timeworn_fabric,youthful_spawner_rune}` | 49 items/blocks including Reforging/Salvaging/Augmenting/Gem Cutting tables, sigils, rarities/materials (`godforged_pearl`, `gem_dust`, `sigil_*`), `potion_charm`, and `boss_summoner`. |

## Integrations

- **Required dependencies:** [apothic-attributes](apothic-attributes.md), [placebo](placebo.md).
- **Installed Apotheosis stack & compat:** [apothic-enchanting](apothic-enchanting.md), [apothic-spawners](apothic-spawners.md), [apothic-compats](apothic-compats.md), [apothic-cataclysm](apothic-cataclysm.md), [apothic-category-compat](apothic-category-compat.md), [apothic-tooltip-cleanup](apothic-tooltip-cleanup.md), [apotheosis-balance-configurator](apotheosis-balance-configurator.md), [apotheosis-modern-ragnarok](apotheosis-modern-ragnarok.md), [apotheosis-no-flight](apotheosis-no-flight.md), [apotheosis-x-irons-spellbooks-compat](apotheosis-x-irons-spellbooks-compat.md), [apotheosis-x-point-blank-compat](apotheosis-x-point-blank-compat.md), [kaelos-gems-apotheosis-addon](kaelos-gems-apotheosis-addon.md), [fallen-gems-affixes](fallen-gems-affixes.md), [gateways-to-eternity](gateways-to-eternity.md), [neovitae](neovitae.md), [grim-soul-industries](grim-soul-industries.md).

## Needs a runtime test

- Confirm `apotheosis:sigil_of_malice` drops properly from `entity/boss_drops.json` and `entity/rare_boss_drops.json` during Apothic Invader kills.
- Verify `apothic-category-compat` (`2.1.0`) produces no `DataMapLoader` errors alongside `lead-leylines-load-fixes`'s `loot_category_overrides.json`.
- Confirm `keeper_gate` criteria unlock cleanly in co-op when switching World Tiers manually.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/apotheosis/main/`: `WorldTier.java:103-111`, `ApothRecipeProvider.java:434,555-571`, `ApothGateProvider.java:504-505`, `Apoth.java:364-376`, `Apotheosis.java:164-165,207`.
- Addon source: `.cache/mod-reference/src/apotheosis-no-flight/main/dev/texbio/apotheosisnoflight/Config.java`.
- Jar metadata & data: `Apotheosis-1.21.1-8.9.1.jar` (`apotheosis.mixins.json`, 6 GLM files, 823 Patchouli files).
- Pack files: `pack/global_packs/required_data/lead-leylines-fractured-realities/data/apotheosis/advancement/progression/{frontier,ascent,summit,pinnacle}.json`, `pack/kubejs/server_scripts/dimension_locks_and_collisions.js:121-136`, `fractured_realities_recipes.js:495`, `pack/global_packs/required_data/lead-leylines-load-fixes/data/apotheosis/data_maps/item/loot_category_overrides.json`, `pack/config/apotheosis/apothic_enchanting.cfg`, `pack/config/grimsoul-common.toml:164`.
- Configs: `.cache/mod-reference/server-config/apotheosis/apotheosis.cfg`, `.cache/mod-reference/server-config/apotheosis_balance-common.toml`.
- Runtime data: `docs/mods/reference/data/apotheosis.tsv` (213 rows).
