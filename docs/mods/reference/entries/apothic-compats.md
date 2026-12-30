+++
path = "mods/apothic-compats.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Apothic Compats

Apothic Compats (`apothic_compats` `0.2.6.1`, by `ianm1647`) adds [Apotheosis](apotheosis.md) compatibility data, Curios affix support, 11 custom loot curios, salvaging recipes, invader rules, and enchanting-stat mixins for other mods. Most of its datapack files are gated behind `neoforge:mod_loaded` conditions; in this pack, **56 of 416 affixes**, **56 of 207 invaders**, **1 of 4 gems**, **23 of 50 extra gem bonuses**, **198 of 346 mod affix loot entries** (plus 46 Twilight Forest overrides), **29 of 64 gear sets**, and **48 of 75 salvaging recipes** load.

## In this pack

Installed as `mods/apothic-compats.pw.toml` (`side = "both"`, required dependencies `apotheosis` and `placebo`). Pack-specific scripts and datapacks do not override `apothic_compats` directly, though `pack/global_packs/required_data/lead-leylines-load-fixes/data/apotheosis/data_maps/item/loot_category_overrides.json` adds three bow overrides (`born_in_chaos_v1:pumpkinhandgun`, `twilightforest:block_and_chain`, `twilightforest:cube_of_annihilation`) alongside this mod's `apotheosis:potion_charm` override (NeoForge merges both data maps because neither sets root `replace = true`), and [Apothic Category Compat](apothic-category-compat.md) runs with an empty `affix_blacklist = []`.

Its startup config (`apothic_compats-startup.toml`) is at the default `enableCustomCurios = true` in both server and client configs, though the flag is unused in code (see below). Because `ancientreforging` is not installed, all 208 Ancient-tier affixes, 82 Ancient-tier invaders, and 14 `ancientreforging/rarity_override` files stay disabled, while all 14 `apothic_compats/rarity_override` files (covering `uncommon` through `mythic` for the 14 Curios categories) are active.

| Data category | Active here | Inactive here | Total in jar | Reason inactive |
|---|---:|---:|---:|---|
| Affixes (`apothic_compats/affixes`) | 56 | 360 | 416 | `ancientreforging`, `malum`, `aether`, `irons_artifice`, `undergarden`, `the_bumblezone` absent |
| Invaders (`apothic_compats/apothic_invaders`) | 56 | 151 | 207 | `ancientreforging`, `aether`, `alexscaves`, `alexsmobs`, `allthemodium`, `friendsandfoes`, `irons_artifice`, `the_bumblezone`, `undergarden` absent |
| Gems (`apothic_compats/gems`) | 1 | 3 | 4 | `malum` absent |
| Extra gem bonuses (`apothic_compats/extra_gem_bonuses`) | 23 | 27 | 50 | `malum`, `irons_artifice` absent |
| Affix loot entries (`apothic_compats/affix_loot_entries`) | 198 | 148 | 346 | `aether`, `allthemodium`, `deep_aether`, `the_bumblezone`, `undergarden` absent |
| Twilight Forest overrides (`apotheosis/affix_loot_entries/twilight`) | 46 | 0 | 46 | Restricts all 46 Apotheosis TF loot entries to `twilightforest:twilight_forest` |
| Gear sets (`apothic_compats/gear_sets`) | 29 | 35 | 64 | `aether`, `allthemodium`, `deep_aether`, `irons_artifice`, `the_bumblezone`, `undergarden` absent |
| Salvaging recipes (`apothic_compats/recipe`) | 48 | 27 | 75 | `aether`, `allthemodium`, `deep_aether`, `malum`, `undergarden` absent |
| Rarity overrides (`apothic_compats/rarity_override`) | 14 | 0 | 14 | Active (`curios` present, `ancientreforging` absent) |
| Ancient rarity overrides (`ancientreforging/rarity_override`) | 0 | 14 | 14 | `ancientreforging` absent |
| Invader spawn rules (`apotheosis/data_maps/dimension_type`) | 2 dims | 4 dims | 6 dims | Only `deeperdarker:otherside` and `eternal_starlight:starlight` are installed |

Active registry checks against `.cache/mod-reference/runtime/{items,effects,entities}.json` found **zero** missing item, effect, or entity IDs across all active affixes, invaders, affix loot entries, and salvaging recipes.

### Problems found

- **Double `ARROW_VELOCITY` scaling on arrows and scaling of non-arrow projectiles** (`AttributeEvents.java` vs [Apothic Attributes](apothic-attributes.md) `impl/AttributeEvents.java`): `apothic_attributes` scales every `AbstractArrow`'s `deltaMovement` by `apothic_attributes:arrow_velocity` on `EntityJoinLevelEvent` (guarded by NBT flag `"apothic_attributes.arrow.done"`). `apothic_compats` registers a second `EntityJoinLevelEvent` listener that scales *every* `Projectile` (which includes `AbstractArrow`) by the same `ARROW_VELOCITY` attribute using a different flag (`"apothic_compats.proj.done"`). Any `ARROW_VELOCITY` modifier other than `1.0` applies squared to arrows (e.g. `1.5×` becomes `2.25×`) and also alters the speed of non-arrow projectiles (spells, bullets, tridents, thrown items).
- **`enableCustomCurios` config option does nothing** (`Config.java`): `ENABLE_CUSTOM_CURIOS` is defined in `apothic_compats-startup.toml` and read once inside `Config.onLoad`, but `Config` has no `@EventBusSubscriber` and is never registered on the mod event bus, and no class or datapack condition reads `ENABLE_CUSTOM_CURIOS`. Setting it to `false` does not disable the 11 custom curio items or their affix loot entries.
- **Missing item tag `#apothic_compats:curio_blacklist`** (`data/apotheosis/data_maps/item/loot_category_overrides.json`): The data map attempts to force `#apothic_compats:curio_blacklist` to `apotheosis:none`, but no `curio_blacklist.json` tag exists in the jar or in `.cache/mod-reference/runtime/tags_item.json`, so that entry matches nothing. (`apotheosis:potion_charm` in the same file is valid.)
- **Swapped Eternal Starlight salvaging outputs** (`data/apothic_compats/recipe/salvaging/eternal_starlight/{aethersent_tools,amaramber_armor}.json`): `aethersent_tools` salvages `eternal_starlight:rage_of_stars` (crafted from `c:ingots/aethersent`) into `eternal_starlight:amaramber_ingot` (0–1), while `amaramber_armor` salvages `eternal_starlight:amaramber_mask` and `eternal_starlight:amaramber_chestplate` (crafted from `c:ingots/amaramber`) into `eternal_starlight:aethersent_ingot` (1–3).
- **Four unused Curios gem textures** (`assets/apothic_compats/textures/item/gems/curios/{destroyer,hardened,hasty,refusal}.png`): Shipped with no matching gem JSONs or item models.
- **Inventory TSV false-positive for the 11 custom curios**: `docs/mods/reference/data/apothic-compats.tsv` lists no obtain source for the 11 curio items because they have no crafting recipe or vanilla loot table. In reality all 11 have active `apotheosis:affix_loot_entry` files gated on `curios` (weight `20`, quality `5.0` across all five World Tiers).

## Items and gear

All 11 items are instances of `ModCurioItem` (`stacksTo(1)`, implements `ICurioItem` with `canEquipFromUse = true` for right-click equipping). They carry no base stats or built-in effects; their power comes from Apotheosis affixes and gem sockets rolled via `data/apothic_compats/affix_loot_entries/curios/*.json` (weight `20`, quality `5.0` in `haven`, `frontier`, `ascent`, `summit`, and `pinnacle`). With `curios` installed and `ancientreforging` absent, `data/apothic_compats/rarity_override/apothic_compats/*.json` gives every Curios category: `uncommon` (1–2 stat affixes, 0–1 sockets), `rare` (2–3 stat affixes, 1 socket), `epic` (2–3 stat affixes, 1–2 sockets), and `mythic` (3 stat affixes, 2 sockets).

| Name | ID | Slot tag & obtainment |
|---|---|---|
| Adorned Boots | `apothic_compats:adorned_boots` | `curios:feet` (loot category `apothic_compats:feet`); Apotheosis affix loot only (weight `20`, quality `5.0`, all tiers); right-click equippable; no crafting recipe |
| Back Plate | `apothic_compats:back_plate` | `curios:back` (loot category `apothic_compats:back`); Apotheosis affix loot only (weight `20`, quality `5.0`, all tiers); right-click equippable; no crafting recipe |
| Body Chain | `apothic_compats:body_chain` | `curios:body` (loot category `apothic_compats:body`); Apotheosis affix loot only (weight `20`, quality `5.0`, all tiers); right-click equippable; no crafting recipe |
| Embellished Curio | `apothic_compats:embellished_curio` | `curios:curio` (loot category `apothic_compats:curio`); Apotheosis affix loot only (weight `20`, quality `5.0`, all tiers); right-click equippable; no crafting recipe |
| Fancy Charm | `apothic_compats:fancy_charm` | `curios:charm` (loot category `apothic_compats:charm`); Apotheosis affix loot only (weight `20`, quality `5.0`, all tiers); right-click equippable; no crafting recipe |
| Flashy Bracelet | `apothic_compats:flashy_bracelet` | `curios:bracelet` (loot category `apothic_compats:bracelet`); Apotheosis affix loot only (weight `20`, quality `5.0`, all tiers); right-click equippable; no crafting recipe |
| Florid Belt | `apothic_compats:florid_belt` | `curios:belt` (loot category `apothic_compats:belt`); Apotheosis affix loot only (weight `20`, quality `5.0`, all tiers); right-click equippable; no crafting recipe |
| Head Cover | `apothic_compats:head_cover` | `curios:head` (loot category `apothic_compats:head`); Apotheosis affix loot only (weight `20`, quality `5.0`, all tiers); right-click equippable; no crafting recipe |
| Ornamented Necklace | `apothic_compats:ornamented_necklace` | `curios:necklace` (loot category `apothic_compats:necklace`); Apotheosis affix loot only (weight `20`, quality `5.0`, all tiers); right-click equippable; no crafting recipe |
| Ornate Ring | `apothic_compats:ornate_ring` | `curios:ring` (loot category `apothic_compats:ring`); Apotheosis affix loot only (weight `20`, quality `5.0`, all tiers); right-click equippable; no crafting recipe |
| Showy Gloves | `apothic_compats:showy_gloves` | `curios:hands` (loot category `apothic_compats:hands`); Apotheosis affix loot only (weight `20`, quality `5.0`, all tiers); right-click equippable; no crafting recipe |

### Gems

One gem loads in this pack (gated on [Ars Nouveau](ars-nouveau.md)); three `malum` gems are disabled. When `curios` is also loaded, `apothic_compats:ars_nouveau/mana` gains an extra Curios socket bonus via `data/apothic_compats/extra_gem_bonuses/curios/ars_nouveau/mana.json`.

| Name | ID | Status & bonuses |
|---|---|---|
| Mana Gem | `apothic_compats:ars_nouveau/mana` | **Active** (`unique = true`, dims: `minecraft:overworld`, weight `100` / quality `0.1` in frontier–pinnacle). `helmet`: `ars_nouveau:ars_nouveau.perk.max_mana` add (Cr:10, Ch:25, Fd:50, N:75, Fl:100, P:200); `chestplate`: `ars_nouveau:ars_nouveau.perk.mana_regen` mult total (Cr:0.15, Ch:0.25, Fd:0.3, N:0.45, Fl:0.75, P:1.25); `lower_armor`: `ars_nouveau:ars_nouveau.perk.spell_damage` mult total (Cr:0.15, Ch:0.25, Fd:0.3, N:0.45, Fl:0.75, P:1.25); `shield`: `ars_nouveau:ars_nouveau.perk.warding` mult total (Fd:0.05, N:0.1, Fl:0.15, P:0.2); `light_weapon`: `ars_nouveau:freezing`  (Fl:240t/amp 0/cd 600t, P:400t/amp 1/cd 300t). Plus Curios extra bonus: max mana add (Cr:2, Ch:5, Fd:8, N:12, Fl:16, P:25) |
| Etheric Gem | `apothic_compats:malum/etheric` | Inactive (`malum` not installed); 3 bonus entries defined in jar |
| Soul Stained Gem | `apothic_compats:malum/soul_stained` | Inactive (`malum` not installed); 4 bonus entries defined in jar |
| Thief Gem | `apothic_compats:malum/thief` | Inactive (`malum` not installed); 4 bonus entries defined in jar |

## Abilities and progression

Rarity abbreviations in the tables below: `C` = common, `U` = uncommon, `R` = rare, `E` = epic, `M` = mythic, `A` = ancient.

### Active Curios attribute affixes (27)

All 27 active Curios affixes are gated on `curios` and apply to all 14 Curios loot categories (`back`, `belt`, `body`, `bracelet`, `charm`, `curio`, `feet`, `hands`, `head`, `necklace`, `ring`, `an_focus`, `brooch`, `rune`).

| Name | ID | Effect & rarity values |
|---|---|---|
| Adamantine | `apothic_compats:curios/attribute/adamantine` | `stat` attr `mc:armor`; R:0.02–0.03, E:0.03–0.04, M:0.04–0.05 (mult base) |
| Aquatic | `apothic_compats:curios/attribute/aquatic` | `stat` attr `neoforge:swim_speed`; C:0.02–0.03, U:0.03–0.04, R:0.04–0.05, E:0.05–0.06, M:0.06–0.07 (mult total) |
| Berserking | `apothic_compats:curios/attribute/berserking` | `stat` attr `attr:overheal`; C:0.01–0.02, U:0.02–0.03, R:0.03–0.04, E:0.04–0.05, M:0.05–0.06 (add) |
| Blessed | `apothic_compats:curios/attribute/blessed` | `stat` attr `mc:max_health`; U:1–2, R:2–3, E:3–4, M:4–5 (add) |
| Destructive | `apothic_compats:curios/attribute/destructive` | `stat` attr `mc:block_break_speed`; C:0.01–0.02, U:0.02–0.03, R:0.03–0.04, E:0.04–0.05, M:0.05–0.06 (mult total) |
| Experienced | `apothic_compats:curios/attribute/experienced` | `stat` attr `attr:experience_gained`; C:0.02–0.03, U:0.03–0.04, R:0.04–0.05, E:0.05–0.06, M:0.06–0.07 (mult total) |
| Fireproof | `apothic_compats:curios/attribute/fireproof` | `stat` attr `mc:burning_time`; U:-0.01–-0.02, R:-0.03–-0.04, E:-0.05–-0.06, M:-0.07–-0.08 (mult base) |
| Graceful | `apothic_compats:curios/attribute/graceful` | `stat` attr `mc:attack_speed`; C:0.02–0.03, U:0.04–0.05, R:0.06–0.07, E:0.08–0.09, M:0.09–0.1 (mult total) |
| Gravitational | `apothic_compats:curios/attribute/gravitational` | `stat` attr `mc:gravity`; C:-0.02–-0.04, U:-0.03–-0.05, R:-0.04–-0.06, E:-0.05–-0.07, M:-0.06–-0.08 (mult total) |
| Intricate | `apothic_compats:curios/attribute/intricate` | `stat` attr `attr:crit_chance`; C:0.03–0.04, U:0.04–0.05, R:0.05–0.06, E:0.06–0.07, M:0.07–0.08 (add) |
| Ironforged | `apothic_compats:curios/attribute/ironforged` | `stat` attr `mc:armor`; R:1–2, E:2–3, M:3–4 (add) |
| Lacerating | `apothic_compats:curios/attribute/lacerating` | `stat` attr `attr:crit_damage`; C:0.01–0.02, U:0.02–0.03, R:0.03–0.04, E:0.04–0.05, M:0.05–0.06 (add) |
| Lucky | `apothic_compats:curios/attribute/lucky` | `stat` attr `mc:luck`; R:1–2, E:2–3, M:3–4 (add) |
| Mana-Touched | `apothic_compats:curios/attribute/mana` | `stat` attr `ars_nouveau:ars_nouveau.perk.max_mana`; C:2–5, U:6–9, R:10–14, E:15–20, M:21–27 (add) |
| Murderous | `apothic_compats:curios/attribute/murderous` | `stat` attr `mc:attack_damage`; R:0.03–0.04, E:0.04–0.05, M:0.05–0.06 (mult total) |
| Nullifying | `apothic_compats:curios/attribute/nullifying` | `stat` attr `attr:prot_shred`; R:0.01–0.015, E:0.015–0.02, M:0.02–0.025 (add) |
| Oxygenated | `apothic_compats:curios/attribute/oxygenated` | `stat` attr `mc:oxygen_bonus`; U:0.02–0.03, R:0.03–0.04, E:0.04–0.05, M:0.05–0.06 (add) |
| Piercing | `apothic_compats:curios/attribute/piercing` | `stat` attr `attr:armor_pierce`; C:1, U:1–2, R:2–3, E:2–3, M:3–4 (add) |
| Regenerative | `apothic_compats:curios/attribute/regenerative` | `stat` attr `ars_nouveau:ars_nouveau.perk.mana_regen`; C:0.02–0.04, U:0.03–0.05, R:0.04–0.06, E:0.05–0.07, M:0.06–0.08 (mult total) |
| Runebreaking | `apothic_compats:curios/attribute/runebreaking` | `stat` attr `attr:prot_pierce`; R:2–3, E:3–4, M:4–5 (add) |
| Shredding | `apothic_compats:curios/attribute/shredding` | `stat` attr `attr:armor_shred`; C:0.01–0.02, U:0.015–0.025, R:0.02–0.03, E:0.025–0.035, M:0.03–0.04 (add) |
| Spell-Damaged | `apothic_compats:curios/attribute/spell_damaged` | `stat` attr `ars_nouveau:ars_nouveau.perk.spell_damage`; C:0.01–0.02, U:0.02–0.03, R:0.03–0.04, E:0.04–0.05, M:0.05–0.06 (mult total) |
| Spiritual | `apothic_compats:curios/attribute/spiritual` | `stat` attr `attr:healing_received`; R:0.01–0.02, E:0.02–0.03, M:0.03–0.04 (mult base) |
| Stalwart | `apothic_compats:curios/attribute/stalwart` | `stat` attr `mc:knockback_resistance`; U:0.03–0.04, R:0.04–0.05, E:0.05–0.06, M:0.06–0.07 (add) |
| Submerged | `apothic_compats:curios/attribute/submerged` | `stat` attr `mc:submerged_mining_speed`; C:0.01–0.02, U:0.02–0.03, R:0.03–0.04, E:0.04–0.05, M:0.05–0.06 (mult total) |
| Vampiric | `apothic_compats:curios/attribute/vampiric` | `stat` attr `attr:life_steal`; U:0.01–0.02, R:0.02–0.03, E:0.03–0.04, M:0.04–0.05 (add) |
| Windswept | `apothic_compats:curios/attribute/windswept` | `stat` attr `mc:movement_speed`; C:0.01–0.02, U:0.02–0.03, R:0.03–0.04, E:0.04–0.05, M:0.05–0.06 (mult total) |

### Active non-Curios affixes (29)

Active mod breakdown: [Create](create.md) (19 Potato Cannon affixes, using the custom `apothic_compats:potato_cannon` loot category and `magical_potato` codec), [Ars Nouveau](ars-nouveau.md) (7 non-Curios affixes; plus `mana`, `regenerative`, and `spell_damaged` under Curios above), [Deeper and Darker](deeperdarker.md) (1), [Eternal Starlight](eternal-starlight.md) (1), and [The Twilight Forest](the-twilight-forest.md) (1).

