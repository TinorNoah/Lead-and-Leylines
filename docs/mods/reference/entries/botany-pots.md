+++
path = "mods/botany-pots.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Botany Pots

Botany Pots (`botanypots`, `botanypots-neoforge-1.21.1-21.1.44.jar`, `both` sides) adds basic, hopper, and waxed crop-growing pots across terracotta/concrete/wood/glass variants, plus the `idle_hands` curse enchantment for dedicated pot harvest tools. It registers 184 TSV IDs: 1 enchantment and 183 items (0 empty-obtain items).

Required dependencies: `bookshelf`, `prickle`. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides or KubeJS rules:** Uses generated defaults.
- **Config (`.cache/mod-reference/server-config/botanypots.json`):**
  - **Gameplay:** `global_growth_modifier = 1.0`, `damage_harvest_tool = true`, `efficiency_growth_modifier = 0.05` (per Efficiency level on the harvest tool), `default_harvest_stack = {}`.
  - **Recipes:** `craft_basic_pots = true`, `craft_hopper_pots = true`, `craft_wax_pots = true`.
  - **Visuals:** `pot_view_distance = 48`, `use_growth_animation = true`, `render_soil = true`, `render_crop = true`.
- **AttributeFix defaults (`.cache/mod-reference/server-config/attributefix/botanypots/{growth,yield}.json`):** Both leave `modify_range = false` (full float range untouched).
- **Hot-path patch (`docs/mods/performance.md:68`):** `invasive-optimizations` carries an active optimization mixin targeting Botany Pots.

## Technical behaviour

