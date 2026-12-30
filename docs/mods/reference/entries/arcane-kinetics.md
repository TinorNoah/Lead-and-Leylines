+++
path = "mods/arcane-kinetics.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "pack-override", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Arcane Kinetics

Arcane Kinetics (`create_spellbook`, `create-spellbook-1.21.1-neoforge-0.5.1.jar`, `both` sides) bridges [Create](create.md) and [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) with a Mechanical spell school (14 spells, 4 mob effects), spell-driven kinetic and scroll automation devices, Create Diesel Generators arcane fuels, cross-dimensional Portal Funnels, and a multiblock Black Hole Reactor. It registers 63 entries in its TSV inventory (4 standalone blocks, 35 items/block-items, 5 internal/projection entities, 4 mob effects, 14 spells, 1 spell school) plus 49 jar recipe JSONs and 21 loot tables.

Required dependencies: [create](create.md), [curios](curios.md), [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md). Optional dependencies (both installed): [create-wizardry](create-wizardry.md), [create-diesel-generators](create-diesel-generators.md).

## In this pack

- **Replaced ISS: Create Additions:** Added 2026-12-24 in place of `iss_create_additions`, which also `@Redirect`s `AbstractMagicProjectile#onHit` in `handleHitDetection` and fails to boot beside `SpellDeviceProjectileMixin` (see `docs/mods/rules.md` and `docs/mods/deferred.md`).
- **KubeJS blood-fluid workaround (`pack/kubejs/server_scripts/tag_fixes.js`):** Adds `irons_spellbooks:blood` to `c:hidden_from_recipe_viewers` because Arcane Kinetics canonicalizes Iron's Spells blood into `create_wizardry:blood` in every `FluidStack`, which otherwise causes [Mekanism](mekanism.md) to emit duplicate prefilled fluid tanks and crash the creative inventory.
- **No custom config overrides:** `.cache/mod-reference/server-config/create_spellbook-server.toml` matches the Prism instance config byte-for-byte and leaves every setting at its upstream default.
- **Runtime dependency activation:** Both `create_wizardry` and `createdieselgenerators` are loaded:
  - `Content.USE_WIZARDRY_MANA` is `true`, aliasing `create_spellbook:mana` and `create_spellbook:mana_type` to `create_wizardry:mana` and `create_wizardry:mana_type`.
  - `WizardryArcanePlateMixin` redirects `create_wizardry:arcane_sheet` to `create_spellbook:arcane_plate`; `create_spellbook:pressing/arcane_plate` and `create_spellbook:filling/blood_bucket` are disabled by `neoforge:not` `mod_loaded create_wizardry` conditions (47 of 49 jar recipes remain active at runtime).
  - `DieselFuels.FUELS` registers `arcane_fuel` and `refined_arcane_fuel` (plus fluid blocks, buckets, and legacy `kubejs` aliases), and all mixing, distillation, and bulk-fermenting ink recipes load.
- **Almost Unified tag rewrites (6 recipes):** `almostunified:create_spellbook` converts specific vanilla/Create ingredients to `c:` tags in `devices/arcane_casting_arm` (`#c:ingots/brass`), `devices/arcane_reactor` (`#c:ingots/brass`), `engineers_handbook` (`#c:plates/iron`), `reactor/arcane_reinforced_glass` (`#c:plates/obsidian`), `utility/firework_reactor` (`#c:gems/emerald`), and `filling/pyrium_ingot` (`#c:ingots/gold`).
- **Server config highlights (`create_spellbook-server.toml`, all defaults):**
  - **Core & combat:** `wrenchMechanicalPower = 0.15`, `combatDamageMultiplier = 1.0`, `crankCapacityMultiplier = 1.0`, `crankMinRPM = 32`, `crankMaxRPM = 128`, `crankMinLeaseTicks = 22`, `crankMaxLeaseTicks = 40`, `baseBurnerHeatSeconds = 120`, `baseExoskeletonSeconds = 210`.
  - **Overlevel caps:** `maxInstantInputs = 4096`, `maxFanInputsPerSecond = 1280.0`, `maxPressHeads = 32`, `maxEjectionHeight = 48.0`, `maxPistonImpulse = 3.8`.
  - **Devices:** Focusing Basin `basinCapacity = 2000` mB, `basinAbsorptionPerTick = 1` mB/tick, `manaPerDamage = 10.0`; Spell Sensor `sensorPulseTicks = 15`, `sensorSignalStrength = 15`; Spell Emitter `armManaCapacity = 1000` mB, `mbPerMana = 1.0`, `defaultIntervalTicks = 20`, `emitterStressImpact = 4.0` SU/RPM, `emitterRange = 16`, `maxSpellLevel = 100`; Auto Caster `manaCapacity = 1000` mB, `manaPerTick = 1`, `targetRadius = 16`, `scanIntervalTicks = 10`; Scroll Printer `inkCapacity = 4000` mB, `inkPerScroll = 250` mB, `printingTicks = 20`.
  - **Utilities:** Firework Reactor `fireworkManaPerLaunch = 50` mB, `fireworkIntervalTicks = 20`; Portal Funnel `portalTransferTicks = 4`, `portalTemporaryLoadLimit = 4`, `portalLoadRequestsPerTick = 1`, `portalFailureRetryTicks = 40`.
  - **Black Hole Reactor:** `activeChamberDamagePerSecond = 10.0`, `stableFieldSizePercent = 80.0`, `fieldConvergenceTenthsPerTick = 5`, `stabilizerMaxDurability = 1800`, `matterPerMillionPerSecond = 4`, `outputRPM = 256`, `manaCapacityPerInteriorBlock = 4000` mB (`(side - 2)^3 * 4000`), `manaCapacityPerInlet = 16000` (unformed fallback only); accident budgets `sizeAccidentWorkMillis = 25`, `sizeAccidentBlocksPerTick = 8192`, `sizeAccidentProbesPerTick = 65536`, `sizeAccidentEntitiesPerTick = 4096`, `accidentChunkWorkers = 2`, `accidentVisibleRadiusFraction = 0.82`, `accidentGravityRadiusFactor = 1.2`, `accidentPullSpeed = 3.3`, `accidentDamagePerSecond = 10.0`.