| Name | ID | Categories & effect |
|---|---|---|
| Mana-Touched | `apothic_compats:armor/attribute/mana` | `helmet`, `chestplate`, `leggings`, `boots`, `shield`; `stat` attr `ars_nouveau:ars_nouveau.perk.max_mana`; C:15–25, U:30–40, R:45–55, E:60–70, M:75–85 (add) |
| Sculky | `apothic_compats:breaker/mob_effect/sculky` | `breaker`; `basic_effect` effect `deeperdarker:sculk_affinity` on `break_self` (stacking); U:80–120t/amp 0/cd 80t, R:80–160t/amp 0/cd 80t, E:120–200t/amp 0/cd 80t, M:160–240t/amp 0–1/cd 80t |
| Blasted | `apothic_compats:melee/mob_effect/blasting` | `melee_weapon`, `trident`; `basic_effect` effect `ars_nouveau:blasting` on `attack_target` (stacking); U:100t/amp 0/cd 80t, R:100–120t/amp 0/cd 80t, E:100–120t/amp 0/cd 80t, M:100–120t/amp 0–1/cd 80t |
| Crystallized | `apothic_compats:melee/mob_effect/crystallized` | `melee_weapon`, `trident`; `basic_effect` effect `eternal_starlight:crystal_infection` on `attack_target` (stacking); E:120–200t/amp 0/cd 80t, M:160–240t/amp 0–1/cd 80t |
| Freezing | `apothic_compats:melee/mob_effect/freezing` | `melee_weapon`, `trident`; `basic_effect` effect `ars_nouveau:freezing` on `attack_target` (stacking); U:100t/amp 0/cd 80t, R:100–120t/amp 0/cd 80t, E:100–120t/amp 0/cd 80t, M:100–120t/amp 0–1/cd 80t |
| Frosted | `apothic_compats:melee/mob_effect/frosted` | `melee_weapon`, `trident`; `basic_effect` effect `twilightforest:frosted` on `attack_target` (stacking); U:80–120t/amp 0/cd 80t, R:80–160t/amp 0/cd 80t, E:120–200t/amp 0/cd 80t, M:160–240t/amp 0–1/cd 80t |
| Mana-Regenerating | `apothic_compats:melee/mob_effect/mana_regen` | `melee_weapon`, `trident`; `basic_effect` effect `ars_nouveau:mana_regen` on `attack_self` (stacking); U:100t/amp 0/cd 80t, R:100–120t/amp 0/cd 80t, E:100–120t/amp 0/cd 80t, M:100–120t/amp 0–1/cd 80t |
| Shocking | `apothic_compats:melee/mob_effect/shocking` | `melee_weapon`, `trident`; `basic_effect` effect `ars_nouveau:shocked` on `attack_target` (stacking); U:100t/amp 0/cd 80t, R:100–120t/amp 0/cd 80t, E:100–120t/amp 0/cd 80t, M:100–120t/amp 0–1/cd 80t |
| Snared | `apothic_compats:melee/mob_effect/snaring` | `melee_weapon`, `trident`; `basic_effect` effect `ars_nouveau:snared` on `attack_target` (stacking); U:100t/amp 0/cd 80t, R:100–120t/amp 0/cd 80t, E:100–120t/amp 0/cd 80t, M:100–120t/amp 0–1/cd 80t |
| Agile | `apothic_compats:potato_cannon/attribute/agile` | `apothic_compats:potato_cannon`; `stat` attr `attr:draw_speed`; C:0.2–0.4, U:0.2–0.4, R:0.3–0.5, E:0.5–0.6, M:0.5–0.65 (mult total) |
| Elven | `apothic_compats:potato_cannon/attribute/elven` | `apothic_compats:potato_cannon`; `stat` attr `attr:projectile_damage`; C:0.15–0.2, U:0.15–0.25, R:0.2–0.3, E:0.25–0.35, M:0.25–0.4 (mult total) |
| Intricate | `apothic_compats:potato_cannon/attribute/intricate` | `apothic_compats:potato_cannon`; `stat` attr `attr:crit_chance`; C:0.1–0.2, U:0.1–0.2, R:0.1–0.25, E:0.15–0.35, M:0.25–0.55 (add) |
| Lacerating | `apothic_compats:potato_cannon/attribute/lacerating` | `apothic_compats:potato_cannon`; `stat` attr `attr:crit_damage`; C:0.1–0.2, U:0.1–0.2, R:0.15–0.25, E:0.15–0.25, M:0.25–0.4 (add) |
| Nullifying | `apothic_compats:potato_cannon/attribute/nullifying` | `apothic_compats:potato_cannon`; `stat` attr `attr:prot_shred`; R:0.1–0.15, E:0.125–0.175, M:0.15–0.2 (add) |
| Piercing | `apothic_compats:potato_cannon/attribute/piercing` | `apothic_compats:potato_cannon`; `stat` attr `attr:armor_pierce`; C:2–4, U:2–4, R:4–8, E:5–10, M:5–12 (add) |
| Runebreaking | `apothic_compats:potato_cannon/attribute/runebreaking` | `apothic_compats:potato_cannon`; `stat` attr `attr:prot_pierce`; R:4–8, E:5–10, M:5–12 (add) |
| Shredding | `apothic_compats:potato_cannon/attribute/shredding` | `apothic_compats:potato_cannon`; `stat` attr `attr:armor_shred`; C:0.1–0.2, U:0.1–0.2, R:0.15–0.25, E:0.2–0.28, M:0.3–0.4 (add) |
| Windswept | `apothic_compats:potato_cannon/attribute/windswept` | `apothic_compats:potato_cannon`; `stat` attr `mc:movement_speed`; C:0.15–0.25, U:0.15–0.3, R:0.15–0.3, E:0.15–0.35, M:0.2–0.4 (mult total) |
| Reclaimed | `apothic_compats:potato_cannon/enchantment/reclaimed` | `apothic_compats:potato_cannon`; `ability` enchant `create:potato_recovery`; E:6–8, M:8–10 |
| Magical | `apothic_compats:potato_cannon/magical` | codec-gated; `ability` custom codec: converts potato projectile damage to magic + bypasses armor (epic, mythic) |
| Acidic | `apothic_compats:potato_cannon/mob_effect/acidic` | `apothic_compats:potato_cannon`; `basic_effect` effect `attr:sundering` on `projectile_target` (stacking); M:80–160t/amp 0/cd 40t |
| Blighted | `apothic_compats:potato_cannon/mob_effect/blighted` | `apothic_compats:potato_cannon`; `basic_effect` effect `mc:wither` on `projectile_target`; E:160–200t/amp 0–1/cd 300t, M:160–200t/amp 0–3/cd 300t |
| Deathbound | `apothic_compats:potato_cannon/mob_effect/deathbound` | `apothic_compats:potato_cannon`; `basic_effect` effect `mc:wither` on `projectile_target` (stacking); M:100–200t/amp 1/cd 40t |
| Ensnaring | `apothic_compats:potato_cannon/mob_effect/ensnaring` | `apothic_compats:potato_cannon`; `basic_effect` effect `mc:slowness` on `projectile_target`; U:40–80t/amp 0/cd 160t, R:40–100t/amp 0/cd 160t, E:40–120t/amp 0–1/cd 160t, M:80–160t/amp 0–2/cd 160t |
| Fleeting | `apothic_compats:potato_cannon/mob_effect/fleeting` | `apothic_compats:potato_cannon`; `basic_effect` effect `mc:speed` on `projectile_self`; U:100–200t/amp 0, R:100–200t/amp 0, E:100–200t/amp 0–1, M:100–300t/amp 0–2 |
| Grievous | `apothic_compats:potato_cannon/mob_effect/grievous` | `apothic_compats:potato_cannon`; `basic_effect` effect `attr:grievous` on `projectile_target`; U:200t/amp 0/cd 500t, R:200–300t/amp 0/cd 500t, E:200–300t/amp 0–1/cd 400t, M:200–300t/amp 0–2/cd 400t |
| Ivy Laced | `apothic_compats:potato_cannon/mob_effect/ivy_laced` | `apothic_compats:potato_cannon`; `basic_effect` effect `mc:poison` on `projectile_target` (stacking); R:100–160t/amp 0/cd 40t, E:100–160t/amp 0–1/cd 40t, M:100–200t/amp 0–2/cd 40t |
| Shulk-Touched | `apothic_compats:potato_cannon/mob_effect/shulkers` | `apothic_compats:potato_cannon`; `basic_effect` effect `mc:levitation` on `projectile_target`; E:20–80t/amp 0–1/cd 140t, M:20–100t/amp 0–2/cd 140t |
| Mana-Regenerating | `apothic_compats:ranged/mob_effect/mana_regen` | `bow`, `trident`; `basic_effect` effect `ars_nouveau:mana_regen` on `projectile_target` (stacking); U:100t/amp 0/cd 80t, R:100–120t/amp 0/cd 80t, E:100–120t/amp 0/cd 80t, M:100–120t/amp 0–1/cd 80t |

### Inactive affixes (360)

Each affix below is shipped in the jar but skipped at runtime because one or more required `neoforge:mod_loaded` dependencies (`ancientreforging`, `malum`, `aether`, `irons_artifice`, `undergarden`, or `the_bumblezone`) are not installed in this pack.

