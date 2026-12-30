+++
path = "mods/create-enchantment-industry.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create: Enchantment Industry

Create: Enchantment Industry (`create_enchantment_industry`, `create-enchantment-industry-2.5.4b.jar`, `both` sides, LGPL-3.0-or-later license, author `DragonsPlus`) adds liquid experience, automated enchanting/forging/affixing via Blaze Enchanter/Forger/Composer, mechanical grindstones, and Apotheosis/Apothic Enchanting integration (`38` TSV rows: `4` fluid blocks + `34` items, `6` empty-obtain).

## In this pack

- **Build:** `create-enchantment-industry-2.5.4b.jar` (`side = "both"`, `pack/mods/create-enchantment-industry.pw.toml`).
- **Pack overrides:** None under `pack/config/`.
- **Runtime configs (`5` files):** `create_enchantment_industry-{common,server,client}.toml`, `create_enchantment_industry-apotheosis-server.toml`, and `create_enchantment_industry-apothic_enchanting-server.toml`. Server defaults: `deployerKillDropXp = true`, `deployerMineDropXp = true`, `deployerCollectXp = true`, `deployerMendItem = true`, `deployerSweepAttack = true`, `crushingWheelKillDropXp = true` (`0.3` chance, `0.34` scale), `mechanical_grindstone` and `grindstone_drain` stress impact `4.0`.

## Resources, machines and logistics

