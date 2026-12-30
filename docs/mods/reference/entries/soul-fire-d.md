+++
path = "mods/soul-fire-d.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Soul fire'd

Registers vanilla soul fire (`minecraft:soul`) with [Prometheus](prometheus.md) so entities ignited by soul fire sources actually burn with blue soul fire for 2 damage per tick instead of normal fire, adds the craftable `minecraft:soul_fire_charge` item, and enables an embedded datapack with the **Soul Fire Aspect** and **Soul Flame** enchantments plus a bastion chest loot modifier. Players notice blue flames, higher burn damage from soul fire, the new charge item, and the two enchantments.

## In this pack

- Adds one item (`minecraft:soul_fire_charge`), two enchantments (`minecraft:soul_fire_aspect`, `minecraft:soul_flame`), one recipe, one global loot modifier (`soul_fire_d:bastion_other_loot_modifier`), and one embedded datapack (`soul_fire_d:enchantments`, registered at `Pack.Position.TOP` via Cobweb). All are loaded in runtime data.
- Nothing under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` overrides or configures it, and it has no config file.
- `minecraft:soul_fire_charge` is craftable, tagged `#minecraft:creeper_igniters`, and placed after `minecraft:fire_charge` in the Ingredients and Tools & Utilities creative tabs. Nothing uses it in a recipe or loot table.
- `minecraft:soul_fire_aspect` and `minecraft:soul_flame` are both obtainable through the enchanting table (`#minecraft:in_enchanting_table`), villager trading (`#minecraft:tradeable`), and bastion chest loot (`minecraft:chests/bastion_other`). They are also tagged `#minecraft:treasure`, which affects treasure-only loot/generation checks; neither has any crafting recipe or quest usage.
- Both enchantments use the `minecraft:` namespace, and `soul_fire_d` is not listed in `data/<slug>.tsv` because the generator only indexes the mod's own namespace.

### Problems found

- **Catalog blurb / dependency mismatch:** `docs/installed/catalog.toml` (line 509, mirrored in `docs/mods/manifest.md` and `docs/installed/magic.md`) describes Soul fire'd as `"Soul fire library required by Hazen 'N Stuff."` In reality, `hazennstuff-1.4.0.14.jar`'s `META-INF/neoforge.mods.toml` declares no dependency on either `soul_fire_d` or `prometheus`, and its code (`HnSDamageSources.java`, `HnSSetBonusEffects.java`) calls `it.crystalnest.prometheus.api.FireManager` directly using `FireManager.SOUL_FIRE_TYPE`. Soul fire'd is still practically needed for those calls to burn with soul fire rather than falling back to Prometheus's `DEFAULT_FIRE`, because Soul fire'd is what registers `minecraft:soul` into Prometheus.

## Items and gear

| Name | ID | Obtain | Notes |
|---|---|---|---|
| Soul Fire Charge | `minecraft:soul_fire_charge` | Shapeless craft: `minecraft:gunpowder` + `minecraft:ghast_tear` + (`minecraft:coal` or `minecraft:charcoal`) → 16 | Registered via `FireRegistrar.registerFireCharge(SOUL_FIRE_TYPE)` as a vanilla `FireChargeItem`. Tagged `#minecraft:creeper_igniters`; usable in dispensers (`Prometheus` registers projectile behavior on NeoForge); thrown/dispensed `SmallFireball` carries `minecraft:soul` fire type via Prometheus mixins. |

## Abilities and progression

| Name | ID | Obtain | Notes |
|---|---|---|---|
| Soul Fire Aspect | `minecraft:soul_fire_aspect` | Enchanting table, villager trade, `minecraft:chests/bastion_other` (5% chance, level I book) | Max level II; anvil cost `4`; weight `2`; cost `10 + 20*(lvl-1)` to `60 + 20*(lvl-1)`. Primary `#minecraft:enchantable/sword`, supported `#minecraft:enchantable/fire_aspect`, slot `mainhand`. Direct `post_attack` triggers `prometheus:ignite` with `fire_type: "soul"` for `4.0 + 4.0*(lvl-1)` seconds (4 s at I, 8 s at II). In `#minecraft:smelts_loot`, `#minecraft:in_enchanting_table`, `#minecraft:tradeable`, `#minecraft:treasure`. Exclusive with `#prometheus:exclusive_set/fire_aspect` (mutually exclusive with `minecraft:fire_aspect`). |
| Soul Flame | `minecraft:soul_flame` | Enchanting table, villager trade, `minecraft:chests/bastion_other` (5% chance, level I book) | Max level I; anvil cost `4`; weight `2`; cost `20`–`50`. Supported `#minecraft:enchantable/bow`, slot `mainhand`. On `projectile_spawned`, triggers `prometheus:ignite` with `fire_type: "soul"` for `100.0` seconds. In `#minecraft:in_enchanting_table`, `#minecraft:tradeable`, `#minecraft:treasure`. Exclusive with `#prometheus:exclusive_set/flame` (mutually exclusive with `minecraft:flame`). |

## Technical behaviour