| Name | ID | Missing mod(s) & definition |
|---|---|---|
| Abjured | `apothic_compats:armor/attribute/abjured` | Inactive (needs `malum`); `stat` attr `lodestone:magic_resistance`; U:0.05–0.15, R:0.15–0.25, E:0.25–0.35, M:0.35–0.45 (mult base) |
| Adept | `apothic_compats:armor/attribute/adept` | Inactive (needs `malum`); `stat` attr `lodestone:magic_proficiency`; R:0.3–0.4, E:0.4–0.5, M:0.5–0.6 (mult base) |
| Abjured | `apothic_compats:armor/attribute/ancient/abjured` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `lodestone:magic_resistance`; A:0.45–0.55 (mult base) |
| Adept | `apothic_compats:armor/attribute/ancient/adept` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `lodestone:magic_proficiency`; A:0.6–0.7 (mult base) |
| Malevolent | `apothic_compats:armor/attribute/ancient/malevolent` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `malum:malignant_conversion`; A:0.45–0.55 (mult base) |
| Mana-Touched | `apothic_compats:armor/attribute/ancient/mana` | Inactive (needs `ancientreforging`); `stat` attr `ars_nouveau:ars_nouveau.perk.max_mana`; A:90–100 (add) |
| Reaping | `apothic_compats:armor/attribute/ancient/scythe_proficiency` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `malum:scythe_proficiency`; A:0.5–0.6 (mult base) |
| Warded | `apothic_compats:armor/attribute/ancient/ward_capacity` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `malum:soul_ward_capacity`; A:15 (add) |
| Integral | `apothic_compats:armor/attribute/ancient/ward_integrity` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `malum:soul_ward_integrity`; A:0.5–0.6 (mult base) |
| Malevolent | `apothic_compats:armor/attribute/malevolent` | Inactive (needs `malum`); `stat` attr `malum:malignant_conversion`; U:0.05–0.15, R:0.15–0.25, E:0.25–0.35, M:0.35–0.45 (mult base) |
| Reaping | `apothic_compats:armor/attribute/scythe_proficiency` | Inactive (needs `malum`); `stat` attr `malum:scythe_proficiency`; U:0.1–0.2, R:0.2–0.3, E:0.3–0.4, M:0.4–0.5 (mult base) |
| Warded | `apothic_compats:armor/attribute/ward_capacity` | Inactive (needs `malum`); `stat` attr `malum:soul_ward_capacity`; U:3, R:6, E:9, M:12 (add) |
| Integral | `apothic_compats:armor/attribute/ward_integrity` | Inactive (needs `malum`); `stat` attr `malum:soul_ward_integrity`; U:0.1–0.2, R:0.2–0.3, E:0.3–0.4, M:0.4–0.5 (mult base) |
| Inebriated | `apothic_compats:armor/mob_effect/ancient/inebriation` | Inactive (needs `aether`, `ancientreforging`); `basic_effect` effect `aether:inebriation` on `hurt_attacker` (stacking); A:200–280t/amp 1–2/cd 80t |
| Inebriated | `apothic_compats:armor/mob_effect/inebriation` | Inactive (needs `aether`); `basic_effect` effect `aether:inebriation` on `hurt_attacker` (stacking); R:80–160t/amp 0/cd 80t, E:120–200t/amp 0/cd 80t, M:160–240t/amp 0–1/cd 80t |
| Sculky | `apothic_compats:breaker/mob_effect/ancient/sculky` | Inactive (needs `ancientreforging`); `basic_effect` effect `deeperdarker:sculk_affinity` on `break_self` (stacking); A:200–280t/amp 1–2/cd 80t |
| Abjured | `apothic_compats:curios/attribute/abjured` | Inactive (needs `malum`); `stat` attr `lodestone:magic_resistance`; U:0.01–0.03, R:0.02–0.04, E:0.03–0.05, M:0.04–0.06 (mult base) |
| Adept | `apothic_compats:curios/attribute/adept` | Inactive (needs `malum`); `stat` attr `lodestone:magic_proficiency`; C:0.01–0.03, U:0.02–0.04, R:0.03–0.05, E:0.04–0.06, M:0.05–0.07 (mult base) |
| Abjured | `apothic_compats:curios/attribute/ancient/abjured` | Inactive (needs `ancientreforging`, `malum`); `stat` attr `lodestone:magic_resistance`; A:0.06–0.8 (mult base) |
| Adamantine | `apothic_compats:curios/attribute/ancient/adamantine` | Inactive (needs `ancientreforging`); `stat` attr `mc:armor`; A:0.05–0.06 (mult base) |
| Adept | `apothic_compats:curios/attribute/ancient/adept` | Inactive (needs `ancientreforging`, `malum`); `stat` attr `lodestone:magic_proficiency`; A:0.6–0.8 (mult base) |
| Aquatic | `apothic_compats:curios/attribute/ancient/aquatic` | Inactive (needs `ancientreforging`); `stat` attr `neoforge:swim_speed`; A:0.07–0.08 (mult total) |
| Berserking | `apothic_compats:curios/attribute/ancient/berserking` | Inactive (needs `ancientreforging`); `stat` attr `attr:overheal`; A:0.06–0.07 (add) |
| Blessed | `apothic_compats:curios/attribute/ancient/blessed` | Inactive (needs `ancientreforging`); `stat` attr `mc:max_health`; A:5–7 (add) |
| Destructive | `apothic_compats:curios/attribute/ancient/destructive` | Inactive (needs `ancientreforging`); `stat` attr `mc:block_break_speed`; A:0.06–0.07 (mult total) |
| Experienced | `apothic_compats:curios/attribute/ancient/experienced` | Inactive (needs `ancientreforging`); `stat` attr `attr:experience_gained`; A:0.07–0.08 (mult total) |
| Fireproof | `apothic_compats:curios/attribute/ancient/fireproof` | Inactive (needs `ancientreforging`); `stat` attr `mc:burning_time`; A:-0.09–-0.1 (mult base) |
| Graceful | `apothic_compats:curios/attribute/ancient/graceful` | Inactive (needs `ancientreforging`); `stat` attr `mc:attack_speed`; A:0.1–0.11 (mult total) |
| Gravitational | `apothic_compats:curios/attribute/ancient/gravitational` | Inactive (needs `ancientreforging`); `stat` attr `mc:gravity`; A:-0.07–-0.09 (mult total) |
| Intricate | `apothic_compats:curios/attribute/ancient/intricate` | Inactive (needs `ancientreforging`); `stat` attr `attr:crit_chance`; A:0.08–0.09 (add) |
| Ironforged | `apothic_compats:curios/attribute/ancient/ironforged` | Inactive (needs `ancientreforging`); `stat` attr `mc:armor`; A:4–6 (add) |
| Lacerating | `apothic_compats:curios/attribute/ancient/lacerating` | Inactive (needs `ancientreforging`); `stat` attr `attr:crit_damage`; A:0.06–0.07 (add) |
| Lucky | `apothic_compats:curios/attribute/ancient/lucky` | Inactive (needs `ancientreforging`); `stat` attr `mc:luck`; A:4–6 (add) |
| Mana-Touched | `apothic_compats:curios/attribute/ancient/mana` | Inactive (needs `ancientreforging`); `stat` attr `ars_nouveau:ars_nouveau.perk.max_mana`; A:28–35 (add) |
| Murderous | `apothic_compats:curios/attribute/ancient/murderous` | Inactive (needs `ancientreforging`); `stat` attr `mc:attack_damage`; A:0.06–0.07 (mult total) |
| Mystic | `apothic_compats:curios/attribute/ancient/mystic` | Inactive (needs `ancientreforging`, `malum`); `stat` attr `lodestone:magic_damage`; A:0.06–0.07 (mult total) |
| Nullifying | `apothic_compats:curios/attribute/ancient/nullifying` | Inactive (needs `ancientreforging`); `stat` attr `attr:prot_shred`; A:0.025–0.035 (add) |
| Oxygenated | `apothic_compats:curios/attribute/ancient/oxygenated` | Inactive (needs `ancientreforging`); `stat` attr `mc:oxygen_bonus`; A:0.06–0.07 (add) |
| Piercing | `apothic_compats:curios/attribute/ancient/piercing` | Inactive (needs `ancientreforging`); `stat` attr `attr:armor_pierce`; A:4–6 (add) |
| Regenerative | `apothic_compats:curios/attribute/ancient/regenerative` | Inactive (needs `ancientreforging`); `stat` attr `ars_nouveau:ars_nouveau.perk.mana_regen`; A:0.07–0.09 (mult total) |
| Runebreaking | `apothic_compats:curios/attribute/ancient/runebreaking` | Inactive (needs `ancientreforging`); `stat` attr `attr:prot_pierce`; A:5–6 (add) |
| Reaping | `apothic_compats:curios/attribute/ancient/scythe_proficiency` | Inactive (needs `ancientreforging`, `malum`); `stat` attr `malum:scythe_proficiency`; A:0.05–0.06 (mult base) |
| Shredding | `apothic_compats:curios/attribute/ancient/shredding` | Inactive (needs `ancientreforging`); `stat` attr `attr:armor_shred`; A:0.035–0.05 (add) |
| Spell-Damaged | `apothic_compats:curios/attribute/ancient/spell_damaged` | Inactive (needs `ancientreforging`); `stat` attr `ars_nouveau:ars_nouveau.perk.spell_damage`; A:0.06–0.1 (mult total) |
| Spiritual | `apothic_compats:curios/attribute/ancient/spiritual` | Inactive (needs `ancientreforging`); `stat` attr `attr:healing_received`; A:0.04–0.05 (mult base) |
| Stalwart | `apothic_compats:curios/attribute/ancient/stalwart` | Inactive (needs `ancientreforging`); `stat` attr `mc:knockback_resistance`; A:0.07–0.08 (add) |
| Submerged | `apothic_compats:curios/attribute/ancient/submerged` | Inactive (needs `ancientreforging`); `stat` attr `mc:submerged_mining_speed`; A:0.06–0.07 (mult total) |
| Vampiric | `apothic_compats:curios/attribute/ancient/vampiric` | Inactive (needs `ancientreforging`); `stat` attr `attr:life_steal`; A:0.05–0.06 (add) |
| Vandalous | `apothic_compats:curios/attribute/ancient/vandalous` | Inactive (needs `ancientreforging`, `malum`); `stat` attr `lodestone:magic_damage`; A:0.06–0.1 (mult base) |
| Windswept | `apothic_compats:curios/attribute/ancient/windswept` | Inactive (needs `ancientreforging`); `stat` attr `mc:movement_speed`; A:0.06–0.07 (mult total) |
| Mystic | `apothic_compats:curios/attribute/mystic` | Inactive (needs `malum`); `stat` attr `lodestone:magic_damage`; C:0.01–0.02, U:0.02–0.03, R:0.03–0.04, E:0.04–0.05, M:0.05–0.06 (mult total) |
| Reaping | `apothic_compats:curios/attribute/scythe_proficiency` | Inactive (needs `malum`); `stat` attr `malum:scythe_proficiency`; U:0.01–0.02, R:0.02–0.03, E:0.03–0.04, M:0.04–0.05 (mult base) |
| Vandalous | `apothic_compats:curios/attribute/vandalous` | Inactive (needs `malum`); `stat` attr `lodestone:magic_damage`; U:0.02–0.05, R:0.03–0.06, E:0.04–0.07, M:0.05–0.08 (mult base) |
| Magical | `apothic_compats:dart_shooter/ancient/magical` | Inactive (needs `aether`, `ancientreforging`); `ability` custom codec: darts deal magic damage bypassing armor (ancient) |
| Agile | `apothic_compats:dart_shooter/attribute/agile` | Inactive (needs `aether`); `stat` attr `attr:draw_speed`; C:0.2–0.4, U:0.2–0.4, R:0.3–0.5, E:0.5–0.6, M:0.5–0.65 (mult total) |
| Agile | `apothic_compats:dart_shooter/attribute/ancient/agile` | Inactive (needs `aether`, `ancientreforging`); `stat` attr `attr:draw_speed`; A:1–1.5 (mult total) |
| Elven | `apothic_compats:dart_shooter/attribute/ancient/elven` | Inactive (needs `aether`, `ancientreforging`); `stat` attr `attr:projectile_damage`; A:0.5–0.8 (mult total) |
| Intricate | `apothic_compats:dart_shooter/attribute/ancient/intricate` | Inactive (needs `aether`, `ancientreforging`); `stat` attr `attr:crit_chance`; A:0.5–1.15 (add) |
| Lacerating | `apothic_compats:dart_shooter/attribute/ancient/lacerating` | Inactive (needs `aether`, `ancientreforging`); `stat` attr `attr:crit_damage`; A:0.5–0.8 (add) |
| Nullifying | `apothic_compats:dart_shooter/attribute/ancient/nullifying` | Inactive (needs `aether`, `ancientreforging`); `stat` attr `attr:prot_shred`; A:0.2–0.3 (add) |
| Piercing | `apothic_compats:dart_shooter/attribute/ancient/piercing` | Inactive (needs `aether`, `ancientreforging`); `stat` attr `attr:armor_pierce`; A:10–24 (add) |
| Runebreaking | `apothic_compats:dart_shooter/attribute/ancient/runebreaking` | Inactive (needs `aether`, `ancientreforging`); `stat` attr `attr:prot_pierce`; A:10–20 (add) |
| Shredding | `apothic_compats:dart_shooter/attribute/ancient/shredding` | Inactive (needs `aether`, `ancientreforging`); `stat` attr `attr:armor_shred`; A:0.5–0.7 (add) |
| Streamlined | `apothic_compats:dart_shooter/attribute/ancient/streamlined` | Inactive (needs `aether`, `ancientreforging`); `stat` attr `attr:arrow_velocity`; A:0.3–0.7 (mult total) |
| Windswept | `apothic_compats:dart_shooter/attribute/ancient/windswept` | Inactive (needs `aether`, `ancientreforging`); `stat` attr `mc:movement_speed`; A:0.4–0.8 (mult total) |
| Elven | `apothic_compats:dart_shooter/attribute/elven` | Inactive (needs `aether`); `stat` attr `attr:projectile_damage`; C:0.15–0.2, U:0.15–0.25, R:0.2–0.3, E:0.25–0.35, M:0.25–0.4 (mult total) |
| Intricate | `apothic_compats:dart_shooter/attribute/intricate` | Inactive (needs `aether`); `stat` attr `attr:crit_chance`; C:0.1–0.2, U:0.1–0.2, R:0.1–0.25, E:0.15–0.35, M:0.25–0.55 (add) |
| Lacerating | `apothic_compats:dart_shooter/attribute/lacerating` | Inactive (needs `aether`); `stat` attr `attr:crit_damage`; C:0.1–0.2, U:0.1–0.2, R:0.15–0.25, E:0.15–0.25, M:0.25–0.4 (add) |
| Nullifying | `apothic_compats:dart_shooter/attribute/nullifying` | Inactive (needs `aether`); `stat` attr `attr:prot_shred`; R:0.1–0.15, E:0.125–0.175, M:0.15–0.2 (add) |
| Piercing | `apothic_compats:dart_shooter/attribute/piercing` | Inactive (needs `aether`); `stat` attr `attr:armor_pierce`; C:2–4, U:2–4, R:4–8, E:5–10, M:5–12 (add) |
| Runebreaking | `apothic_compats:dart_shooter/attribute/runebreaking` | Inactive (needs `aether`); `stat` attr `attr:prot_pierce`; R:4–8, E:5–10, M:5–12 (add) |
| Shredding | `apothic_compats:dart_shooter/attribute/shredding` | Inactive (needs `aether`); `stat` attr `attr:armor_shred`; C:0.1–0.2, U:0.1–0.2, R:0.15–0.25, E:0.2–0.28, M:0.3–0.4 (add) |
| Streamlined | `apothic_compats:dart_shooter/attribute/streamlined` | Inactive (needs `aether`); `stat` attr `attr:arrow_velocity`; C:0.15–0.2, U:0.15–0.2, R:0.15–0.25, E:0.15–0.3, M:0.15–0.35 (mult total) |
| Windswept | `apothic_compats:dart_shooter/attribute/windswept` | Inactive (needs `aether`); `stat` attr `mc:movement_speed`; C:0.15–0.25, U:0.15–0.3, R:0.15–0.3, E:0.15–0.35, M:0.2–0.4 (mult total) |
| Prosperous | `apothic_compats:dart_shooter/enchantment/ancient/prosperous` | Inactive (needs `aether`, `ancientreforging`); `ability` enchant `mc:looting`; A:10–14 |
| Prosperous | `apothic_compats:dart_shooter/enchantment/prosperous` | Inactive (needs `aether`); `ability` enchant `mc:looting`; E:6–8, M:8–10 |
| Magical | `apothic_compats:dart_shooter/magical` | Inactive (needs `aether`); `ability` custom codec: darts deal magic damage bypassing armor (epic, mythic) |
| Acidic | `apothic_compats:dart_shooter/mob_effect/acidic` | Inactive (needs `aether`); `basic_effect` effect `attr:sundering` on `projectile_target` (stacking); M:80–160t/amp 0/cd 40t |
| Acidic | `apothic_compats:dart_shooter/mob_effect/ancient/acidic` | Inactive (needs `aether`, `ancientreforging`); `basic_effect` effect `attr:sundering` on `projectile_target` (stacking); A:160–320t/amp 0/cd 30t |
| Blighted | `apothic_compats:dart_shooter/mob_effect/ancient/blighted` | Inactive (needs `aether`, `ancientreforging`); `basic_effect` effect `mc:wither` on `projectile_target`; A:320–500t/amp 0–4/cd 100t |
| Deathbound | `apothic_compats:dart_shooter/mob_effect/ancient/deathbound` | Inactive (needs `aether`, `ancientreforging`); `basic_effect` effect `mc:wither` on `projectile_target` (stacking); A:200–400t/amp 2/cd 20t |
| Ensnaring | `apothic_compats:dart_shooter/mob_effect/ancient/ensnaring` | Inactive (needs `aether`, `ancientreforging`); `basic_effect` effect `mc:slowness` on `projectile_target`; A:150–350t/amp 0–3/cd 80t |
| Fleeting | `apothic_compats:dart_shooter/mob_effect/ancient/fleeting` | Inactive (needs `aether`, `ancientreforging`); `basic_effect` effect `mc:speed` on `projectile_self`; A:200–500t/amp 0–2 |
| Grievous | `apothic_compats:dart_shooter/mob_effect/ancient/grievous` | Inactive (needs `aether`, `ancientreforging`); `basic_effect` effect `attr:grievous` on `projectile_target`; A:400–600t/amp 0–3/cd 200t |
| Ivy Laced | `apothic_compats:dart_shooter/mob_effect/ancient/ivy_laced` | Inactive (needs `aether`, `ancientreforging`); `basic_effect` effect `mc:poison` on `projectile_target` (stacking); A:200–400t/amp 0–3/cd 20t |
| Shulk-Touched | `apothic_compats:dart_shooter/mob_effect/ancient/shulkers` | Inactive (needs `aether`, `ancientreforging`); `basic_effect` effect `mc:levitation` on `projectile_target`; A:40–200t/amp 0–3/cd 70t |
| Blighted | `apothic_compats:dart_shooter/mob_effect/blighted` | Inactive (needs `aether`); `basic_effect` effect `mc:wither` on `projectile_target`; E:160–200t/amp 0–1/cd 300t, M:160–200t/amp 0–3/cd 300t |
| Deathbound | `apothic_compats:dart_shooter/mob_effect/deathbound` | Inactive (needs `aether`); `basic_effect` effect `mc:wither` on `projectile_target` (stacking); M:100–200t/amp 1/cd 40t |
| Ensnaring | `apothic_compats:dart_shooter/mob_effect/ensnaring` | Inactive (needs `aether`); `basic_effect` effect `mc:slowness` on `projectile_target`; U:40–80t/amp 0/cd 160t, R:40–100t/amp 0/cd 160t, E:40–120t/amp 0–1/cd 160t, M:80–160t/amp 0–2/cd 160t |
| Fleeting | `apothic_compats:dart_shooter/mob_effect/fleeting` | Inactive (needs `aether`); `basic_effect` effect `mc:speed` on `projectile_self`; U:100–200t/amp 0, R:100–200t/amp 0, E:100–200t/amp 0–1, M:100–300t/amp 0–2 |
| Grievous | `apothic_compats:dart_shooter/mob_effect/grievous` | Inactive (needs `aether`); `basic_effect` effect `attr:grievous` on `projectile_target`; U:200t/amp 0/cd 500t, R:200–300t/amp 0/cd 500t, E:200–300t/amp 0–1/cd 400t, M:200–300t/amp 0–2/cd 400t |
| Ivy Laced | `apothic_compats:dart_shooter/mob_effect/ivy_laced` | Inactive (needs `aether`); `basic_effect` effect `mc:poison` on `projectile_target` (stacking); R:100–160t/amp 0/cd 40t, E:100–160t/amp 0–1/cd 40t, M:100–200t/amp 0–2/cd 40t |
| Shulk-Touched | `apothic_compats:dart_shooter/mob_effect/shulkers` | Inactive (needs `aether`); `basic_effect` effect `mc:levitation` on `projectile_target`; E:20–80t/amp 0–1/cd 140t, M:20–100t/amp 0–2/cd 140t |
| Festive | `apothic_compats:gun/ancient/festive` | Inactive (needs `irons_artifice`, `ancientreforging`); `basic_effect` Apotheosis festive effect on weapon kills |
| Never-ending | `apothic_compats:gun/ancient/infinite` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` custom codec: cancels gun ammo consumption (ancient) |
| Magical | `apothic_compats:gun/ancient/magical` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` custom codec: bullets deal magic damage bypassing armor (ancient) |
| Abundant | `apothic_compats:gun/ancient/multishot` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` custom codec: adds gun projectiles; A:3 |
| Telepathic | `apothic_compats:gun/ancient/telepathic` | Inactive (needs `irons_artifice`, `ancientreforging`); `basic_effect` custom codec: teleports gun kill drops to shooter (ancient) |
| Expeditious | `apothic_compats:gun/attribute/ancient/expeditious` | Inactive (needs `irons_artifice`, `ancientreforging`); `stat` attr `irons_artifice:reload_speed_multiplier`; A:0.35–0.5 (mult total) |
| Experienced | `apothic_compats:gun/attribute/ancient/experienced` | Inactive (needs `irons_artifice`, `ancientreforging`); `stat` attr `attr:experience_gained`; A:0.65–0.9 (mult total) |
| Intricate | `apothic_compats:gun/attribute/ancient/intricate` | Inactive (needs `irons_artifice`, `ancientreforging`); `stat` attr `attr:crit_chance`; A:0.5–1.15 (add) |
| Lacerating | `apothic_compats:gun/attribute/ancient/lacerating` | Inactive (needs `irons_artifice`, `ancientreforging`); `stat` attr `attr:crit_damage`; A:0.5–0.8 (add) |
| Murderous | `apothic_compats:gun/attribute/ancient/murderous` | Inactive (needs `irons_artifice`, `ancientreforging`); `stat` attr `irons_artifice:damage`; A:0.6–0.75 (mult base) |
| Nullifying | `apothic_compats:gun/attribute/ancient/nullifying` | Inactive (needs `irons_artifice`, `ancientreforging`); `stat` attr `attr:prot_shred`; A:0.2–0.3 (add) |
| Piercing | `apothic_compats:gun/attribute/ancient/piercing` | Inactive (needs `irons_artifice`, `ancientreforging`); `stat` attr `attr:armor_pierce`; A:8–16 (add) |
| Recoiled | `apothic_compats:gun/attribute/ancient/recoiled` | Inactive (needs `irons_artifice`, `ancientreforging`); `stat` attr `irons_artifice:camera_recoil_multiplier`; A:-0.35–-0.5 (mult total) |
| Runebreaking | `apothic_compats:gun/attribute/ancient/runebreaking` | Inactive (needs `irons_artifice`, `ancientreforging`); `stat` attr `attr:prot_pierce`; A:10–20 (add) |
| Shredding | `apothic_compats:gun/attribute/ancient/shredding` | Inactive (needs `irons_artifice`, `ancientreforging`); `stat` attr `attr:armor_shred`; A:0.5–0.7 (add) |
| Violent | `apothic_compats:gun/attribute/ancient/violent` | Inactive (needs `irons_artifice`, `ancientreforging`); `stat` attr `irons_artifice:damage`; A:12–15 (add) |
| Windswept | `apothic_compats:gun/attribute/ancient/windswept` | Inactive (needs `irons_artifice`, `ancientreforging`); `stat` attr `mc:movement_speed`; A:0.4–0.8 (mult total) |
| Expeditious | `apothic_compats:gun/attribute/expeditious` | Inactive (needs `irons_artifice`); `stat` attr `irons_artifice:reload_speed_multiplier`; C:0.1–0.2, U:0.15–0.25, R:0.2–0.3, E:0.25–0.35, M:0.3–0.4 (mult total) |
| Experienced | `apothic_compats:gun/attribute/experienced` | Inactive (needs `irons_artifice`); `stat` attr `attr:experience_gained`; C:0.25–0.4, U:0.25–0.4, R:0.35–0.5, E:0.35–0.6, M:0.55–0.65 (mult total) |
| Intricate | `apothic_compats:gun/attribute/intricate` | Inactive (needs `irons_artifice`); `stat` attr `attr:crit_chance`; C:0.1–0.2, U:0.1–0.2, R:0.1–0.25, E:0.15–0.35, M:0.25–0.55 (add) |
| Lacerating | `apothic_compats:gun/attribute/lacerating` | Inactive (needs `irons_artifice`); `stat` attr `attr:crit_damage`; C:0.1–0.2, U:0.1–0.2, R:0.15–0.25, E:0.15–0.25, M:0.25–0.4 (add) |
| Murderous | `apothic_compats:gun/attribute/murderous` | Inactive (needs `irons_artifice`); `stat` attr `irons_artifice:damage`; C:0.05–0.1, U:0.15–0.2, R:0.25–0.3, E:0.35–0.4, M:0.45–0.5 (mult base) |
| Nullifying | `apothic_compats:gun/attribute/nullifying` | Inactive (needs `irons_artifice`); `stat` attr `attr:prot_shred`; R:0.1–0.15, E:0.125–0.175, M:0.15–0.2 (add) |
| Piercing | `apothic_compats:gun/attribute/piercing` | Inactive (needs `irons_artifice`); `stat` attr `attr:armor_pierce`; C:2–4, U:2–4, R:4–8, E:5–10, M:5–12 (add) |
| Recoiled | `apothic_compats:gun/attribute/recoiled` | Inactive (needs `irons_artifice`); `stat` attr `irons_artifice:camera_recoil_multiplier`; C:-0.1–-0.2, U:-0.15–-0.25, R:-0.2–-0.3, E:-0.25–-0.35, M:-0.3–-0.4 (mult total) |
| Runebreaking | `apothic_compats:gun/attribute/runebreaking` | Inactive (needs `irons_artifice`); `stat` attr `attr:prot_pierce`; R:4–8, E:5–10, M:5–12 (add) |
| Shredding | `apothic_compats:gun/attribute/shredding` | Inactive (needs `irons_artifice`); `stat` attr `attr:armor_shred`; C:0.1–0.2, U:0.1–0.2, R:0.15–0.25, E:0.2–0.28, M:0.3–0.4 (add) |
| Violent | `apothic_compats:gun/attribute/violent` | Inactive (needs `irons_artifice`); `stat` attr `irons_artifice:damage`; C:2–3, U:4–5, R:6–7, E:8–9, M:10–12 (add) |
| Windswept | `apothic_compats:gun/attribute/windswept` | Inactive (needs `irons_artifice`); `stat` attr `mc:movement_speed`; C:0.15–0.25, U:0.15–0.3, R:0.15–0.3, E:0.15–0.35, M:0.2–0.4 (mult total) |
| Festive | `apothic_compats:gun/festive` | Inactive (needs `irons_artifice`); `basic_effect` Apotheosis festive effect on weapon kills |
| Never-ending | `apothic_compats:gun/infinite` | Inactive (needs `irons_artifice`); `ability` custom codec: cancels gun ammo consumption (mythic) |
| Magical | `apothic_compats:gun/magical` | Inactive (needs `irons_artifice`); `ability` custom codec: bullets deal magic damage bypassing armor (rare, epic, mythic) |
| Acidic | `apothic_compats:gun/mob_effect/acidic` | Inactive (needs `irons_artifice`); `basic_effect` bullet effect `attr:sundering` on `bullet_target`; M:80–160t/amp 0/cd 40t |
| Acidic | `apothic_compats:gun/mob_effect/ancient/acidic` | Inactive (needs `irons_artifice`, `ancientreforging`); `basic_effect` bullet effect `attr:sundering` on `bullet_target`; A:160–320t/amp 0/cd 30t |
| Blighted | `apothic_compats:gun/mob_effect/ancient/blighted` | Inactive (needs `irons_artifice`, `ancientreforging`); `basic_effect` bullet effect `mc:wither` on `bullet_target`; A:320–500t/amp 0–4/cd 100t |
| Deathbound | `apothic_compats:gun/mob_effect/ancient/deathbound` | Inactive (needs `irons_artifice`, `ancientreforging`); `basic_effect` bullet effect `mc:wither` on `bullet_target`; A:200–400t/amp 2/cd 20t |
| Ensnaring | `apothic_compats:gun/mob_effect/ancient/ensnaring` | Inactive (needs `irons_artifice`, `ancientreforging`); `basic_effect` bullet effect `mc:slowness` on `bullet_target`; A:150–350t/amp 0–3/cd 80t |
| Fleeting | `apothic_compats:gun/mob_effect/ancient/fleeting` | Inactive (needs `irons_artifice`, `ancientreforging`); `basic_effect` bullet effect `mc:speed` on `bullet_self`; A:200–500t/amp 0–2 |
| Grievous | `apothic_compats:gun/mob_effect/ancient/grievous` | Inactive (needs `irons_artifice`, `ancientreforging`); `basic_effect` bullet effect `attr:grievous` on `bullet_target`; A:400–600t/amp 0–3/cd 200t |
| Ivy Laced | `apothic_compats:gun/mob_effect/ancient/ivy_laced` | Inactive (needs `irons_artifice`, `ancientreforging`); `basic_effect` bullet effect `mc:poison` on `bullet_target`; A:200–400t/amp 0–3/cd 20t |
| Shulk-Touched | `apothic_compats:gun/mob_effect/ancient/shulkers` | Inactive (needs `irons_artifice`, `ancientreforging`); `basic_effect` bullet effect `mc:levitation` on `bullet_target`; A:40–200t/amp 0–3/cd 70t |
| Blighted | `apothic_compats:gun/mob_effect/blighted` | Inactive (needs `irons_artifice`); `basic_effect` bullet effect `mc:wither` on `bullet_target`; E:160–200t/amp 0–1/cd 300t, M:160–200t/amp 0–3/cd 300t |
| Deathbound | `apothic_compats:gun/mob_effect/deathbound` | Inactive (needs `irons_artifice`); `basic_effect` bullet effect `mc:wither` on `bullet_target`; M:100–200t/amp 1/cd 40t |
| Ensnaring | `apothic_compats:gun/mob_effect/ensnaring` | Inactive (needs `irons_artifice`); `basic_effect` bullet effect `mc:slowness` on `bullet_target`; U:40–80t/amp 0/cd 160t, R:40–100t/amp 0/cd 160t, E:40–120t/amp 0–1/cd 160t, M:80–160t/amp 0–2/cd 160t |
| Fleeting | `apothic_compats:gun/mob_effect/fleeting` | Inactive (needs `irons_artifice`); `basic_effect` bullet effect `mc:speed` on `bullet_self`; U:100–200t/amp 0, R:100–200t/amp 0, E:100–200t/amp 0–1, M:100–300t/amp 0–2 |
| Grievous | `apothic_compats:gun/mob_effect/grievous` | Inactive (needs `irons_artifice`); `basic_effect` bullet effect `attr:grievous` on `bullet_target`; U:200t/amp 0/cd 500t, R:200–300t/amp 0/cd 500t, E:200–300t/amp 0–1/cd 400t, M:200–300t/amp 0–2/cd 400t |
| Ivy Laced | `apothic_compats:gun/mob_effect/ivy_laced` | Inactive (needs `irons_artifice`); `basic_effect` bullet effect `mc:poison` on `bullet_target`; R:100–160t/amp 0/cd 40t, E:100–160t/amp 0–1/cd 40t, M:100–200t/amp 0–2/cd 40t |
| Shulk-Touched | `apothic_compats:gun/mob_effect/shulkers` | Inactive (needs `irons_artifice`); `basic_effect` bullet effect `mc:levitation` on `bullet_target`; E:20–80t/amp 0–1/cd 140t, M:20–100t/amp 0–2/cd 140t |
| Abundant | `apothic_compats:gun/multishot` | Inactive (needs `irons_artifice`); `ability` custom codec: adds gun projectiles; E:1, M:2 |
| Arctic | `apothic_compats:gun/spell/ancient/blizzard` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Creeping | `apothic_compats:gun/spell/ancient/chain_creeper` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Electrocuting | `apothic_compats:gun/spell/ancient/chain_lightning` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Flaming | `apothic_compats:gun/spell/ancient/fire_arrow` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Burning | `apothic_compats:gun/spell/ancient/firebolt` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Coruscating | `apothic_compats:gun/spell/ancient/firecracker` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Fortified | `apothic_compats:gun/spell/ancient/fortify` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Guiding Bolt | `apothic_compats:gun/spell/ancient/guiding_bolt` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Iced | `apothic_compats:gun/spell/ancient/icicle` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Electrifying | `apothic_compats:gun/spell/ancient/lightning_lance` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Void-touched | `apothic_compats:gun/spell/ancient/magic_arrow` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Ballistic | `apothic_compats:gun/spell/ancient/missile` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Venomous | `apothic_compats:gun/spell/ancient/poison_arrow` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Raise Hell | `apothic_compats:gun/spell/ancient/raise_hell` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Rooted | `apothic_compats:gun/spell/ancient/root` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Scorched | `apothic_compats:gun/spell/ancient/scorch` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Supersonic | `apothic_compats:gun/spell/ancient/shockwave` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Astral | `apothic_compats:gun/spell/ancient/starfall` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Heavenly | `apothic_compats:gun/spell/ancient/sunbeam` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Scattering | `apothic_compats:gun/spell/ancient/volley` | Inactive (needs `irons_artifice`, `ancientreforging`); `ability` `spell_trigger` |
| Arctic | `apothic_compats:gun/spell/blizzard` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Creeping | `apothic_compats:gun/spell/chain_creeper` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Electrocuting | `apothic_compats:gun/spell/chain_lightning` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Flaming | `apothic_compats:gun/spell/fire_arrow` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Burning | `apothic_compats:gun/spell/firebolt` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Coruscating | `apothic_compats:gun/spell/firecracker` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Fortified | `apothic_compats:gun/spell/fortify` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Guiding Bolt | `apothic_compats:gun/spell/guiding_bolt` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Iced | `apothic_compats:gun/spell/icicle` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Electrifying | `apothic_compats:gun/spell/lightning_lance` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Void-touched | `apothic_compats:gun/spell/magic_arrow` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Ballistic | `apothic_compats:gun/spell/missile` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Venomous | `apothic_compats:gun/spell/poison_arrow` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Raise Hell | `apothic_compats:gun/spell/raise_hell` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Rooted | `apothic_compats:gun/spell/root` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Scorched | `apothic_compats:gun/spell/scorch` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Supersonic | `apothic_compats:gun/spell/shockwave` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Astral | `apothic_compats:gun/spell/starfall` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Heavenly | `apothic_compats:gun/spell/sunbeam` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Scattering | `apothic_compats:gun/spell/volley` | Inactive (needs `irons_artifice`); `ability` `spell_trigger` |
| Telepathic | `apothic_compats:gun/telepathic` | Inactive (needs `irons_artifice`); `basic_effect` custom codec: teleports gun kill drops to shooter (rare, epic, mythic) |
| Anti-Virulence | `apothic_compats:melee/mob_effect/ancient/anti_virulence` | Inactive (needs `undergarden`, `ancientreforging`); `basic_effect` effect `undergarden:virulent_resistance` on `attack_self` (stacking); A:200–280t/amp 1–2/cd 80t |
| Beenergizing | `apothic_compats:melee/mob_effect/ancient/beenergized` | Inactive (needs `the_bumblezone`, `ancientreforging`); `basic_effect` effect `the_bumblezone:beenergized` on `attack_self` (stacking); A:200–280t/amp 1–2/cd 80t |
| Blasted | `apothic_compats:melee/mob_effect/ancient/blasting` | Inactive (needs `ancientreforging`); `basic_effect` effect `ars_nouveau:blasting` on `attack_target` (stacking); A:200–360t/amp 1–2/cd 80t |
| Brittle | `apothic_compats:melee/mob_effect/ancient/brittle` | Inactive (needs `undergarden`, `ancientreforging`); `basic_effect` effect `undergarden:brittleness` on `attack_target` (stacking); A:200–280t/amp 1–2/cd 80t |
| Crystallized | `apothic_compats:melee/mob_effect/ancient/crystallized` | Inactive (needs `ancientreforging`); `basic_effect` effect `eternal_starlight:crystal_infection` on `attack_target` (stacking); A:200–280t/amp 1–2/cd 80t |
| Featherweight | `apothic_compats:melee/mob_effect/ancient/featherweight` | Inactive (needs `undergarden`, `ancientreforging`); `basic_effect` effect `undergarden:featherweight` on `attack_target` (stacking); A:200–280t/amp 1–2/cd 80t |
| Freezing | `apothic_compats:melee/mob_effect/ancient/freezing` | Inactive (needs `ancientreforging`); `basic_effect` effect `ars_nouveau:freezing` on `attack_target` (stacking); A:200–360t/amp 1–2/cd 80t |
| Frosted | `apothic_compats:melee/mob_effect/ancient/frosted` | Inactive (needs `ancientreforging`); `basic_effect` effect `twilightforest:frosted` on `attack_target` (stacking); A:200–280t/amp 1–2/cd 80t |
| Hiding | `apothic_compats:melee/mob_effect/ancient/hidden` | Inactive (needs `the_bumblezone`, `ancientreforging`); `basic_effect` effect `the_bumblezone:hidden` on `attack_self` (stacking); A:200–280t/amp 1–2/cd 80t |
| Hive-Protected | `apothic_compats:melee/mob_effect/ancient/hive_protected` | Inactive (needs `the_bumblezone`, `ancientreforging`); `basic_effect` effect `the_bumblezone:protection_of_the_hive` on `attack_self` (stacking); A:200–280t/amp 1–2/cd 80t |
| Mana-Regenerating | `apothic_compats:melee/mob_effect/ancient/mana_regen` | Inactive (needs `ancientreforging`); `basic_effect` effect `ars_nouveau:mana_regen` on `attack_self` (stacking); A:200–360t/amp 1–2/cd 80t |
| Paralyzing | `apothic_compats:melee/mob_effect/ancient/paralyzed` | Inactive (needs `the_bumblezone`, `ancientreforging`); `basic_effect` effect `the_bumblezone:paralyzed` on `attack_target` (stacking); A:200–280t/amp 1–2/cd 80t |
| Shocking | `apothic_compats:melee/mob_effect/ancient/shocking` | Inactive (needs `ancientreforging`); `basic_effect` effect `ars_nouveau:shocked` on `attack_target` (stacking); A:200–360t/amp 1–2/cd 80t |
| Snared | `apothic_compats:melee/mob_effect/ancient/snaring` | Inactive (needs `ancientreforging`); `basic_effect` effect `ars_nouveau:snared` on `attack_target` (stacking); A:200–360t/amp 1–2/cd 80t |
| Virulence | `apothic_compats:melee/mob_effect/ancient/virulence` | Inactive (needs `undergarden`, `ancientreforging`); `basic_effect` effect `undergarden:virulence` on `attack_target` (stacking); A:200–280t/amp 1–2/cd 80t |
| Anti-Virulence | `apothic_compats:melee/mob_effect/anti_virulence` | Inactive (needs `undergarden`); `basic_effect` effect `undergarden:virulent_resistance` on `attack_self` (stacking); U:80–120t/amp 0/cd 80t, R:80–160t/amp 0/cd 80t, E:120–200t/amp 0/cd 80t, M:160–240t/amp 0–1/cd 80t |
| Beenergizing | `apothic_compats:melee/mob_effect/beenergized` | Inactive (needs `the_bumblezone`); `basic_effect` effect `the_bumblezone:beenergized` on `attack_self` (stacking); E:120–200t/amp 0/cd 80t, M:160–240t/amp 0–1/cd 80t |
| Brittle | `apothic_compats:melee/mob_effect/brittle` | Inactive (needs `undergarden`); `basic_effect` effect `undergarden:brittleness` on `attack_target` (stacking); U:80–120t/amp 0/cd 80t, R:80–160t/amp 0/cd 80t, E:120–200t/amp 0/cd 80t, M:160–240t/amp 0–1/cd 80t |
| Featherweight | `apothic_compats:melee/mob_effect/featherweight` | Inactive (needs `undergarden`); `basic_effect` effect `undergarden:featherweight` on `attack_target` (stacking); U:80–120t/amp 0/cd 80t, R:80–160t/amp 0/cd 80t, E:120–200t/amp 0/cd 80t, M:160–240t/amp 0–1/cd 80t |
| Hiding | `apothic_compats:melee/mob_effect/hidden` | Inactive (needs `the_bumblezone`); `basic_effect` effect `the_bumblezone:hidden` on `attack_self` (stacking); E:120–200t/amp 0/cd 80t, M:160–240t/amp 0–1/cd 80t |
| Hive-Protected | `apothic_compats:melee/mob_effect/hive_protected` | Inactive (needs `the_bumblezone`); `basic_effect` effect `the_bumblezone:protection_of_the_hive` on `attack_self` (stacking); E:120–200t/amp 0/cd 80t, M:160–240t/amp 0–1/cd 80t |
| Paralyzing | `apothic_compats:melee/mob_effect/paralyzed` | Inactive (needs `the_bumblezone`); `basic_effect` effect `the_bumblezone:paralyzed` on `attack_target` (stacking); E:120–200t/amp 0/cd 80t, M:160–240t/amp 0–1/cd 80t |
| Virulence | `apothic_compats:melee/mob_effect/virulence` | Inactive (needs `undergarden`); `basic_effect` effect `undergarden:virulence` on `attack_target` (stacking); U:80–120t/amp 0/cd 80t, R:80–160t/amp 0/cd 80t, E:120–200t/amp 0/cd 80t, M:160–240t/amp 0–1/cd 80t |
| Magical | `apothic_compats:potato_cannon/ancient/magical` | Inactive (needs `ancientreforging`); `ability` custom codec: converts potato projectile damage to magic + bypasses armor (ancient) |
| Agile | `apothic_compats:potato_cannon/attribute/ancient/agile` | Inactive (needs `ancientreforging`); `stat` attr `attr:draw_speed`; A:1–1.5 (mult total) |
| Elven | `apothic_compats:potato_cannon/attribute/ancient/elven` | Inactive (needs `ancientreforging`); `stat` attr `attr:projectile_damage`; A:0.5–0.8 (mult total) |
| Intricate | `apothic_compats:potato_cannon/attribute/ancient/intricate` | Inactive (needs `ancientreforging`); `stat` attr `attr:crit_chance`; A:0.5–1.15 (add) |
| Lacerating | `apothic_compats:potato_cannon/attribute/ancient/lacerating` | Inactive (needs `ancientreforging`); `stat` attr `attr:crit_damage`; A:0.5–0.8 (add) |
| Nullifying | `apothic_compats:potato_cannon/attribute/ancient/nullifying` | Inactive (needs `ancientreforging`); `stat` attr `attr:prot_shred`; A:0.2–0.3 (add) |
| Piercing | `apothic_compats:potato_cannon/attribute/ancient/piercing` | Inactive (needs `ancientreforging`); `stat` attr `attr:armor_pierce`; A:10–24 (add) |
| Runebreaking | `apothic_compats:potato_cannon/attribute/ancient/runebreaking` | Inactive (needs `ancientreforging`); `stat` attr `attr:prot_pierce`; A:10–20 (add) |
| Shredding | `apothic_compats:potato_cannon/attribute/ancient/shredding` | Inactive (needs `ancientreforging`); `stat` attr `attr:armor_shred`; A:0.5–0.7 (add) |
| Windswept | `apothic_compats:potato_cannon/attribute/ancient/windswept` | Inactive (needs `ancientreforging`); `stat` attr `mc:movement_speed`; A:0.4–0.8 (mult total) |
| Reclaimed | `apothic_compats:potato_cannon/enchantment/ancient/reclaimed` | Inactive (needs `ancientreforging`); `ability` enchant `create:potato_recovery`; A:10–14 |
| Acidic | `apothic_compats:potato_cannon/mob_effect/ancient/acidic` | Inactive (needs `ancientreforging`); `basic_effect` effect `attr:sundering` on `projectile_target` (stacking); A:160–320t/amp 0/cd 30t |
| Blighted | `apothic_compats:potato_cannon/mob_effect/ancient/blighted` | Inactive (needs `ancientreforging`); `basic_effect` effect `mc:wither` on `projectile_target`; A:320–500t/amp 0–4/cd 100t |
| Deathbound | `apothic_compats:potato_cannon/mob_effect/ancient/deathbound` | Inactive (needs `ancientreforging`); `basic_effect` effect `mc:wither` on `projectile_target` (stacking); A:200–400t/amp 2/cd 20t |
| Ensnaring | `apothic_compats:potato_cannon/mob_effect/ancient/ensnaring` | Inactive (needs `ancientreforging`); `basic_effect` effect `mc:slowness` on `projectile_target`; A:150–350t/amp 0–3/cd 80t |
| Fleeting | `apothic_compats:potato_cannon/mob_effect/ancient/fleeting` | Inactive (needs `ancientreforging`); `basic_effect` effect `mc:speed` on `projectile_self`; A:200–500t/amp 0–2 |
| Grievous | `apothic_compats:potato_cannon/mob_effect/ancient/grievous` | Inactive (needs `ancientreforging`); `basic_effect` effect `attr:grievous` on `projectile_target`; A:400–600t/amp 0–3/cd 200t |
| Ivy Laced | `apothic_compats:potato_cannon/mob_effect/ancient/ivy_laced` | Inactive (needs `ancientreforging`); `basic_effect` effect `mc:poison` on `projectile_target` (stacking); A:200–400t/amp 0–3/cd 20t |
| Shulk-Touched | `apothic_compats:potato_cannon/mob_effect/ancient/shulkers` | Inactive (needs `ancientreforging`); `basic_effect` effect `mc:levitation` on `projectile_target`; A:40–200t/amp 0–3/cd 70t |
| Gooey | `apothic_compats:ranged/mob_effect/ancient/gooey` | Inactive (needs `undergarden`, `ancientreforging`); `basic_effect` effect `undergarden:gooey` on `projectile_target` (stacking); A:200–280t/amp 1–2/cd 80t |
| Mana-Regenerating | `apothic_compats:ranged/mob_effect/ancient/mana_regen` | Inactive (needs `ancientreforging`); `basic_effect` effect `ars_nouveau:mana_regen` on `projectile_target` (stacking); A:200–360t/amp 1–2/cd 80t |
| Virulence | `apothic_compats:ranged/mob_effect/ancient/virulence` | Inactive (needs `undergarden`, `ancientreforging`); `basic_effect` effect `undergarden:virulence` on `projectile_target` (stacking); A:200–280t/amp 1–2/cd 80t |
| Gooey | `apothic_compats:ranged/mob_effect/gooey` | Inactive (needs `undergarden`); `basic_effect` effect `undergarden:gooey` on `projectile_target` (stacking); U:80–120t/amp 0/cd 80t, R:80–160t/amp 0/cd 80t, E:120–200t/amp 0/cd 80t, M:160–240t/amp 0–1/cd 80t |
| Virulence | `apothic_compats:ranged/mob_effect/virulence` | Inactive (needs `undergarden`); `basic_effect` effect `undergarden:virulence` on `projectile_target` (stacking); U:80–120t/amp 0/cd 80t, R:80–160t/amp 0/cd 80t, E:120–200t/amp 0/cd 80t, M:160–240t/amp 0–1/cd 80t |
| Cleaving | `apothic_compats:scythe/ancient/cleaving` | Inactive (needs `malum`, `ancientreforging`); `ability` custom codec: cleaves nearby targets within 6 blocks (`ancient`) |
| Executing | `apothic_compats:scythe/ancient/executing` | Inactive (needs `malum`, `ancientreforging`); `ability` Apotheosis execute below health threshold |
| Festive | `apothic_compats:scythe/ancient/festive` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` Apotheosis festive effect on weapon kills |
| Thunderstruck | `apothic_compats:scythe/ancient/thunderstruck` | Inactive (needs `malum`, `ancientreforging`); `ability` Apotheosis lightning strike on hit |
| Berserking | `apothic_compats:scythe/attribute/ancient/berserking` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:overheal`; A:0.4–0.9 (add) |
| Forceful | `apothic_compats:scythe/attribute/ancient/forceful` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `mc:attack_knockback`; A:3–6 (add) |
| Giant Slaying | `apothic_compats:scythe/attribute/ancient/giant_slaying` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:current_hp_damage`; A:0.3–0.7 (add) |
| Glacial | `apothic_compats:scythe/attribute/ancient/glacial` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:cold_damage`; A:8–20 (add) |
| Graceful | `apothic_compats:scythe/attribute/ancient/graceful` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `mc:attack_speed`; A:0.75–1.2 (mult total) |
| Infernal | `apothic_compats:scythe/attribute/ancient/infernal` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:fire_damage`; A:8–20 (add) |
| Intricate | `apothic_compats:scythe/attribute/ancient/intricate` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:crit_chance`; A:0.5–1.15 (add) |
| Lacerating | `apothic_compats:scythe/attribute/ancient/lacerating` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:crit_damage`; A:0.5–0.8 (add) |
| Lengthy | `apothic_compats:scythe/attribute/ancient/lengthy` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `mc:entity_interaction_range`; A:3–6 (add) |
| Murderous | `apothic_compats:scythe/attribute/ancient/murderous` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `mc:attack_damage`; A:0.5–1.15 (mult base) |
| Nullifying | `apothic_compats:scythe/attribute/ancient/nullifying` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:prot_shred`; A:0.2–0.3 (add) |
| Piercing | `apothic_compats:scythe/attribute/ancient/piercing` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:armor_pierce`; A:10–24 (add) |
| Runebreaking | `apothic_compats:scythe/attribute/ancient/runebreaking` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:prot_pierce`; A:10–20 (add) |
| Shredding | `apothic_compats:scythe/attribute/ancient/shredding` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:armor_shred`; A:0.5–0.7 (add) |
| Vampiric | `apothic_compats:scythe/attribute/ancient/vampiric` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:life_steal`; A:0.5–0.8 (add) |
| Vandalous | `apothic_compats:scythe/attribute/ancient/vandalous` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `lodestone:magic_damage`; A:0.5–0.95 (mult base) |
| Violent | `apothic_compats:scythe/attribute/ancient/violent` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `mc:attack_damage`; A:10–16 (add) |
| Berserking | `apothic_compats:scythe/attribute/berserking` | Inactive (needs `malum`); `stat` attr `attr:overheal`; C:0.1–0.2, U:0.1–0.2, R:0.15–0.25, E:0.15–0.3, M:0.2–0.45 (add) |
| Forceful | `apothic_compats:scythe/attribute/forceful` | Inactive (needs `malum`); `stat` attr `mc:attack_knockback`; C:0.5–1, U:0.5–1.5, R:0.75–2.5, E:1–2.5, M:1.5–3 (add) |
| Giant Slaying | `apothic_compats:scythe/attribute/giant_slaying` | Inactive (needs `malum`); `stat` attr `attr:current_hp_damage`; E:0.1–0.2, M:0.1–0.25 (add) |
| Glacial | `apothic_compats:scythe/attribute/glacial` | Inactive (needs `malum`); `stat` attr `attr:cold_damage`; U:2–4, R:2–5, E:4–6, M:4–10 (add) |
| Graceful | `apothic_compats:scythe/attribute/graceful` | Inactive (needs `malum`); `stat` attr `mc:attack_speed`; C:0.15–0.25, U:0.2–0.3, R:0.2–0.35, E:0.25–0.5, M:0.4–0.85 (mult total) |
| Infernal | `apothic_compats:scythe/attribute/infernal` | Inactive (needs `malum`); `stat` attr `attr:fire_damage`; U:2–4, R:2–5, E:4–6, M:4–10 (add) |
| Intricate | `apothic_compats:scythe/attribute/intricate` | Inactive (needs `malum`); `stat` attr `attr:crit_chance`; C:0.1–0.2, U:0.1–0.2, R:0.1–0.25, E:0.15–0.35, M:0.25–0.55 (add) |
| Lacerating | `apothic_compats:scythe/attribute/lacerating` | Inactive (needs `malum`); `stat` attr `attr:crit_damage`; C:0.1–0.2, U:0.1–0.2, R:0.15–0.25, E:0.15–0.25, M:0.25–0.4 (add) |
| Lengthy | `apothic_compats:scythe/attribute/lengthy` | Inactive (needs `malum`); `stat` attr `mc:entity_interaction_range`; C:0.5–1.5, U:0.5–1.5, R:0.75–2.5, E:1–2.5, M:1.5–3 (add) |
| Murderous | `apothic_compats:scythe/attribute/murderous` | Inactive (needs `malum`); `stat` attr `mc:attack_damage`; R:0.15–0.43, E:0.18–0.48, M:0.25–0.55 (mult base) |
| Nullifying | `apothic_compats:scythe/attribute/nullifying` | Inactive (needs `malum`); `stat` attr `attr:prot_shred`; R:0.1–0.15, E:0.125–0.175, M:0.15–0.2 (add) |
| Piercing | `apothic_compats:scythe/attribute/piercing` | Inactive (needs `malum`); `stat` attr `attr:armor_pierce`; C:2–4, U:2–4, R:4–8, E:5–10, M:5–12 (add) |
| Runebreaking | `apothic_compats:scythe/attribute/runebreaking` | Inactive (needs `malum`); `stat` attr `attr:prot_pierce`; R:4–8, E:5–10, M:5–12 (add) |
| Shredding | `apothic_compats:scythe/attribute/shredding` | Inactive (needs `malum`); `stat` attr `attr:armor_shred`; C:0.1–0.2, U:0.1–0.2, R:0.15–0.25, E:0.2–0.28, M:0.3–0.4 (add) |
| Vampiric | `apothic_compats:scythe/attribute/vampiric` | Inactive (needs `malum`); `stat` attr `attr:life_steal`; C:0.15–0.2, U:0.15–0.2, R:0.15–0.25, E:0.15–0.3, M:0.25–0.4 (add) |
| Vandalous | `apothic_compats:scythe/attribute/vandalous` | Inactive (needs `malum`); `stat` attr `lodestone:magic_damage`; U:0.05–0.25, R:0.15–0.35, E:0.18–0.48, M:0.25–0.55 (mult base) |
| Violent | `apothic_compats:scythe/attribute/violent` | Inactive (needs `malum`); `stat` attr `mc:attack_damage`; C:2–3, U:2–3, R:3–5, E:4–6, M:5–8 (add) |
| Cleaving | `apothic_compats:scythe/cleaving` | Inactive (needs `malum`); `ability` custom codec: cleaves nearby targets within 6 blocks (`epic, mythic`) |
| Executing | `apothic_compats:scythe/executing` | Inactive (needs `malum`); `ability` Apotheosis execute below health threshold |
| Festive | `apothic_compats:scythe/festive` | Inactive (needs `malum`); `basic_effect` Apotheosis festive effect on weapon kills |
| Caustic | `apothic_compats:scythe/mob_effect/ancient/bloodletting` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `attr:bleeding` on `attack_target` (stacking); A:200–400t/amp 0–2/cd 40t |
| Caustic | `apothic_compats:scythe/mob_effect/ancient/caustic` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `attr:sundering` on `attack_target` (stacking); A:400–800t/amp 0–2/cd 150t |
| Elusive | `apothic_compats:scythe/mob_effect/ancient/elusive` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `mc:speed` on `attack_self` (stacking); A:400–1200t/amp 0–3/cd 300t |
| Omniscient | `apothic_compats:scythe/mob_effect/ancient/omniscient` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `attr:knowledge` on `attack_self` (stacking); A:250–450t/amp 0–2/cd 40t |
| Sophisticated | `apothic_compats:scythe/mob_effect/ancient/sophisticated` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `attr:knowledge` on `attack_self` (stacking); A:600–1500t/amp 0–3/cd 600t |
| Weakening | `apothic_compats:scythe/mob_effect/ancient/weakening` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `mc:weakness` on `attack_target`; A:150–450t/amp 0–3/cd 150t |
| Caustic | `apothic_compats:scythe/mob_effect/bloodletting` | Inactive (needs `malum`); `basic_effect` effect `attr:bleeding` on `attack_target` (stacking); U:100t/amp 0/cd 80t, R:100–120t/amp 0/cd 80t, E:100–120t/amp 0/cd 80t, M:100–120t/amp 0–1/cd 80t |
| Caustic | `apothic_compats:scythe/mob_effect/caustic` | Inactive (needs `malum`); `basic_effect` effect `attr:sundering` on `attack_target` (stacking); R:100–180t/amp 0/cd 60t, E:100–200t/amp 0–1/cd 60t, M:200–400t/amp 0–1/cd 60t |
| Elusive | `apothic_compats:scythe/mob_effect/elusive` | Inactive (needs `malum`); `basic_effect` effect `mc:speed` on `attack_self` (stacking); U:200–400t/amp 0/cd 300t, R:200–600t/amp 0/cd 300t, E:200–600t/amp 0–1/cd 300t, M:200–800t/amp 0–2/cd 300t |
| Omniscient | `apothic_compats:scythe/mob_effect/omniscient` | Inactive (needs `malum`); `basic_effect` effect `attr:knowledge` on `attack_self` (stacking); M:100–160t/amp 0–1/cd 80t |
| Sophisticated | `apothic_compats:scythe/mob_effect/sophisticated` | Inactive (needs `malum`); `basic_effect` effect `attr:knowledge` on `attack_self` (stacking); U:400–600t/amp 0/cd 400t, R:400–800t/amp 0/cd 400t, E:400–800t/amp 0–1/cd 400t, M:400–1000t/amp 0–2/cd 400t |
| Weakening | `apothic_compats:scythe/mob_effect/weakening` | Inactive (needs `malum`); `basic_effect` effect `mc:weakness` on `attack_target`; U:80–140t/amp 0/cd 300t, R:80–160t/amp 0/cd 300t, E:80–180t/amp 0–1/cd 300t, M:80–200t/amp 0–2/cd 300t |
| Thunderstruck | `apothic_compats:scythe/thunderstruck` | Inactive (needs `malum`); `ability` Apotheosis lightning strike on hit |
| Cleaving | `apothic_compats:staff/ancient/cleaving` | Inactive (needs `malum`, `ancientreforging`); `ability` custom codec: cleaves nearby targets within 6 blocks (`ancient`) |
| Executing | `apothic_compats:staff/ancient/executing` | Inactive (needs `malum`, `ancientreforging`); `ability` Apotheosis execute below health threshold |
| Festive | `apothic_compats:staff/ancient/festive` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` Apotheosis festive effect on weapon kills |
| Thunderstruck | `apothic_compats:staff/ancient/thunderstruck` | Inactive (needs `malum`, `ancientreforging`); `ability` Apotheosis lightning strike on hit |
| Intricate | `apothic_compats:staff/attribute/ancient/intricate` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:crit_chance`; A:0.5–1.15 (add) |
| Lacerating | `apothic_compats:staff/attribute/ancient/lacerating` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:crit_damage`; A:0.5–0.8 (add) |
| Nullifying | `apothic_compats:staff/attribute/ancient/nullifying` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:prot_shred`; A:0.2–0.3 (add) |
| Piercing | `apothic_compats:staff/attribute/ancient/piercing` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:armor_pierce`; A:10–24 (add) |
| Runebreaking | `apothic_compats:staff/attribute/ancient/runebreaking` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:prot_pierce`; A:10–20 (add) |
| Shredding | `apothic_compats:staff/attribute/ancient/shredding` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:armor_shred`; A:0.5–0.7 (add) |
| Intricate | `apothic_compats:staff/attribute/intricate` | Inactive (needs `malum`); `stat` attr `attr:crit_chance`; C:0.1–0.2, U:0.1–0.2, R:0.1–0.25, E:0.15–0.35, M:0.25–0.55 (add) |
| Lacerating | `apothic_compats:staff/attribute/lacerating` | Inactive (needs `malum`); `stat` attr `attr:crit_damage`; C:0.1–0.2, U:0.1–0.2, R:0.15–0.25, E:0.15–0.25, M:0.25–0.4 (add) |
| Nullifying | `apothic_compats:staff/attribute/nullifying` | Inactive (needs `malum`); `stat` attr `attr:prot_shred`; R:0.1–0.15, E:0.125–0.175, M:0.15–0.2 (add) |
| Piercing | `apothic_compats:staff/attribute/piercing` | Inactive (needs `malum`); `stat` attr `attr:armor_pierce`; C:2–4, U:2–4, R:4–8, E:5–10, M:5–12 (add) |
| Runebreaking | `apothic_compats:staff/attribute/runebreaking` | Inactive (needs `malum`); `stat` attr `attr:prot_pierce`; R:4–8, E:5–10, M:5–12 (add) |
| Shredding | `apothic_compats:staff/attribute/shredding` | Inactive (needs `malum`); `stat` attr `attr:armor_shred`; C:0.1–0.2, U:0.1–0.2, R:0.15–0.25, E:0.2–0.28, M:0.3–0.4 (add) |
| Cleaving | `apothic_compats:staff/cleaving` | Inactive (needs `malum`); `ability` custom codec: cleaves nearby targets within 6 blocks (`epic, mythic`) |
| Executing | `apothic_compats:staff/executing` | Inactive (needs `malum`); `ability` Apotheosis execute below health threshold |
| Festive | `apothic_compats:staff/festive` | Inactive (needs `malum`); `basic_effect` Apotheosis festive effect on weapon kills |
| Berserking | `apothic_compats:staff/melee/attribute/ancient/berserking` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:overheal`; A:0.4–0.9 (add) |
| Forceful | `apothic_compats:staff/melee/attribute/ancient/forceful` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `mc:attack_knockback`; A:3–6 (add) |
| Giant Slaying | `apothic_compats:staff/melee/attribute/ancient/giant_slaying` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:current_hp_damage`; A:0.3–0.7 (add) |
| Graceful | `apothic_compats:staff/melee/attribute/ancient/graceful` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `mc:attack_speed`; A:0.75–1.2 (mult total) |
| Mage-Killing | `apothic_compats:staff/melee/attribute/ancient/magekilling` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `lodestone:magic_damage`; A:6–10 (add) |
| Murderous | `apothic_compats:staff/melee/attribute/ancient/murderous` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `mc:attack_damage`; A:0.5–0.75 (mult base) |
| Mystic | `apothic_compats:staff/melee/attribute/ancient/mystic` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `lodestone:magic_damage`; A:6–9 (add) |
| Vampiric | `apothic_compats:staff/melee/attribute/ancient/vampiric` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `attr:life_steal`; A:0.5–0.8 (add) |
| Vandalous | `apothic_compats:staff/melee/attribute/ancient/vandalous` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `lodestone:magic_damage`; A:0.5–0.95 (mult base) |
| Violent | `apothic_compats:staff/melee/attribute/ancient/violent` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `mc:attack_damage`; A:8–12 (add) |
| Wizarding | `apothic_compats:staff/melee/attribute/ancient/wizarding` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `lodestone:magic_damage`; A:0.35–0.65 (mult base) |
| Berserking | `apothic_compats:staff/melee/attribute/berserking` | Inactive (needs `malum`); `stat` attr `attr:overheal`; C:0.1–0.2, U:0.1–0.2, R:0.15–0.25, E:0.15–0.3, M:0.2–0.45 (add) |
| Forceful | `apothic_compats:staff/melee/attribute/forceful` | Inactive (needs `malum`); `stat` attr `mc:attack_knockback`; C:0.5–1, U:0.5–1.5, R:0.75–2.5, E:1–2.5, M:1.5–3 (add) |
| Giant Slaying | `apothic_compats:staff/melee/attribute/giant_slaying` | Inactive (needs `malum`); `stat` attr `attr:current_hp_damage`; E:0.1–0.2, M:0.1–0.25 (add) |
| Graceful | `apothic_compats:staff/melee/attribute/graceful` | Inactive (needs `malum`); `stat` attr `mc:attack_speed`; C:0.15–0.25, U:0.2–0.3, R:0.2–0.35, E:0.25–0.5, M:0.4–0.85 (mult total) |
| Mage-Killing | `apothic_compats:staff/melee/attribute/magekilling` | Inactive (needs `malum`); `stat` attr `lodestone:magic_damage`; C:2–3, U:2–3, R:3–5, E:4–6, M:5–8 (add) |
| Murderous | `apothic_compats:staff/melee/attribute/murderous` | Inactive (needs `malum`); `stat` attr `mc:attack_damage`; R:0.15–0.43, E:0.18–0.48, M:0.25–0.55 (mult base) |
| Mystic | `apothic_compats:staff/melee/attribute/mystic` | Inactive (needs `malum`); `stat` attr `lodestone:magic_damage`; C:1–3, U:2–4, R:3–5, E:4–6, M:5–7 (add) |
| Vampiric | `apothic_compats:staff/melee/attribute/vampiric` | Inactive (needs `malum`); `stat` attr `attr:life_steal`; C:0.15–0.2, U:0.15–0.2, R:0.15–0.25, E:0.15–0.3, M:0.25–0.4 (add) |
| Vandalous | `apothic_compats:staff/melee/attribute/vandalous` | Inactive (needs `malum`); `stat` attr `lodestone:magic_damage`; U:0.05–0.25, R:0.15–0.35, E:0.18–0.48, M:0.25–0.55 (mult base) |
| Violent | `apothic_compats:staff/melee/attribute/violent` | Inactive (needs `malum`); `stat` attr `mc:attack_damage`; C:1–2, U:1–2, R:2–4, E:3–5, M:4–7 (add) |
| Wizarding | `apothic_compats:staff/melee/attribute/wizarding` | Inactive (needs `malum`); `stat` attr `lodestone:magic_damage`; C:0.15–0.2, U:0.15–0.25, R:0.2–0.3, E:0.25–0.35, M:0.25–0.4 (mult base) |
| Caustic | `apothic_compats:staff/melee/mob_effect/ancient/bloodletting` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `attr:bleeding` on `attack_target` (stacking); A:200–400t/amp 0–2/cd 40t |
| Caustic | `apothic_compats:staff/melee/mob_effect/ancient/caustic` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `attr:sundering` on `attack_target` (stacking); A:400–800t/amp 0–2/cd 150t |
| Elusive | `apothic_compats:staff/melee/mob_effect/ancient/elusive` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `mc:speed` on `attack_self` (stacking); A:400–1200t/amp 0–3/cd 300t |
| Omniscient | `apothic_compats:staff/melee/mob_effect/ancient/omniscient` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `attr:knowledge` on `attack_self` (stacking); A:250–450t/amp 0–2/cd 40t |
| Sophisticated | `apothic_compats:staff/melee/mob_effect/ancient/sophisticated` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `attr:knowledge` on `attack_self` (stacking); A:600–1500t/amp 0–3/cd 600t |
| Weakening | `apothic_compats:staff/melee/mob_effect/ancient/weakening` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `mc:weakness` on `attack_target`; A:150–450t/amp 0–3/cd 150t |
| Caustic | `apothic_compats:staff/melee/mob_effect/bloodletting` | Inactive (needs `malum`); `basic_effect` effect `attr:bleeding` on `attack_target` (stacking); U:100t/amp 0/cd 80t, R:100–120t/amp 0/cd 80t, E:100–120t/amp 0/cd 80t, M:100–120t/amp 0–1/cd 80t |
| Caustic | `apothic_compats:staff/melee/mob_effect/caustic` | Inactive (needs `malum`); `basic_effect` effect `attr:sundering` on `attack_target` (stacking); R:100–180t/amp 0/cd 60t, E:100–200t/amp 0–1/cd 60t, M:200–400t/amp 0–1/cd 60t |
| Elusive | `apothic_compats:staff/melee/mob_effect/elusive` | Inactive (needs `malum`); `basic_effect` effect `mc:speed` on `attack_self` (stacking); U:200–400t/amp 0/cd 300t, R:200–600t/amp 0/cd 300t, E:200–600t/amp 0–1/cd 300t, M:200–800t/amp 0–2/cd 300t |
| Omniscient | `apothic_compats:staff/melee/mob_effect/omniscient` | Inactive (needs `malum`); `basic_effect` effect `attr:knowledge` on `attack_self` (stacking); M:100–160t/amp 0–1/cd 80t |
| Sophisticated | `apothic_compats:staff/melee/mob_effect/sophisticated` | Inactive (needs `malum`); `basic_effect` effect `attr:knowledge` on `attack_self` (stacking); U:400–600t/amp 0/cd 400t, R:400–800t/amp 0/cd 400t, E:400–800t/amp 0–1/cd 400t, M:400–1000t/amp 0–2/cd 400t |
| Weakening | `apothic_compats:staff/melee/mob_effect/weakening` | Inactive (needs `malum`); `basic_effect` effect `mc:weakness` on `attack_target`; U:80–140t/amp 0/cd 300t, R:80–160t/amp 0/cd 300t, E:80–180t/amp 0–1/cd 300t, M:80–200t/amp 0–2/cd 300t |
| Agile | `apothic_compats:staff/ranged/attribute/agile` | Inactive (needs `malum`); `stat` attr `malum:charge_duration`; C:-0.15–-0.2, U:-0.2–-0.25, R:-0.3–-0.35, E:-0.4–-0.45, M:-0.5–-0.55 (mult total) |
| Ample | `apothic_compats:staff/ranged/attribute/ample` | Inactive (needs `malum`); `stat` attr `malum:charge_capacity`; C:1–2, U:2–3, R:4–6, E:6–8, M:8–10 (add) |
| Agile | `apothic_compats:staff/ranged/attribute/ancient/agile` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `malum:charge_duration`; A:-0.6–-0.65 (mult total) |
| Ample | `apothic_compats:staff/ranged/attribute/ancient/ample` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `malum:charge_capacity`; A:12–14 (add) |
| Capacious | `apothic_compats:staff/ranged/attribute/ancient/capacious` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `malum:charge_capacity`; A:0.45–0.55 (mult total) |
| Windswept | `apothic_compats:staff/ranged/attribute/ancient/windswept` | Inactive (needs `malum`, `ancientreforging`); `stat` attr `mc:movement_speed`; A:0.4–0.8 (mult total) |
| Capacious | `apothic_compats:staff/ranged/attribute/capacious` | Inactive (needs `malum`); `stat` attr `malum:charge_capacity`; C:0.1–0.2, U:0.15–0.25, R:0.2–0.3, E:0.25–0.35, M:0.3–0.4 (mult total) |
| Windswept | `apothic_compats:staff/ranged/attribute/windswept` | Inactive (needs `malum`); `stat` attr `mc:movement_speed`; C:0.15–0.25, U:0.15–0.3, R:0.15–0.3, E:0.15–0.35, M:0.2–0.4 (mult total) |
| Prosperous | `apothic_compats:staff/ranged/enchantment/ancient/prosperous` | Inactive (needs `malum`, `ancientreforging`); `ability` enchant `mc:looting`; A:4–5 |
| Prosperous | `apothic_compats:staff/ranged/enchantment/prosperous` | Inactive (needs `malum`); `ability` enchant `mc:looting`; E:2–3, M:3–4 |
| Acidic | `apothic_compats:staff/ranged/mob_effect/acidic` | Inactive (needs `malum`); `basic_effect` effect `attr:sundering` on `projectile_target` (stacking); M:80–160t/amp 0/cd 40t |
| Acidic | `apothic_compats:staff/ranged/mob_effect/ancient/acidic` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `attr:sundering` on `projectile_target` (stacking); A:160–320t/amp 0/cd 30t |
| Ensnaring | `apothic_compats:staff/ranged/mob_effect/ancient/ensnaring` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `mc:slowness` on `projectile_target`; A:150–350t/amp 0–3/cd 80t |
| Fleeting | `apothic_compats:staff/ranged/mob_effect/ancient/fleeting` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `mc:speed` on `projectile_self`; A:200–500t/amp 0–2 |
| Grievous | `apothic_compats:staff/ranged/mob_effect/ancient/grievous` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `attr:grievous` on `projectile_target`; A:400–600t/amp 0–3/cd 200t |
| Ivy Laced | `apothic_compats:staff/ranged/mob_effect/ancient/ivy_laced` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `mc:poison` on `projectile_target` (stacking); A:200–400t/amp 0–3/cd 20t |
| Shulk-Touched | `apothic_compats:staff/ranged/mob_effect/ancient/shulkers` | Inactive (needs `malum`, `ancientreforging`); `basic_effect` effect `mc:levitation` on `projectile_target`; A:40–200t/amp 0–3/cd 70t |
| Ensnaring | `apothic_compats:staff/ranged/mob_effect/ensnaring` | Inactive (needs `malum`); `basic_effect` effect `mc:slowness` on `projectile_target`; U:40–80t/amp 0/cd 160t, R:40–100t/amp 0/cd 160t, E:40–120t/amp 0–1/cd 160t, M:80–160t/amp 0–2/cd 160t |
| Fleeting | `apothic_compats:staff/ranged/mob_effect/fleeting` | Inactive (needs `malum`); `basic_effect` effect `mc:speed` on `projectile_self`; U:100–200t/amp 0, R:100–200t/amp 0, E:100–200t/amp 0–1, M:100–300t/amp 0–2 |
| Grievous | `apothic_compats:staff/ranged/mob_effect/grievous` | Inactive (needs `malum`); `basic_effect` effect `attr:grievous` on `projectile_target`; U:200t/amp 0/cd 500t, R:200–300t/amp 0/cd 500t, E:200–300t/amp 0–1/cd 400t, M:200–300t/amp 0–2/cd 400t |
| Ivy Laced | `apothic_compats:staff/ranged/mob_effect/ivy_laced` | Inactive (needs `malum`); `basic_effect` effect `mc:poison` on `projectile_target` (stacking); R:100–160t/amp 0/cd 40t, E:100–160t/amp 0–1/cd 40t, M:100–200t/amp 0–2/cd 40t |
| Shulk-Touched | `apothic_compats:staff/ranged/mob_effect/shulkers` | Inactive (needs `malum`); `basic_effect` effect `mc:levitation` on `projectile_target`; E:20–80t/amp 0–1/cd 140t, M:20–100t/amp 0–2/cd 140t |
| Thunderstruck | `apothic_compats:staff/thunderstruck` | Inactive (needs `malum`); `ability` Apotheosis lightning strike on hit |