- **AttributeFix & Additional Attributes:** `create_spellbook:mechanical_spell_power` and `create_spellbook:mechanical_magic_resist` (plus all `additional_attributes:{school,innate_school,spell,innate_spell}/create_spellbook/*` files) exist under `.cache/mod-reference/server-config/attributefix/` with `modify_range = false` (range `0.0`–`100.0`).
- **Empty `obtain` TSV items (5):**
  - `create_spellbook:collapsed_matter` is generated internally by a running Black Hole Reactor (`ReactorResources#emit`) and extracted from `create_spellbook:reactor_output`.
  - `create_spellbook:arcane_fuel_bucket`, `create_spellbook:refined_arcane_fuel_bucket`, and `create_spellbook:liquid_divine_soul_bucket` have no crafting/filling recipe in runtime data, but are the registered `BucketItem`s for their source fluid blocks.
  - `create_spellbook:mana_bucket` has no recipe and no loot table (see Problems found).

### Problems found

- **`create_spellbook:mana_bucket` unreachable in survival:** Because `create_wizardry` is installed, `Content.USE_WIZARDRY_MANA` aliases `create_spellbook:mana` to `create_wizardry:mana`, whose fluid block returns `create_wizardry:mana_bucket` when scooped. `create_spellbook:mana_bucket` has 0 recipes and 0 loot tables in runtime data, leaving its custom non-destructive burst effect (`ManaBucketItem#burst`, 1.0 power, 5.0 damage, 0.35 knockback) creative/command-only.
- **Duplicate blood bucket item alongside `create_wizardry`:** With `create_wizardry` loaded, `create_spellbook:filling/blood_bucket` is disabled, yet `create_spellbook:alchemist_cauldron/fill_blood_bucket` remains active and turns `create_wizardry:blood` into `create_spellbook:blood_bucket` (a non-placeable `Item` wrapping `FluidRegistry.BLOOD` canonicalized to `create_wizardry:blood`), distinct from `create_wizardry:blood_bucket`.
- **Mekanism creative-tab crash without KubeJS workaround:** `FluidStackMixin` forces `irons_spellbooks:blood` to become `create_wizardry:blood` in every `FluidStack`; removing the `c:hidden_from_recipe_viewers` tag entry in `pack/kubejs/server_scripts/tag_fixes.js` causes Mekanism to list duplicate prefilled blood tanks and crash the creative inventory.

## Abilities and progression

The mod adds the `create_spellbook:mechanical` spell school (`Mechanical`, color `#CBA262`), using `#create_spellbook:mechanical_focus` (`create:cogwheel`, `create:large_cogwheel`) as school focus items and `create_spellbook:mechanical_magic` as its damage type. All 14 spells allow scroll crafting and scale with `create_spellbook:mechanical_spell_power` (and `combatDamageMultiplier = 1.0`).

