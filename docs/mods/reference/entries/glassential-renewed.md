+++
path = "mods/glassential-renewed.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Glassential Renewed

Glassential Renewed (`glassential`, `Glassential-renewed-1.21.1-3.4.8.jar`, `both` sides, MIT, author `Big_Energy`) adds functional and decorative glass blocks, panes, slabs, stairs, doors, trapdoors, lamps (ethereal, reverse ethereal, ghostly, luminous, redstone, obsidian, iron, gravity, one-way, smart, colorable, fluid, dyed, and wood-framed variants), plus the **Glassential Brush**. It registers **123** runtime items (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21,)`, `minecraft` `[1.21.1,1.22)`, `fusion` `*` ([fusion-connected-textures](fusion-connected-textures.md), `side = "CLIENT"`). Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Stale doc note:** `docs/mods/content.md:72` still lists `3.4.7` while the installed jar is `3.4.8`.
- **Untouched example config:** `.cache/mod-reference/server-config/glassential-common.toml` still ships NeoForge's default template keys (`logDirtBlock = true`, `magicNumber = 42`, `items = ["minecraft:iron_ingot"]`).

## Technical behaviour

- **Client mixin (`glassential.mixins.json`, 0 common, 1 client):** `LiquidBlockRendererMixin`.
- **Cross-mod tags:** Dyed glass doors/trapdoors match Mekanism pigment extraction recipes; pink variants also match `excessive_utilities` pink generator fuel.
- **Data footprint:** `152` recipes, `124` loot tables, `39` `glassential` block/item tags, `23` `c:` block tags, `18` `c:` item tags, `186` lang keys.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Glass doors | `glassential:acacia_glass_door` | recipe crafting_shapeless×1 [glassential:acacia_glass_door]; mined glassential:acacia_glass_door |
| Glass trapdoors | `glassential:acacia_glass_trapdoor` | recipe crafting_shapeless×1 [glassential:acacia_glass_trapdoor]; mined glassential:acacia_glass_trapdoor |
| Glass doors | `glassential:bamboo_glass_door` | recipe crafting_shapeless×1 [glassential:bamboo_glass_door]; mined glassential:bamboo_glass_door |
| Glass trapdoors | `glassential:bamboo_glass_trapdoor` | recipe crafting_shapeless×1 [glassential:bamboo_glass_trapdoor]; mined glassential:bamboo_glass_trapdoor |
| Glass doors | `glassential:birch_glass_door` | recipe crafting_shapeless×1 [glassential:birch_glass_door]; mined glassential:birch_glass_door |
| Glass trapdoors | `glassential:birch_glass_trapdoor` | recipe crafting_shapeless×1 [glassential:birch_glass_trapdoor]; mined glassential:birch_glass_trapdoor |
| Glass doors | `glassential:black_glass_door` | recipe crafting_shaped×1 [glassential:black_glass_door_recipe]; mined glassential:black_glass_door |
| Glass trapdoors | `glassential:black_glass_trapdoor` | recipe crafting_shaped×1 [glassential:black_glass_trapdoor_recipe]; mined glassential:black_glass_trapdoor |
| Glass doors | `glassential:blue_glass_door` | recipe crafting_shaped×1 [glassential:blue_glass_door_recipe]; mined glassential:blue_glass_door |
| Glass trapdoors | `glassential:blue_glass_trapdoor` | recipe crafting_shaped×1 [glassential:blue_glass_trapdoor_recipe]; mined glassential:blue_glass_trapdoor |
| Glass doors | `glassential:brown_glass_door` | recipe crafting_shaped×1 [glassential:brown_glass_door_recipe]; mined glassential:brown_glass_door |
| Glass trapdoors | `glassential:brown_glass_trapdoor` | recipe crafting_shaped×1 [glassential:brown_glass_trapdoor_recipe]; mined glassential:brown_glass_trapdoor |
| Glass doors | `glassential:cherry_glass_door` | recipe crafting_shapeless×1 [glassential:cherry_glass_door]; mined glassential:cherry_glass_door |
| Glass trapdoors | `glassential:cherry_glass_trapdoor` | recipe crafting_shapeless×1 [glassential:cherry_glass_trapdoor]; mined glassential:cherry_glass_trapdoor |
| Functional & decorative glass blocks | `glassential:clear_fluid_fake_glass` | recipe crafting_shaped×1 [glassential:clear_fluid_fake_glass]; mined glassential:clear_fluid_fake_glass |
| Functional & decorative glass blocks | `glassential:clear_fluid_glass` | recipe crafting_shaped×1 [glassential:clear_fluid_glass]; mined glassential:clear_fluid_glass |
| Functional & decorative glass blocks | `glassential:colorable_glass` | recipe crafting_shaped×1 [glassential:colorable_glass]; mined glassential:colorable_glass |
| Glass doors | `glassential:colorable_glass_door` | recipe crafting_shaped×1 [glassential:colorable_glass_door]; mined glassential:colorable_glass_door |
| Glass panes | `glassential:colorable_glass_pane` | recipe crafting_shaped×1 [glassential:colorable_glass_pane]; mined glassential:colorable_glass_pane |
| Glass slabs & stairs | `glassential:colorable_glass_slab` | recipe crafting_shaped×1 [glassential:colorable_glass_slab]; mined glassential:colorable_glass_slab |
| Glass slabs & stairs | `glassential:colorable_glass_stairs` | recipe crafting_shaped×1 [glassential:colorable_glass_stairs]; mined glassential:colorable_glass_stairs |
| Glass trapdoors | `glassential:colorable_glass_trapdoor` | recipe crafting_shaped×1 [glassential:colorable_glass_trapdoor]; mined glassential:colorable_glass_trapdoor |
| Functional & decorative glass blocks | `glassential:colorable_stained_glass` | recipe crafting_shaped×1 [glassential:colorable_stained_glass]; mined glassential:colorable_stained_glass |
| Glass doors | `glassential:colorable_stained_glass_door` | recipe crafting_shaped×1 [glassential:colorable_stained_glass_door]; mined glassential:colorable_stained_glass_door |
| Glass panes | `glassential:colorable_stained_glass_pane` | recipe crafting_shaped×1 [glassential:colorable_stained_glass_pane]; mined glassential:colorable_stained_glass_pane |
| Glass slabs & stairs | `glassential:colorable_stained_glass_slab` | recipe crafting_shaped×1 [glassential:colorable_stained_glass_slab]; mined glassential:colorable_stained_glass_slab |
| Glass slabs & stairs | `glassential:colorable_stained_glass_stairs` | recipe crafting_shaped×1 [glassential:colorable_stained_glass_stairs]; mined glassential:colorable_stained_glass_stairs |
| Glass trapdoors | `glassential:colorable_stained_glass_trapdoor` | recipe crafting_shaped×1 [glassential:colorable_stained_glass_trapdoor]; mined glassential:colorable_stained_glass_trapdoor |
| Glass doors | `glassential:crimson_glass_door` | recipe crafting_shapeless×1 [glassential:crimson_glass_door]; mined glassential:crimson_glass_door |
| Glass trapdoors | `glassential:crimson_glass_trapdoor` | recipe crafting_shapeless×1 [glassential:crimson_glass_trapdoor]; mined glassential:crimson_glass_trapdoor |
| Glass doors | `glassential:cyan_glass_door` | recipe crafting_shaped×1 [glassential:cyan_glass_door_recipe]; mined glassential:cyan_glass_door |
| Glass trapdoors | `glassential:cyan_glass_trapdoor` | recipe crafting_shaped×1 [glassential:cyan_glass_trapdoor_recipe]; mined glassential:cyan_glass_trapdoor |
| Glass doors | `glassential:dark_ethereal_door` | recipe crafting_shaped×1 [glassential:dark_ethereal_door]; mined glassential:dark_ethereal_door |
| Glass doors | `glassential:dark_ethereal_reverse_door` | recipe crafting_shaped×1 [glassential:dark_ethereal_reverse_door]; mined glassential:dark_ethereal_reverse_door |
| Glass trapdoors | `glassential:dark_ethereal_reverse_trapdoor` | recipe crafting_shaped×1 [glassential:dark_ethereal_reverse_trapdoor]; mined glassential:dark_ethereal_reverse_trapdoor |
| Glass trapdoors | `glassential:dark_ethereal_trapdoor` | recipe crafting_shaped×1 [glassential:dark_ethereal_trapdoor]; mined glassential:dark_ethereal_trapdoor |
| Glass doors | `glassential:dark_oak_glass_door` | recipe crafting_shapeless×1 [glassential:dark_oak_glass_door]; mined glassential:dark_oak_glass_door |
| Glass trapdoors | `glassential:dark_oak_glass_trapdoor` | recipe crafting_shapeless×1 [glassential:dark_oak_glass_trapdoor]; mined glassential:dark_oak_glass_trapdoor |
| Glass doors | `glassential:ethereal_door` | recipe crafting_shaped×1 [glassential:ethereal_door]; mined glassential:ethereal_door |
| Glass doors | `glassential:ethereal_reverse_door` | recipe crafting_shaped×1 [glassential:ethereal_reverse_door]; mined glassential:ethereal_reverse_door |
| Glass trapdoors | `glassential:ethereal_reverse_trapdoor` | recipe crafting_shaped×1 [glassential:ethereal_reverse_trapdoor]; mined glassential:ethereal_reverse_trapdoor |
| Glass trapdoors | `glassential:ethereal_trapdoor` | recipe crafting_shaped×1 [glassential:ethereal_trapdoor]; mined glassential:ethereal_trapdoor |
| Glass doors | `glassential:ghostly_door` | recipe crafting_shaped×1 [glassential:ghostly_door]; mined glassential:ghostly_door |
| Glass trapdoors | `glassential:ghostly_trapdoor` | recipe crafting_shaped×1 [glassential:ghostly_trapdoor]; mined glassential:ghostly_trapdoor |
| Functional & decorative glass blocks | `glassential:glass_dark_ethereal` | recipe crafting_shaped×1, crafting_shapeless×2 [glassential:glass_dark_ethereal (+2)]; mined glassential:glass_dark_ethereal |
| Glass panes | `glassential:glass_dark_ethereal_pane` | recipe crafting_shaped×1 [glassential:glass_dark_ethereal_pane]; mined glassential:glass_dark_ethereal_pane |
| Functional & decorative glass blocks | `glassential:glass_dark_ethereal_reverse` | recipe crafting_shaped×1, crafting_shapeless×1 [glassential:glass_dark_ethereal_reverse (+1)]; mined glassential:glass_dark_ethereal_reverse |
| Glass panes | `glassential:glass_dark_ethereal_reverse_pane` | recipe crafting_shaped×1 [glassential:glass_dark_ethereal_reverse_pane]; mined glassential:glass_dark_ethereal_reverse_pane |
| Glass doors | `glassential:glass_door` | recipe crafting_shaped×1 [glassential:glass_door]; mined glassential:glass_door |
| Functional & decorative glass blocks | `glassential:glass_ethereal` | recipe crafting_shapeless×2 [glassential:glass_ethereal (+1)]; mined glassential:glass_ethereal |
| Glass panes | `glassential:glass_ethereal_pane` | recipe crafting_shaped×1 [glassential:glass_ethereal_pane]; mined glassential:glass_ethereal_pane |
| Functional & decorative glass blocks | `glassential:glass_ethereal_reverse` | recipe crafting_shapeless×1 [glassential:glass_ethereal_reverse]; mined glassential:glass_ethereal_reverse |
| Glass panes | `glassential:glass_ethereal_reverse_pane` | recipe crafting_shaped×1 [glassential:glass_ethereal_reverse_pane]; mined glassential:glass_ethereal_reverse_pane |
| Functional & decorative glass blocks | `glassential:glass_ghostly` | recipe crafting_shapeless×1 [glassential:glass_ghostly]; mined glassential:glass_ghostly |
| Glass panes | `glassential:glass_ghostly_pane` | recipe crafting_shaped×1 [glassential:glass_ghostly_pane]; mined glassential:glass_ghostly_pane |
| Glass lamps | `glassential:glass_glowstone_lamp` | recipe crafting_shaped×1 [glassential:glass_glowstone_lamp]; mined glassential:glass_glowstone_lamp |
| Glass lamps | `glassential:glass_glowstone_lamp_tinted` | recipe crafting_shaped×1 [glassential:glass_glowstone_lamp_tinted]; mined glassential:glass_glowstone_lamp_tinted |
| Glass lamps | `glassential:glass_lava_lamp` | recipe crafting_shaped×1 [glassential:glass_lava_lamp]; mined glassential:glass_lava_lamp |
| Glass lamps | `glassential:glass_lava_lamp_tinted` | recipe crafting_shaped×1 [glassential:glass_lava_lamp_tinted]; mined glassential:glass_lava_lamp_tinted |
| Functional & decorative glass blocks | `glassential:glass_light` | recipe crafting_shaped×1 [glassential:glass_light]; mined glassential:glass_light |
| Glass panes | `glassential:glass_light_pane` | recipe crafting_shaped×1 [glassential:glass_light_pane]; mined glassential:glass_light_pane |
| Functional & decorative glass blocks | `glassential:glass_light_tinted` | recipe crafting_shaped×1 [glassential:glass_light_tinted]; mined glassential:glass_light_tinted |
| Glass panes | `glassential:glass_light_tinted_pane` | recipe crafting_shaped×1 [glassential:glass_light_tinted_pane]; mined glassential:glass_light_tinted_pane |
| Tool (1) | `glassential:glass_painter` | recipe crafting_shaped×1 [glassential:glass_painter] |
| Functional & decorative glass blocks | `glassential:glass_redstone` | recipe crafting_shaped×1 [glassential:glass_redstone]; mined glassential:glass_redstone |
| Glass panes | `glassential:glass_redstone_pane` | recipe crafting_shaped×1 [glassential:glass_redstone_pane]; mined glassential:glass_redstone_pane |
| Functional & decorative glass blocks | `glassential:glass_redstone_tinted` | recipe crafting_shaped×1 [glassential:glass_redstone_tinted]; mined glassential:glass_redstone_tinted |
| Glass panes | `glassential:glass_redstone_tinted_pane` | recipe crafting_shaped×1 [glassential:glass_redstone_tinted_pane]; mined glassential:glass_redstone_tinted_pane |
| Glass slabs & stairs | `glassential:glass_slab` | recipe crafting_shaped×1 [glassential:glass_slab]; mined glassential:glass_slab |
| Glass trapdoors | `glassential:glass_trapdoor` | recipe crafting_shaped×1 [glassential:glass_trapdoor]; mined glassential:glass_trapdoor |
| Functional & decorative glass blocks | `glassential:gravity_glass` | recipe crafting_shaped×1 [glassential:gravity_glass]; mined glassential:gravity_glass |
| Glass doors | `glassential:gray_glass_door` | recipe crafting_shaped×1 [glassential:gray_glass_door_recipe]; mined glassential:gray_glass_door |
| Glass trapdoors | `glassential:gray_glass_trapdoor` | recipe crafting_shaped×1 [glassential:gray_glass_trapdoor_recipe]; mined glassential:gray_glass_trapdoor |
| Glass doors | `glassential:green_glass_door` | recipe crafting_shaped×1 [glassential:green_glass_door_recipe]; mined glassential:green_glass_door |
| Glass trapdoors | `glassential:green_glass_trapdoor` | recipe crafting_shaped×1 [glassential:green_glass_trapdoor_recipe]; mined glassential:green_glass_trapdoor |
| Functional & decorative glass blocks | `glassential:ice_glass` | recipe crafting_shaped×1 [glassential:ice_glass]; mined glassential:ice_glass |
| Functional & decorative glass blocks | `glassential:iron_glass` | recipe crafting_shaped×1 [glassential:iron_glass]; mined glassential:iron_glass |
| Glass doors | `glassential:iron_glass_door` | recipe crafting_shapeless×1 [glassential:iron_glass_door]; mined glassential:iron_glass_door |
| Glass trapdoors | `glassential:iron_glass_trapdoor` | recipe crafting_shapeless×1 [glassential:iron_glass_trapdoor]; mined glassential:iron_glass_trapdoor |
| Glass doors | `glassential:jungle_glass_door` | recipe crafting_shapeless×1 [glassential:jungle_glass_door]; mined glassential:jungle_glass_door |
| Glass trapdoors | `glassential:jungle_glass_trapdoor` | recipe crafting_shapeless×1 [glassential:jungle_glass_trapdoor]; mined glassential:jungle_glass_trapdoor |
| Glass doors | `glassential:light_blue_glass_door` | recipe crafting_shaped×1 [glassential:light_blue_glass_door_recipe]; mined glassential:light_blue_glass_door |
| Glass trapdoors | `glassential:light_blue_glass_trapdoor` | recipe crafting_shaped×1 [glassential:light_blue_glass_trapdoor_recipe]; mined glassential:light_blue_glass_trapdoor |
| Glass doors | `glassential:light_door` | recipe crafting_shaped×1 [glassential:light_door]; mined glassential:light_door |
| Glass doors | `glassential:light_gray_glass_door` | recipe crafting_shaped×1 [glassential:light_gray_glass_door_recipe]; mined glassential:light_gray_glass_door |
| Glass trapdoors | `glassential:light_gray_glass_trapdoor` | recipe crafting_shaped×1 [glassential:light_gray_glass_trapdoor_recipe]; mined glassential:light_gray_glass_trapdoor |
| Glass trapdoors | `glassential:light_trapdoor` | recipe crafting_shaped×1 [glassential:light_trapdoor]; mined glassential:light_trapdoor |
| Glass doors | `glassential:lime_glass_door` | recipe crafting_shaped×1 [glassential:lime_glass_door_recipe]; mined glassential:lime_glass_door |
| Glass trapdoors | `glassential:lime_glass_trapdoor` | recipe crafting_shaped×1 [glassential:lime_glass_trapdoor_recipe]; mined glassential:lime_glass_trapdoor |
| Glass doors | `glassential:magenta_glass_door` | recipe crafting_shaped×1 [glassential:magenta_glass_door_recipe]; mined glassential:magenta_glass_door |
| Glass trapdoors | `glassential:magenta_glass_trapdoor` | recipe crafting_shaped×1 [glassential:magenta_glass_trapdoor_recipe]; mined glassential:magenta_glass_trapdoor |
| Glass doors | `glassential:mangrove_glass_door` | recipe crafting_shapeless×1 [glassential:mangrove_glass_door]; mined glassential:mangrove_glass_door |
| Glass trapdoors | `glassential:mangrove_glass_trapdoor` | recipe crafting_shapeless×1 [glassential:mangrove_glass_trapdoor]; mined glassential:mangrove_glass_trapdoor |
| Glass doors | `glassential:oak_glass_door` | recipe crafting_shapeless×1 [glassential:oak_glass_door]; mined glassential:oak_glass_door |
| Glass trapdoors | `glassential:oak_glass_trapdoor` | recipe crafting_shapeless×1 [glassential:oak_glass_trapdoor]; mined glassential:oak_glass_trapdoor |
| Glass doors | `glassential:obsidian_door` | recipe crafting_shaped×1 [glassential:obsidian_door]; mined glassential:obsidian_door |
| Functional & decorative glass blocks | `glassential:obsidian_glass` | recipe crafting_shaped×1 [glassential:obsidian_glass]; mined glassential:obsidian_glass |
| Glass trapdoors | `glassential:obsidian_trapdoor` | recipe crafting_shaped×1 [glassential:obsidian_trapdoor]; mined glassential:obsidian_trapdoor |
| Functional & decorative glass blocks | `glassential:one_way_glass` | recipe crafting_shaped×1 [glassential:one_way_glass]; mined glassential:one_way_glass |
| Glass doors | `glassential:orange_glass_door` | recipe crafting_shaped×1 [glassential:orange_glass_door_recipe]; mined glassential:orange_glass_door |
| Glass trapdoors | `glassential:orange_glass_trapdoor` | recipe crafting_shaped×1 [glassential:orange_glass_trapdoor_recipe]; mined glassential:orange_glass_trapdoor |
| Glass doors | `glassential:pink_glass_door` | recipe crafting_shaped×1 [glassential:pink_glass_door_recipe]; mined glassential:pink_glass_door |
| Glass trapdoors | `glassential:pink_glass_trapdoor` | recipe crafting_shaped×1 [glassential:pink_glass_trapdoor_recipe]; mined glassential:pink_glass_trapdoor |
| Glass doors | `glassential:purple_glass_door` | recipe crafting_shaped×1 [glassential:purple_glass_door_recipe]; mined glassential:purple_glass_door |
| Glass trapdoors | `glassential:purple_glass_trapdoor` | recipe crafting_shaped×1 [glassential:purple_glass_trapdoor_recipe]; mined glassential:purple_glass_trapdoor |
| Glass doors | `glassential:red_glass_door` | recipe crafting_shaped×1 [glassential:red_glass_door_recipe]; mined glassential:red_glass_door |
| Glass trapdoors | `glassential:red_glass_trapdoor` | recipe crafting_shaped×1 [glassential:red_glass_trapdoor_recipe]; mined glassential:red_glass_trapdoor |
| Glass doors | `glassential:redstone_door` | recipe crafting_shaped×1 [glassential:redstone_door]; mined glassential:redstone_door |
| Glass trapdoors | `glassential:redstone_trapdoor` | recipe crafting_shaped×1 [glassential:redstone_trapdoor]; mined glassential:redstone_trapdoor |
| Functional & decorative glass blocks | `glassential:sandstone_glass` | recipe crafting_shaped×1 [glassential:sandstone_glass]; mined glassential:sandstone_glass |
| Functional & decorative glass blocks | `glassential:smart_glass` | recipe crafting_shaped×1 [glassential:smart_glass]; mined glassential:smart_glass |
| Glass doors | `glassential:spruce_glass_door` | recipe crafting_shapeless×1 [glassential:spruce_glass_door]; mined glassential:spruce_glass_door |
| Glass trapdoors | `glassential:spruce_glass_trapdoor` | recipe crafting_shapeless×1 [glassential:spruce_glass_trapdoor]; mined glassential:spruce_glass_trapdoor |
| Functional & decorative glass blocks | `glassential:stone_glass` | recipe crafting_shaped×1 [glassential:stone_glass]; mined glassential:stone_glass |
| Glass doors | `glassential:tinted_glass_door` | recipe crafting_shaped×1 [glassential:tinted_glass_door_recipe]; mined glassential:tinted_glass_door |
| Glass trapdoors | `glassential:tinted_glass_trapdoor` | recipe crafting_shaped×1 [glassential:tinted_glass_trapdoor_recipe]; mined glassential:tinted_glass_trapdoor |
| Functional & decorative glass blocks | `glassential:tinted_one_way_glass` | recipe crafting_shaped×1 [glassential:tinted_one_way_glass]; mined glassential:tinted_one_way_glass |
| Glass doors | `glassential:warped_glass_door` | recipe crafting_shapeless×1 [glassential:warped_glass_door]; mined glassential:warped_glass_door |
| Glass trapdoors | `glassential:warped_glass_trapdoor` | recipe crafting_shapeless×1 [glassential:warped_glass_trapdoor]; mined glassential:warped_glass_trapdoor |
| Glass doors | `glassential:white_glass_door` | recipe crafting_shaped×1 [glassential:white_glass_door_recipe]; mined glassential:white_glass_door |
| Glass trapdoors | `glassential:white_glass_trapdoor` | recipe crafting_shaped×1 [glassential:white_glass_trapdoor_recipe]; mined glassential:white_glass_trapdoor |
| Glass doors | `glassential:yellow_glass_door` | recipe crafting_shaped×1 [glassential:yellow_glass_door_recipe]; mined glassential:yellow_glass_door |
| Glass trapdoors | `glassential:yellow_glass_trapdoor` | recipe crafting_shaped×1 [glassential:yellow_glass_trapdoor_recipe]; mined glassential:yellow_glass_trapdoor |

## Integrations

- **Required client dependency:** [fusion-connected-textures](fusion-connected-textures.md).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `Glassential-renewed-1.21.1-3.4.8.jar` (`META-INF/neoforge.mods.toml`, `glassential.mixins.json`).
- Config defaults: `.cache/mod-reference/server-config/glassential-common.toml`.
- Runtime data: `docs/mods/reference/data/glassential-renewed.tsv` (123 rows).