## Bosses, raids and events

Apothic Compats extends [Apotheosis](apotheosis.md) natural Invader spawning via `data/apotheosis/data_maps/dimension_type/invader_spawn_rules.json` (6 dimensions; 2 active here) and adds 207 invader entries (56 active, 151 inactive). All active invaders grant `apotheosis:entity/boss_drops` and `apotheosis:entity/rare_boss_drops` bonus loot and use Apotheosis name generation.

### Dimension invader spawn rules

| Dimension | ID | Status | Surface rule | Tier spawn chances (H/F/A/S/P) |
|---|---|---|---|---|
| The Aether | `aether:the_aether` | Inactive (`aether` absent) | `needs_sky_or_same_vertical_slice` | `0.0/0.013/0.018/0.025/0.03` |
| The Other | `allthemodium:the_other` | Inactive (`allthemodium` absent) | `needs_sky_or_same_vertical_slice` | `0.0/0.013/0.018/0.025/0.03` |
| Otherside | `deeperdarker:otherside` | Active | `any` | `0.0/0.013/0.018/0.025/0.03` |
| Starlight | `eternal_starlight:starlight` | Active | `needs_sky_or_same_vertical_slice` | `0.0/0.013/0.018/0.025/0.03` |
| The Bumblezone | `the_bumblezone:the_bumblezone` | Inactive (`the_bumblezone` absent) | `any` | `0.0/0.013/0.018/0.025/0.03` |
| Undergarden | `undergarden:undergarden` | Inactive (`undergarden` absent) | `any` | `0.0/0.013/0.018/0.025/0.03` |