| Name | ID | Notes |
| --- | --- | --- |
| Mechanical (school) | `create_spellbook:mechanical` | Registers `create_spellbook:mechanical_spell_power` and `create_spellbook:mechanical_magic_resist` (default `1.0`, range `0.0`–`100.0`, syncable) on all living entities. Focus tag `#create_spellbook:mechanical_focus` (`create:cogwheel`, `create:large_cogwheel`). |
| Gear Missile | `create_spellbook:gear_missile` | Common, max Lv 10, Instant, CD 1 s, mana 8 (+2/lvl), power 12 (+1/lvl), range 32, speed 1.6 b/t. Fires a gear projectile dealing `0.5 * spellPower` damage. |
| Arcane Press | `create_spellbook:arcane_press` | Common, max Lv 10, Instant, CD 5 s, mana 18 (+3/lvl), power 8 (+1/lvl), range 8. Hits entities in a 1.5-block radius and runs Create pressing recipes around the impact (`1.8` radius), sharing an instant input limit of `8 + 56*(lvl-1)/(max-1)` (64 at max level, capped at 4096 overleveled). |
| Power Saw | `create_spellbook:power_saw` | Rare, max Lv 6, Instant, CD 12 s, mana 30 (+5/lvl), power 5 (+1/lvl), range 24, speed 1.1 b/t. Grants `3 + lvl/2` recasts within an 80-tick window. Piercing saw runs Create cutting recipes (`0.75` radius, shared budget) and fells connected trees (`maxLogs = 1024`, `logsPerTick = 16`, horizontal radius 16, vertical range 64) when hitting logs near natural leaves. |
| Stress Drive | `create_spellbook:stress_drive` | Common, max Lv 10, Continuous (600 ticks / 30 s), CD 5 s, mana 3 (+1/lvl), power 1 (+0/lvl), range 12. Personal spell (blocked on machines). Powers an `arcane_crank` (`32`–`128` RPM, lease `22`–`40` ticks, capacity `steamEngineCapacity * 16 * (1 + (lvl-1)/3) * power`) or spins a living target at that RPM. |
| Blaze Infusion | `create_spellbook:blaze_infusion` | Rare, max Lv 8, Instant, CD 8 s, mana 20 (+3/lvl), power 7 (+1/lvl), range 10. Heats a Create Blaze Burner (not `NONE` or creative) to at least `KINDLED` for `(120 + 3*(lvl-1)) * spellPowerMult` seconds via `BlazeBurnerMixin`; otherwise deals thermal spell damage plus 3 delayed pulses of `1/3` initial damage every 20 ticks. |
| Fan Smelting | `create_spellbook:fan_smelting` | Common, max Lv 10, Continuous (100 ticks / 5 s), CD 12 s, mana 5 (+1/lvl), power 2 (+1/lvl), range 8. Cone airflow (`dot > 0.86`) pushes entities/items (sneak to pull), deals thermal fire damage (60 fire ticks), applies Blindness (30 t) and Slowness II (20 t), and runs smelting/blasting/haunting/smoking recipes at `4`–`16` inputs/s (capped at `1280` inputs/s overleveled). |
| Crushing Wheel | `create_spellbook:crushing_wheel` | Rare, max Lv 6, Long (40 ticks), CD 20 s, mana 60 (+8/lvl), power 7 (+1/lvl), range 20, speed 0.22 b/t. Rolls a 1.4×1.4 wheel along terrain, knocking targets back (`1.25`) and running Create crushing/milling recipes (`1.4` radius, shared input limit). |
| Piston Launch | `create_spellbook:piston_launch` | Uncommon, max Lv 8, Instant, CD 10 s, mana 20 (+2/lvl), power 1 (+0/lvl), range 8. Personal spell (blocked on machines). Propels caster along look direction by `min(3.8, (1.325 + 0.075*(lvl-1)) * clamp(power, 0, 1.4))` plus `0.15` upward; preserves normal collision. |
| Arcane Drill | `create_spellbook:arcane_drill` | Uncommon, max Lv 8, Instant, CD 10 s, mana 25 (+4/lvl), power 9 (+1/lvl), range 8, speed 0.9 b/t. Piercing drill damages each target once and mines `#create_spellbook:drill_mineable` blocks without block entities (Stone pickaxe Lv 1–3, Iron Lv 4–6, Diamond Lv 7+). Respects `mayBuild`/`mayInteract`. |
| Brass Exoskeleton | `create_spellbook:brass_exoskeleton` | Epic, max Lv 3, Instant, CD 330 s, mana 300 (+50/lvl), power 1 (+0/lvl). Personal spell (blocked on machines). Applies `brass_exoskeleton` for 210 s. |
| Press Barrage | `create_spellbook:press_barrage` | Rare, max Lv 6, Long (30 ticks), CD 25 s, mana 65 (+10/lvl), power 10 (+2/lvl), range 14. Summons `3 + (lvl-1)` (max 32 overleveled) press heads along horizontal look direction (`3.0` spacing, `5` ticks apart). Each slams a `2.0` radius, applies Blindness and Slowness V for 40 ticks, and shares one Create pressing budget. |
| Ejection Overload | `create_spellbook:ejection_overload` | Uncommon, max Lv 6, Instant, CD 16 s, mana 40 (+8/lvl), power 1 (+0/lvl), range 16. Launches a target (knockback resistance `< 0.99`) to `min(48, 6 + 2*(lvl-1))` blocks and applies `ejection_overload` for 10 s with one-use fall damage multiplier `1.5 + 0.2*(lvl-1) + 0.5*(powerMult - 1)`. |
| Mechanic | `create_spellbook:mechanic` | Epic, max Lv 3, Instant, CD 60 s, mana 160 (+60/lvl), power 1 (+0/lvl). Personal spell (blocked on machines). Applies `mechanic` for 20 s. |
| Mechanical Master | `create_spellbook:mechanical_master` | Legendary, max Lv 1, Instant, CD 120 s, mana 550 (+0/lvl), power 1 (+0/lvl), range 16. Personal spell (blocked on machines). Applies `mechanical_master` for 30 s; overlevels add `+20%` direct damage per level above 1. |
| Brass Exoskeleton (effect) | `create_spellbook:brass_exoskeleton` | Beneficial. Per level: `+2` Armor, `+2` Attack Damage, `+1` Armor Toughness (`ADD_VALUE`). |
| Ejection Overload (effect) | `create_spellbook:ejection_overload` | Multiplies the next positive fall damage hit by `CSB_EjectionMultiplier`, emits landing cue, and clears itself. |
| Mechanic (effect) | `create_spellbook:mechanic` | On non-spell, non-projectile, non-fire, non-explosion, non-fall player melee hits, schedules a delayed (3 t) follow-up hit bypassing invulnerability frames for `5 + 2*(lvl-1)` damage (scaled by power). Min interval 10 ticks, max range 6 blocks with line of sight. |
| Mechanical Master (effect) | `create_spellbook:mechanical_master` | Every 10 ticks targets a random visible hostile mob within 16 blocks (excludes players, tamed animals, ownables) for a weighted attack bypassing invulnerability frames: Press (wt 10, 8 dmg, 20 t Blindness + Slowness V), Sword (wt 10, 8 dmg), Drill (wt 20, 5 dmg across 3 hits + push), Lava (wt 20, 3 dmg + 60 t fire), Piston (wt 20, 3 dmg + vertical launch `1.2`), Saw (wt 20, 5 dmg across 2 passes). Visuals capped at 64. |

