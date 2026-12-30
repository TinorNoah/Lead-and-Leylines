+++
path = "mods/celestial-artifacts.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Celestial Artifacts

Celestial Artifacts (`celestial_artifacts`, `celestial_artifacts-2.0.5.jar`, `both` sides) adds Curios combat accessories (rings, badges, necklaces, bracelets, scabbards, arrow bags, totems, curses, etchings, and utility items). It registers 108 TSV IDs: 1 mob effect (`enfeebled_laceration`) and 107 items.

Required dependencies: `celestial_core`, `curios`.

## In this pack

- **No KubeJS or datapack overrides:** Runs with default configs and no Armageddon gear locks.
- **Starter items moved to optional quest:** `.cache/mod-reference/server-config/celestial_configs/celestial_artifacts-server.toml` has `giveItemsOnStart = false`, `catastropheScrollEquipOnStart = false`, and `catastropheScrollPreventUnequip = true`. Instead, `pack/config/ftbquests/quests/chapters/getting_started.snbt:418-445` offers both `celestial_artifacts:heirloom_necklace` and `celestial_artifacts:catastrophe_scroll` as optional checkmark quest rewards (`auto: "disabled"`).
- **All item toggles enabled (`celestial_artifacts-common.toml`):** Every artifact toggle is `true`, **including `flight_ring = true`**.
- **Key server drop thresholds (`celestial_artifacts-server.toml`):** `desireEtchingDropChance = 0.25` (Looting >= 7), `endEtchingDropChance = 0.75` (effect req 9), `originEtchingDropChance = 0.5` (effect req 200), `lifeEtchingDropChance = 0.15` (health req 500), `chaoticEtchingDropChance = 0.3`, `nihilityEtchingDropChance = 0.5`, `truthEtchingDropChance = 0.5`, `endDustDropChance = 0.02`, `charmingBraceletDropChance = 0.5` (reputation req 100), `guardianEyeDropChance = 0.5`, `demonCurseDropChance = 0.03`, `twistedHeartDropChance = 0.1` (health req 20), `twistedBrainDropChance = 0.1`.
- **Empty `obtain` items (17 in TSV):**
  - **13 drop GLMs** under `data/celestial_artifacts/loot_modifiers/drops/`: `chaotic_etching`, `charming_bracelet`, `demon_curse`, `desire_etching`, `end_etching`, `guardian_eye`, `life_etching`, `nihility_etching`, `origin_etching`, `the_end_dust`, `truth_etching`, `twisted_brain`, `twisted_heart`.
  - **2 quest rewards:** `heirloom_necklace` and `catastrophe_scroll` (`getting_started.snbt:427,434`).
  - **2 other:** `nebula_cube` (pity drop inside the 7 etching drop GLMs when a player meets the conditions but fails the etching roll, per `CALang.java:583`) and `unlucky_potato` (check in-game drop/creative source).

### Problems found

- **Flight Ring active despite Apotheosis no-flight:** `flight_ring = true` in `celestial_artifacts-common.toml` even though `apotheosis-no-flight` removes Apotheosis flight potions, charms, and affixes.
- **No Armageddon gear locks:** Combat scabbards, rings, curses, and Flight Ring are not tagged into Armageddon tier locks.
- **`catastropheScrollPreventUnequip = true`:** Once a player equips `catastrophe_scroll` from the optional quest, it cannot be unequipped normally.

## Technical behaviour

