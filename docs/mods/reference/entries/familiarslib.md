+++
path = "mods/familiarslib.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# FamiliarsLib

FamiliarsLib is the core companion framework built for [Alshanex's Familiars](alshanexs-familiars.md), handling tamed familiar rosters, housing, hatching, shrinking, cosmetics, photos, attributes, and keybindings. It registers 3 functional blocks (with block items) and 5 standalone items, plus the `familiar_trinket` Curios slot and `familiar_damage` / `familiar_resist` magic attributes.

## Companions, mounts and golems

| Name | ID | Notes |
| --- | --- | --- |
| Familiar Egg | `familiarslib:familiar_egg` | Stack size 1, `RARE`, fire-resistant; bound eggs have `Integer.MAX_VALUE` dropped-item lifespan and ignore damage except `#minecraft:bypasses_invulnerability`. Empty eggs open the recall list on right-click to bind a released or fallen familiar in the current dimension. Typed eggs (carrying `familiarslib:familiar_type`) hatch a new familiar owned by the player. Place onto a free Familiar Bed to hatch over 6000 ticks (5 minutes); hatches at 50% max health if the player has roster and summon room. Obtained via 10 `alshanex_familiars:ritual_recipe` recipes: 1 unbound (`alshanex_familiars:ritual_recipes/familiar_egg`) and 9 typed (`archmage_shard`, `dragon_warrior_shard`, `druid_shard`, `frostling_shard`, `hunter_shard`, `lightning_mage_shard` -> `mage_pet`, `necromancer_shard`, `scorcher_shard`, `summoner_shard`). |
| Familiar Bed | `familiarslib:pet_bed` | Block and item (`hardness 0.5`, blast resistance `6.0`, map color `METAL`). Lets familiars sleep and incubates placed `familiarslib:familiar_egg` items (6000 ticks; crack/particle cues at 50% and 85% progress; ticks every 20 game ticks). Can be recolored in-world by right-clicking with any `DyeItem`. Shaped recipe `familiarslib:familiar_bed` (2 wool, `irons_spellbooks:magic_cloth`, 2 planks); drops itself (`familiarslib:blocks/pet_bed`); ingredient in `familiarslib:familiar_storage`. |
| Familiar House | `familiarslib:familiar_storage` | Two-block-tall storage block and item (wood copy, `noOcclusion`). Owner-only storage for up to 10 familiars (`MAX_STORED_FAMILIARS = 10`) that do not count against the carried cap (`maxFamiliars = 10`). Supports Store Mode and Wander Mode (toggleable abilities, leash distance 3–25 blocks, default 25; enforced every 40 ticks). Allows at most 2 houses within a 16-block X/Z radius (`getAmountPerChunk() = 2`). Cannot be broken by non-owners (outside Creative), while in Wander Mode, or while occupied. Shaped recipe `familiarslib:familiar_storage` (red mushroom, 2 logs, `familiarslib:pet_bed`, 2 stone, ender chest); lower half drops itself (`familiarslib:blocks/familiar_storage`). |

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| Familiar Camera | `familiarslib:familiar_camera` | Stack size 1, `UNCOMMON`. Right-click uses spyglass zoom (max 1200 ticks); left-click photographs the focused familiar (`AbstractSpellCastingPet`), consuming 1 `minecraft:paper` (free in Creative) with a 20-tick cooldown and giving a `familiarslib:familiar_photo`. Shaped recipe `familiarslib:familiar_camera` (spyglass, 2 `irons_spellbooks:arcane_ingot`, `irons_spellbooks:arcane_essence`). |
| Familiar Photo | `familiarslib:familiar_photo` | Stack size 1, `UNCOMMON`. Snapshot item storing `familiarslib:familiar_photo` component data (species, owner, colors, hat, weapon, animation/pose bones, head yaw/pitch, photographer, day). Not crafted, looted, or traded — created exclusively by `FamiliarCameraItem#takePhoto` via `ServerboundTakePhotoPacket`. Displays blank tooltip if lacking component data. |
| Identity Vessel | `familiarslib:identity_vessel` | Stack size 1, `UNCOMMON`, glint when filled. Stores a familiar's color layers (`familiarslib:familiar_identity`, up to 5 slots) to copy onto another tamed familiar of the same entity type. Obtained via 2 `alshanex_familiars:ritual_recipe` recipes: `alshanex_familiars:ritual_recipes/identity_vessel` and `alshanex_familiars:ritual_recipes/duplicate_identity_vessel` (reuses an existing vessel as central/catalyst ingredient). |

## Lore and guidance

| Name | ID | Notes |
| --- | --- | --- |
| Familiar Compendium | `familiarslib:familiar_compendium` | Stack size 1, `UNCOMMON`. Right-click opens the client Familiar Compendium screen showing discovered familiars, abilities, spell tags, cosmetic/color options, and unlock hints. Shapeless recipe `familiarslib:familiar_compendium` (`minecraft:book` + `minecraft:rabbit_foot`). |

## Resources, machines and logistics

| Name | ID | Notes |
| --- | --- | --- |
| Shrinking Station | `familiarslib:shrinking_station` | Two-block-tall processing block and item (1 input slot, 1 output slot; `WorldlyContainer` + NeoForge `IItemHandler` on both halves; top inserts slot 0, bottom extracts slot 1, sides access both). Processes matching `familiarslib:shrinking_recipe` entries in 100 ticks (5 seconds). Ships 3 dynamic shrinking recipes: `cosmetic_shrinking` (priority 50), `dye_shrinking` (priority 40, tags `#c:dyes` via `#familiarslib:shrinkable_dyes`), and `food_shrinking` (any `DataComponents.FOOD` item). Shaped recipe `familiarslib:shrinking_station` (2 `irons_spellbooks:arcane_essence`, glass, 2 lightning rods, log, stone); drops itself (`familiarslib:blocks/shrinking_station`). Note: `FBlockRegistry` registers it with bare `Properties.of()` and it has no mineable block tag. |

## In this pack

- Installed as `familiarslib-1.21.1-2.1.jar` (`side = "both"`).
- No files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` override or configure it.
- Runtime config `familiarslib-server.toml` exists in both `.cache/mod-reference/server-config/` and the local Prism instance with the single default option `maxFamiliars = 10` (range `1`–`50`, carried familiars excluding those in Familiar Houses).
- AttributeFix generated default range files under `attributefix/familiarslib/familiar_damage.json` and `attributefix/familiarslib/familiar_resist.json` (`modify_range: false`, min `-100.0`, max `100.0`).
- Pack mods that reference `familiarslib` (verified by scanning pack jars):
  - [Alshanex's Familiars](alshanexs-familiars.md) (`alshanexs-familiars.pw.toml`) — declares `familiarslib` as a required dependency (`[1.0.0,)`), references it in 104 classes, and provides all 10 `familiar_egg` and 2 `identity_vessel` ritual recipes.
  - [Hazen 'n Stuff](hazen-n-stuff.md) (`hazen-n-stuff.pw.toml`) — optional runtime compat (`FLCompat`) applying `familiarslib:familiar_damage` and `familiarslib:familiar_resist` modifiers onto Legionnaire armor sets.
- `familiarslib:familiar_photo` appears in the runtime audit as having no recipe/loot/trade because it is generated directly by using `familiarslib:familiar_camera` with paper.

## Technical behaviour

- **Limits & controls:** carried cap is `maxFamiliars = 10` (server config); simultaneous summoned cap is hardcoded to `MAX_SUMMONED_FAMILIARS = 10` (`FamiliarManager`). Client keybinds (`KeyMappings`) register Summon/Unsummon (`X`, keycode `88`), Open Selection Screen (`H`, keycode `72`), and 10 unbound Quick Summon slots (`key.familiarslib.familiar_quick_summon_{1..10}`).
- **Attributes & Curios:** registers `familiarslib:familiar_damage` ("Familiar Power") and `familiarslib:familiar_resist` ("Familiar Resist") as syncable `MagicPercentAttribute` entries (default `1.0`, range `-100.0` to `100.0`). Data registers the `familiar_trinket` Curios slot (`size: 1`, `order: 1000`) for `player`.
- **Data components & attachments:** registers 11 data components (`familiar_consumable`, `familiar_food`, `selected_familiars`, `pet_bed_color`, `familiar_cosmetic`, `familiar_identity`, `shrunk_dye`, `familiar_photo`, `bound_familiar`, `familiar_type`, `soul_link`) and 2 player attachments (`player_familiar_data`, `compendium_discoveries` with `copyOnDeath()`).
- **Namespace migration:** `FMigration` aliases legacy `alshanex_familiars:{pet_bed,familiar_storage,shrinking_station,shrinking_recipe,food_shrinking}` IDs to their `familiarslib` equivalents (`familiarslib:{pet_bed,familiar_storage,shrinking_station,shrinking_recipe,food_shrinking}`).
- **Recipes & tags:** registers recipe type `familiarslib:shrinking_recipe` and 4 serializers (`shrinking_recipe`, `food_shrinking`, `cosmetic_shrinking`, `dye_shrinking`). Ships 18 `irons_spellbooks` spell tags under `data/familiarslib/tags/irons_spellbooks/spells/` (attack, buffing, defense, movement categories), 8 item tags (`crystal_berry`, `familiar_hats`, `familiar_sit_items`, `familiar_taming`, `familiar_weapons`, `fragments`, `illusionist_steals`, `shrinkable_dyes`), 2 entity type tags (`hunter_cannot_attack_in_home`, `hunter_cannot_mark`), and an empty `familiar_color_overrides/overrides.json`.
- **House chunk scan:** `AbstractFamiliarStorageBlock#countStorageBlocksInRadius(level, pos, 16)` scans every block in a `33 × 33 × worldHeight` volume on right-click to enforce the limit of 2 houses within 16 blocks.
- **Mixins (`familiarslib.mixins.json`):**
  - Common list: `FamiliarAlliedMixin` (allies pets with their summoner's allies and summoner), `SchoolTypeAccessor` (exposes `powerAttribute` / `resistanceAttribute`), and `ItemTransformMixin` (scales shrunk consumables/food/dyes/totems/cosmetics to `0.7` in GUI/FIXED or `0.5` elsewhere — note that it targets client `ItemRenderer` despite being listed in the common `mixins` array).
  - Client list: `GeoModelPhotoPoseMixin` (applies captured `FamiliarPose` after `GeoModel#handleAnimations`).
- **Access transformer:** `META-INF/accesstransformer.cfg` exposes `ResourceLocation(String, String)` and `Entity.level`.
- **Undeclared runtime dependencies & unused boilerplate:** `META-INF/neoforge.mods.toml` lists only `neoforge` (`[21.1.244,)`) and `minecraft` (`[1.21.1]`), with commented placeholder URLs, even though classes directly require [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) and [GeckoLib](geckolib.md) (both installed in this pack). `Config.java` is unused Forge template code that is never registered.

## Integrations

- **[Alshanex's Familiars](alshanexs-familiars.md) (present):** primary consumer; supplies the familiar entities, ritual recipes (`familiar_egg`, `identity_vessel`), and optional tag entries (`alshanex_familiars:crystal_berry`, `alshanex_familiars:memory_fragment`, `#alshanex_familiars:familiars`).
- **[Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) (present):** used directly for `MagicPercentAttribute`, `ExtendedKeyMapping`, `SchoolRegistry`/`MagicManager` particles in `ShrinkingStationBlockEntity`, `SchoolTypeAccessor` mixin, recipe ingredients (`arcane_essence`, `arcane_ingot`, `magic_cloth`), and default `#familiarslib:familiar_hats` / `#familiarslib:familiar_taming` / spell tags.
- **[GeckoLib](geckolib.md) (present):** targeted directly by client mixin `GeoModelPhotoPoseMixin`.
- **[Curios](curios.md) (present):** provides the `familiar_trinket` slot (`size: 1`) on players and multi-selection curio checks in `CurioUtils`.
- **[Hazen 'n Stuff](hazen-n-stuff.md) (present):** `FLCompat` adds `familiar_damage` and `familiar_resist` bonuses (`+10%` pure, `+15%` paragon, `ADD_MULTIPLIED_BASE`) to `OldLegionnaireArmorItem`, `LegionnaireRulerArmorItem`, and `SoulLegionnaireRulerArmorItem`.
- **[AttributeFix](attributefix.md) (present):** generates default config stubs for `familiarslib:familiar_damage` and `familiarslib:familiar_resist` without altering their `-100.0` to `100.0` range.

## Needs a runtime test

- Confirm whether `ItemTransformMixin` being in the common `mixins` array produces any warnings in dedicated-server logs (it has not prevented server boot, as `ItemRenderer` is client-only).
- Verify `familiar_camera` photo capture, pose playback via `GeoModelPhotoPoseMixin`, and `familiar_photo` tooltips on a live client.

## Evidence

- `pack/mods/familiarslib.pw.toml` — `familiarslib-1.21.1-2.1.jar`, `sha1:01bc16e87f101c609e00c62d232470eb6eea1443`, CurseForge project `1316458`, file `9681334`, `side = "both"`.
- Archive metadata and data from `.cache/mod-files/01bc16e87f101c609e00c62d232470eb6eea1443`: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `familiarslib.mixins.json`, 55 `data/` entries (recipes, loot tables, curios slot/entity definitions, tags, color overrides), `assets/familiarslib/lang/en_us.json`.
- Decompiled source under `.cache/mod-reference/src/familiarslib/main/`: `FamiliarsLib.java`, `FamiliarsServerConfig.java`, `Config.java`, `FItemRegistry.java`, `FBlockRegistry.java`, `AttributeRegistry.java`, `ComponentRegistry.java`, `AttachmentRegistry.java`, `FRecipeRegistry.java`, `FMigration.java`, `KeyMappings.java`, `ClientSetup.java`, `FamiliarCompendiumItem.java`, `IdentityVesselItem.java`, `FamiliarEggItem.java`, `FamiliarCameraItem.java`, `FamiliarPhotoItem.java`, `ServerboundTakePhotoPacket.java`, `FamiliarStorageBlock.java`, `AbstractFamiliarStorageBlock.java`, `AbstractFamiliarStorageBlockEntity.java`, `FamiliarStorageBlockEntity.java`, `PetBedBlock.java`, `AbstractFamiliarBedBlockEntity.java`, `FamiliarEggHatching.java`, `ShrinkingStationBlock.java`, `ShrinkingStationBlockEntity.java`, `CosmeticShrinkingRecipe.java`, `DyeShrinkingRecipe.java`, `FoodShrinkingRecipe.java`, `FamiliarRoster.java`, `FamiliarManager.java`, `ItemTransformMixin.java`, `FamiliarAlliedMixin.java`, `SchoolTypeAccessor.java`, `GeoModelPhotoPoseMixin.java`.
- Cross-mod inspection: `data/alshanex_familiars/recipe/ritual_recipes/*.json` from `alshanexs-familiars.pw.toml` jar; `.cache/mod-reference/src/hazen-n-stuff/main/net/hazen/hazennstuff/Compat/FLCompat.java`.
- Inventory, runtime, and config checks: `docs/mods/reference/data/familiarslib.tsv`, `python3 scripts/mod_reference.py show` for `familiarslib:{familiar_egg,familiar_camera,familiar_compendium,identity_vessel,pet_bed,familiar_storage,shrinking_station}`, `.cache/mod-reference/server-config/familiarslib-server.toml` (diffed against local Prism instance config), and `.cache/mod-reference/server-config/attributefix/familiarslib/*.json`.