- **Create armor/tool bonuses (`EquipmentBonuses.java`):** Additive `create_spellbook:mechanical_spell_power` when equipped in the matching slot: `create:goggles` (`head` or Curios, `+0.05`), `create:copper_backtank` (`chest`, `+0.08`), `create:copper_diving_helmet` (`head`, `+0.04`), `create:copper_diving_boots` (`feet`, `+0.04`), `create:netherite_backtank` (`chest`, `+0.12`), `create:netherite_diving_helmet` (`head`, `+0.08`), `create:netherite_diving_boots` (`feet`, `+0.08`).

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| Enchanted Wrench | `create_spellbook:enchanted_wrench` | `StaffItem` tagged `#irons_spellbooks:staff`. Mainhand: `+0.15` mechanical spell power, `+5` attack damage, `-2.4` attack speed. Sneaking switches between Staff and Wrench modes (`EnchantedWrenchRecognitionMixin` treats active Wrench mode as `create:wrench` and removes `irons_spellbooks:casting_implement`). Recipe: `create:filling` `create:wrench` with 500 mB mana. |
| Engineer's Handbook | `create_spellbook:engineers_handbook` | Epic `SpellBook` (`#curios:spellbook`), 10 spell slots, `+200` Max Mana, `+0.10` mechanical spell power, `+5%` cooldown reduction. Shaped crafting: 4 `irons_spellbooks:arcane_ingot`, 1 `#c:plates/iron`, 2 `create:precision_mechanism`, 1 `minecraft:book`, 1 `create:cogwheel`. |
| Bottled Mana | `create_spellbook:mana_bottle` | Stack 16, drinkable (32 ticks), restores `100` player mana and returns a glass bottle. Filled from glass bottle + 250 mB mana; emptied back to 250 mB mana. |
| Mana Bucket | `create_spellbook:mana_bucket` | `ManaBucketItem` wrapping `Content.MANA`. **Unreachable in survival** with `create_wizardry` loaded (no recipe/loot; see Problems found). When emptied, triggers a non-destructive 1.0-power explosion (`5.0` damage, `0.35` knockback) instead of placing fluid. |
| Blood Bucket | `create_spellbook:blood_bucket` | Non-placeable `BloodBucketItem` exposing 1000 mB blood capability (canonicalized to `create_wizardry:blood`). Made via `irons_spellbooks:alchemist_cauldron_empty` (`create_spellbook:alchemist_cauldron/fill_blood_bucket`); emptied via alchemist cauldron or `create:emptying`. |
| Liquid Divine Soul Bucket | `create_spellbook:liquid_divine_soul_bucket` | Bucket for `create_spellbook:liquid_divine_soul` (no crafting/filling recipe; fluid block pickup). |
| Arcane Fuel Bucket | `create_spellbook:arcane_fuel_bucket` | Bucket for `create_spellbook:arcane_fuel` (registered only when `createdieselgenerators` is loaded; no recipe, fluid block pickup). |
| Refined Arcane Fuel Bucket | `create_spellbook:refined_arcane_fuel_bucket` | Bucket for `create_spellbook:refined_arcane_fuel` (registered only when `createdieselgenerators` is loaded; no recipe, fluid block pickup). |
| Arcane Plate | `create_spellbook:arcane_plate` | `#c:plates`, `#c:plates/arcane`. Shared with `create_wizardry:arcane_sheet` via `WizardryArcanePlateMixin`. Made by `create_wizardry:pressing/arcane_sheet` (`irons_spellbooks:arcane_ingot`) or `create_wizardry:filling/arcane_sheet` (`#create_wizardry:create_wizardry_buckets` + 500 mB mana). Used in 17 recipes across Arcane Kinetics and Create: Wizardry. |
| Arcane Mechanism | `create_spellbook:arcane_mechanism` | 3-loop sequenced assembly on `arcane_plate` deploying `create:cogwheel`, `irons_spellbooks:blank_rune`, and `irons_spellbooks:arcane_essence`. Used in 5 recipes. |
| Incomplete Arcane Mechanism | `create_spellbook:incomplete_arcane_mechanism` | Transitional sequenced-assembly item for `arcane_mechanism`. |
| Incomplete Blank Rune | `create_spellbook:incomplete_blank_rune` | Transitional item for 1-loop sequenced assembly (`minecraft:stone_slab` → press → fill 500 mB mana → deploy `arcane_plate` → `irons_spellbooks:blank_rune`). |
| Incomplete Cinder Essence | `create_spellbook:incomplete_cinder_essence` | Transitional item for 3-loop sequenced assembly (`minecraft:soul_sand` → deploy `blaze_powder` → `spell_application` Fire school min Epic → press → `irons_spellbooks:cinder_essence`). |
| Black Hole Stabilizer | `create_spellbook:black_hole_stabilizer` | Rare, durability `1800` (`stabilizerMaxDurability`), non-repairable and non-enchantable (anvil blocked). Made by `create:deploying` an `irons_spellbooks:counterspell` scroll (Lv 1+) onto `arcane_plate`. |
| Collapsed Matter | `create_spellbook:collapsed_matter` | Rare, fire-resistant reactor waste output. Spawns as protected `collapsed_matter_item` entity (even inside dropped containers) that never despawns, survives the void, and only dies to `GENERIC_KILL`. 64 compact into 1 `singularity_ingot`. |
| Singularity Ingot | `create_spellbook:singularity_ingot` | Made by `create:compacting` 64 `collapsed_matter`, or uncrafting `singularity_block` (×9). |