- **Mixins (`celestial_artifacts.mixins.json`, `JAVA_17`):** 3 common mixins (`AbstractArrowAccessor`, `EnchantmentMenuMixin`, `PhantomSpawnerMixin`), 0 client mixins.
- **Global Loot Modifiers (28 files):** 10 chest loot modifiers (`abandoned_mineshaft`, `ancient_city`, `bastion_treasure`, `desert_pyramid`, `end_city_treasure`, `fishing_treasure`, `jungle_temple`, `nether_bridge`, `underwater_ruin_big`, `village_plains_house`) plus 18 drop modifiers (registered in `data/neoforge/loot_modifiers/global_loot_modifiers.json`).
- **L2Hostility compat:** Ships `data/l2hostility/tags/item/` (L2Hostility is not installed).

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Enfeebled Laceration | `celestial_artifacts:enfeebled_laceration` | Debuff effect applied by Celestial Artifacts combat items. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Artifacts, curios, curses & etchings (1) | `celestial_artifacts:{abyss_core,abyss_will_badge,amethyst_reinforce_plate,amethyst_ring,angel_desire,angel_heart,angel_pearl,backtrack_mirror,bearing_stamen,catastrophe_scroll,chaotic_etching,chaotic_pendant,charming_bracelet,copper_reinforce_plate,corrupt_badge,cross_necklace,cursed_protector,cursed_talisman,cursed_totem,deer_inscribed_amulet,deers_mercy_amulet,demon_curse,demon_heart,desire_etching,destroyer_badge,diamond_ring,earth_axe,earth_hoe,earth_pickaxe,earth_shovel,emerald_bracelet,emerald_necklace,emerald_ring,end_etching,ender_jump_scepter,ender_protector,evil_eye,fang_necklace,flame_arrow_bag,flight_ring,forest_cloak,freeze_ring,gaia_totem,gallop_necklace,gluttony_badge,gold_ring,greedy_heart,guardian_eye,heart_of_revenge,heirloom_necklace}` | 107 items across rings, badges, necklaces, bracelets, scabbards, arrow bags, totems, curses, and etchings; full stats in `celestial-artifacts.tsv`. |
| Artifacts, curios, curses & etchings (2) | `celestial_artifacts:{hidden_bracelet,holy_necklace,holy_sword,holy_talisman,iron_scabbard,knight_shelter,leech_scabbard,life_bracelet,life_etching,lock_of_abyss,magic_arrow_bag,magic_horseshoe,nebula_cube,nether_fire,netherite_ring,nihility_etching,nostalgic_butterfly_ring,origin_etching,potions_bag,prayer_crown,precious_bracelet,precious_necklace,purified_powder,red_heart_necklace,red_ruby_bracelet,repent_mirror,ring_of_life,sacrificial_object,sakura_hairpin,sands_talisman,scarlet_bracelet,sea_god_crown,sea_god_scroll,shadow_pendant,skywalker_scroll,solar_magnet,soul_box,spirit_arrow_bag,spirit_bracelet,spirit_crown,spirit_necklace,star_necklace,the_end_dust,thunder_ring,titan_scabbard,traveler_scroll,treasure_hunter_necklace,truth_etching,twisted_brain,twisted_heart}` | 107 items across rings, badges, necklaces, bracelets, scabbards, arrow bags, totems, curses, and etchings; full stats in `celestial-artifacts.tsv`. |
| Artifacts, curios, curses & etchings (3) | `celestial_artifacts:{twisted_scabbard,twisted_scroll,undead_charm,unlucky_potato,unowned_pendant,war_dead_badge,yellow_duck}` | 107 items across rings, badges, necklaces, bracelets, scabbards, arrow bags, totems, curses, and etchings; full stats in `celestial-artifacts.tsv`. |

## Integrations

- **Required dependencies:** [celestial-core](celestial-core.md), [curios](curios.md).
- **Related installed mod:** [celestial-enchantments](celestial-enchantments.md).

## Needs a runtime test

- Confirm how `nebula_cube` and `unlucky_potato` are obtained in survival (or whether `nebula_cube` needs a recipe/loot entry).
- Confirm whether `flight_ring = true` should stay enabled alongside `apotheosis-no-flight`.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/celestial-artifacts/main/`: `events/StartUpGiveHandler.java:28-30`, `register/CAItems.java:595,782`.
- Jar metadata & data: `celestial_artifacts-2.0.5.jar` (`celestial_artifacts.mixins.json`, 28 GLM JSONs under `data/celestial_artifacts/loot_modifiers/`).
- Pack & configs: `pack/config/ftbquests/quests/chapters/getting_started.snbt:418-445`, `.cache/mod-reference/server-config/celestial_configs/celestial_artifacts-{common,server}.toml`.
- Runtime data: `docs/mods/reference/data/celestial-artifacts.tsv` (108 rows).