- **Soul fire registration (`FireRegistry`):** registers `FireManager.SOUL_FIRE_TYPE` (`minecraft:soul`) with default components (`minecraft:soul_fire`, `minecraft:soul_campfire`, `minecraft:soul_lantern`, `minecraft:soul_torch`, `minecraft:soul_wall_torch`, `minecraft:soul_fire_charge`), flame particle `minecraft:soul_fire_flame`, light level `10`, damage `2.0F`, `invertHealAndHarm = false`, `canRainDouse = false`.
- **Global loot modifier (`soul_fire_d:chest_loot_modifier` / `ChestLootModifier`):** registered in `NeoForgeRegistries.GLOBAL_LOOT_MODIFIER_SERIALIZERS`. For each entry in `additions`, if the enchantment's supported item set is non-empty and `random.nextFloat() <= chance`, appends an enchanted book at `min(maxLevel, level)`. The bundled `soul_fire_d:bastion_other_loot_modifier` targets `minecraft:chests/bastion_other` with two independent 5% (`0.05`) rolls: `minecraft:soul_fire_aspect` I and `minecraft:soul_flame` I.
- **Embedded datapack (`datapack/enchantments/`):** registered by `CommonModLoader.init()` as a `StaticDataPack` (`soul_fire_d:enchantments`) at `Pack.Position.TOP`, containing both enchantments, the `#minecraft:*` and `#prometheus:exclusive_set/*` tags, `neoforge/loot_modifiers/global_loot_modifiers.json`, and `bastion_other_loot_modifier.json`.
- **Mixins:** both `soul_fire_d.mixins.json` and `soul_fire_d.neoforge.mixins.json` are empty; all fire-behavior hooks live in [Prometheus](prometheus.md).
- **Assets:** includes `assets/minecraft/items/soul_fire_charge.json`, `assets/minecraft/models/item/soul_fire_charge.json`, `assets/minecraft/textures/item/soul_fire_charge.png`, and `assets/soul_fire_d/lang/en_us.json` (7 keys, including `.desc` keys for enchantment description mods).

## Integrations

- **Required:** [Cobweb](cobweb.md) (`>= 1.4.0`) and [Prometheus](prometheus.md) (`>= 1.2.5`).
- **Practical consumer:** [Hazen 'N Stuff](hazen-n-stuff.md) calls `FireManager.setOnFire(target, ..., FireManager.SOUL_FIRE_TYPE)` (undeclared dependency on Prometheus), relying on Soul fire'd to keep `minecraft:soul` registered.
- **Visual compat:** `subtle_effects` configures `soul_sparks` for Prometheus fire type `minecraft:soul`; [Punchy](punchy.md) checks `it.crystalnest.soul_fire_d.api.` as a fallback package name in `PrometheusFlames`.
- **Stub / inactive checks:** both [Supplementaries](supplementaries.md) (`CompatHandler.java:210`) and [Amendments](amendments.md) (`CompatHandler.java:30`) check `isLoaded("soul_fire_d")` inside empty blocks in this build (Amendments hardcodes `SOUL_FIRED = false`).
- **Separate implementation:** [Iron's Lib](irons-lib.md) has its own cosmetic-only soul fire visual effect that does not change burn damage or interact with Prometheus.

## Needs a runtime test

- Confirm `minecraft:soul_fire_charge` ignites soul fire blocks (when placed on valid soul fire base blocks) and shoots a soul-fire `SmallFireball` from dispensers.
- Confirm `soul_fire_aspect` and `soul_flame` appear in the enchanting table and librarian trades despite also being listed in `#minecraft:treasure`.
- Confirm `soul_fire_d:bastion_other_loot_modifier` drops enchanted books in `minecraft:chests/bastion_other`.
- Confirm interaction between Soul fire'd / Prometheus soul fire damage and [Iron's Lib](irons-lib.md)'s cosmetic soul fire effect when both are triggered on the same entity.

## Evidence

- Packwiz entry: `pack/mods/soul-fire-d.pw.toml` (`soul-fire-d-neoforge-1.21-6.1.0.jar`, `sha1:877002a5aa386f9011ebc4eb3360a7647ac359d9`, CurseForge project `662413`, file `7364962`, side `both`).
- Jar metadata: `META-INF/MANIFEST.MF`, `META-INF/neoforge.mods.toml` (`modId="soul_fire_d"`, version `6.1.0`, GPL-3.0-or-later), `pack.mcmeta`, `soul_fire_d.mixins.json`, `soul_fire_d.neoforge.mixins.json`, `assets/soul_fire_d/lang/en_us.json`, `assets/minecraft/{items,models/item}/soul_fire_charge.json`.
- Embedded data: `data/minecraft/recipe/soul_fire_charge.json`, `data/minecraft/advancement/recipes/misc/soul_fire_charge.json`, and `datapack/enchantments/data/**` (`soul_fire_aspect.json`, `soul_flame.json`, tags, `global_loot_modifiers.json`, `bastion_other_loot_modifier.json`).
- Decompiled source under `.cache/mod-reference/src/soul-fire-d/main/it/crystalnest/soul_fire_d/`: `CommonModLoader.java`, `ModLoader.java`, `fire/FireRegistry.java`, `handler/CreativeModeTabEventsHandler.java`, `loot/{ChestLootModifier,LootRegistry}.java`.
- Runtime data checked: `python3 scripts/mod_reference.py show minecraft:soul_fire_charge`, `minecraft:soul_fire_aspect`, `minecraft:soul_flame`; `runtime/items.json`, `runtime/tags_item.json`, `runtime/tags_block.json`, `runtime/enchantments.json`, and `runtime/loot.json` (`minecraft:chests/bastion_other`).
- Cross-mod checks: `docs/installed/catalog.toml:509`, `hazennstuff` `neoforge.mods.toml` and `HnSDamageSources.java` / `HnSSetBonusEffects.java`, `supplementaries` and `amendments` `CompatHandler.java`, `punchy` `PrometheusFlames.java`.
- Upstream links from jar metadata: `https://github.com/crystal-nest/soul-fire-d/tree/1.21`, `https://github.com/crystal-nest/soul-fire-d/issues`.