## Resources, machines and logistics

### Fluids and fuels

| Name | ID | Notes |
| --- | --- | --- |
| Liquid Divine Soul | `create_spellbook:liquid_divine_soul` | Light 13, temp 300. Heated mixing (`superheated`, 100 t) of 1 `irons_spellbooks:divine_soulshard` → 500 mB. Filling `#c:ingots/gold` with 250 mB makes `irons_spellbooks:pyrium_ingot`. |
| Arcane Fuel | `create_spellbook:arcane_fuel` | Light 8, temp 1000. Heated mixing (100 t) of 1 `irons_spellbooks:arcane_essence` + 100 mB `createdieselgenerators:crude_oil` → 100 mB. Diesel engine stats: normal `96 RPM / 6144 SU`, modular `96 / 8192`, huge `224 / 16384`, burn rate `0.05`, burner mult `0.6`. |
| Refined Arcane Fuel | `create_spellbook:refined_arcane_fuel` | Light 12, temp 1500, translucent. Distilled from 100 mB `arcane_fuel` (60 t): normal yields 50 mB + 50 mB `common_ink`; superheated yields 100 mB + 100 mB `common_ink`. Engine stats: normal `96 / 12288`, modular `96 / 16384`, huge `224 / 32768`, burn rate `0.05`, burner mult `0.6`. |

### Processing, casting, and utility devices

- **Custom recipe types:**
  - `create_spellbook:arcane_processing` (runs on `arcane_depot` when hit by matching spell or `Counterspell` on dropped items): `minecraft:amethyst_shard` + `eldritch_blast` → `minecraft:echo_shard`; `minecraft:bone` + Ice school → `irons_spellbooks:frozen_bone`; `minecraft:glass_bottle` + Lightning school (min Uncommon) → `irons_spellbooks:lightning_bottle`; `minecraft:bell` + max-level `fire_breath` → `irons_spellbooks:cinderous_soulcaller`.
  - `create_spellbook:spell_application` (sequenced assembly step on a belt/depot under a downward-facing `arcane_casting_arm` in `PROCESSING` mode): used in `sequenced_assembly/cinder_essence`.
- **Additional ink/mana recipes:** `compacting/arcane_essence_from_mana` (250 mB mana → `irons_spellbooks:arcane_essence`), `mixing/mana` (heated, 1 `arcane_essence` → 250 mB mana), and 4 `createdieselgenerators:bulk_fermenting` ink upgrades (1000 mB → 250 mB next tier, 600 t: Common→Uncommon→Rare→Epic→Legendary).