### Active invaders (56)

| Mob | ID | Entity, dimensions & tiers |
|---|---|---|
| Wilden Guardian | `apothic_compats:ars_nouveau/defender` | `ars_nouveau:wilden_guardian`; dims: `minecraft:overworld`; frontier:w100, ascent:w100, summit:w100, pinnacle:w100 |
| Wilden Hunter | `apothic_compats:ars_nouveau/hunter` | `ars_nouveau:wilden_hunter`; dims: `minecraft:overworld`; frontier:w100, ascent:w100, summit:w100, pinnacle:w100 |
| Wilden Stalker | `apothic_compats:ars_nouveau/stalker` | `ars_nouveau:wilden_stalker`; dims: `minecraft:overworld`; frontier:w100, ascent:w100, summit:w100, pinnacle:w100 |
| Bloody Gadfly | `apothic_compats:born_in_chaos_v1/bloody_gladfly` | `born_in_chaos_v1:bloody_gadfly`; dims: `minecraft:overworld`; frontier:w100, ascent:w100, summit:w100, pinnacle:w100 |
| Bone Imp | `apothic_compats:born_in_chaos_v1/bone_imp` | `born_in_chaos_v1:bone_imp`; dims: `minecraft:the_nether`; frontier:w100, ascent:w100, summit:w100, pinnacle:w100 |
| Bonescaller | `apothic_compats:born_in_chaos_v1/bonescaller` | `born_in_chaos_v1:bonescaller`; dims: `minecraft:overworld`; frontier:w100, ascent:w100, summit:w100, pinnacle:w100 |
| Dark Vortex | `apothic_compats:born_in_chaos_v1/dark_vortex` | `born_in_chaos_v1:dark_vortex`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Dire Hound Leader | `apothic_compats:born_in_chaos_v1/dire_hound_leader` | `born_in_chaos_v1:dire_hound_leader`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Door Knight | `apothic_compats:born_in_chaos_v1/door_knight` | `born_in_chaos_v1:door_knight`; dims: `minecraft:overworld`; frontier:w100, ascent:w100, summit:w100, pinnacle:w100 |
| Dread Hound | `apothic_compats:born_in_chaos_v1/dread_hound` | `born_in_chaos_v1:dread_hound`; dims: `minecraft:overworld`; frontier:w100, ascent:w100, summit:w100, pinnacle:w100 |
| Fallen Chaos Knight | `apothic_compats:born_in_chaos_v1/fallen_chaos_knight` | `born_in_chaos_v1:fallen_chaos_knight`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Krampus Henchman | `apothic_compats:born_in_chaos_v1/krampus_henchman` | `born_in_chaos_v1:krampus_henchman`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Lifestealer | `apothic_compats:born_in_chaos_v1/lifestealer` | `born_in_chaos_v1:lifestealer`; dims: `minecraft:overworld`; summit:w100, pinnacle:w100 |
| Missioner | `apothic_compats:born_in_chaos_v1/missionary` | `born_in_chaos_v1:missioner`; dims: `minecraft:overworld`; summit:w100, pinnacle:w100 |
| Mother Spider | `apothic_compats:born_in_chaos_v1/mother_spider` | `born_in_chaos_v1:mother_spider`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Pumpkin Spirit | `apothic_compats:born_in_chaos_v1/pumpkin_spirit` | `born_in_chaos_v1:pumpkin_spirit`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Sir Pumpkinhead | `apothic_compats:born_in_chaos_v1/sir_pumpkinhead` | `born_in_chaos_v1:sir_pumpkinhead`; dims: `minecraft:overworld`; summit:w100, pinnacle:w100 |
| Skeleton Thrasher | `apothic_compats:born_in_chaos_v1/skeleton_thrasher` | `born_in_chaos_v1:skeleton_thrasher`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Supreme Bonescaller | `apothic_compats:born_in_chaos_v1/supreme_bonescaller` | `born_in_chaos_v1:supreme_bonescaller`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Zombie Bruiser | `apothic_compats:born_in_chaos_v1/zombie_bruiser` | `born_in_chaos_v1:zombie_bruiser`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Zombie Clown | `apothic_compats:born_in_chaos_v1/zombie_clown` | `born_in_chaos_v1:zombie_clown`; dims: `minecraft:overworld`; frontier:w100, ascent:w100, summit:w100, pinnacle:w100 |
| Zombie Lumberjack | `apothic_compats:born_in_chaos_v1/zombie_lumberjack` | `born_in_chaos_v1:zombie_lumberjack`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Amethyst Crab | `apothic_compats:cataclysm/amethyst_crab` | `cataclysm:amethyst_crab`; dims: `minecraft:overworld`; summit:w25, pinnacle:w25 |
| Ignited Berserker | `apothic_compats:cataclysm/berserker` | `cataclysm:ignited_berserker`; dims: `minecraft:the_nether`; summit:w50, pinnacle:w50 |
| Coral Golem | `apothic_compats:cataclysm/coral_golem` | `cataclysm:coral_golem`; dims: `minecraft:overworld`; summit:w25, pinnacle:w25 |
| Coralssus | `apothic_compats:cataclysm/coralssus` | `cataclysm:coralssus`; dims: `minecraft:overworld`; summit:w25, pinnacle:w25 |
| Deepling | `apothic_compats:cataclysm/deepling` | `cataclysm:deepling`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Deepling Angler | `apothic_compats:cataclysm/deepling_angler` | `cataclysm:deepling_angler`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Deepling Brute | `apothic_compats:cataclysm/deepling_brute` | `cataclysm:deepling_brute`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Deepling Priest | `apothic_compats:cataclysm/deepling_priest` | `cataclysm:deepling_priest`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Deepling Warlock | `apothic_compats:cataclysm/deepling_warlock` | `cataclysm:deepling_warlock`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Draugr | `apothic_compats:cataclysm/draugr` | `cataclysm:draugr`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Elite Draugr | `apothic_compats:cataclysm/elite_draugr` | `cataclysm:elite_draugr`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Ender Golem | `apothic_compats:cataclysm/ender_golem` | `cataclysm:ender_golem`; dims: `minecraft:the_end`; summit:w25, pinnacle:w25 |
| Endermaptera | `apothic_compats:cataclysm/endermaptera` | `cataclysm:endermaptera`; dims: `minecraft:the_end`; ascent:w100, summit:w100, pinnacle:w100 |
| Koboleton | `apothic_compats:cataclysm/koboleton` | `cataclysm:koboleton`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Netherite Ministrosity | `apothic_compats:cataclysm/ministrosity` | `cataclysm:netherite_ministrosity`; dims: `minecraft:the_nether`; ascent:w100, summit:w100, pinnacle:w100 |
| The Prowler | `apothic_compats:cataclysm/prowler` | `cataclysm:the_prowler`; dims: `minecraft:overworld`; summit:w25, pinnacle:w25 |
| Ignited Revenant | `apothic_compats:cataclysm/revenant` | `cataclysm:ignited_revenant`; dims: `minecraft:the_nether`; summit:w50, pinnacle:w50 |
| Royal Draugr | `apothic_compats:cataclysm/royal_draugr` | `cataclysm:royal_draugr`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| The Watcher | `apothic_compats:cataclysm/watcher` | `cataclysm:the_watcher`; dims: `minecraft:overworld`; summit:w25, pinnacle:w25 |
| Shattered | `apothic_compats:deeperdarker/shattered` | `deeperdarker:shattered`; dims: `deeperdarker:otherside`; ascent:w100, summit:w100, pinnacle:w100 |
| Shriek Worm | `apothic_compats:deeperdarker/shriek_worm` | `deeperdarker:shriek_worm`; dims: `deeperdarker:otherside`; ascent:w100, summit:w100, pinnacle:w100 |
| Stalker | `apothic_compats:deeperdarker/stalker` | `deeperdarker:stalker`; dims: `deeperdarker:otherside`; summit:w10, pinnacle:w10 |
| Astral Golem | `apothic_compats:eternal_starlight/astral_golem` | `eternal_starlight:astral_golem`; dims: `eternal_starlight:starlight`; ascent:w100, summit:w100, pinnacle:w100 |
| Boarwarf | `apothic_compats:eternal_starlight/boarwarf` | `eternal_starlight:boarwarf`; dims: `eternal_starlight:starlight`; ascent:w100, summit:w100, pinnacle:w100 |
| Creteor | `apothic_compats:eternal_starlight/creteor` | `eternal_starlight:creteor`; dims: `eternal_starlight:starlight`; ascent:w100, summit:w100, pinnacle:w100 |
| Freeze | `apothic_compats:eternal_starlight/freeze` | `eternal_starlight:freeze`; dims: `eternal_starlight:starlight`; ascent:w100, summit:w100, pinnacle:w100 |
| Lonestar Skeleton | `apothic_compats:eternal_starlight/lonestar_skeleton` | `eternal_starlight:lonestar_skeleton`; dims: `eternal_starlight:starlight`; ascent:w100, summit:w100, pinnacle:w100 |
| Nightfall Spider | `apothic_compats:eternal_starlight/nightfall_spider` | `eternal_starlight:nightfall_spider`; dims: `eternal_starlight:starlight`; ascent:w100, summit:w100, pinnacle:w100 |
| Tangled | `apothic_compats:eternal_starlight/tangled` | `eternal_starlight:tangled`; dims: `eternal_starlight:starlight`; ascent:w100, summit:w100, pinnacle:w100 |
| Thirst Walker | `apothic_compats:eternal_starlight/thirst_walker` | `eternal_starlight:thirst_walker`; dims: `eternal_starlight:starlight`; ascent:w100, summit:w100, pinnacle:w100 |
| Naga | `apothic_compats:mowziesmobs/naga` | `mowziesmobs:naga`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Umvuthana | `apothic_compats:mowziesmobs/umvuthana` | `mowziesmobs:umvuthana`; dims: `minecraft:overworld`; frontier:w100, ascent:w100, summit:w100, pinnacle:w100 |
| Umvuthana Crane | `apothic_compats:mowziesmobs/umvuthana_crane` | `mowziesmobs:umvuthana_crane`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |
| Umvuthana Raptor | `apothic_compats:mowziesmobs/umvuthana_raptor` | `mowziesmobs:umvuthana_raptor`; dims: `minecraft:overworld`; ascent:w100, summit:w100, pinnacle:w100 |

