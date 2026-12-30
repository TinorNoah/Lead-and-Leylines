+++
path = "mods/apothic-enchanting.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Apothic Enchanting

Apothic Enchanting (`apothic_enchanting`, `ApothicEnchanting-1.21.1-1.6.4.jar`, `both` sides) is Apotheosis's standalone enchanting overhaul module. It replaces vanilla bookshelf scaling with `Eterna` (max `100.0` via `apothic_enchanting:max_eterna`), `Quanta`, `Arcana`, `Rectification`, and `Clues`; adds tiered bookshelves, Infusion crafting, Enchantment Libraries, specialized Tomes, filtration/extraction/scavenging tools, and 20 enchantments. It registers 72 TSV IDs: 20 enchantments and 52 items/blocks.

Required dependencies: `apothic_attributes`, `placebo`.

## In this pack

- **Client config override (`pack/config/apotheosis/apothic_enchanting.cfg`):** Sets `"Enable Inlined Enchantment Descriptions" = true` (default `false`); `"Show Enchanted Book Metadata" = true` and `"Sculkshelf Noise Chance" = 200` stay at default.
- **AttributeFix default:** `.cache/mod-reference/server-config/attributefix/apothic_enchanting/max_eterna.json` leaves `apothic_enchanting:max_eterna` at the mod default (`100.0`).
- **Create: Enchantment Industry compat (`.cache/mod-reference/server-config/create_enchantment_industry-apothic_enchanting-server.toml`):** `brassBookshelfMaxEterna = 25`, `multipleBrassBookshelfMaxEterna = 100`, `brassBookshelfMaxQuanta = 0.25`, `brassBookshelfMaxArcana = 0.25`, `brassBookshelfAllowTreasures = true`, `creativeBookshelfAllowTreasures = true`, `infuserFluidCapacity = 4000`, `brass_bookshelf` stress impact `4.0`.
- **Vanilla enchantment overrides:** Jar overrides `data/minecraft/enchantment/protection.json` and `data/minecraft/enchantment/sharpness.json`, omitting `exclusive_set` so Protection can stack with Fire/Blast/Projectile Protection and Sharpness can stack with Smite/Bane of Arthropods (max levels stay `4` and `5`).
- **Empty `obtain` item (`1` in TSV):** `apothic_enchanting:warden_tendril` is injected onto Warden kills via the Global Loot Modifier `data/apothic_enchanting/loot_modifiers/warden_tendril.json` (registered in `data/neoforge/loot_modifiers/global_loot_modifiers.json`).

## Technical behaviour

- **Mixins (`apothic_enchanting.mixins.json`, `JAVA_21`):** 17 common mixins (`AnvilMenuMixin`, `BlockMixin`, `BlocksMixin`, `CandleBlockMixin`, `CrossbowItemMixin`, `EnchantingTableBlockEntityMixin`, `EnchantmentMixin`, `GoldToolsHaveFortuneModuleMixin`, `IShearableMixin`, `ItemMixin`, `ItemStackMixin`, `ShearsItemMixin`, `SheepMixin`, `SpellCrossbowMixin`, `TemptGoalMixin`, `ThrownTridentMixin`, `TridentItemMixin`) and 3 client mixins (`client.AnvilScreenMixin`, `client.EnchantmentScreenMixin`, `client.EnchantTableRendererMixin`).
- **Enchanting stat system:** `EnchantingStatRegistry` evaluates nearby blocks for `eterna`, `maxEterna`, `quanta`, `arcana`, `rectification`, and `clues`; `RavenEnchantmentMenu` caps player enchanting level using the syncable `apothic_enchanting:max_eterna` attribute (base `100.0`, range `0.0–100.0`).
- **Global Loot Modifier (1):** `apothic_enchanting:warden_tendril` (registered in `data/neoforge/loot_modifiers/global_loot_modifiers.json`).

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Enchantments | `apothic_enchanting:{berserkers_fury,boon_of_the_earth,chainsaw,chromatic,crescendo_of_bolts,endless_quiver,growth_serum,icy_thorns,infusion,knowledge_of_the_ages,life_mending,miners_fervor,natures_blessing,rebounding,reflective_defenses,scavenger,shield_bash,stable_footing,tempting,worker_exploitation}` | 20 custom enchantments including `boon_of_the_earth`, `chainsaw`, `chromatic`, `crescendo_of_bolts`, `endless_quiver`, `knowledge_of_the_ages`, `life_mending`, `miners_fervor`, `natures_blessing`, `rebounding`, `reflective_defenses`, `berserkers_fury`, `growth_serum`, `icy_thorns`, `infusion`, and more; full target/max-level stats in `apothic-enchanting.tsv`. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Bookshelves, libraries, tomes & tools | `apothic_enchanting:{apothic_enchanting_table,basic_bookshelf,beeshelf,blazing_hellshelf,boots_tome,bow_tome,chestplate_tome,crystal_seashelf,deepshelf,dormant_deepshelf,draconic_endshelf,echoing_deepshelf,echoing_sculkshelf,ender_lead,ender_library,endshelf,extraction_tome,filtering_shelf,fishing_tome,flimsy_ender_lead,geode_shelf,glowing_hellshelf,heart_seashelf,hellshelf,helmet_tome,improved_scrap_tome,inert_trident,infused_breath,infused_hellshelf,infused_seashelf,leggings_tome,library,melonshelf,music_disc_arcana,music_disc_eterna,music_disc_quanta,occult_ender_lead,other_tome,pearl_endshelf,pickaxe_tome,prismatic_web,raven_enchanting_table,scrap_tome,seashelf,sightshelf,sightshelf_t2,soul_touched_deepshelf,soul_touched_sculkshelf,stoneshelf,treasure_shelf,warden_tendril,weapon_tome}` | 52 items/blocks: tiered Hellshelf/Seashelf/Endshelf/Sculkshelf/Draconic/Echoing shelves, `library`/`ender_library`, specialized `*_tome` books, extraction/filtration/scavenging books, `warden_tendril`, `infused_breath`, and decorative/utility blocks; full stats in `apothic-enchanting.tsv`. |

## Integrations

- **Required dependencies:** [apothic-attributes](apothic-attributes.md), [placebo](placebo.md).
- **Connected pack mods:** [apotheosis](apotheosis.md), [create-enchantment-industry](create-enchantment-industry.md) (Brass Bookshelf stats), [enchantment-descriptions](enchantment-descriptions.md) (inlined descriptions enabled in `apothic_enchanting.cfg`).

## Needs a runtime test

- Confirm `protection` and `sharpness` stack cleanly with other damage/protection enchantments on anvils and in the enchanting table with other enchanting mods (`celestial-enchantments`, `patakos-enchantments`).

## Evidence

- Decompiled sources under `.cache/mod-reference/src/apothic-enchanting/main/`: `Ench.java:115-116`, `RavenEnchantmentMenu.java:71`, `EnchantingStatRegistry` references.
- Jar metadata & data: `ApothicEnchanting-1.21.1-1.6.4.jar` (`apothic_enchanting.mixins.json`, `data/minecraft/enchantment/{protection,sharpness}.json`, `data/apothic_enchanting/loot_modifiers/warden_tendril.json`).
- Configs: `pack/config/apotheosis/apothic_enchanting.cfg`, `.cache/mod-reference/server-config/create_enchantment_industry-apothic_enchanting-server.toml`, `.cache/mod-reference/server-config/attributefix/apothic_enchanting/max_eterna.json`.
- Runtime data: `docs/mods/reference/data/apothic-enchanting.tsv` (72 rows).