| Name | ID | Notes |
| --- | --- | --- |
| Arcane Crank | `create_spellbook:arcane_crank` | Kinetic generator energized by `stress_drive` (`32`–`128` RPM). Shapeless: `create:hand_crank` + `irons_spellbooks:arcane_ingot`. |
| Focusing Basin | `create_spellbook:focusing_basin` | 2000 mB mana tank (`manaPerDamage = 10.0` mB converted from incoming spell damage). Also pulls up to 1 mB/tick from an `arcane_reactor` or `firework_reactor` directly above. Shaped: 8 `arcane_ingot` around `create:basin`. |
| Enchanted Depot | `create_spellbook:arcane_depot` | Create depot subclass (`EnchantedDepotArmType` for Mechanical Arms) supporting `arcane_processing` recipes. Shapeless: `create:andesite_casing` + `arcane_ingot`. |
| Spell Sensor | `create_spellbook:spell_sensor` | Emits redstone strength 15 for 15 ticks on spell hit; sneak-right-click with empty hand cycles school filter (or all schools). Shapeless: `minecraft:observer` + `arcane_ingot` + `minecraft:amethyst_shard`. |
| Arcane Spell Emitter | `create_spellbook:arcane_casting_arm` | Kinetic (`4.0` SU/RPM, bottom/back shaft per `ringSide`). Holds 1 scroll template and 1000 mB mana (`1.0` mB per spell mana point). Modes (wrench to cycle): `PULSE` (redstone edge), `TURRET` (hostiles within 16 blocks), `PROCESSING` (belt/depot below or 2–16 blocks ahead). Owner-locked; drops preserve NBT. Shaped: 6 `#c:ingots/brass`, `irons_spellbooks:artificer_cane`, `arcane_mechanism`, `create:brass_casing`. |
| Arcane Auto Caster | `create_spellbook:arcane_reactor` | Internally regenerates `1` mB/tick up to `1000` mB (rear inlet fill-only, no extraction); casts its scroll at nearest hostile within 16 blocks every 10 ticks. Feeds a `focusing_basin` below. Stack 1. Shaped: 6 `#c:ingots/brass`, `amethyst_shard`, `arcane_mechanism`, `arcane_ingot`. |
| Scroll Printer | `create_spellbook:scroll_printer` | Mounts above a depot or belt (no SU required). Top accepts ink fluid pipes (`4000` mB tank, `250` mB/scroll). Holds a scroll or `ListFilterItem` template (up to 18 spells, cycling) and a `#irons_spellbooks:school_focus` item. Printing mode turns `minecraft:paper` into native-rarity scrolls; wrench toggles Upgrade mode (merges matching rarity ink to raise scroll level by +1 if `SCROLL_MERGING` is enabled). Shaped: 2 `arcane_plate`, `create:spout`, 2 `create:shaft`, `irons_spellbooks:scroll_forge`, `create:precision_mechanism`. |
| Firework Reactor | `create_spellbook:firework_reactor` | Regenerates `1` mB/tick mana (1000 mB cap, rear inlet fill-only). Right-click side with a firework rocket to copy its template (non-consumed); launches every 20 ticks for `50` mB mana unless redstone-powered. Empty-hand side clears template. Feeds `focusing_basin` below. Shaped: `arcane_reactor`, `firecracker` scroll (Lv 1+), `#c:gems/emerald`. |
| Portal Funnel | `create_spellbook:portal_funnel` | Brass/Create-style cross-dimensional item funnel (`#create:non_movable`). Right-click two funnels with an Ender Pearl to pair them; sneak-empty-hand unlinks. Transfers up to 4 stacks every 4 ticks using shared temporary chunk tickets (`4` max, `1` request/tick, `40` tick idle expiry, `40` tick retry delay). Shaped: `arcane_ingot`, `dried_kelp`, `ender_pearl`. |
| Portal Belt Funnel | `create_spellbook:portal_belt_funnel` | Belt-mounted block form placed automatically from `portal_funnel` (`#create:non_movable`). Shares `PortalFunnelBlockEntity` logic. |

### Black Hole Reactor multiblock

A hollow cubic multiblock of side `5`–`19` (`inner = side - 2`). All 12 edges must be `arcane_casing`; non-edge faces use casing, glass, controller, mana interface, reactor port, output, shaft, or cores; interior must be air except cores seated 1 block inside their face. Requires exactly 1 controller (side face, outward), 1 shaft (side wall, outward), and at least 1 mana interface, 1 stabilizer port, and 1 output.