- **Mixins (`botanypots.mixins.json`):** `3` common (`AccessorConfigurableRegistryLookup`, `AccessorIntegerProperty`, `MixinRecipeManager`) and `0` client. `botanypots.neoforge.mixins.json` is empty.
- **Data footprint:** 1,301 `data/botanypots/recipe/*.json` entries, 222 loot tables, 17 item tags.
- **Enchantment (`data/botanypots/enchantment/idle_hands.json`):** Curse (`weight: 1`, max level `1`, `anvil_cost: 8`, `#botanypots:harvest_items`). Applies `add_multiplied_total: -1` to `block_break_speed`, `mining_efficiency`, `entity_interaction_range`, `block_interaction_range`, and `attack_damage` — making a tool usable exclusively inside a Botany Pot.
- **Lang:** 238 keys (`19` tooltip/description/message/advancement keys).

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Enchantment | `botanypots:idle_hands` | Max level 1 curse (`#botanypots:harvest_items`); zeros out player mining/reach/attack stats while held. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Botany pots (1) | `botanypots:{black_concrete_botany_pot,black_concrete_hopper_botany_pot,black_concrete_waxed_botany_pot,black_glazed_terracotta_botany_pot,black_glazed_terracotta_hopper_botany_pot,black_glazed_terracotta_waxed_botany_pot,black_terracotta_botany_pot,black_terracotta_hopper_botany_pot,black_terracotta_waxed_botany_pot,blue_concrete_botany_pot,blue_concrete_hopper_botany_pot,blue_concrete_waxed_botany_pot,blue_glazed_terracotta_botany_pot,blue_glazed_terracotta_hopper_botany_pot,blue_glazed_terracotta_waxed_botany_pot,blue_terracotta_botany_pot,blue_terracotta_hopper_botany_pot,blue_terracotta_waxed_botany_pot,bricks_botany_pot,bricks_hopper_botany_pot,bricks_waxed_botany_pot,brown_concrete_botany_pot,brown_concrete_hopper_botany_pot,brown_concrete_waxed_botany_pot,brown_glazed_terracotta_botany_pot,brown_glazed_terracotta_hopper_botany_pot,brown_glazed_terracotta_waxed_botany_pot,brown_terracotta_botany_pot,brown_terracotta_hopper_botany_pot,brown_terracotta_waxed_botany_pot,cyan_concrete_botany_pot,cyan_concrete_hopper_botany_pot,cyan_concrete_waxed_botany_pot,cyan_glazed_terracotta_botany_pot,cyan_glazed_terracotta_hopper_botany_pot,cyan_glazed_terracotta_waxed_botany_pot,cyan_terracotta_botany_pot,cyan_terracotta_hopper_botany_pot,cyan_terracotta_waxed_botany_pot,deepslate_bricks_botany_pot,deepslate_bricks_hopper_botany_pot,deepslate_bricks_waxed_botany_pot,end_stone_bricks_botany_pot,end_stone_bricks_hopper_botany_pot,end_stone_bricks_waxed_botany_pot}` | 183 pot variants (basic, hopper, waxed); 0 empty-obtain items. Full stats in `botany-pots.tsv`. |
| Botany pots (2) | `botanypots:{gray_concrete_botany_pot,gray_concrete_hopper_botany_pot,gray_concrete_waxed_botany_pot,gray_glazed_terracotta_botany_pot,gray_glazed_terracotta_hopper_botany_pot,gray_glazed_terracotta_waxed_botany_pot,gray_terracotta_botany_pot,gray_terracotta_hopper_botany_pot,gray_terracotta_waxed_botany_pot,green_concrete_botany_pot,green_concrete_hopper_botany_pot,green_concrete_waxed_botany_pot,green_glazed_terracotta_botany_pot,green_glazed_terracotta_hopper_botany_pot,green_glazed_terracotta_waxed_botany_pot,green_terracotta_botany_pot,green_terracotta_hopper_botany_pot,green_terracotta_waxed_botany_pot,light_blue_concrete_botany_pot,light_blue_concrete_hopper_botany_pot,light_blue_concrete_waxed_botany_pot,light_blue_glazed_terracotta_botany_pot,light_blue_glazed_terracotta_hopper_botany_pot,light_blue_glazed_terracotta_waxed_botany_pot,light_blue_terracotta_botany_pot,light_blue_terracotta_hopper_botany_pot,light_blue_terracotta_waxed_botany_pot,light_gray_concrete_botany_pot,light_gray_concrete_hopper_botany_pot,light_gray_concrete_waxed_botany_pot,light_gray_glazed_terracotta_botany_pot,light_gray_glazed_terracotta_hopper_botany_pot,light_gray_glazed_terracotta_waxed_botany_pot,light_gray_terracotta_botany_pot,light_gray_terracotta_hopper_botany_pot,light_gray_terracotta_waxed_botany_pot,lime_concrete_botany_pot,lime_concrete_hopper_botany_pot,lime_concrete_waxed_botany_pot,lime_glazed_terracotta_botany_pot,lime_glazed_terracotta_hopper_botany_pot,lime_glazed_terracotta_waxed_botany_pot,lime_terracotta_botany_pot,lime_terracotta_hopper_botany_pot,lime_terracotta_waxed_botany_pot}` | 183 pot variants (basic, hopper, waxed); 0 empty-obtain items. Full stats in `botany-pots.tsv`. |
| Botany pots (3) | `botanypots:{magenta_concrete_botany_pot,magenta_concrete_hopper_botany_pot,magenta_concrete_waxed_botany_pot,magenta_glazed_terracotta_botany_pot,magenta_glazed_terracotta_hopper_botany_pot,magenta_glazed_terracotta_waxed_botany_pot,magenta_terracotta_botany_pot,magenta_terracotta_hopper_botany_pot,magenta_terracotta_waxed_botany_pot,mossy_stone_bricks_botany_pot,mossy_stone_bricks_hopper_botany_pot,mossy_stone_bricks_waxed_botany_pot,mud_bricks_botany_pot,mud_bricks_hopper_botany_pot,mud_bricks_waxed_botany_pot,nether_bricks_botany_pot,nether_bricks_hopper_botany_pot,nether_bricks_waxed_botany_pot,orange_concrete_botany_pot,orange_concrete_hopper_botany_pot,orange_concrete_waxed_botany_pot,orange_glazed_terracotta_botany_pot,orange_glazed_terracotta_hopper_botany_pot,orange_glazed_terracotta_waxed_botany_pot,orange_terracotta_botany_pot,orange_terracotta_hopper_botany_pot,orange_terracotta_waxed_botany_pot,pink_concrete_botany_pot,pink_concrete_hopper_botany_pot,pink_concrete_waxed_botany_pot,pink_glazed_terracotta_botany_pot,pink_glazed_terracotta_hopper_botany_pot,pink_glazed_terracotta_waxed_botany_pot,pink_terracotta_botany_pot,pink_terracotta_hopper_botany_pot,pink_terracotta_waxed_botany_pot,polished_blackstone_bricks_botany_pot,polished_blackstone_bricks_hopper_botany_pot,polished_blackstone_bricks_waxed_botany_pot,prismarine_bricks_botany_pot,prismarine_bricks_hopper_botany_pot,prismarine_bricks_waxed_botany_pot,purple_concrete_botany_pot,purple_concrete_hopper_botany_pot,purple_concrete_waxed_botany_pot}` | 183 pot variants (basic, hopper, waxed); 0 empty-obtain items. Full stats in `botany-pots.tsv`. |
| Botany pots (4) | `botanypots:{purple_glazed_terracotta_botany_pot,purple_glazed_terracotta_hopper_botany_pot,purple_glazed_terracotta_waxed_botany_pot,purple_terracotta_botany_pot,purple_terracotta_hopper_botany_pot,purple_terracotta_waxed_botany_pot,quartz_bricks_botany_pot,quartz_bricks_hopper_botany_pot,quartz_bricks_waxed_botany_pot,red_concrete_botany_pot,red_concrete_hopper_botany_pot,red_concrete_waxed_botany_pot,red_glazed_terracotta_botany_pot,red_glazed_terracotta_hopper_botany_pot,red_glazed_terracotta_waxed_botany_pot,red_nether_bricks_botany_pot,red_nether_bricks_hopper_botany_pot,red_nether_bricks_waxed_botany_pot,red_terracotta_botany_pot,red_terracotta_hopper_botany_pot,red_terracotta_waxed_botany_pot,stone_bricks_botany_pot,stone_bricks_hopper_botany_pot,stone_bricks_waxed_botany_pot,terracotta_botany_pot,terracotta_hopper_botany_pot,terracotta_waxed_botany_pot,tuff_bricks_botany_pot,tuff_bricks_hopper_botany_pot,tuff_bricks_waxed_botany_pot,white_concrete_botany_pot,white_concrete_hopper_botany_pot,white_concrete_waxed_botany_pot,white_glazed_terracotta_botany_pot,white_glazed_terracotta_hopper_botany_pot,white_glazed_terracotta_waxed_botany_pot,white_terracotta_botany_pot,white_terracotta_hopper_botany_pot,white_terracotta_waxed_botany_pot,yellow_concrete_botany_pot,yellow_concrete_hopper_botany_pot,yellow_concrete_waxed_botany_pot,yellow_glazed_terracotta_botany_pot,yellow_glazed_terracotta_hopper_botany_pot,yellow_glazed_terracotta_waxed_botany_pot}` | 183 pot variants (basic, hopper, waxed); 0 empty-obtain items. Full stats in `botany-pots.tsv`. |
| Botany pots (5) | `botanypots:{yellow_terracotta_botany_pot,yellow_terracotta_hopper_botany_pot,yellow_terracotta_waxed_botany_pot}` | 183 pot variants (basic, hopper, waxed); 0 empty-obtain items. Full stats in `botany-pots.tsv`. |

## Integrations

- **Required dependencies:** [bookshelf](bookshelf.md), [prickle](prickle.md).
- **Addon & runtime bridges:** [botany-trees](botany-trees.md), [attributefix](attributefix.md), [invasive-optimizations](invasive-optimizations.md), [farmers-delight](farmers-delight.md) (`rich_soil_farmland` soil compat).

## Needs a runtime test

- Verify `botanypots:idle_hands` interacts safely with Ecliptic Seasons seasonal growth checks inside pots.

## Evidence

- Jar metadata & data: `botanypots-neoforge-1.21.1-21.1.44.jar` (`botanypots.mixins.json`, `botanypots.neoforge.mixins.json`, `data/botanypots/enchantment/idle_hands.json`, 1,301 recipes).
- Configs: `.cache/mod-reference/server-config/botanypots.json`, `.cache/mod-reference/server-config/attributefix/botanypots/{growth,yield}.json`.
- Runtime data: `docs/mods/reference/data/botany-pots.tsv` (184 rows).
