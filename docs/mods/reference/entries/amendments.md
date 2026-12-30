+++
path = "mods/amendments.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Amendments

Amendments (`amendments`, `amendments-1.21-2.3.7-neoforge.jar`, `both` sides, Supplementaries Team License v.1.6, authors `MehVahdJukaar`, `Plantkillable`) adds broad tweaks and dynamic replacement blocks for vanilla blocks (wall/falling lanterns, hanging flower pots, enhanced/dye/potion cauldrons, skull piles & candles, carpeted stairs/slabs, double/directional cakes, ceiling banners, throwable fire/dragon charges, chain bell ringing, fence/wall connections, and surface swimming). It registers **95** runtime rows (**90** tweak/compat blocks, **3** misc entities, **2** items; **1** empty-obtain item: `amendments:dye_bottle`, filled in-world from dyed cauldrons).

Required dependencies: `neoforge` `*`, `minecraft` `[1.21.1]`, `moonlight` `[1.21.1-3.8.7,)` ([selene](selene.md)). Marks `immersivewind` `(,0.9]` as `incompatible` (client-only `LanternBlock` mixin desyncs wall lanterns). Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Stale doc note:** `docs/mods/content.md:24` still lists `2.1.10` while the installed jar is `2.3.7`.
- **Legacy plural folder:** Ships `data/minecraft/tags/entity_types/` alongside valid 1.21 folders.
- **Default config (`.cache/mod-reference/server-config/amendments-common.toml`, no pack override):**
  - `[cauldron]`: `enhanced_cauldron = true`, `hand_crafting = true`, `in_world_crafting = true`, `dye_water = true`, `potions_mixing = "ON"` (`potion_mixing_limit = 8`), `dye_recipes_per_layer = 4`, `potion_recipes_per_layer = 2`, `consistent_lava_layers = false`.
  - `[fireball]` & `[snowball]`: `dragon_charge = true`, `fire_charges_throwable = true`, `gravity = true`, `deflectable = false`, `fire_charges_dispenser_behavior = true`, `thrown_cooldown = 10`; snowball `freeze_ticks = 35`.
  - `[lantern]` & `[bell]`: `wall_lanterns = true`, `high_priority = true`, `falling_lanterns = "ON"`; `chain_ringing = true` (`chain_length = 16`).
  - `[carpets]`, `[cake]`, `[mob_head]`, `[banners]`, `[flower_pot]`, `[tripwire_hook]`, `[hanging_signs]`, `[lectern]`: all enabled.
  - `[connections]`: `fences_to_walls_and_bars = true`, `wooden_to_nether_fences = true`, `wall_signs = true`.
  - `[misc]`: `dye_blocks = true`, `passenger_no_suffocation = false`, `pets_follow_teleports = true`, `smart_pickup_persistence = true` (`timer = 600` s), `surface_swimming = true` (`surface_auto_float = false`, `water_jump_needs_depth = true`), `held_container_pickup = "OFFHAND"`, `torch_fire = true` (`2` s, offhand `false`), `better_lilypads = true`, `bubble_column_grates = true`.

## Technical behaviour