- **Power & upkeep:** `pairs = min(reactionCores, energyCores)`. Each pair consumes `5 mB/tick` (`100 mB/s`) mana and `1` stabilizer durability/s, producing `pairs * fieldSizeTenths * 4096 / 10` SU (`327,680` SU/pair at default `80.0%` field size) on the shaft at up to `256 RPM` (bounded by Create's max speed).
- **Storage & hazard:** Shared mana tank is `(side - 2)^3 * 4000` mB (`108,000`–`19,652,000` mB). Stabilizer inventory holds `activeSlots = (side - 2)^2` active slots plus reserves up to 289 total slots. Shared `collapsed_matter` buffer holds `1024` items (16 slots), filled at `actualSU / 1,000,000 * 4` items/s. Living entities (non-creative/spectator) inside the active chamber take `10.0` magic damage/s.
- **Accidents:** Lack of stabilizers, full waste buffer, or broken structure triggers a `WARNING` phase growing field size by `+0.1%` every 5 ticks until `100.1%`, then `RUNAWAY` (expanding to peak `radius = side * 25`, i.e. `125`–`475` blocks, swallowing non-`#create_spellbook:reactor_unbreakable` blocks with no drops) and `TERMINAL` (shrinking back). Total escape duration scales from `12,000` ticks (10 min at side 5) to `72,000` ticks (60 min at side 19).

| Name | ID | Notes |
| --- | --- | --- |
| Arcane Casing | `create_spellbook:arcane_casing` | Required on all 12 cube edges (iron tool). `create:item_application`: `create:railway_casing` + `irons_spellbooks:arcane_ingot`. |
| Arcane Reinforced Glass | `create_spellbook:arcane_reinforced_glass` | Non-edge reactor window displaying field and mana level (iron tool). Shaped: 4 `arcane_ingot`, 4 `#c:plates/obsidian`, 1 `#c:glass_blocks`. |
| Reactor Controller | `create_spellbook:reactor_controller` | Opens `reactor_control` menu; manages forming, field state, alarms, and paginated stabilizer slots (`#create:non_movable`, iron tool). Shapeless: `arcane_casing` + `arcane_mechanism`. |
| Reactor Mana Interface | `create_spellbook:reactor_mana_interface` | Exterior fill-only mana pipe inlet into shared controller tank (`#create:non_movable`, iron tool). Shapeless: `arcane_casing` + `create:fluid_pipe`. |
| Reactor Port | `create_spellbook:reactor_port` | Exterior stabilizer input (`#create:non_movable`, iron tool). Shapeless: `arcane_casing` + `create:item_vault`. |
| Reactor Output | `create_spellbook:reactor_output` | Exterior extract-only port for `collapsed_matter` (`#create:non_movable`, iron tool). Shapeless: `arcane_casing` + `create:brass_funnel`. |
| Black Hole Reaction Core | `create_spellbook:black_hole_reaction_core` | Top face (or 1 block below shell) (`#create:non_movable`, iron tool). 3×5 mechanical craft: 11 `arcane_casing`, `black_hole_stabilizer`, `arcane_mechanism`, `black_hole` scroll (Lv 3+), `arcane_reactor`. |
| Black Hole Energy Core | `create_spellbook:black_hole_energy_core` | Bottom face (or 1 block above shell) (`#create:non_movable`, iron tool). 3×5 mechanical craft: 10 `arcane_casing`, `pyrium_ingot`, 2 `arcane_crank`, `arcane_mechanism`, `create:shaft`. |
| Black Hole Reaction Shaft | `create_spellbook:black_hole_reaction_shaft` | Outward-facing kinetic output on side wall (`#create:non_movable`, iron tool). Shapeless: `arcane_casing` + `create:shaft`. |
| Singularity Block | `create_spellbook:singularity_block` | Decorative/storage block of 9 `singularity_ingot` (stone tool, hardness like iron block). |

## Technical behaviour

- **Mixins (`create_spellbook.mixins.json`, `JAVA_21`, 12 common, 0 client):**
  - `WizardryArcanePlateMixin` (`@Pseudo`, `CWItems`): redirects `arcane_sheet` registration to `create_spellbook:arcane_plate`.
  - `EnchantedWrenchRecognitionMixin` (`ItemProviderEntry#isIn`): treats active Wrench-mode `enchanted_wrench` as `create:wrench`.
  - `FluidStackMixin`, `SingleFluidIngredientMixin`, `DataComponentFluidIngredientMixin`: canonicalize `irons_spellbooks:blood` and `create_wizardry:blood_flowing` to `create_wizardry:blood` (and `mana_flowing` to `create_wizardry:mana`) and match legacy fluid tags.
  - `FunnelBehaviourAccess`: accessor mixin on `FunnelBlockEntity` for Portal Funnel behaviour fields.
  - `BlazeBurnerMixin`: implements `ArcaneHeat`, persisting `CreateSpellbookHeatExpiry` and keeping heat at least `KINDLED` until expiry.
  - `SpellDeviceProjectileMixin` (`AbstractMagicProjectile#handleHitDetection`): redirects `onHit` through `SpellDeviceBridge.blockImpact` (conflict point with removed `iss_create_additions`).
  - `SpellDeviceSightMixin` (`Utils#hasLineOfSight`): clips line-of-sight to the receiving surface of `spell_device_probe`.
  - `ReactorBlockChangeMixin` (`ServerLevel#onBlockStateChange` and `#save`): notifies `ReactorManager` of geometry changes and snapshots validated kinetic sources during chunk save.
  - `CounterspellProcessingMixin` (`CounterspellSpell#onCast`): invokes `CounterspellProcessing.complete` along an 80-block ray to hit devices or process dropped items.
  - `SpellTransportHistoryMixin` (`TransportedItemStack`): tracks `CreateSpellbookProcessingCasts` UUIDs across copies and NBT save/load.
- **Machine spell blacklist (`MachineSpellCompatibility.java`):** Blocks `CastType` outside `INSTANT`/`LONG`/`CONTINUOUS`, levels outside `1`–`100`, spells whose hooks perform unguarded casts to `Player`/`ServerPlayer`, and 43 personal/self spells (including `piston_launch`, `brass_exoskeleton`, `mechanic`, `mechanical_master`, `stress_drive`).
- **Registered internal/projection entities:**

| Name | ID | Notes |
| --- | --- | --- |
| Casting Construct Projection | `create_spellbook:arm_caster` | Non-saved `PathfinderMob` (20 HP, `0.25×0.25`) bound to `arcane_casting_arm` and `arcane_reactor` to execute spell casts. |
| Arcane Projection | `create_spellbook:spell_device_probe` | Non-saved living proxy (20 HP, `1.08×1.05`) representing spell-receiving blocks for projectile/sight targeting. |
| Legacy Reactor Migration | `create_spellbook:arcane_reactor` | Non-pickable migration entity that converts legacy reactor entities into `arcane_reactor` blocks (or drops the item preserving scroll/ledger/owner NBT). |
| Collapsed Matter (entity) | `create_spellbook:collapsed_matter_item` | Fire-immune immortal `ItemEntity` protecting `collapsed_matter` and containers holding it (`EntityJoinLevelEvent`). |
| Arcane Mechanical Construct | `create_spellbook:mechanical_construct` | Non-saved projectile/visual entity (`0.4×0.4`, scaled to `1.4×1.4` for crushing wheels and `4×7` for press barrage) backing spell projectiles and visual animations. |

- **Legacy aliases (`Content#register`, `DieselFuels#registerLegacyAliases`):** Maps `kubejs:liquid_divine_soul*`, `kubejs:arcane_mechanism`, `kubejs:arcane_fuel*`, `kubejs:refined_arcane_fuel*`, `create_wizardry:arcane_sheet`, and `create_spellbook:mana` to their active IDs.

## Integrations

- **Required:** [create](create.md) (kinetics, recipes, belts/depots, Blaze Burner, Ponder plugin), [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md) (spells, school, scrolls, inks, alchemist cauldron, `Counterspell`), [curios](curios.md) (`spellbook` slot, `create:goggles` bonus in Curios).
- **Optional (both installed):** [create-wizardry](create-wizardry.md) (shared `arcane_plate` and `mana`, blood fluid canonicalization; note `create_wizardry:arcane_casing` is a separate block from `create_spellbook:arcane_casing`), [create-diesel-generators](create-diesel-generators.md) (`arcane_fuel`/`refined_arcane_fuel` fuel types, distillation, bulk-fermenting ink upgrades).
- **Pack compatibility:** [mekanism](mekanism.md) (requires `c:hidden_from_recipe_viewers` tag on `irons_spellbooks:blood` in `pack/kubejs/server_scripts/tag_fixes.js`), [additional-attributes](additional-attributes.md) (school/spell attributes), [attributefix](attributefix.md) (range configs, unmodified).
- **Recipe viewer plugins:** Registers JEI support classes (`ArcaneProcessingJei`, `MechanicalScribingJei`, `SpellAssemblyJei`) and a Create Ponder plugin (`CreateSpellbookPonderPlugin`).

## Needs a runtime test

- Confirm in-game that `create_wizardry:filling/arcane_sheet` (accepting `#create_wizardry:create_wizardry_buckets` + 500 mB mana → `create_spellbook:arcane_plate`) works without consuming the bucket or creating unintended interactions.
- Verify the Black Hole Reactor runaway/chunk-forcing behaviour (`accidentChunkWorkers = 2`) under multiplayer load and verify `collapsed_matter` extraction stops runaway escalation as expected.
- Verify `scroll_printer` Upgrade Mode alongside Iron's Spells' `SCROLL_MERGING` setting in the live server config.
- Verify `arcane_casting_arm` `PROCESSING` mode on belts/depots and `Counterspell` processing on dropped items.

## Evidence

- Packwiz entry: `pack/mods/arcane-kinetics.pw.toml` (`create-spellbook-1.21.1-neoforge-0.5.1.jar`, `sha1:9bab21c1906a921a6a62d1a3862ac03420a65f63`, CurseForge project `1773802`, file `10269010`).
- Jar metadata & data: `META-INF/neoforge.mods.toml`, `create_spellbook.mixins.json`, 49 files under `data/create_spellbook/recipe/`, 21 loot tables, tags, `createdieselgenerators/fuel_type/*.json`, `damage_type/mechanical_magic.json`.
- Decompiled source under `.cache/mod-reference/src/arcane-kinetics/main/dev/createspellbook/`: `CreateSpellbook.java`, `Content.java`, `Balance.java`, `EquipmentBonuses.java`, `spell/*`, `block/ArcaneCrankBlockEntity.java`, `item/*`, `fluid/DieselFuels.java`, `compat/WizardryFluids.java`, `devices/*`, `constructs/*`, `printing/*`, `processing/*`, `utility/*`, `reactor/*`, `entity/MechanicalEntity.java`, and all 12 files in `mixin/`.
- Configs & pack overrides: `.cache/mod-reference/server-config/create_spellbook-server.toml` (identical to Prism instance config), `.cache/mod-reference/server-config/attributefix/`, `pack/kubejs/server_scripts/tag_fixes.js`, `docs/mods/content.md`, `docs/mods/deferred.md`, `docs/mods/rules.md`.
- Runtime data: `docs/mods/reference/data/arcane-kinetics.tsv` (63 rows), `.cache/mod-reference/kit/lang/arcane-kinetics.json` (429 keys), `.cache/mod-reference/runtime/recipes.json` (47 active Arcane Kinetics recipes, 2 disabled by `create_wizardry`, `almostunified:create_spellbook`, and 13 `create_wizardry` recipes referencing `arcane_plate`).
