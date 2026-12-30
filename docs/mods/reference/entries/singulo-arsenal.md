+++
path = "mods/singulo-arsenal.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Singulo Arsenal

Singulo Arsenal (`singulo_arsenal`, `Singulo-Arsenal-0.4.2-1.21.1N.jar`, `both` sides, All Rights Reserved, author `Genichi Maruo`) is the official weapons, armor, tools, and modular upgrade addon for [singulo](singulo.md). It adds three tiered physics-themed armor sets (**Meissner**, **Degeneracy**, **Collapsar**) plus **Nihonium** armor and tools, specialized FE-powered weapons and tools up to the **Accretion Jet Cannon**, **13** upgrade modules installed via the **Module Integrator**, and a **Pellet Canister**. It registers **48** runtime items (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21.1.256,)`, `minecraft` `[1.21.1]`, `singulo` `[0.30.0,0.31.0)`. Ships `0` mixins. Uses `META-INF/enumextensions.json`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Exact-pinned by `leylines_patches` (`docs/mods/rules.md:53`):** `leylines_patches` applies client mixin `ClientSinguloArsenalJeiNullResultMixin` (`@Pseudo`) targeting `io.github.genichimaruo.singuloarsenal.compat.jei.ArsenalJeiPlugin.makesRailgun`, wrapping `Recipe.getResultItem` to coerce `null` to `ItemStack.EMPTY`.
- **Distribution note:** Listed in `docs/mods/rules.md:55` as `allowModDistribution = false` (jar sourced from `.cache/mod-files/Singulo-Arsenal-0.4.2-1.21.1N.jar`).
- **No mixins or configs:** Zero mixin configs and zero config files in the jar.

## Technical behaviour

- **Custom damage types (`data/singulo_arsenal/damage_type/`):** Registers 7 damage types (`bit`, `collapse`, `horizon`, `jet`, `quench`, `rail`, `shear`; `scaling: "never"`, `exhaustion: 0.1`, `effects: "hurt"`). Four of them (`jet`, `shear`, `bit`, `rail`) are tagged in `#minecraft:bypasses_cooldown`.
- **Cross-mod runtime attributes:** The runtime TSV (`docs/mods/reference/data/singulo-arsenal.tsv`) shows injected modifiers from `epicfight` (`stamina`), `epicfight_poise` (`poise`, `poise_damage`, `stance_damage`), and `integrated_superheroes` (`ability_damage` on Collapsar armor and `nihonium_leggings`).
- **Armor mechanics:**
  - **Meissner:** Helmet marks enemies within `24` blocks through walls; Chestplate reflects projectiles (`1.5k` FE); Leggings share FE between pieces (`+7%` walk speed); Boots allow slow midair descent when sneaking (`30` FE/t); full set knocks back melee attackers.
  - **Degeneracy:** Each piece works alone. Helmet filters poison/wither (`2k` FE); Chestplate converts hits >`8` into pressure (collapses in shockwave at `60` and locks `30`s, `V` vents at `15+`); Leggings brace when sneaking (`-30%` damage, no knockback); Boots convert falls of `4+` blocks into a shockwave (`500` FE/block).
  - **Collapsar:** Helmet erases harmful effects (`10k` FE); Chestplate shifts nuclear pasta phases (`gnocchi`: `+15%` speed, `spaghetti`: `+1` reach, `lasagna`: `-30%` damage) and pairs with Leggings/Boots (`V` fires Jet Burst, no fall damage); full set pays damage in FE (`200k` FE/point) and prevents one lethal hit with an event horizon (`8M` FE, `10` min cooldown).