### Inactive invaders (151)

Skipped at runtime because `ancientreforging` or the target mob mod is not installed.

| Mob | ID | Missing mod(s) & entity |
|---|---|---|
| Aerwhale | `apothic_compats:aether/aerwhale` | Inactive (needs `aether`); `aether:aerwhale` |
| Cockatrice (Ancient) | `apothic_compats:aether/ancient/cockatrice` | Inactive (needs `aether`, `ancientreforging`); `aether:cockatrice` |
| Fire Minion (Ancient) | `apothic_compats:aether/ancient/fire_minion` | Inactive (needs `aether`, `ancientreforging`); `aether:fire_minion` |
| Valkyrie (Ancient) | `apothic_compats:aether/ancient/valkyrie` | Inactive (needs `aether`, `ancientreforging`); `aether:valkyrie` |
| Zephyr (Ancient) | `apothic_compats:aether/ancient/zephyr` | Inactive (needs `aether`, `ancientreforging`); `aether:zephyr` |
| Cockatrice | `apothic_compats:aether/cockatrice` | Inactive (needs `aether`); `aether:cockatrice` |
| Fire Minion | `apothic_compats:aether/fire_minion` | Inactive (needs `aether`); `aether:fire_minion` |
| Sentry | `apothic_compats:aether/sentry` | Inactive (needs `aether`); `aether:sentry` |
| Valkyrie | `apothic_compats:aether/valkyrie` | Inactive (needs `aether`); `aether:valkyrie` |
| Zephyr | `apothic_compats:aether/zephyr` | Inactive (needs `aether`); `aether:zephyr` |
| Brainiac (Ancient) | `apothic_compats:alexscaves/ancient/brainiac` | Inactive (needs `alexscaves`, `ancientreforging`); `alexscaves:brainiac` |
| Caniac (Ancient) | `apothic_compats:alexscaves/ancient/caniac` | Inactive (needs `alexscaves`, `ancientreforging`); `alexscaves:caniac` |
| Deep One Knight (Ancient) | `apothic_compats:alexscaves/ancient/deep_one_knight` | Inactive (needs `alexscaves`, `ancientreforging`); `alexscaves:deep_one_knight` |
| Deep One Mage (Ancient) | `apothic_compats:alexscaves/ancient/deep_one_mage` | Inactive (needs `alexscaves`, `ancientreforging`); `alexscaves:deep_one_mage` |
| Forsaken (Ancient) | `apothic_compats:alexscaves/ancient/forsaken` | Inactive (needs `alexscaves`, `ancientreforging`); `alexscaves:forsaken` |
| Licowitch (Ancient) | `apothic_compats:alexscaves/ancient/licowitch` | Inactive (needs `alexscaves`, `ancientreforging`); `alexscaves:licowitch` |
| Magnetron (Ancient) | `apothic_compats:alexscaves/ancient/magnetron` | Inactive (needs `alexscaves`, `ancientreforging`); `alexscaves:magnetron` |
| Teletor (Ancient) | `apothic_compats:alexscaves/ancient/teletor` | Inactive (needs `alexscaves`, `ancientreforging`); `alexscaves:teletor` |
| Tremorsaurus (Ancient) | `apothic_compats:alexscaves/ancient/tremorsaurus` | Inactive (needs `alexscaves`, `ancientreforging`); `alexscaves:tremorsaurus` |
| Tremorzilla (Ancient) | `apothic_compats:alexscaves/ancient/tremorzilla` | Inactive (needs `alexscaves`, `ancientreforging`); `alexscaves:tremorzilla` |
| Vallumraptor (Ancient) | `apothic_compats:alexscaves/ancient/vallumraptor` | Inactive (needs `alexscaves`, `ancientreforging`); `alexscaves:vallumraptor` |
| Watcher (Ancient) | `apothic_compats:alexscaves/ancient/watcher` | Inactive (needs `alexscaves`, `ancientreforging`); `alexscaves:watcher` |
| Brainiac | `apothic_compats:alexscaves/brainiac` | Inactive (needs `alexscaves`); `alexscaves:brainiac` |
| Caniac | `apothic_compats:alexscaves/caniac` | Inactive (needs `alexscaves`); `alexscaves:caniac` |
| Corrodent | `apothic_compats:alexscaves/corrodent` | Inactive (needs `alexscaves`); `alexscaves:corrodent` |
| Deep One | `apothic_compats:alexscaves/deep_one` | Inactive (needs `alexscaves`); `alexscaves:deep_one` |
| Deep One Knight | `apothic_compats:alexscaves/deep_one_knight` | Inactive (needs `alexscaves`); `alexscaves:deep_one_knight` |
| Deep One Mage | `apothic_compats:alexscaves/deep_one_mage` | Inactive (needs `alexscaves`); `alexscaves:deep_one_mage` |
| Ferrouslime | `apothic_compats:alexscaves/ferrouslime` | Inactive (needs `alexscaves`); `alexscaves:ferrouslime` |
| Gammaroach | `apothic_compats:alexscaves/gammaroach` | Inactive (needs `alexscaves`); `alexscaves:gammaroach` |
| Gammaroach | `apothic_compats:alexscaves/gossamer` | Inactive (needs `alexscaves`); `alexscaves:gammaroach` |
| Grottoceratops | `apothic_compats:alexscaves/grottoceratops` | Inactive (needs `alexscaves`); `alexscaves:grottoceratops` |
| Gummy Bear | `apothic_compats:alexscaves/gummy_bear` | Inactive (needs `alexscaves`); `alexscaves:gummy_bear` |
| Licowitch | `apothic_compats:alexscaves/licowitch` | Inactive (needs `alexscaves`); `alexscaves:licowitch` |
| Magnetron | `apothic_compats:alexscaves/magnetron` | Inactive (needs `alexscaves`); `alexscaves:magnetron` |
| Teletor | `apothic_compats:alexscaves/teletor` | Inactive (needs `alexscaves`); `alexscaves:teletor` |
| Tremorsaurus | `apothic_compats:alexscaves/tremorsaurus` | Inactive (needs `alexscaves`); `alexscaves:tremorsaurus` |
| Underzealot | `apothic_compats:alexscaves/underzealot` | Inactive (needs `alexscaves`); `alexscaves:underzealot` |
| Vallumraptor | `apothic_compats:alexscaves/vallumraptor` | Inactive (needs `alexscaves`); `alexscaves:vallumraptor` |
| Watcher | `apothic_compats:alexscaves/watcher` | Inactive (needs `alexscaves`); `alexscaves:watcher` |
| Bunfungus (Ancient) | `apothic_compats:alexsmobs/ancient/bunfungus` | Inactive (needs `alexsmobs`, `ancientreforging`); `alexsmobs:bunfungus` |
| Dropbear (Ancient) | `apothic_compats:alexsmobs/ancient/dropbear` | Inactive (needs `alexsmobs`, `ancientreforging`); `alexsmobs:dropbear` |
| Enderiophage (Ancient) | `apothic_compats:alexsmobs/ancient/enderiophage` | Inactive (needs `alexsmobs`, `ancientreforging`); `alexsmobs:enderiophage` |
| Grizzly Bear (Ancient) | `apothic_compats:alexsmobs/ancient/grizzly_bear` | Inactive (needs `alexsmobs`, `ancientreforging`); `alexsmobs:grizzly_bear` |
| Guster (Ancient) | `apothic_compats:alexsmobs/ancient/guster` | Inactive (needs `alexsmobs`, `ancientreforging`); `alexsmobs:guster` |
| Murmur (Ancient) | `apothic_compats:alexsmobs/ancient/murmur` | Inactive (needs `alexsmobs`, `ancientreforging`); `alexsmobs:murmur` |
| Warped Mosco (Ancient) | `apothic_compats:alexsmobs/ancient/warped_mosco` | Inactive (needs `alexsmobs`, `ancientreforging`); `alexsmobs:warped_mosco` |
| Bunfungus | `apothic_compats:alexsmobs/bunfungus` | Inactive (needs `alexsmobs`); `alexsmobs:bunfungus` |
| Cosmaw | `apothic_compats:alexsmobs/cosmaw` | Inactive (needs `alexsmobs`); `alexsmobs:cosmaw` |
| Crimson Mosquito | `apothic_compats:alexsmobs/crimson_mosquito` | Inactive (needs `alexsmobs`); `alexsmobs:crimson_mosquito` |
| Dropbear | `apothic_compats:alexsmobs/dropbear` | Inactive (needs `alexsmobs`); `alexsmobs:dropbear` |
| Enderiophage | `apothic_compats:alexsmobs/enderiophage` | Inactive (needs `alexsmobs`); `alexsmobs:enderiophage` |
| Froststalker | `apothic_compats:alexsmobs/froststalker` | Inactive (needs `alexsmobs`); `alexsmobs:froststalker` |
| Gorilla | `apothic_compats:alexsmobs/gorilla` | Inactive (needs `alexsmobs`); `alexsmobs:gorilla` |
| Grizzly Bear | `apothic_compats:alexsmobs/grizzly_bear` | Inactive (needs `alexsmobs`); `alexsmobs:grizzly_bear` |
| Guster | `apothic_compats:alexsmobs/guster` | Inactive (needs `alexsmobs`); `alexsmobs:guster` |
| Murmur | `apothic_compats:alexsmobs/murmur` | Inactive (needs `alexsmobs`); `alexsmobs:murmur` |
| Rocky Roller | `apothic_compats:alexsmobs/rocky_roller` | Inactive (needs `alexsmobs`); `alexsmobs:rocky_roller` |
| Skreecher | `apothic_compats:alexsmobs/skreecher` | Inactive (needs `alexsmobs`); `alexsmobs:skreecher` |
| Straddler | `apothic_compats:alexsmobs/straddler` | Inactive (needs `alexsmobs`); `alexsmobs:straddler` |
| Tarantula Hawk | `apothic_compats:alexsmobs/tarantula_hawk` | Inactive (needs `alexsmobs`); `alexsmobs:tarantula_hawk` |
| Warped Mosco | `apothic_compats:alexsmobs/warped_mosco` | Inactive (needs `alexsmobs`); `alexsmobs:warped_mosco` |
| Blaze (Ancient) | `apothic_compats:allthemodium/ancient/blaze` | Inactive (needs `allthemodium`, `ancientreforging`); `minecraft:blaze` |
| Enderman (Ancient) | `apothic_compats:allthemodium/ancient/enderman` | Inactive (needs `allthemodium`, `ancientreforging`); `minecraft:enderman` |
| Evoker (Ancient) | `apothic_compats:allthemodium/ancient/evoker` | Inactive (needs `allthemodium`, `ancientreforging`); `minecraft:evoker` |
| Husk (Ancient) | `apothic_compats:allthemodium/ancient/husk` | Inactive (needs `allthemodium`, `ancientreforging`); `minecraft:husk` |
| Phantom (Ancient) | `apothic_compats:allthemodium/ancient/phantom` | Inactive (needs `allthemodium`, `ancientreforging`); `minecraft:phantom` |
| Piglin (Ancient) | `apothic_compats:allthemodium/ancient/piglin` | Inactive (needs `allthemodium`, `ancientreforging`); `minecraft:piglin` |
| Piglin Brute (Ancient) | `apothic_compats:allthemodium/ancient/piglin_brute` | Inactive (needs `allthemodium`, `ancientreforging`); `minecraft:piglin_brute` |
| Skeleton (Ancient) | `apothic_compats:allthemodium/ancient/skeleton` | Inactive (needs `allthemodium`, `ancientreforging`); `minecraft:skeleton` |
| Vindicator (Ancient) | `apothic_compats:allthemodium/ancient/vindicator` | Inactive (needs `allthemodium`, `ancientreforging`); `minecraft:vindicator` |
| Witch (Ancient) | `apothic_compats:allthemodium/ancient/witch` | Inactive (needs `allthemodium`, `ancientreforging`); `minecraft:witch` |
| Wither Skeleton (Ancient) | `apothic_compats:allthemodium/ancient/wither_skeleton` | Inactive (needs `allthemodium`, `ancientreforging`); `minecraft:wither_skeleton` |
| Zoglin (Ancient) | `apothic_compats:allthemodium/ancient/zoglin` | Inactive (needs `allthemodium`, `ancientreforging`); `minecraft:zoglin` |
| Zombie (Ancient) | `apothic_compats:allthemodium/ancient/zombie` | Inactive (needs `allthemodium`, `ancientreforging`); `minecraft:zombie` |
| Zombified Piglin (Ancient) | `apothic_compats:allthemodium/ancient/zombified_piglin` | Inactive (needs `allthemodium`, `ancientreforging`); `minecraft:zombified_piglin` |
| Blaze | `apothic_compats:allthemodium/blaze` | Inactive (needs `allthemodium`); `minecraft:blaze` |
| Enderman | `apothic_compats:allthemodium/enderman` | Inactive (needs `allthemodium`); `minecraft:enderman` |
| Evoker | `apothic_compats:allthemodium/evoker` | Inactive (needs `allthemodium`); `minecraft:evoker` |
| Husk | `apothic_compats:allthemodium/husk` | Inactive (needs `allthemodium`); `minecraft:husk` |
| Phantom | `apothic_compats:allthemodium/phantom` | Inactive (needs `allthemodium`); `minecraft:phantom` |
| Piglin | `apothic_compats:allthemodium/piglin` | Inactive (needs `allthemodium`); `minecraft:piglin` |
| Piglin Brute | `apothic_compats:allthemodium/piglin_brute` | Inactive (needs `allthemodium`); `minecraft:piglin_brute` |
| Skeleton | `apothic_compats:allthemodium/skeleton` | Inactive (needs `allthemodium`); `minecraft:skeleton` |
| Vindicator | `apothic_compats:allthemodium/vindicator` | Inactive (needs `allthemodium`); `minecraft:vindicator` |
| Witch | `apothic_compats:allthemodium/witch` | Inactive (needs `allthemodium`); `minecraft:witch` |
| Wither Skeleton | `apothic_compats:allthemodium/wither_skeleton` | Inactive (needs `allthemodium`); `minecraft:wither_skeleton` |
| Zoglin | `apothic_compats:allthemodium/zoglin` | Inactive (needs `allthemodium`); `minecraft:zoglin` |
| Zombie | `apothic_compats:allthemodium/zombie` | Inactive (needs `allthemodium`); `minecraft:zombie` |
| Zombified Piglin | `apothic_compats:allthemodium/zombified_piglin` | Inactive (needs `allthemodium`); `minecraft:zombified_piglin` |
| Wilden Guardian (Ancient) | `apothic_compats:ars_nouveau/ancient/defender` | Inactive (needs `ancientreforging`); `ars_nouveau:wilden_guardian` |
| Wilden Hunter (Ancient) | `apothic_compats:ars_nouveau/ancient/hunter` | Inactive (needs `ancientreforging`); `ars_nouveau:wilden_hunter` |
| Wilden Stalker (Ancient) | `apothic_compats:ars_nouveau/ancient/stalker` | Inactive (needs `ancientreforging`); `ars_nouveau:wilden_stalker` |
| Dire Hound Leader (Ancient) | `apothic_compats:born_in_chaos_v1/ancient/dire_hound_leader` | Inactive (needs `ancientreforging`); `born_in_chaos_v1:dire_hound_leader` |
| Fallen Chaos Knight (Ancient) | `apothic_compats:born_in_chaos_v1/ancient/fallen_chaos_knight` | Inactive (needs `ancientreforging`); `born_in_chaos_v1:fallen_chaos_knight` |
| Krampus (Ancient) | `apothic_compats:born_in_chaos_v1/ancient/krampus` | Inactive (needs `ancientreforging`); `born_in_chaos_v1:krampus` |
| Lifestealer (Ancient) | `apothic_compats:born_in_chaos_v1/ancient/lifestealer` | Inactive (needs `ancientreforging`); `born_in_chaos_v1:lifestealer` |
| Missioner (Ancient) | `apothic_compats:born_in_chaos_v1/ancient/missionary` | Inactive (needs `ancientreforging`); `born_in_chaos_v1:missioner` |
| Supreme Bonescaller (Ancient) | `apothic_compats:born_in_chaos_v1/ancient/supreme_bonescaller` | Inactive (needs `ancientreforging`); `born_in_chaos_v1:supreme_bonescaller` |
| Zombie Bruiser (Ancient) | `apothic_compats:born_in_chaos_v1/ancient/zombie_bruiser` | Inactive (needs `ancientreforging`); `born_in_chaos_v1:zombie_bruiser` |
| Ignited Berserker (Ancient) | `apothic_compats:cataclysm/ancient/berserker` | Inactive (needs `ancientreforging`); `cataclysm:ignited_berserker` |
| Coralssus (Ancient) | `apothic_compats:cataclysm/ancient/coralssus` | Inactive (needs `ancientreforging`); `cataclysm:coralssus` |
| Deepling Brute (Ancient) | `apothic_compats:cataclysm/ancient/deepling_brute` | Inactive (needs `ancientreforging`); `cataclysm:deepling_brute` |
| Deepling Warlock (Ancient) | `apothic_compats:cataclysm/ancient/deepling_warlock` | Inactive (needs `ancientreforging`); `cataclysm:deepling_warlock` |
| Draugr (Ancient) | `apothic_compats:cataclysm/ancient/draugr` | Inactive (needs `ancientreforging`); `cataclysm:draugr` |
| Elite Draugr (Ancient) | `apothic_compats:cataclysm/ancient/elite_draugr` | Inactive (needs `ancientreforging`); `cataclysm:elite_draugr` |
| Endermaptera (Ancient) | `apothic_compats:cataclysm/ancient/endermaptera` | Inactive (needs `ancientreforging`); `cataclysm:endermaptera` |
| Koboleton (Ancient) | `apothic_compats:cataclysm/ancient/koboleton` | Inactive (needs `ancientreforging`); `cataclysm:koboleton` |
| The Watcher (Ancient) | `apothic_compats:cataclysm/ancient/watcher` | Inactive (needs `ancientreforging`); `cataclysm:the_watcher` |
| Shattered (Ancient) | `apothic_compats:deeperdarker/ancient/shattered` | Inactive (needs `ancientreforging`); `deeperdarker:shattered` |
| Shriek Worm (Ancient) | `apothic_compats:deeperdarker/ancient/shriek_worm` | Inactive (needs `ancientreforging`); `deeperdarker:shriek_worm` |
| Stalker (Ancient) | `apothic_compats:deeperdarker/ancient/stalker` | Inactive (needs `ancientreforging`); `deeperdarker:stalker` |
| Astral Golem (Ancient) | `apothic_compats:eternal_starlight/ancient/astral_golem` | Inactive (needs `ancientreforging`); `eternal_starlight:astral_golem` |
| Creteor (Ancient) | `apothic_compats:eternal_starlight/ancient/creteor` | Inactive (needs `ancientreforging`); `eternal_starlight:creteor` |
| Lonestar Skeleton (Ancient) | `apothic_compats:eternal_starlight/ancient/lonestar_skeleton` | Inactive (needs `ancientreforging`); `eternal_starlight:lonestar_skeleton` |
| Tangled (Ancient) | `apothic_compats:eternal_starlight/ancient/tangled` | Inactive (needs `ancientreforging`); `eternal_starlight:tangled` |
| Thirst Walker (Ancient) | `apothic_compats:eternal_starlight/ancient/thirst_walker` | Inactive (needs `ancientreforging`); `eternal_starlight:thirst_walker` |
| Iceologer (Ancient) | `apothic_compats:friendsandfoes/ancient/iceologer` | Inactive (needs `friendsandfoes`, `ancientreforging`); `friendsandfoes:iceologer` |
| Illusioner (Ancient) | `apothic_compats:friendsandfoes/ancient/illusioner` | Inactive (needs `friendsandfoes`, `ancientreforging`); `friendsandfoes:illusioner` |
| Wildfire (Ancient) | `apothic_compats:friendsandfoes/ancient/wildfire` | Inactive (needs `friendsandfoes`, `ancientreforging`); `friendsandfoes:wildfire` |
| Iceologer | `apothic_compats:friendsandfoes/iceologer` | Inactive (needs `friendsandfoes`); `friendsandfoes:iceologer` |
| Illusioner | `apothic_compats:friendsandfoes/illusioner` | Inactive (needs `friendsandfoes`); `friendsandfoes:illusioner` |
| Wildfire | `apothic_compats:friendsandfoes/wildfire` | Inactive (needs `friendsandfoes`); `friendsandfoes:wildfire` |
| Gunslinger (Ancient) | `apothic_compats:irons_artifice/ancient/gunslinger` | Inactive (needs `irons_artifice`, `ancientreforging`); `irons_artifice:gunslinger` |
| Illificer (Ancient) | `apothic_compats:irons_artifice/ancient/illificer` | Inactive (needs `irons_artifice`, `ancientreforging`); `irons_artifice:illificer` |
| Gunslinger | `apothic_compats:irons_artifice/gunslinger` | Inactive (needs `irons_artifice`); `irons_artifice:gunslinger` |
| Illificer | `apothic_compats:irons_artifice/illificer` | Inactive (needs `irons_artifice`); `irons_artifice:illificer` |
| Naga (Ancient) | `apothic_compats:mowziesmobs/ancient/naga` | Inactive (needs `ancientreforging`); `mowziesmobs:naga` |
| Umvuthana Raptor (Ancient) | `apothic_compats:mowziesmobs/ancient/umvuthana_raptor` | Inactive (needs `ancientreforging`); `mowziesmobs:umvuthana_raptor` |
| Beehemoth (Ancient) | `apothic_compats:the_bumblezone/ancient/beehemoth` | Inactive (needs `the_bumblezone`, `ancientreforging`); `the_bumblezone:beehemoth` |
| Bee | `apothic_compats:the_bumblezone/bee` | Inactive (needs `the_bumblezone`); `minecraft:bee` |
| Beehemoth | `apothic_compats:the_bumblezone/beehemoth` | Inactive (needs `the_bumblezone`); `the_bumblezone:beehemoth` |
| Carminite Golem (Ancient) | `apothic_compats:twilightforest/ancient/carminite_golem` | Inactive (needs `ancientreforging`); `twilightforest:carminite_golem` |
| Lower Goblin Knight (Ancient) | `apothic_compats:twilightforest/ancient/goblin_knight` | Inactive (needs `ancientreforging`); `twilightforest:lower_goblin_knight` |
| Helmet Crab (Ancient) | `apothic_compats:twilightforest/ancient/helmet_crab` | Inactive (needs `ancientreforging`); `twilightforest:helmet_crab` |
| Skeleton Druid (Ancient) | `apothic_compats:twilightforest/ancient/skeleton_druid` | Inactive (needs `ancientreforging`); `twilightforest:skeleton_druid` |
| Brute (Ancient) | `apothic_compats:undergarden/ancient/brute` | Inactive (needs `undergarden`, `ancientreforging`); `undergarden:brute` |
| Forgotten (Ancient) | `apothic_compats:undergarden/ancient/forgotten` | Inactive (needs `undergarden`, `ancientreforging`); `undergarden:forgotten` |
| Forgotten Guardian (Ancient) | `apothic_compats:undergarden/ancient/forgotten_guardian` | Inactive (needs `undergarden`, `ancientreforging`); `undergarden:forgotten_guardian` |
| Nargoyle (Ancient) | `apothic_compats:undergarden/ancient/nargoyle` | Inactive (needs `undergarden`, `ancientreforging`); `undergarden:nargoyle` |
| Rotbeast (Ancient) | `apothic_compats:undergarden/ancient/rotbeast` | Inactive (needs `undergarden`, `ancientreforging`); `undergarden:rotbeast` |
| Rotwalker (Ancient) | `apothic_compats:undergarden/ancient/rotwalker` | Inactive (needs `undergarden`, `ancientreforging`); `undergarden:rotwalker` |
| Brute | `apothic_compats:undergarden/brute` | Inactive (needs `undergarden`); `undergarden:brute` |
| Dweller | `apothic_compats:undergarden/dweller` | Inactive (needs `undergarden`); `undergarden:dweller` |
| Forgotten | `apothic_compats:undergarden/forgotten` | Inactive (needs `undergarden`); `undergarden:forgotten` |
| Forgotten Guardian | `apothic_compats:undergarden/forgotten_guardian` | Inactive (needs `undergarden`); `undergarden:forgotten_guardian` |
| Nargoyle | `apothic_compats:undergarden/nargoyle` | Inactive (needs `undergarden`); `undergarden:nargoyle` |
| Rotbeast | `apothic_compats:undergarden/rotbeast` | Inactive (needs `undergarden`); `undergarden:rotbeast` |
| Rotwalker | `apothic_compats:undergarden/rotwalker` | Inactive (needs `undergarden`); `undergarden:rotwalker` |
| Sploogie | `apothic_compats:undergarden/sploogie` | Inactive (needs `undergarden`); `undergarden:sploogie` |
| Stoneborn | `apothic_compats:undergarden/stoneborn` | Inactive (needs `undergarden`); `undergarden:stoneborn` |