- **Mixins (`amendments-common.mixins.json` 58 common + 14 client; `amendments.mixins.json` 3 common + 7 client):** Total **61 common + 21 client** mixins covering cauldrons, lanterns, signs, hanging signs, bells, banners, skulls, cakes, fireballs, snowballs, fences/walls, players, mobs, and compat hooks (Farmer's Delight, EBE, Quark, Environmental, Supplementaries).
- **Dynamic compat blocks:** Automatically generates wall-lantern and double-cake variants for installed mods (`ars_additions`, `biomeswevegone`, `chipped`, `createaddition`, `eternal_starlight`, `forbidden_arcanus`, `infernalexp`, `neapolitan`, `neovitae`, `netherexp`, `subterrous`, `supplementaries`, `tf_dnv`, `twilightdelight`).
- **Lang:** 332 keys (`102` tooltip/description/message/advancement keys).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Misc entity (3) | `amendments:falling_lantern` | misc |
| Misc entity (3) | `amendments:medium_dragon_fireball` | misc |
| Misc entity (3) | `amendments:medium_fireball` | misc |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Wall lanterns & glow bottles | `amendments:ars_additions/wall_archwood_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:ars_additions/wall_golden_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:ars_additions/wall_polished_sourcestone_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:ars_additions/wall_sourcestone_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:biomeswevegone/wall_blue_glow_bottle` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:biomeswevegone/wall_green_glow_bottle` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:biomeswevegone/wall_red_glow_bottle` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:biomeswevegone/wall_yellow_glow_bottle` | hardness 3.5 |
| Other tweaked blocks | `amendments:carpet_slab` | hardness 2 |
| Other tweaked blocks | `amendments:carpet_stairs` | hardness 2 |
| Cauldrons | `amendments:cauldron_hack` | hardness 0 |
| Ceiling banners (16) | `amendments:ceiling_banner_black` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_blue` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_brown` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_cyan` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_gray` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_green` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_light_blue` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_light_gray` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_lime` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_magenta` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_orange` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_pink` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_purple` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_red` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_white` | hardness 1 |
| Ceiling banners (16) | `amendments:ceiling_banner_yellow` | hardness 1 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_blue_paper_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_blue_paper_soul_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_blue_tube_soul_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_burning_coal_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_checkered_iron_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_checkered_iron_soul_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_dark_blue_paper_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_ender_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_golden_paper_soul_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_gray_paper_soul_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_green_paper_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_iron_bowl_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_iron_bowl_soul_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_lime_paper_soul_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_orange_paper_soul_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_purple_paper_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_red_paper_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_small_green_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_small_red_soul_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_white_paper_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_wooden_cage_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_wooden_cage_soul_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_wrought_iron_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_yellow_paper_soul_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:chipped/wall_yellow_tube_lantern` | hardness 3.5 |
| Double & directional cakes | `amendments:createaddition/double_chocolate_cake` | hardness 0.5 |
| Double & directional cakes | `amendments:createaddition/double_honey_cake` | hardness 0.5 |
| Double & directional cakes | `amendments:directional_cake` | hardness 0.5 |
| Double & directional cakes | `amendments:double_cake` | hardness 0.5 |
| Cauldrons | `amendments:dye_cauldron` | hardness 2 |
| Wall lanterns & glow bottles | `amendments:eternal_starlight/wall_amaramber_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:eternal_starlight/wall_eternal_ice_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:eternal_starlight/wall_haze_ice_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:forbidden_arcanus/wall_deorum_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:forbidden_arcanus/wall_deorum_soul_lantern` | hardness 3.5 |
| Other tweaked blocks | `amendments:hanging_flower_pot` | hardness 0 |
| Wall lanterns & glow bottles | `amendments:infernalexp/wall_glowlight_lantern` | hardness 3.5 |
| Cauldrons | `amendments:liquid_cauldron` | hardness 2 |
| Double & directional cakes | `amendments:neapolitan/double_adzuki_cake` | hardness 0.5 |
| Double & directional cakes | `amendments:neapolitan/double_banana_cake` | hardness 0.5 |
| Double & directional cakes | `amendments:neapolitan/double_chocolate_cake` | hardness 0.5 |
| Double & directional cakes | `amendments:neapolitan/double_mint_cake` | hardness 0.5 |
| Double & directional cakes | `amendments:neapolitan/double_strawberry_cake` | hardness 0.5 |
| Double & directional cakes | `amendments:neapolitan/double_vanilla_cake` | hardness 0.5 |
| Wall lanterns & glow bottles | `amendments:neovitae/wall_blood_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:netherexp/wall_treacherous_lantern` | hardness 3.5 |
| Skull piles & candles | `amendments:skull_candle` | hardness 1 |
| Skull piles & candles | `amendments:skull_candle_soul` | hardness 1 |
| Skull piles & candles | `amendments:skull_candle_soul_wall` | hardness 1 |
| Skull piles & candles | `amendments:skull_candle_wall` | hardness 1 |
| Skull piles & candles | `amendments:skull_pile` | hardness 1 |
| Wall lanterns & glow bottles | `amendments:subterrous/wall_redstone_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:supplementaries/wall_redstone_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:tf_dnv/wall_shroom_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:tf_dnv/wall_steeleaf_lantern` | hardness 3.5 |
| Other tweaked blocks | `amendments:tool_hook` | hardness 0 |
| Double & directional cakes | `amendments:twilightdelight/double_aurora_cake` | hardness 0.5 |
| Double & directional cakes | `amendments:twilightdelight/double_glacier_cake` | hardness 0.5 |
| Double & directional cakes | `amendments:twilightdelight/double_phytochemical_cake` | hardness 0.5 |
| Double & directional cakes | `amendments:twilightdelight/double_torchberry_cake` | hardness 0.5 |
| Wall lanterns & glow bottles | `amendments:wall_lantern` | hardness 3.5 |
| Wall lanterns & glow bottles | `amendments:wall_soul_lantern` | hardness 3.5 |
| Other tweaked blocks | `amendments:water_lily_pad` | hardness 0 |
| Item (2) | `amendments:dragon_charge` | recipe crafting_shapeless×1 [amendments:dragon_charge] |
| Item (2) | `amendments:dye_bottle` | Filled in-world from dyed cauldron water (no direct recipe/loot). |

## Integrations

- **Required dependency:** [selene](selene.md) (`moonlight` `[1.21.1-3.8.7,)`).
- **Declared incompatible:** `immersivewind` `(,0.9]`.
- **Dynamic compat blocks:** Mirrors lanterns/cakes from installed mods (`ars_additions`, `biomeswevegone`, `chipped`, `createaddition`, `eternal_starlight`, `forbidden_arcanus`, `infernalexp`, `neapolitan`, `neovitae`, `netherexp`, `subterrous`, `supplementaries`, `tf_dnv`, `twilightdelight`).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `amendments-1.21-2.3.7-neoforge.jar` (`META-INF/neoforge.mods.toml`, `amendments-common.mixins.json`, `amendments.mixins.json`).
- Config defaults: `.cache/mod-reference/server-config/amendments-common.toml`.
- Runtime data: `docs/mods/reference/data/amendments.tsv` (95 rows).