- **Charging & pellets:** Gear charges by sneak-using an energy output. `accretion` gear burns mass pellets (`500k` FE each) drawn from `pellet_canister` before loose inventory pellets.
- **Data footprint:** `50` advancements, `49` recipes, `12` `minecraft` item tags, `8` damage type entries, `4` `singulo_arsenal` block tags, `3` loot tables, `1` structure, `204` lang keys (`118` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Collapsar armor (4) | `singulo_arsenal:collapsar_helmet` | Durability `880`, armor `+4`, toughness `+5`, KB res `+0.2`, `ability_damage +8%`; erases harmful effects (`10k` FE). Shaped. |
| Collapsar armor (4) | `singulo_arsenal:collapsar_chestplate` | Durability `1,280`, armor `+10`, toughness `+5`, KB res `+0.2`, `ability_damage +20%`; nuclear pasta phases + Jet Burst (`V`). Shaped. |
| Collapsar armor (4) | `singulo_arsenal:collapsar_leggings` | Durability `1,200`, armor `+7`, toughness `+5`, KB res `+0.2`, `ability_damage +8%`; drives pasta phases. Shaped. |
| Collapsar armor (4) | `singulo_arsenal:collapsar_boots` | Durability `1,040`, armor `+4`, toughness `+5`, KB res `+0.2`, `ability_damage +8%`; no fall damage + Jet Burst. Shaped. |
| Degeneracy armor (4) | `singulo_arsenal:degeneracy_helmet` | Durability `462`, armor `+3`, toughness `+3`, KB res `+0.1`; filters poison/wither (`2k` FE). Shaped. |
| Degeneracy armor (4) | `singulo_arsenal:degeneracy_chestplate` | Durability `672`, armor `+8`, toughness `+3`, KB res `+0.1`; pressure buffer (max `60`, vent `V`). Shaped. |
| Degeneracy armor (4) | `singulo_arsenal:degeneracy_leggings` | Durability `630`, armor `+6`, toughness `+3`, KB res `+0.1`; sneak brace (`-30%` dmg, no KB). Shaped. |
| Degeneracy armor (4) | `singulo_arsenal:degeneracy_boots` | Durability `546`, armor `+3`, toughness `+3`, KB res `+0.1`; fall shockwave (`4+` blocks, `500` FE/block). Shaped. |
| Meissner armor (4) | `singulo_arsenal:meissner_helmet` | Durability `264`, armor `+2`, toughness `+1`; SQUID magnetometer (`24` blocks). Shaped. |
| Meissner armor (4) | `singulo_arsenal:meissner_chestplate` | Durability `384`, armor `+6`, toughness `+1`; reflects projectiles (`1.5k` FE). Shaped. |
| Meissner armor (4) | `singulo_arsenal:meissner_leggings` | Durability `360`, armor `+5`, toughness `+1`; shares FE, `+7%` walk speed. Shaped. |
| Meissner armor (4) | `singulo_arsenal:meissner_boots` | Durability `312`, armor `+2`, toughness `+1`; sneak slow-fall (`30` FE/t). Shaped. |
| Nihonium armor (4) | `singulo_arsenal:nihonium_helmet` | Durability `660`, armor `+3`, toughness `+2.5`, KB res `+0.05`. Shaped. |
| Nihonium armor (4) | `singulo_arsenal:nihonium_chestplate` | Durability `960`, armor `+8`, toughness `+2.5`, KB res `+0.05`. Shaped. |
| Nihonium armor (4) | `singulo_arsenal:nihonium_leggings` | Durability `900`, armor `+7`, toughness `+2.5`, KB res `+0.05`, `ability_damage +8%`. Shaped. |
| Nihonium armor (4) | `singulo_arsenal:nihonium_boots` | Durability `780`, armor `+3`, toughness `+2.5`, KB res `+0.05`. Shaped. |
| Weapons (5) | `singulo_arsenal:quench_saber` | Durability `1,800`, `+8` dmg, `-2.4` spd; 5th hit discharges `10` dmg + fire (`8k` FE). Shaped. |
| Weapons (5) | `singulo_arsenal:casimir_blade` | Durability `3,200`, `+12` dmg, `-2.4` spd; ignores `35%` armor; hold `0.8`s (`40k` FE) for `1.5×` armor-piercing hit. Shaped. |
| Weapons (5) | `singulo_arsenal:tidal_reaver` | Durability `6,400`, `+21` dmg, `-3` spd; stacks tidal stress (up to `5`, `+8%` dmg taken each); hold to pull (`300k` FE/s), release for `16–66` dmg. Shaped. |
| Weapons (5) | `singulo_arsenal:assembly_railgun` | Folded on back; `1.3`s charge, `20` dmg in `32`-block piercing line (`100k` FE/shot, `5`s CD). `singulo:machine`. |
| Weapons (5) | `singulo_arsenal:jet_cannon` | `1.4`s charge, `2`s burn piercing `80` blocks (`56` DPS, ignores `60%` armor, `1M` FE/shot, `4`-shot reload `8`s); RMB toggles `20`-block terrain drill. Shaped (`jet_lance`). |
| Specialized tools (4) | `singulo_arsenal:squid_pick` | Durability `1,000`, `+5` dmg; mining speed `10` (`150` FE/block); RMB reveals ores in `16` blocks for `10`s (`20k` FE). Shaped. |
| Specialized tools (4) | `singulo_arsenal:shear_saw` | Durability `1,000`, `+13` dmg; mining speed `16` (`800` FE/block); fells living trees up to `256` logs. Shaped. |
| Specialized tools (4) | `singulo_arsenal:degeneracy_breaker` | Durability `1,000`, `+9` dmg; mining speed `16` (`1k` FE/block); 3×3 pickaxe/shovel (sneak for single block). Shaped. |
| Specialized tools (4) | `singulo_arsenal:accretion_drill` | Durability `1,000`, `+11` dmg; mining speed `40` (`2.5k` FE/block); single/3×3/vein (up to `64` ores), direct drops & XP. Shaped. |
| Nihonium tools (4) | `singulo_arsenal:nihonium_sword` | Durability `4,000`, `+7` dmg, `-2.4` spd. Shaped. |
| Nihonium tools (4) | `singulo_arsenal:nihonium_axe` | Durability `4,000`, `+9` dmg, `-3` spd. Shaped. |
| Nihonium tools (4) | `singulo_arsenal:nihonium_pickaxe` | Durability `4,000`, `+5` dmg, `-2.8` spd. Shaped. |
| Nihonium tools (4) | `singulo_arsenal:nihonium_shovel` | Durability `4,000`, `+5.5` dmg, `-3` spd. Shaped. |
| Module Integrator & storage (2) | `singulo_arsenal:module_integrator` | Block workstation for installing/removing gear modules. Shaped + mined. |
| Module Integrator & storage (2) | `singulo_arsenal:pellet_canister` | Bulk mass pellet storage drawn automatically by accretion gear. Shaped. |
| Upgrade modules (12) | `singulo_arsenal:amplifier_module` | Weapons: `+15%` damage (stacks). `singulo:machine`. |
| Upgrade modules (12) | `singulo_arsenal:bit_drone_module` | Chest: two floating bits fire `5` dmg/s (`1.5k` FE/shot). `singulo:machine`. |
| Upgrade modules (12) | `singulo_arsenal:capacitor_module` | Any gear: `+50%` energy capacity (stacks). `singulo:machine`. |
| Upgrade modules (12) | `singulo_arsenal:collector_module` | Armor: pulls items/XP (`6` block radius, `+3`/module up to `16`, `20` FE each). `singulo:machine`. |
| Upgrade modules (12) | `singulo_arsenal:coolant_module` | Weapons: `-25%` cooldown (stacks). `singulo:machine`. |
| Upgrade modules (12) | `singulo_arsenal:induction_module` | Chest: charges carried FE items (`20k` FE/s base, stacks). `singulo:machine`. |
| Upgrade modules (12) | `singulo_arsenal:meltdown_module` | Jet Cannon: first hit explodes (radius `7`, up to `60` dmg; lava in destruction mode). `singulo:machine`. |
| Upgrade modules (12) | `singulo_arsenal:metric_drive_module` | Armor: FE flight (`400` FE/t, no fall damage). `singulo:machine`. |
| Upgrade modules (12) | `singulo_arsenal:overclock_module` | Tools: `+40%` mining speed (stacks). `singulo:machine`. |
| Upgrade modules (12) | `singulo_arsenal:plating_module` | Armor: `+2` armor, `+1` toughness (stacks). `singulo:machine`. |
| Upgrade modules (12) | `singulo_arsenal:smelter_module` | Tools: auto-smelts ores & raw metals (`400` FE each, with XP). `singulo:machine`. |
| Upgrade modules (12) | `singulo_arsenal:thruster_module` | Boots: higher jump and step height (stacks). `singulo:machine`. |
| Crafting intermediates (5) | `singulo_arsenal:flux_weave` | Intermediate for Meissner armor and Assembly Railgun. `singulo:machine`. |
| Crafting intermediates (5) | `singulo_arsenal:pressure_lattice` | Intermediate for Degeneracy armor and Breaker. `singulo:machine`. |
| Crafting intermediates (5) | `singulo_arsenal:collapsar_lamina` | Intermediate for Collapsar armor and Accretion Drill. `singulo:machine`. |
| Crafting intermediates (5) | `singulo_arsenal:jet_collimator` | Intermediate for `jet_cannon`. `singulo:machine`. |
| Crafting intermediates (5) | `singulo_arsenal:tidal_edge` | Intermediate for `accretion_drill` and `tidal_reaver`. `singulo:machine`. |

## Integrations

- **Required dependency:** [singulo](singulo.md) (all `singulo:machine` recipes, mass pellets, sensitivity modules).
- **Compatibility patch:** [leylines-patches](leylines-patches.md) (`ClientSinguloArsenalJeiNullResultMixin` fixes null `Recipe.getResultItem` in `ArsenalJeiPlugin.makesRailgun`).
- **Runtime attribute modifiers:** Interacts with `epicfight`, `epicfight_poise`, and `integrated_superheroes` modifiers on tools and armor.

## Needs a runtime test

- Verify `ClientSinguloArsenalJeiNullResultMixin` in a live client alongside [jei](jei.md) (client Mixins are not exercised by the headless smoke test).

## Evidence

- Jar metadata & data: `Singulo-Arsenal-0.4.2-1.21.1N.jar` (`META-INF/neoforge.mods.toml`, `data/singulo_arsenal/damage_type/`, `data/minecraft/tags/damage_type/bypasses_cooldown.json`).
- Patch source: `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/mixin/ClientSinguloArsenalJeiNullResultMixin.java`.
- Lang & docs: `.cache/mod-reference/kit/lang/singulo-arsenal.json`, `docs/mods/rules.md:53,55`.
- Runtime data: `docs/mods/reference/data/singulo-arsenal.tsv` (48 rows).