### Fluid blocks (`4` `block` rows)

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Apotheotic Essence | `create_enchantment_industry:apotheotic_essence` | hardness 100; recipe create:mixing×5 [create_enchantment_industry:mixing/dissolve_common_material (+4)] |
| Crystal Essence | `create_enchantment_industry:crystal_essence` | hardness 100; recipe create:mixing×1 [create_enchantment_industry:mixing/dissolve_gem_dust] |
| Liquid Experience | `create_enchantment_industry:experience` | hardness 100; recipe create:emptying×1, create_enchantment_industry:grinding×8 [create_enchantment_industry:emptying/... |
| Infused Dragon's Breath | `create_enchantment_industry:infused_dragon_breath` | hardness 100; recipe create:emptying×1, create_enchantment_industry:infusing×1 [create_enchantment_industry:emptying/... |

### Enchanting machines, templates, and buckets (`34` `item` rows)

The `6` empty-obtain items are the `4` fluid buckets (`apotheotic_essence_bucket`, `crystal_essence_bucket`, `experience_bucket`, `infused_dragon_breath_bucket`), `create_enchantment_industry:blazes_enchanting_handbook`, and `create_enchantment_industry:grindstone_drain`.

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Affix Augmentor | `create_enchantment_industry:affix_augmentor` | recipe crafting_shaped×1 [create_enchantment_industry:crafting/affix_augmentor]; mined create_enchantment_industry:af... |
| Apotheotic Affix Template | `create_enchantment_industry:apotheotic_affix_template` | recipe create:sequenced_assembly×1 [create_enchantment_industry:sequenced_assembly/apotheotic_affix_template] |
| Apotheotic Essence Bucket | `create_enchantment_industry:apotheotic_essence_bucket` | — |
| Blaze Composer | `create_enchantment_industry:blaze_composer` | recipe smithing_transform×1 [create_enchantment_industry:smithing/blaze_composer]; mined create_enchantment_industry:... |
| Blaze Enchanter | `create_enchantment_industry:blaze_enchanter` | recipe smithing_transform×1 [create_enchantment_industry:smithing/blaze_enchanter]; mined create_enchantment_industry... |
| Blaze Forger | `create_enchantment_industry:blaze_forger` | recipe smithing_transform×1 [create_enchantment_industry:smithing/blaze_forger]; mined create_enchantment_industry:bl... |
| Blaze's Enchanting Handbook | `create_enchantment_industry:blazes_enchanting_handbook` | — |
| Brass Affix Template | `create_enchantment_industry:brass_affix_template` | recipe create:sequenced_assembly×1 [create_enchantment_industry:sequenced_assembly/brass_affix_template] |
| Brass Bookshelf | `create_enchantment_industry:brass_bookshelf` | recipe create:sequenced_assembly×1 [create_enchantment_industry:sequenced_assembly/brass_bookshelf]; mined create_enc... |
| Classic Blaze Enchanter | `create_enchantment_industry:classic_blaze_enchanter` | mined create_enchantment_industry:classic_blaze_enchanter |
| Creative Bookshelf | `create_enchantment_industry:creative_bookshelf` | mined create_enchantment_industry:creative_bookshelf |
| Crystal Affix Template | `create_enchantment_industry:crystal_affix_template` | recipe create:sequenced_assembly×1 [create_enchantment_industry:sequenced_assembly/crystal_affix_template] |
| Crystal Essence Bucket | `create_enchantment_industry:crystal_essence_bucket` | — |
| Enchanting Template | `create_enchantment_industry:enchanting_template` | recipe create:pressing×1 [create_enchantment_industry:pressing/enchanting_template] |
| Ender Woven Bag | `create_enchantment_industry:ender_woven_bag` | recipe crafting_shaped×1 [create_enchantment_industry:crafting/ender_woven_bag]; mined create_enchantment_industry:en... |
| Bucket o' Enchanting | `create_enchantment_industry:experience_bucket` | — |
| Cake o' Enchanting | `create_enchantment_industry:experience_cake` | recipe create:filling×1 [create_enchantment_industry:filling/experience_cake] |
| Cake Base o' Enchanting | `create_enchantment_industry:experience_cake_base` | recipe create:compacting×1 [create_enchantment_industry:compacting/experience_cake_base] |
| Cake Slice o' Enchanting | `create_enchantment_industry:experience_cake_slice` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/create_enchantment_indu... |
| Experience Hatch | `create_enchantment_industry:experience_hatch` | recipe create:item_application×1 [create_enchantment_industry:item_application/experience_hatch]; mined create_enchan... |
| Experience Lantern | `create_enchantment_industry:experience_lantern` | recipe crafting_shaped×1 [create_enchantment_industry:crafting/experience_lantern]; mined create_enchantment_industry... |
| Gem Cutter | `create_enchantment_industry:gem_cutter` | recipe crafting_shaped×1 [create_enchantment_industry:crafting/gem_cutter]; mined create_enchantment_industry:gem_cutter |
| Grindstone Drain | `create_enchantment_industry:grindstone_drain` | — |
| Incomplete Apotheotic Affix Template | `create_enchantment_industry:incomplete_apotheotic_affix_template` | recipe create:sequenced_assembly×1 [create_enchantment_industry:sequenced_assembly/apotheotic_affix_template] |
| Incomplete Brass Affix Template | `create_enchantment_industry:incomplete_brass_affix_template` | recipe create:sequenced_assembly×1 [create_enchantment_industry:sequenced_assembly/brass_affix_template] |
| Incomplete Brass Bookshelf | `create_enchantment_industry:incomplete_brass_bookshelf` | recipe create:sequenced_assembly×1 [create_enchantment_industry:sequenced_assembly/brass_bookshelf] |
| Incomplete Crystal Affix Template | `create_enchantment_industry:incomplete_crystal_affix_template` | recipe create:sequenced_assembly×1 [create_enchantment_industry:sequenced_assembly/crystal_affix_template] |
| Infused Dragon's Breath Bucket | `create_enchantment_industry:infused_dragon_breath_bucket` | — |
| Infuser | `create_enchantment_industry:infuser` | recipe crafting_shaped×1 [create_enchantment_industry:crafting/infuser]; mined create_enchantment_industry:infuser |
| Mechanical Grindstone | `create_enchantment_industry:mechanical_grindstone` | recipe crafting_shaped×1 [create_enchantment_industry:crafting/mechanical_grindstone]; mined create_enchantment_indus... |
| Printer | `create_enchantment_industry:printer` | recipe crafting_shaped×1 [create_enchantment_industry:crafting/printer]; mined create_enchantment_industry:printer |
| Super Enchanting Template | `create_enchantment_industry:super_enchanting_template` | recipe create:pressing×1 [create_enchantment_industry:pressing/super_enchanting_template] |
| Block of Super Experience | `create_enchantment_industry:super_experience_block` | recipe crafting_shaped×1 [create_enchantment_industry:crafting/super_experience_block]; mined create_enchantment_indu... |
| Nugget of Super Experience | `create_enchantment_industry:super_experience_nugget` | recipe crafting_shapeless×1 [create_enchantment_industry:crafting/super_experience_nugget] |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.228,)`, `minecraft` `[1.21.1, 1.22)`, `create` `[6.0.10,)` ([create](create.md)), and `create_dragons_plus` `[1.11.9,)` (`AFTER`, [create-dragons-plus](create-dragons-plus.md)).
- **Force-enabled library features (`[modproperties]`):** Enables `create_dragons_plus:fluid/dye`, `create_dragons_plus:block/fluid_hatch`, `create_dragons_plus:item/blaze_upgrade_smithing_template`, and `create_dragons_plus:fluid/dragon_breath`.
- **Bundled library:** Embeds `META-INF/jarjar/conditional-mixin-neoforge-0.6.4.jar`.
- **Mixins (`JAVA_21`, `5` configs, `24` common, `0` client):** `create_enchantment_industry` (`12`), `apothic_enchanting` (`3`), `apotheosis` (`3`), `sable` (`4`), `touhou_little_maid` (`2`).

## Integrations

- **Required dependencies:** [create](create.md) and [create-dragons-plus](create-dragons-plus.md).
- **Optional compat mixins:** Apotheosis, Apothic Enchanting, Sable, and Touhou Little Maid.

## Evidence

- `pack/mods/create-enchantment-industry.pw.toml` (`create-enchantment-industry-2.5.4b.jar`, sha1 `48be078caf6be2b3e43787418625618dc39b7ae1`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, all `5` `create_enchantment_industry*.mixins.json` files, `META-INF/jarjar/conditional-mixin-neoforge-0.6.4.jar`.
- Runtime configs: `create_enchantment_industry-*.toml`.
- Runtime inventory: `docs/mods/reference/data/create-enchantment-industry.tsv` (`4` blocks, `34` items, `6` empty-obtain).