## Technical behaviour

### Registration (`Comp.java`, `ModAffixRegistry.java`)

- Registers 11 `ModCurioItem`s unconditionally (`back_plate`, `florid_belt`, `body_chain`, `flashy_bracelet`, `fancy_charm`, `embellished_curio`, `adorned_boots`, `showy_gloves`, `head_cover`, `ornamented_necklace`, `ornate_ring`).
- Registers 14 `EntityEquipmentSlot`s (`CurioEquipmentSlot`) and 14 `EntitySlotGroup`s unconditionally (`back`, `belt`, `body`, `bracelet`, `charm`, `curio`, `feet`, `hands`, `head`, `necklace`, `ring`, `an_focus`, `brooch`, `rune`).
- Registers `LootCategory`s conditionally by mod: **active** = 14 Curios categories (`curios`) and `apothic_compats:potato_cannon` (`create`); **inactive** = `dart_shooter` (`aether`), `gun` (`irons_artifice`), `scythe`/`staff` (`malum`).
- Registers custom affix codecs conditionally: **active** = `apothic_compats:magical_potato` (`create`); **inactive** = `magical_dart` (`aether`), `bullet_mob_effect`/`telepathic`/`infinite_ammo`/`double_shot`/`magic_bullet` (`irons_artifice`), `scythe_cleaving`/`staff_cleaving` (`malum`).
- Defines biome tags `apothic_compats:is_{abyssal_chasm,candy_cavity,forlorn_hollows,magnetic_caves,primordial_caves,toxic_caves}` referencing optional `alexscaves:*` biomes (empty in this pack since `alexscaves` is absent) and item tag `apothic_compats:curios_filter` (446 items at runtime, aggregating all 14 `#curios:*` slot tags).
- Declares Curios slots in `data/apothic_compats/curios/slots/*.json` and assigns them to `minecraft:player` in `entities/entities.json`: `back` (`1`), `body` (`1`), `bracelet` (`2`), `feet` (`2`), `curio` (`1`), `charm` (`4`), all with `add_cosmetic = false`.

### Event listeners & Mixins (`apothic_compats.mixins.json`)

All five mixins are common mixins (`client = []`, `server = []`).

| Target | Status | Behaviour |
|---|---|---|
| `CandleHolderBlockMixin` → [Supplementaries](supplementaries.md) `CandleHolderBlock` | Active | Implements `EnchantmentStatBlock`: grants `1.25 × candles` Arcana per block. |
| `SkullCandleBlockMixin` → [Amendments](amendments.md) `AbstractCandleSkullBlock` | Active | Implements `EnchantmentStatBlock`: grants `1.25 × candles` Arcana, plus `10.0` Quanta for Wither Skeleton (wall) skulls or `5.0` Quanta otherwise. |
| `DoubleSkullBlockMixin` → [Amendments](amendments.md) `DoubleSkullBlock` | Active | Implements `EnchantmentStatBlock`: grants `20.0` Quanta for double Wither Skeleton skulls, `15.0` if one skull is Wither Skeleton, or `10.0` otherwise. |
| `AdventureEventsMixin` → `dev.shadowsoffire.apotheosis.AdventureEvents#fireProjectile` | No-op (`irons_artifice` absent) | Wraps `LootCategory.isRanged()` to also return `true` for `irons_artifice` guns when loaded. |
| `MonsterShootGunMixin` → `net.minecraft.world.entity.monster.Monster` | No-op (`irons_artifice` absent) | Overrides `registerGoals()` directly (vanilla `Mob.registerGoals()` is empty); only calls `MixinHelper.registerGoals` (`RangedGunAttackGoal`) when `irons_artifice` is loaded. |

Event bus listeners registered in `ApothicCompats`:

- `AttributeEvents#proj` (`EntityJoinLevelEvent`): scales every server-side `Projectile`'s `deltaMovement` by its `LivingEntity` owner's `apothic_attributes:arrow_velocity`, tagged with `"apothic_compats.proj.done"`. Overlaps with `apothic_attributes` `AttributeEvents#arrow` (see Problems found).
- `AffixEvents#modifyIncomingDamageTags` (`EntityInvulnerabilityCheckEvent`, priority `HIGH`): runs `MagicalPotatoAffix.modifyIncomingDamageTags` (`create` loaded) to add `c:is_magic` and `minecraft:bypasses_armor` to potato projectiles carrying `apothic_compats:potato_cannon/magical`. (`MagicalDartAffix` is gated off.)
- `ArtificeAffixEvents`: only registered when `irons_artifice` is loaded (inactive here).

### Configuration (`apothic_compats-startup.toml`)

- `[Curios] enableCustomCurios = true` (default `true`; **unused in code**, see Problems found).

## Integrations

### Active extra gem bonuses (23)

All 23 active files under `data/apothic_compats/extra_gem_bonuses/curios/` add a `curios` gem class (all 14 Curios loot categories) bonus when `curios` is loaded. The 27 inactive files require `malum` (15) or `irons_artifice` (13) (1 overlaps both: `irons_artifice/malum/soul_stained.json`).

| Path | Gem | Bonus (Cr/Ch/Fd/N/Fl/P) |
|---|---|---|
| `curios/apotheosis/core/ballast` | `apotheosis:core/ballast` | `mc:attack_speed` mult total (Cr:0.015, Ch:0.025, Fd:0.035, N:0.045, Fl:0.05, P:0.075) |
| `curios/apotheosis/core/brawlers` | `apotheosis:core/brawlers` | `mc:attack_damage` add (Cr:0.5, Ch:1, Fd:1.5, N:2, Fl:2.5, P:3) |
| `curios/apotheosis/core/breach` | `apotheosis:core/breach` | `mc:armor_toughness` add (Cr:1, Ch:1.5, Fd:2, N:2.5, Fl:3, P:4) |
| `curios/apotheosis/core/combatant` | `apotheosis:core/combatant` | `attr:crit_chance` mult total (Fd:0.06, N:0.08, Fl:0.1, P:0.12) |
| `curios/apotheosis/core/guardian` | `apotheosis:core/guardian` | `mc:knockback_resistance` add (Cr:0.02, Ch:0.03, Fd:0.04, N:0.05, Fl:0.06, P:0.07) |
| `curios/apotheosis/core/lightning` | `apotheosis:core/lightning` | `mc:sneaking_speed` mult total (Cr:0.025, Ch:0.03, Fd:0.035, N:0.04, Fl:0.045, P:0.05) |
| `curios/apotheosis/core/lunar` | `apotheosis:core/lunar` | `mc:luck` add (Fd:1, N:2, Fl:3, P:4) |
| `curios/apotheosis/core/samurai` | `apotheosis:core/samurai` | `attr:armor_shred` mult total (Cr:0.01, Ch:0.02, Fd:0.03, N:0.04, Fl:0.05, P:0.075) |
| `curios/apotheosis/core/slipstream` | `apotheosis:core/slipstream` | `mc:movement_speed` mult total (Cr:0.025, Ch:0.05, Fd:0.075, N:0.1, Fl:0.125, P:0.15) |
| `curios/apotheosis/core/solar` | `apotheosis:core/solar` | `attr:prot_pierce` mult base (Cr:0.01, Ch:0.02, Fd:0.03, N:0.04, Fl:0.05, P:0.075) |
| `curios/apotheosis/core/splendor` | `apotheosis:core/splendor` | `attr:healing_received` mult total (Cr:0.025, Ch:0.05, Fd:0.075, N:0.1, Fl:0.125, P:0.15) |
| `curios/apotheosis/core/tyrannical` | `apotheosis:core/tyrannical` | multi: `attr:experience_gained` mult base (Cr:0.025, Ch:0.05, Fd:0.075, N:0.1, Fl:0.125, P:0.15) + `mc:luck` add (Cr:-1, Ch:-2, Fd:-3, N:-4, Fl:-5, P:-6) |
| `curios/apotheosis/core/warlord` | `apotheosis:core/warlord` | `mc:attack_knockback` mult total (Ch:0.025, Fd:0.05, N:0.075, Fl:0.1, P:0.125) |
| `curios/apotheosis/overworld/earth` | `apotheosis:overworld/earth` | `mc:block_break_speed` mult base (Fd:0.02, N:0.03, Fl:0.04, P:0.05) |
| `curios/apotheosis/overworld/royalty` | `apotheosis:overworld/royalty` | all_stats (31 attrs) mult total (Fd:0.01, N:0.015, Fl:0.02, P:0.025) |
| `curios/apotheosis/overworld/verdant_ruin` | `apotheosis:overworld/verdant_ruin` | `attr:cold_damage` mult base (Cr:0.01, Ch:0.02, Fd:0.04, N:0.06, Fl:0.08, P:0.1) |
| `curios/apotheosis/the_end/mageslayer` | `apotheosis:the_end/mageslayer` | `attr:armor_pierce` add (N:1, Fl:2, P:3) |
| `curios/apotheosis/the_nether/blood_lord` | `apotheosis:the_nether/blood_lord` | `mc:burning_time` mult base (Ch:-0.025, Fd:-0.05, N:-0.075, Fl:-0.1, P:-0.125) |
| `curios/apotheosis/the_nether/inferno` | `apotheosis:the_nether/inferno` | `attr:life_steal` add (Cr:0.03, Ch:0.04, Fd:0.05, N:0.06, Fl:0.07, P:0.08) |
| `curios/apotheosis/the_nether/molten_breach` | `apotheosis:the_nether/molten_breach` | damage_reduction `fire` (Fd:0.025, N:0.05, Fl:0.075, P:0.1) |
| `curios/apotheosis/twilight/forest` | `apotheosis:twilight/forest` | `attr:crit_damage` mult base (Fd:0.02, N:0.03, Fl:0.04, P:0.05) |
| `curios/apotheosis/twilight/queen` | `apotheosis:twilight/queen` | `attr:projectile_damage` mult base (Fd:0.02, N:0.04, Fl:0.06, P:0.08) |
| `curios/ars_nouveau/mana` | `apothic_compats:ars_nouveau/mana` | `ars_nouveau:ars_nouveau.perk.max_mana` add (Cr:2, Ch:5, Fd:8, N:12, Fl:16, P:25) |

### Active salvaging recipes (48)

All 48 active recipes are `apotheosis:salvaging` recipes (27 inactive: `aether` 6, `allthemodium` 6, `deep_aether` 4, `malum` 4, `undergarden` 7).

| Mod | Count | Salvage mappings (recipe name → output, min–max) |
|---|---:|---|
| `ae2` | 3 | `certus_tools` → `ae2:certus_quartz_crystal` 0–1; `fluix_tools` → `ae2:fluix_crystal` 0–1; `quartz_tools` → `minecraft:quartz` 0–1 |
| `ars_nouveau` | 3 | `arcanist_armor` → `ars_nouveau:magebloom_fiber` 0–1; `battlemage_armor` → `ars_nouveau:magebloom_fiber` 0–1; `sorceror_armor` → `ars_nouveau:magebloom_fiber` 0–1 |
| `cataclysm` | 1 | `black_steel_tools` → `cataclysm:black_steel_ingot` 0–1 |
| `deeperdarker` | 4 | `stratus_armor` → `deeperdarker:resonarium_plate` 0–2; `stratus_tools` → `deeperdarker:resonarium_plate` 0–2; `warden_armor` → `deeperdarker:reinforced_echo_shard` 0–2; `warden_tools` → `deeperdarker:reinforced_echo_shard` 0–2 |
| `eternal_starlight` | 15 | `aethersent_armor` → `eternal_starlight:aethersent_ingot` 1–3; `aethersent_tools` → `eternal_starlight:amaramber_ingot` 0–1; `amaramber_armor` → `eternal_starlight:aethersent_ingot` 1–3; `amaramber_tools` → `eternal_starlight:amaramber_ingot` 0–1; `deepsilver_armor` → `eternal_starlight:deepsilver_ingot` 1–3; `deepsilver_tools` → `eternal_starlight:deepsilver_ingot` 0–1; `flowglaze_tools` → `eternal_starlight:flowglaze` 0–2; `glacite_armor` → `eternal_starlight:glacite_shard` 1–3; `glacite_tools` → `eternal_starlight:glacite_shard` 0–1; `malarite_tools` → `eternal_starlight:malarite` 0–1; `starfire_tools` → `eternal_starlight:starfire` 0–2; `starlit_diamond_armor` → `eternal_starlight:starlit_diamond` 1–3; `starlit_diamond_tools` → `eternal_starlight:starlit_diamond` 0–1; `thermal_springstone_armor` → `eternal_starlight:thermal_springstone_ingot` 1–3; `thermal_springstone_tools` → `eternal_starlight:thermal_springstone_ingot` 0–1 |
| `mekanismtools` | 12 | `bronze_armor` → `mekanism:ingot_bronze` 1–3; `bronze_tools` → `mekanism:ingot_bronze` 0–1; `lapis_armor` → `minecraft:lapis_lazuli` 1–3; `lapis_tools` → `minecraft:lapis_lazuli` 0–1; `osmium_armor` → `mekanism:ingot_osmium` 1–3; `osmium_tools` → `mekanism:ingot_osmium` 0–1; `refined_glowstone_armor` → `mekanism:ingot_refined_glowstone` 1–3; `refined_glowstone_tools` → `mekanism:ingot_refined_glowstone` 0–1; `refined_obsidian_armor` → `mekanism:ingot_refined_obsidian` 1–3; `refined_obsidian_tools` → `mekanism:ingot_refined_obsidian` 0–1; `steel_armor` → `mekanism:ingot_steel` 1–3; `steel_tools` → `mekanism:ingot_steel` 0–1 |
| `twilightforest` | 10 | `alpha_yeti_armor` → `twilightforest:alpha_yeti_fur` 1–3; `arctic_fur_armor` → `twilightforest:arctic_fur` 1–3; `fiery_armor` → `twilightforest:fiery_ingot` 1–3; `fiery_tools` → `twilightforest:fiery_ingot` 0–1; `ironwood_armor` → `twilightforest:ironwood_ingot` 1–3; `ironwood_tools` → `twilightforest:ironwood_ingot` 0–1; `knightmetal_armor` → `twilightforest:knightmetal_ingot` 1–3; `knightmetal_tools` → `twilightforest:knightmetal_ingot` 0–1; `steeleaf_armor` → `twilightforest:steeleaf_ingot` 1–3; `steeleaf_tools` → `twilightforest:steeleaf_ingot` 0–1 |

### Active affix loot entries & gear sets

- **Affix loot entries (`apothic_compats/affix_loot_entries/`) — 198 active** (148 inactive): `ae2` (12), `ars_nouveau` (14), `cataclysm` (4), `curios` (11), `deeperdarker` (16), `eternal_starlight` (76), `farmersdelight` (5), `mekanismtools` (60).
- **Twilight Forest overrides (`apotheosis/affix_loot_entries/twilight/`) — 46 active**: replaces all 46 built-in Apotheosis TF loot entries verbatim except adding `constraints.dimensions = ["twilightforest:twilight_forest"]`.
- **Gear sets (`apothic_compats/gear_sets/`) — 29 active** (35 inactive): `frontier` (5), `ascent` (10), `summit` (7), `pinnacle` (7).

## Needs a runtime test

- Confirm in-game that `AttributeEvents#proj` double-applies `apothic_attributes:arrow_velocity` on arrows and scales non-arrow projectiles (spells, bullets, tridents) when a player modifies `ARROW_VELOCITY` away from `1.0`.
- Confirm that [Supplementaries](supplementaries.md) candle holders and [Amendments](amendments.md) candle skulls / double skulls grant the mixin-injected Arcana and Quanta values on an Enchanting Table.
- Confirm how `data/apothic_compats/curios/slots/*.json` interacts with Curios's existing slot counts for `back`, `body`, `bracelet`, `charm`, `curio`, and `feet` on a live player inventory.
- Confirm that the 11 custom curio items drop from Apotheosis affix loot / invaders and roll valid Curios affixes and gem sockets.
- Confirm that the 46 Twilight Forest affix loot overrides prevent TF gear from dropping outside `twilightforest:twilight_forest`.

## Evidence

- Pack entry: `pack/mods/apothic-compats.pw.toml` (`apothic_compats-0.2.6.1.jar`, `sha1:712652d33f3c9d7263de6d8ca0a7e2b2394f7ff3`, CurseForge project `1188699` / file `9620253`, `side = "both"`).
- Jar metadata inspected: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `pack.mcmeta`, `apothic_compats.mixins.json`, and 1,263 `data/` + 36 `assets/` files inside `.cache/mod-files/712652d33f3c9d7263de6d8ca0a7e2b2394f7ff3`.
- Decompiled source inspected under `.cache/mod-reference/src/apothic-compats/main/`: `ApothicCompats.java`, `Comp.java`, `Config.java`, `util/MixinHelper.java`, `util/ModTags.java`, `item/ModCurioItem.java`, `event/{AffixEvents,AttributeEvents}.java`, `event/irons_artifice/ArtificeAffixEvents.java`, `affix/ModAffixRegistry.java`, all 9 affix classes, all 5 mixin classes, and data providers (`RecipeProvider`, `DataMapProvider`, `RarityOverrideProvider`, `TagProvider`, `CuriosAffixLootProvider`, `CuriosProvider`).
- Cross-checked against `.cache/mod-reference/src/apothic-attributes/main/dev/shadowsoffire/apothic_attributes/impl/AttributeEvents.java` (lines 262–276), vanilla `Mob.registerGoals()` and `Monster` bytecode via `javap`, and `Apotheosis-1.21.1-8.9.1.jar` (`data/apotheosis/affix_loot_entries/twilight/*`).
- Configs & runtime data checked: `.cache/mod-reference/server-config/{apothic_compats-startup,apothic_category_compat-common,curios-server}.toml`, Prism `config/apotheosis/apotheosis.cfg`, `.cache/mod-reference/runtime/{items,effects,entities,recipes,tags_item}.json`, `.cache/mod-reference/kit/lang/apothic-compats.json`, `docs/mods/reference/data/apothic-compats.tsv`, and `pack/global_packs/required_data/lead-leylines-load-fixes/data/apotheosis/data_maps/item/loot_category_overrides.json`.
- Generated with `.cache/mod-reference/kit/gen_apothic-compats_page.py`.
