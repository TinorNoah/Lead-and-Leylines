+++
path = "mods/kaelos-gems-apotheosis-addon.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Kaelo's Gems — Apotheosis Addon

Kaelo's Gems adds 48 datapack-driven socketable gem families (432 variant JSONs) for [Apotheosis](apotheosis.md), with zero custom items or crafting recipes, plus matching-gem resonance, 12 item runewords, boss-trophy global loot modifiers, and an in-game Gem Codex (`Alt+G`). In this pack, 45 of 48 families (405 entries) load; the 3 `alexscaves`-gated trophy gems do not load.

## Items and gear

Every gem family ships 9 JSON variants under `data/kaelos_gems/gems/kaelos/<gem>_<frequency>_<floor>.json` (`frequency` ∈ `{rare, normal, common}`, `floor` ∈ `{common, rare, epic}`), gated by the custom `kaelos_gems:variant` load condition so only the variant matching `kaelos_gems.toml` registers. Across each family, bonuses, `unique`, and `constraints` are identical across all 9 variants; only `weights.weight` (scaled by `frequency`) and `min_purity` (`common`→`cracked`, `rare`→`flawed`, `epic`→`normal`) change.

All gems use Apotheosis's standard gem item and drop/cutting-table mechanics. Note that `unique = true` families (`emberheart`, `rimeheart`, `bloodstone`, `tempest`) are limited to one per item, and `SocketedGemsMixin` (optional) keeps repeats socketed before 2.0 from stacking.

### Core gems (19 families)

| Name | ID (9 variants) | Weight (R/N/C), q | Bonuses (cracked→perfect) | Notes |
| --- | --- | --- | --- | --- |
| Emberheart | `kaelos_gems:kaelos/emberheart_{rare,normal,common}_{common,rare,epic}` | 15/30/54 (q 0.5) | melee_weapon/trident: +7.5–57 fire dmg; boots/chestplate/helmet/leggings: -4–25% fire dmg; shield: -5–32% fire dmg | unique |
| Rimeheart | `kaelos_gems:kaelos/rimeheart_{rare,normal,common}_{common,rare,epic}` | 15/30/54 (q 0.5) | melee_weapon/trident: +7.5–57 cold dmg, +0.15–1.2 atk KB; boots/chestplate/helmet/leggings: +6–37.5% KB res; shield: -3–20% physical dmg | unique |
| Bloodstone | `kaelos_gems:kaelos/bloodstone_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 1) | melee_weapon/trident: +3–24% lifesteal; chestplate: +7.5–45% overheal, +5–25 max HP; boots/helmet/leggings: +5–25 max HP; shield: +7.5–45% heal recv | unique |
| Executioner's Eye | `kaelos_gems:kaelos/executioner_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 1.5) | melee_weapon/trident: +3.6–33 armor pierce, +7.5–45% crit dmg, +3–24% armor shred; bow: +7.5–52.5% prot pierce; helmet: +3–19.5% crit chance | — |
| Tempest Shard | `kaelos_gems:kaelos/tempest_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 0.75) | melee_weapon/trident: +7.5–45% atk spd, +4.5–33% crit chance; boots: +3–19.5% move spd; bow: +7.5–60% draw spd | unique |
| Aegis Stone | `kaelos_gems:kaelos/aegis_{rare,normal,common}_{common,rare,epic}` | 15/30/54 (q 0.25) | chestplate/helmet: +5–35 armor, +2.5–20 toughness; boots/leggings: +5–25 armor; shield: +7.5–50% KB res | — |
| Wardstone | `kaelos_gems:kaelos/wardstone_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 1) | chestplate/helmet: -4–25% explosion dmg; boots/leggings: +7.5–50% KB res, +5–25 max HP; shield: -3–20% physical dmg | — |
| Lifewell | `kaelos_gems:kaelos/lifewell_{rare,normal,common}_{common,rare,epic}` | 15/30/54 (q 0.62) | chestplate/helmet/leggings: +5–40 max HP, +7.5–52.5% heal recv; boots: -8–50% fall dmg; shield: +5–25 max HP; breaker: +1 mending (normal+) | — |
| Swiftstep | `kaelos_gems:kaelos/swiftstep_{rare,normal,common}_{common,rare,epic}` | 15/30/54 (q 0.5) | boots: +3–24% move spd, +0.225–1.65 step ht; chestplate/helmet/leggings: +7.5–60% swim spd; melee_weapon/trident: +4.5–30% atk spd; breaker: +1–4 efficiency (flawed+) | — |
| Ghoststone | `kaelos_gems:kaelos/ghoststone_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 1.25) | chestplate/helmet/leggings: +1.5–15% dodge, +5–40 ghost HP; boots: +3–19.5% move spd; shield: +1.5–12% dodge; breaker: +1 silk_touch (flawless+) | — |
| Prospector's Eye | `kaelos_gems:kaelos/prospector_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 0.38) | breaker: +15–112.5% mining spd, +0.375–3 luck; chestplate/helmet: +5–40% durability; boots/leggings: +0.375–3 luck | — |
| Longsight | `kaelos_gems:kaelos/longsight_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 0.75) | bow: +7.5–60% arrow dmg, +7.5–60% arrow vel, +7.5–48% draw spd; helmet: +0.375–2.25 reach, +0.375–3 luck; boots/leggings: +3–19.5% move spd | — |
| Alchemist's Vein | `kaelos_gems:kaelos/alchemists_vein_{rare,normal,common}_{common,rare,epic}` | 5/10/18 (q 1.75) | breaker: 3–12% iron ore → diamond (flawed+); helmet: +7.5–48% mining spd, +0.375–3 luck; boots/chestplate/leggings: +0.375–3 luck | — |
| Leechstone | `kaelos_gems:kaelos/leechstone_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 1.25) | shield: leech block (heal 15–70%, cd 25–50s, chipped+); boots/chestplate/helmet/leggings: +1.5–12% lifesteal; melee_weapon/trident: +4.5–30% overheal | — |
| Nullstone | `kaelos_gems:kaelos/nullstone_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 1.5) | helmet: 12–38% mageslayer (flawed+); boots/chestplate/leggings: -4–25% magic dmg; shield: -5–32% magic dmg | — |
| Everstone | `kaelos_gems:kaelos/everstone_{rare,normal,common}_{common,rare,epic}` | 5/10/18 (q 1.88) | helmet: +4–13%× to 8 vanilla stats (flawed+); melee_weapon/trident: +3–24 atk dmg; boots/chestplate/leggings: +0.375–3 luck; breaker: +1–3 unbreaking (flawed+) | — |
| Bloodfletch | `kaelos_gems:kaelos/bloodfletch_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 1.12) | bow: bloody arrow (cost 8–38% HP, ×1.25–2.15 dmg, cd 10–16s); chestplate: +6–36% heal recv; leggings: +5–25 max HP | — |
| Hunter's Mark | `kaelos_gems:kaelos/huntmark_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 1) | bow: sundering 1–2 (4–8s, cd 4–2s) on arrow target (flawed+); boots: +3–18% move spd; helmet: +0.375–3 luck | — |
| Gale Needle | `kaelos_gems:kaelos/gale_needle_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 0.75) | bow: +3–22.5% prot shred, +7.5–45% arrow vel; chestplate/helmet: +3–18% arrow dmg; boots/leggings: +4.5–25.5% draw spd | — |

### Arcane gems — Iron's Spellbooks (7 families)

All 7 require `neoforge:mod_loaded: "irons_spellbooks"` (installed) and include a `kaelos_gems:spellbook` bonus category (routed through `irons_apothic:spellbook` via `GemMixin`).

| Name | ID (9 variants) | Weight (R/N/C), q | Bonuses (cracked→perfect) | Notes |
| --- | --- | --- | --- | --- |
| Manaheart | `kaelos_gems:kaelos/manaheart_{rare,normal,common}_{common,rare,epic}` | 15/30/54 (q 0.62) | chestplate/helmet: +48–420 max mana, +6–37.5% mana regen; leggings: +48–420 max mana; boots: +7.5–48% cast move spd; shield: +7.5–48% mana regen; spellbook: +48–420 max mana, +6–37.5% mana regen | — |
| Archon's Focus | `kaelos_gems:kaelos/archon_focus_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 1.5) | melee_weapon/trident: +3.75–23.25% spell pwr, +4.5–27% evoc spell pwr; helmet: +3–16.5% CDR; boots/chestplate/leggings: +2.25–15% spell pwr, +3–16.5% cast time red; spellbook: +3–19.5% spell pwr, +3–16.5% CDR | — |
| Runeward | `kaelos_gems:kaelos/runeward_{rare,normal,common}_{common,rare,epic}` | 15/30/54 (q 0.75) | boots/chestplate/helmet/leggings: +4.5–27% spell res, +4.5–30% eldritch res; shield: -5–32% magic dmg; melee_weapon/trident: +3–19.5% spell res; spellbook: +4.5–27% spell res, +4.5–30% eldritch res | — |
| Pyre Sigil | `kaelos_gems:kaelos/pyre_sigil_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 1) | melee_weapon/trident: +4.5–30% fire spell pwr, +4.5–30% lightning spell pwr; boots/chestplate/helmet/leggings: +4.5–30% fire res, +4.5–30% lightning res; shield: -5–32% fire dmg; spellbook: +4.5–30% fire spell pwr, +4.5–30% lightning spell pwr | — |
| Rime Sigil | `kaelos_gems:kaelos/rime_sigil_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 1) | melee_weapon/trident: +4.5–30% ice spell pwr, +4.5–30% ender spell pwr; boots/chestplate/helmet/leggings: +4.5–30% ice res, +4.5–30% ender res; shield: +4.5–27% spell res; spellbook: +4.5–30% ice spell pwr, +4.5–30% ender spell pwr | — |
| Grave Sigil | `kaelos_gems:kaelos/grave_sigil_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 1.25) | melee_weapon/trident: +4.5–30% blood spell pwr, +4.5–30% eldritch spell pwr; chestplate/helmet: +6–37.5% summon dmg, +4.5–30% blood res; boots/leggings: +4.5–30% eldritch res; shield: +4.5–27% spell res; spellbook: +4.5–30% blood spell pwr, +4.5–30% eldritch spell pwr | — |
| Dawn Sigil | `kaelos_gems:kaelos/dawn_sigil_{rare,normal,common}_{common,rare,epic}` | 10/20/36 (q 1) | melee_weapon/trident: +4.5–30% holy spell pwr, +4.5–30% nature spell pwr; boots/chestplate/helmet/leggings: +4.5–30% holy res, +4.5–30% nature res; shield: +7.5–45% heal recv; spellbook: +4.5–30% holy spell pwr, +4.5–30% nature spell pwr | — |

### Modded & trophy gems (22 families)

Trophy gems with `weight = 0` drop only via their `kaelos_gems:boss_gem` global loot modifier (at `min_purity = "flawed"` or higher, clamped to the loaded gem's floor). `chimera_fang` and the 4 Twilight Forest gems have non-zero weights and also roll in normal Apotheosis loot (`twilightforest:twilight_forest` only for the 4 Twilight Forest gems). The 3 `alexscaves` gems are listed for TSV completeness but do not load here.

| Name | ID (9 variants) | Req. mod | Weight (R/N/C), drop | Bonuses (cracked→perfect) | Notes |
| --- | --- | --- | --- | --- | --- |
| Source Heart | `kaelos_gems:kaelos/source_heart_{rare,normal,common}_{common,rare,epic}` | `ars_nouveau` | 15/30/54 (q 0.62) | chestplate/helmet: +12–75 Ars max mana, +0.3–1.5 Ars mana regen; boots/leggings: +12–75 Ars max mana; shield: +0.375–1.95 Ars mana regen | — |
| Glyph of Power | `kaelos_gems:kaelos/glyph_of_power_{rare,normal,common}_{common,rare,epic}` | `ars_nouveau` | 10/20/36 (q 1) | melee_weapon/trident: +0.3–2.025 Ars spell pwr; helmet: +0.15–1.2 Ars spell pwr; boots/chestplate/leggings: +0.15–0.825 Ars spell pwr, +6–37.5 Ars max mana | — |
| Ward Seal | `kaelos_gems:kaelos/ward_seal_{rare,normal,common}_{common,rare,epic}` | `ars_nouveau` | 15/30/54 (q 0.75) | boots/chestplate/helmet/leggings: +0.45–3.3 Ars warding; shield: -5–32% magic dmg | — |
| Chimera Fang | `kaelos_gems:kaelos/chimera_fang_{rare,normal,common}_{common,rare,epic}` | `ars_nouveau` | 5/10/18 (q 1.5); boss: `ars_nouveau:entities/wilden_boss` (50%) | melee_weapon/trident: hex 1–2 (3–7s, cd 10–7s) on attack target (flawed+); bow: snared 1 (1–2.5s, cd 15–12s) on arrow target (flawed+); boots: +3–15% move spd; helmet: +3–19.5% crit dmg | — |
| Ignis Ember | `kaelos_gems:kaelos/ignis_ember_{rare,normal,common}_{common,rare,epic}` | `cataclysm` | 0/0/0 (q 1.75); boss: `cataclysm:entities/ignis` (35%) | melee_weapon/trident: +0.9–6.9 fire dmg, +3–24% armor shred; boots/chestplate/helmet/leggings: -4–25% fire dmg; shield: bone_fracture 1–2 (3–7s, cd 10–7s) on block attacker (flawed+) | — |
| Abyssal Pearl | `kaelos_gems:kaelos/abyssal_pearl_{rare,normal,common}_{common,rare,epic}` | `cataclysm` | 0/0/0 (q 1.75); boss: `cataclysm:entities/the_leviathan` (30%) | melee_weapon/trident: wetness 1–3 (3–10s, cd 6–4s) on attack target (chipped+); bow: wetness 1–3 (3–10s, cd 6–4s) on arrow target (chipped+); helmet: +15–75% swim spd; boots/chestplate/leggings: -3–20% magic dmg | — |
| Remnant's Hourglass | `kaelos_gems:kaelos/remnant_hourglass_{rare,normal,common}_{common,rare,epic}` | `cataclysm` | 0/0/0 (q 1.75); boss: `cataclysm:entities/ancient_remnant` (40%) | melee_weapon: bone_fracture 1–3 (3–10s, cd 6–4s) on attack target (chipped+); chestplate/helmet: +1.5–10 max HP, +4.5–24% KB res; shield: -3–20% physical dmg | — |
| Storm Eye | `kaelos_gems:kaelos/storm_eye_{rare,normal,common}_{common,rare,epic}` | `cataclysm` | 0/0/0 (q 1.75); boss: `cataclysm:entities/scylla` (30%) | melee_weapon/trident: +4.5–30% atk spd, +3–18% crit chance; shield: abyssal_fear 1–2 (3–7s, cd 10–7s) on block attacker (flawed+); bow: +6–37.5% draw spd; boots: +3–15% move spd | — |
| Naga Scale | `kaelos_gems:kaelos/naga_scale_{rare,normal,common}_{common,rare,epic}` | `twilightforest` | 10/20/36 (q 1.25); boss: `twilightforest:entities/naga` (80%) | boots/chestplate/helmet/leggings: +1–5 armor, +0.5–2.5 toughness; shield: -3–20% physical dmg | dim: `twilightforest:twilight_forest` |
| Phylactery Shard | `kaelos_gems:kaelos/phylactery_shard_{rare,normal,common}_{common,rare,epic}` | `twilightforest` | 10/20/36 (q 1.25); boss: `twilightforest:entities/lich` (60%) | melee_weapon/trident: wither 1–3 (3–10s, cd 6–4s) on attack target (chipped+); boots/chestplate/helmet/leggings: -3–20% magic dmg; bow: weakness 1–3 (3–10s, cd 6–4s) on arrow target (chipped+) | dim: `twilightforest:twilight_forest` |
| Minotaur Horn | `kaelos_gems:kaelos/minotaur_horn_{rare,normal,common}_{common,rare,epic}` | `twilightforest` | 10/20/36 (q 1.25); boss: `twilightforest:entities/minoshroom` (60%) | melee_weapon: +1.2–7.5 atk dmg, +0.15–1.2 atk KB; breaker: +7.5–45% mining spd; boots/leggings: +4.5–24% KB res | dim: `twilightforest:twilight_forest` |
| Hydra Fang | `kaelos_gems:kaelos/hydra_fang_{rare,normal,common}_{common,rare,epic}` | `twilightforest` | 10/20/36 (q 1.25); boss: `twilightforest:entities/hydra` (40%) | melee_weapon/trident: +0.6–4.8 fire dmg, +1.5–7.5% lifesteal; chestplate/helmet: +4.5–30% heal recv; shield: -5–32% fire dmg | dim: `twilightforest:twilight_forest` |
| Wrought Rivet | `kaelos_gems:kaelos/wrought_rivet_{rare,normal,common}_{common,rare,epic}` | `mowziesmobs` | 0/0/0 (q 1.75); boss: `mowziesmobs:entities/ferrous_wroughtnaut` (70%) | melee_weapon: +1.2–7.5 atk dmg, +3–24% armor shred; chestplate/helmet: +1–5 armor, +4.5–24% KB res; shield: -3–20% physical dmg | — |
| Sky Naga Venom | `kaelos_gems:kaelos/sky_naga_venom_{rare,normal,common}_{common,rare,epic}` | `mowziesmobs` | 0/0/0 (q 1.75); boss: `mowziesmobs:entities/naga` (5%) | melee_weapon/trident: poison 1–3 (3–10s, cd 6–4s) on attack target (chipped+); bow: poison 1–3 (3–10s, cd 6–4s) on arrow target (chipped+); boots: -5–32% fall dmg | — |
| Sun Mask Shard | `kaelos_gems:kaelos/sun_mask_shard_{rare,normal,common}_{common,rare,epic}` | `mowziesmobs` | 0/0/0 (q 1.75); boss: `mowziesmobs:entities/umvuthi` (50%) | melee_weapon/trident: +0.9–6.9 fire dmg; shield: sunblock 1–2 (3–7s, cd 10–7s) on block self (flawed+); chestplate/helmet: +4.5–30% heal recv | — |
| Sculptor's Chisel | `kaelos_gems:kaelos/sculptor_chisel_{rare,normal,common}_{common,rare,epic}` | `mowziesmobs` | 0/0/0 (q 1.75); boss: `mowziesmobs:entities/sculptor` (40%) | breaker: +7.5–45% mining spd; melee_weapon: +0.15–1.2 atk KB; boots/leggings: +0.5–2.5 toughness | — |
| Fire Dragonstone | `kaelos_gems:kaelos/fire_dragonstone_{rare,normal,common}_{common,rare,epic}` | `iceandfire` | 0/0/0 (q 1.75); boss: `iceandfire:entities/dragon/fire_dragon_male` (25%), `iceandfire:entities/dragon/fire_dragon_female` (25%) | melee_weapon/trident: +1.2–7.5 fire dmg; boots/chestplate/helmet/leggings: -5–28% fire dmg; shield: -5–32% fire dmg | — |
| Lightning Dragonstone | `kaelos_gems:kaelos/lightning_dragonstone_{rare,normal,common}_{common,rare,epic}` | `iceandfire` | 0/0/0 (q 1.75); boss: `iceandfire:entities/dragon/lightning_dragon_male` (25%), `iceandfire:entities/dragon/lightning_dragon_female` (25%) | melee_weapon/trident: +4.5–30% atk spd, +3–18% crit chance; bow: +6–37.5% draw spd; boots: +3–15% move spd | — |
| Gorgon Eye | `kaelos_gems:kaelos/gorgon_eye_{rare,normal,common}_{common,rare,epic}` | `iceandfire` | 0/0/0 (q 1.75); boss: `iceandfire:entities/gorgon` (60%) | bow: slowness 1–3 (3–10s, cd 6–4s) on arrow target (chipped+); melee_weapon: slowness 1–3 (3–10s, cd 6–4s) on attack target (chipped+); helmet: -4–25% magic dmg | — |
| Luxtructosaurus Scale | `kaelos_gems:kaelos/luxtructosaurus_scale_{rare,normal,common}_{common,rare,epic}` | `alexscaves` | 0/0/0 (q 1.75); boss: `alexscaves:entities/luxtructosaurus` (35%) | melee_weapon/trident: +0.9–6.9 fire dmg, +1.2–8.1 armor pierce; boots/chestplate/helmet/leggings: -4–25% fire dmg | **not loaded** (`alexscaves` absent) |
| Hullbreaker's Lure | `kaelos_gems:kaelos/hullbreaker_lure_{rare,normal,common}_{common,rare,epic}` | `alexscaves` | 0/0/0 (q 1.75); boss: `alexscaves:entities/hullbreaker` (35%) | bow: bubbled 1–2 (3–7s, cd 10–7s) on arrow target (flawed+); helmet: +15–75% swim spd; boots/chestplate/leggings: -3–20% magic dmg | **not loaded** (`alexscaves` absent) |
| Forsaken Fang | `kaelos_gems:kaelos/forsaken_fang_{rare,normal,common}_{common,rare,epic}` | `alexscaves` | 0/0/0 (q 1.75); boss: `alexscaves:entities/forsaken` (25%) | melee_weapon/trident: +1.5–7.5% lifesteal, +3–18% crit chance; boots: +3–15% move spd | **not loaded** (`alexscaves` absent) |

## Abilities and progression

### Gem resonance

`GemFamilies` tallies valid, non-inert Kaelo gems socketed across armor slots, main hand, offhand, and Curios slots (when `curios` is loaded) every 20 ticks. At `resonance_first` (default 3) and `resonance_second` (default 5, clamped `>= resonance_first`), it applies a transient attribute modifier (`kaelos_gems:resonance/<gem>`). Disabling `resonance = false` removes the modifiers and tooltip lines without losing gems.

| Gem | ID (9 variants) | Attribute | Operation | 3 worn | 5 worn |
| --- | --- | --- | --- | --- | --- |
| Emberheart | `kaelos_gems:kaelos/emberheart_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:fire_damage` | `ADD_VALUE` | +4 | +9 |
| Rimeheart | `kaelos_gems:kaelos/rimeheart_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:cold_damage` | `ADD_VALUE` | +4 | +9 |
| Bloodstone | `kaelos_gems:kaelos/bloodstone_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:life_steal` | `ADD_VALUE` | +3% | +7% |
| Executioner's Eye | `kaelos_gems:kaelos/executioner_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:armor_pierce` | `ADD_VALUE` | +4 | +9 |
| Tempest Shard | `kaelos_gems:kaelos/tempest_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:crit_chance` | `ADD_VALUE` | +3% | +6% |
| Aegis Stone | `kaelos_gems:kaelos/aegis_{rare,normal,common}_{common,rare,epic}` | `minecraft:generic.armor` | `ADD_VALUE` | +2 | +5 |
| Wardstone | `kaelos_gems:kaelos/wardstone_{rare,normal,common}_{common,rare,epic}` | `minecraft:generic.knockback_resistance` | `ADD_VALUE` | +5% | +10% |
| Lifewell | `kaelos_gems:kaelos/lifewell_{rare,normal,common}_{common,rare,epic}` | `minecraft:generic.max_health` | `ADD_VALUE` | +3 | +7 |
| Swiftstep | `kaelos_gems:kaelos/swiftstep_{rare,normal,common}_{common,rare,epic}` | `minecraft:generic.movement_speed` | `ADD_MULTIPLIED_BASE` | +2% | +5% |
| Ghoststone | `kaelos_gems:kaelos/ghoststone_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:dodge_chance` | `ADD_VALUE` | +2% | +4% |
| Prospector's Eye | `kaelos_gems:kaelos/prospector_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:mining_speed` | `ADD_MULTIPLIED_BASE` | +10% | +25% |
| Longsight | `kaelos_gems:kaelos/longsight_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:arrow_damage` | `ADD_MULTIPLIED_BASE` | +5% | +12% |
| Alchemist's Vein | `kaelos_gems:kaelos/alchemists_vein_{rare,normal,common}_{common,rare,epic}` | `minecraft:generic.luck` | `ADD_VALUE` | +1 | +2 |
| Leechstone | `kaelos_gems:kaelos/leechstone_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:overheal` | `ADD_VALUE` | +5% | +12% |
| Nullstone | `kaelos_gems:kaelos/nullstone_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:ghost_health` | `ADD_VALUE` | +3 | +7 |
| Everstone | `kaelos_gems:kaelos/everstone_{rare,normal,common}_{common,rare,epic}` | `minecraft:generic.attack_damage` | `ADD_VALUE` | +2 | +5 |
| Bloodfletch | `kaelos_gems:kaelos/bloodfletch_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:healing_received` | `ADD_MULTIPLIED_BASE` | +5% | +12% |
| Hunter's Mark | `kaelos_gems:kaelos/huntmark_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:prot_pierce` | `ADD_VALUE` | +10% | +25% |
| Gale Needle | `kaelos_gems:kaelos/gale_needle_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:arrow_velocity` | `ADD_MULTIPLIED_BASE` | +5% | +12% |
| Manaheart | `kaelos_gems:kaelos/manaheart_{rare,normal,common}_{common,rare,epic}` | `irons_spellbooks:max_mana` | `ADD_VALUE` | +50 | +120 |
| Archon's Focus | `kaelos_gems:kaelos/archon_focus_{rare,normal,common}_{common,rare,epic}` | `irons_spellbooks:spell_power` | `ADD_MULTIPLIED_BASE` | +3% | +7% |
| Runeward | `kaelos_gems:kaelos/runeward_{rare,normal,common}_{common,rare,epic}` | `irons_spellbooks:spell_resist` | `ADD_MULTIPLIED_BASE` | +3% | +7% |
| Pyre Sigil | `kaelos_gems:kaelos/pyre_sigil_{rare,normal,common}_{common,rare,epic}` | `irons_spellbooks:fire_spell_power` | `ADD_MULTIPLIED_BASE` | +3% | +7% |
| Rime Sigil | `kaelos_gems:kaelos/rime_sigil_{rare,normal,common}_{common,rare,epic}` | `irons_spellbooks:ice_spell_power` | `ADD_MULTIPLIED_BASE` | +3% | +7% |
| Grave Sigil | `kaelos_gems:kaelos/grave_sigil_{rare,normal,common}_{common,rare,epic}` | `irons_spellbooks:blood_spell_power` | `ADD_MULTIPLIED_BASE` | +3% | +7% |
| Dawn Sigil | `kaelos_gems:kaelos/dawn_sigil_{rare,normal,common}_{common,rare,epic}` | `irons_spellbooks:holy_spell_power` | `ADD_MULTIPLIED_BASE` | +3% | +7% |
| Source Heart | `kaelos_gems:kaelos/source_heart_{rare,normal,common}_{common,rare,epic}` | `ars_nouveau:ars_nouveau.perk.max_mana` | `ADD_VALUE` | +25 | +60 |
| Glyph of Power | `kaelos_gems:kaelos/glyph_of_power_{rare,normal,common}_{common,rare,epic}` | `ars_nouveau:ars_nouveau.perk.spell_damage` | `ADD_VALUE` | +0.75 | +1.75 |
| Ward Seal | `kaelos_gems:kaelos/ward_seal_{rare,normal,common}_{common,rare,epic}` | `ars_nouveau:ars_nouveau.perk.warding` | `ADD_VALUE` | +1 | +2.5 |
| Chimera Fang | `kaelos_gems:kaelos/chimera_fang_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:crit_damage` | `ADD_MULTIPLIED_BASE` | +5% | +12% |
| Ignis Ember | `kaelos_gems:kaelos/ignis_ember_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:fire_damage` | `ADD_VALUE` | +3 | +7 |
| Abyssal Pearl | `kaelos_gems:kaelos/abyssal_pearl_{rare,normal,common}_{common,rare,epic}` | `neoforge:swim_speed` | `ADD_MULTIPLIED_BASE` | +15% | +35% |
| Remnant's Hourglass | `kaelos_gems:kaelos/remnant_hourglass_{rare,normal,common}_{common,rare,epic}` | `minecraft:generic.knockback_resistance` | `ADD_VALUE` | +5% | +10% |
| Storm Eye | `kaelos_gems:kaelos/storm_eye_{rare,normal,common}_{common,rare,epic}` | `minecraft:generic.attack_speed` | `ADD_MULTIPLIED_BASE` | +3% | +7% |
| Naga Scale | `kaelos_gems:kaelos/naga_scale_{rare,normal,common}_{common,rare,epic}` | `minecraft:generic.armor_toughness` | `ADD_VALUE` | +1.5 | +3.5 |
| Phylactery Shard | `kaelos_gems:kaelos/phylactery_shard_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:ghost_health` | `ADD_VALUE` | +3 | +7 |
| Minotaur Horn | `kaelos_gems:kaelos/minotaur_horn_{rare,normal,common}_{common,rare,epic}` | `minecraft:generic.attack_knockback` | `ADD_VALUE` | +0.3 | +0.7 |
| Hydra Fang | `kaelos_gems:kaelos/hydra_fang_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:life_steal` | `ADD_VALUE` | +2% | +5% |
| Wrought Rivet | `kaelos_gems:kaelos/wrought_rivet_{rare,normal,common}_{common,rare,epic}` | `minecraft:generic.armor` | `ADD_VALUE` | +1.5 | +3.5 |
| Sky Naga Venom | `kaelos_gems:kaelos/sky_naga_venom_{rare,normal,common}_{common,rare,epic}` | `minecraft:generic.movement_speed` | `ADD_MULTIPLIED_BASE` | +3% | +7% |
| Sun Mask Shard | `kaelos_gems:kaelos/sun_mask_shard_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:healing_received` | `ADD_MULTIPLIED_BASE` | +5% | +12% |
| Sculptor's Chisel | `kaelos_gems:kaelos/sculptor_chisel_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:mining_speed` | `ADD_MULTIPLIED_BASE` | +10% | +25% |
| Fire Dragonstone | `kaelos_gems:kaelos/fire_dragonstone_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:fire_damage` | `ADD_VALUE` | +3 | +7 |
| Lightning Dragonstone | `kaelos_gems:kaelos/lightning_dragonstone_{rare,normal,common}_{common,rare,epic}` | `minecraft:generic.attack_speed` | `ADD_MULTIPLIED_BASE` | +3% | +7% |
| Gorgon Eye | `kaelos_gems:kaelos/gorgon_eye_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:crit_damage` | `ADD_MULTIPLIED_BASE` | +5% | +12% |
| Luxtructosaurus Scale (not loaded) | `kaelos_gems:kaelos/luxtructosaurus_scale_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:fire_damage` | `ADD_VALUE` | +3 | +7 |
| Hullbreaker's Lure (not loaded) | `kaelos_gems:kaelos/hullbreaker_lure_{rare,normal,common}_{common,rare,epic}` | `neoforge:swim_speed` | `ADD_MULTIPLIED_BASE` | +15% | +35% |
| Forsaken Fang (not loaded) | `kaelos_gems:kaelos/forsaken_fang_{rare,normal,common}_{common,rare,epic}` | `apothic_attributes:life_steal` | `ADD_VALUE` | +2% | +5% |

### Runewords

Socketing the listed gems into one matching item in any order activates a named runeword (`Runewords` refreshes active armor/magic runewords every 20 ticks; melee, ranged, shield, and pickaxe runewords are checked directly on use/event). Completing a runeword triggers `GemFx.Kind.SPELLED` and an amethyst chime. `RunewordTooltip` shows active words, up to 2 partial hints, and which words a loose gem belongs to.

| Runeword | ID | Slot kind | Required gems (any order) | Codex floor (not enforced) | Req. mod | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| Storm | `storm` | melee (sword or axe) | emberheart, rimeheart, tempest | common (cracked) | — | On crit (vanilla or Apothic crit via `ApothicCritMixin`), `storm_chance` (default 40%) to chain lightning to up to 2 nearby hostile/targeting mobs within 4 blocks for `storm_share` (default 30%) of blow + `fire_damage` + `cold_damage` as indirect magic damage (2nd hop delayed 2 ticks). |
| Headsman | `headsman` | melee (sword or axe) | executioner ×2, bloodstone | common (cracked) | — | +25% melee damage against targets below 30% max health. |
| Eternal Warden | `warden` | chestplate | aegis, wardstone, lifewell | common (cracked) | — | When a hit leaves player alive below 40% max health, grants transient `+8` `max_absorption` cap and sets absorption to at least 8 (60 s / 1200-tick cooldown). |
| Wraith | `wraith` | boots | ghoststone, swiftstep | common (cracked) | — | When incoming damage from an entity source is cancelled (e.g. dodged), grants +30% `ADD_MULTIPLIED_TOTAL` movement speed for 3 s (60 ticks). |
| Stalker | `stalker` | ranged (bow or crossbow) | longsight, huntmark, gale_needle | rare (flawed) | — | Fully drawn (`isCritArrow()`) arrows spawned by the player gain pierce level ≥ 1 (requires AT on `AbstractArrow#setPierceLevel`). |
| Blood Oath | `blood_oath` | ranged (bow or crossbow) | bloodfletch ×2 | common (cracked) | — | Tags fired arrows with `kaelos_gems_blood_oath`; heals the player for 10% of arrow hit damage. |
| Reflector | `reflector` | shield | leechstone, aegis | uncommon (chipped) | — | Blocked hits return 20% of blocked damage to the attacker as thorns damage. |
| Depths | `depths` | pickaxe | prospector ×2, alchemists_vein | rare (flawed) | — | +1 Fortune via `GetEnchantmentLevelEvent` (can exceed vanilla cap). |
| Eternity | `eternity` | helmet | everstone ×3 | rare (flawed) | — | +5% `ADD_MULTIPLIED_TOTAL` to `max_health`, `armor`, `armor_toughness`, `attack_damage`, `attack_speed`, `movement_speed`. |
| Null | `null` | helmet | nullstone, runeward | rare (flawed) | `irons_spellbooks` | +15% `ADD_VALUE` `irons_spellbooks:spell_resist`; removes one harmful mob effect every 30 s (600 ticks). |
| Eternal Flame | `eternal_flame` | magic (spellbook or staff) | manaheart, pyre_sigil, archon_focus | common (cracked) | `irons_spellbooks` | +15% `ADD_VALUE` `irons_spellbooks:fire_spell_power`, +10% `ADD_VALUE` `irons_spellbooks:cooldown_reduction`. |
| Winter Oath | `winter_oath` | magic (spellbook or staff) | rime_sigil, runeward, manaheart | common (cracked) | `irons_spellbooks` | +10% `ADD_VALUE` `irons_spellbooks:cooldown_reduction`; `irons_spellbooks:ice_magic` hits inflict Slowness II for 2 s (40 ticks). |

### Boss loot modifiers (21)

All 21 entries in `data/neoforge/loot_modifiers/global_loot_modifiers.json` use serializer `kaelos_gems:boss_gem` (`BossGemModifier`), rolling `chance` against `neoforge:loot_table_id` and spawning the loaded variant at `Purity.random(GenContext.forLoot(context), allowed)` with `floor = Purity.max(min_purity, gem.getMinPurity())`.

| Modifier ID | Boss loot table | Gem | Chance | Min purity | Active in pack? |
| --- | --- | --- | --- | --- | --- |
| `kaelos_gems:boss/abyssal_pearl_0` | `cataclysm:entities/the_leviathan` | `abyssal_pearl` | 30% | `flawed` | yes |
| `kaelos_gems:boss/chimera_fang_0` | `ars_nouveau:entities/wilden_boss` | `chimera_fang` | 50% | `flawed` | check runtime (`loot_tables/` stub) |
| `kaelos_gems:boss/fire_dragonstone_0` | `iceandfire:entities/dragon/fire_dragon_male` | `fire_dragonstone` | 25% | `flawed` | yes |
| `kaelos_gems:boss/fire_dragonstone_1` | `iceandfire:entities/dragon/fire_dragon_female` | `fire_dragonstone` | 25% | `flawed` | yes |
| `kaelos_gems:boss/forsaken_fang_0` | `alexscaves:entities/forsaken` | `forsaken_fang` | 25% | `flawed` | no (`alexscaves` absent) |
| `kaelos_gems:boss/gorgon_eye_0` | `iceandfire:entities/gorgon` | `gorgon_eye` | 60% | `flawed` | yes |
| `kaelos_gems:boss/hullbreaker_lure_0` | `alexscaves:entities/hullbreaker` | `hullbreaker_lure` | 35% | `flawed` | no (`alexscaves` absent) |
| `kaelos_gems:boss/hydra_fang_0` | `twilightforest:entities/hydra` | `hydra_fang` | 40% | `flawed` | yes |
| `kaelos_gems:boss/ignis_ember_0` | `cataclysm:entities/ignis` | `ignis_ember` | 35% | `flawed` | yes |
| `kaelos_gems:boss/lightning_dragonstone_0` | `iceandfire:entities/dragon/lightning_dragon_male` | `lightning_dragonstone` | 25% | `flawed` | yes |
| `kaelos_gems:boss/lightning_dragonstone_1` | `iceandfire:entities/dragon/lightning_dragon_female` | `lightning_dragonstone` | 25% | `flawed` | yes |
| `kaelos_gems:boss/luxtructosaurus_scale_0` | `alexscaves:entities/luxtructosaurus` | `luxtructosaurus_scale` | 35% | `flawed` | no (`alexscaves` absent) |
| `kaelos_gems:boss/minotaur_horn_0` | `twilightforest:entities/minoshroom` | `minotaur_horn` | 60% | `flawed` | yes |
| `kaelos_gems:boss/naga_scale_0` | `twilightforest:entities/naga` | `naga_scale` | 80% | `flawed` | yes |
| `kaelos_gems:boss/phylactery_shard_0` | `twilightforest:entities/lich` | `phylactery_shard` | 60% | `flawed` | yes |
| `kaelos_gems:boss/remnant_hourglass_0` | `cataclysm:entities/ancient_remnant` | `remnant_hourglass` | 40% | `flawed` | yes |
| `kaelos_gems:boss/sculptor_chisel_0` | `mowziesmobs:entities/sculptor` | `sculptor_chisel` | 40% | `flawed` | yes |
| `kaelos_gems:boss/sky_naga_venom_0` | `mowziesmobs:entities/naga` | `sky_naga_venom` | 5% | `flawed` | yes |
| `kaelos_gems:boss/storm_eye_0` | `cataclysm:entities/scylla` | `storm_eye` | 30% | `flawed` | yes |
| `kaelos_gems:boss/sun_mask_shard_0` | `mowziesmobs:entities/umvuthi` | `sun_mask_shard` | 50% | `flawed` | yes |
| `kaelos_gems:boss/wrought_rivet_0` | `mowziesmobs:entities/ferrous_wroughtnaut` | `wrought_rivet` | 70% | `flawed` | yes |

### Gem Codex

`GemCodexScreen` (`Alt+G`, keybind `key.kaelos_gems.codex`) lists loaded gems with `All` / `Core` / `Arcane` / `Trophy` filters, slot compatibility, boss drop info, resonance thresholds, and runeword membership, plus a `Runewords` tab showing active/in-progress words. When `codex_button = true` in `kaelos_gems-client.toml`, `CodexButton` adds a 20×18 button on `InventoryScreen` at `(+128, +61)` beside the recipe book.

## In this pack

- **No pack overrides**: `rg` found no references to `kaelos_gems` under `pack/kubejs`, `pack/global_packs`, or `pack/config`.
- **Runtime configs** (both `.cache/mod-reference/server-config/kaelos_gems.toml` and Prism `kaelos_gems.toml`, identical defaults; `.bak` files are pre-`storm_chance`/`storm_share` backups):
  - `frequency = "NORMAL"`, `minimum_rarity = "COMMON"` (so all loaded gems start at `cracked` purity with middle weights).
  - `spellbooks = true`, `resonance = true`, `resonance_first = 3`, `resonance_second = 5`, `runewords = true`, `storm_chance = 0.4`, `storm_share = 0.3`.
  - Every gem toggle under `[gems]`, `[arcane]`, and `[modded]` is `true`.
- **Client config** (Prism `kaelos_gems-client.toml`): `codex_button = true`, `runeword_effects = true`.
- **Active families**: 45 of 48 gem families (45 active variants under `NORMAL`/`COMMON`; 405 of 432 gem JSONs pass mod-load conditions).

### Problems found

- **3 Alex's Caves trophy gems never load (`alexscaves` absent)**: `forsaken_fang`, `hullbreaker_lure`, and `luxtructosaurus_scale` (27 JSONs) require `neoforge:mod_loaded: "alexscaves"`, and their 3 `kaelos_gems:boss_gem` loot modifiers (`alexscaves:entities/{forsaken,hullbreaker,luxtructosaurus}`) never match. Expected optional-mod gating; the Gem Codex displays `3 more need other mods`.
- **Runeword purity floors are not enforced**: `RunewordTable.Word.floor` labels `reflector` as `uncommon` (`chipped`+) and `stalker`, `depths`, `eternity`, and `null` as `rare` (`flawed`+), and `GemCodexScreen` renders those requirements, but `Runewords.word(ItemStack)` checks only gem names and item kind — `cracked` gems still trigger them.
- **`spellbooks = false` is bypassed when `irons_apothic` is installed**: `GemConfig.spellbooks()` is checked only inside `SpellbookCategory.SPELLBOOK`'s predicate, which is turned off (`OURS = false`) when `irons_apothic` is loaded; `GemMixin` redirects `irons_apothic:spellbook` straight to `kaelos_gems:spellbook` without checking `GemConfig.spellbooks()`.
- **`ars_nouveau:entities/wilden_boss` loot table path quirk**: `ars_nouveau` ships `data/ars_nouveau/loot_tables/entities/wilden_boss.json` (an empty stub under legacy plural `loot_tables/`) instead of under `loot_table/`. `WildenChimera` uses entity ID `ars_nouveau:wilden_boss`, so the modifier still matches if Forge/NeoForge fires the entity's default loot table ID; either way, `chimera_fang` has weight `10` (at `NORMAL`) and drops from regular Apotheosis loot. Needs runtime confirmation.
- **Unused placeholder structure**: `data/kaelos_gems/structure/empty.nbt` is present in the jar with no references in code or data.

## Technical behaviour

- **Conditions & serializers**: `kaelos_gems:variant` (`GemVariantCondition`) filters gem JSONs by enabled toggle, `frequency`, and `minimum_rarity`. `kaelos_gems:boss_gem` (`BossGemModifier`) registers the boss drop global loot modifier.
- **Spellbook/staff category routing**: Without `irons_apothic` (and with `curios`), `SpellbookCategory` registers `EntityEquipmentSlot` `kaelos_gems:spellbook` (`CurioEquipmentSlot("spellbook")`), `EntitySlotGroup` `kaelos_gems:spellbook`, and `LootCategory` `kaelos_gems:spellbook` (priority 500, matching `#curios:spellbook`). With `irons_apothic` loaded (this pack), `OURS = false`, and `GemMixin` routes `irons_apothic:spellbook` → `kaelos_gems:spellbook` and `irons_apothic:staff` → `apotheosis:melee_weapon` for gems in the `kaelos_gems` namespace only.
- **Mixins**:
  - `kaelos_gems.mixins.json` (required): `GemMixin` (redirects `Gem#getBonus` and `Gem#isValidIn` for `irons_apothic` categories), `ApothicCritMixin` (`@Pseudo`, injects into `dev.shadowsoffire.apothic_attributes.impl.AttributeEvents.apothCriticalStrike` at `PacketDistributor.sendToPlayersTrackingChunk` to call `RunewordAbilities.attributeCrit`).
  - `kaelos_gems.soft.mixins.json` (optional, `defaultRequire = 0`): `SocketedGemsMixin` (drops duplicate `unique` Kaelo gems from `streamValidGems`, `onHurt`, and `onShieldBlock`). `UniqueGems.report()` tests a double-`emberheart` diamond sword on server start and logs a warning if the mixin did not apply.
- **Access transformer**: `META-INF/accesstransformer.cfg` widens `net.minecraft.world.entity.projectile.AbstractArrow#setPierceLevel(B)V` to `public` for `stalker`.
- **Networking & particles**: Registers optional play-to-client payload `kaelos_gems:fx` (protocol `"1"`) with 11 `GemFx.Kind` values (`STORM_IMPACT`, `STORM_LINK`, `SPELLED`, `CLEANSE`, `GUARD`, `WRAITH`, `EXECUTE`, `CHILL`, `LEECH`, `PIERCE`, `REFLECT`), plus particle types `kaelos_gems:spark_{fire,ice,storm,blood,gold,holy}`, `kaelos_gems:storm_bolt`, and `kaelos_gems:storm_native`.
- **Special `storm` state**: `ApothicCritMixin` records a single global static `(critTarget, critAt)` pair, checked alongside `CriticalHitEvent` on the same game tick; `STORMED` rate-limits Storm to once per player per tick.

## Integrations

- [Apotheosis](apotheosis.md) (required `[8.0,)`): provides gem registry, cutting table, sockets, `apotheosis:{attribute,multi_attribute,damage_reduction,mob_effect,drop_transform,bloody_arrow,leech_block,all_stats,enchantment}` bonus types, and purities.
- [Apothic Attributes](apothic-attributes.md): supplies combat/utility attributes and `AttributeEvents.apothCriticalStrike` hooked by `ApothicCritMixin`.
- [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) (optional): unlocks the 7 arcane gems, `null`, `eternal_flame`, `winter_oath`, `#irons_spellbooks:staff`, `#curios:spellbook`, and `irons_spellbooks:ice_magic` damage type check.
- [Curios](curios.md) (optional `[9.0,)`): enables resonance and active magic-runeword scanning across equipped Curios slots (`CurioGems.forEach`) and provides `#curios:spellbook`.
- `irons_apothic` (Apotheosis x Iron's Spellbooks Compat, optional, installed): owns spellbook/staff loot categories; `GemMixin` redirects them for Kaelo gems.
- [Ars Nouveau](ars-nouveau.md): unlocks `source_heart`, `glyph_of_power`, `ward_seal`, `chimera_fang` (`ars_nouveau:{hex,snared}`, `ars_nouveau:entities/wilden_boss`).
- [L_Ender's Cataclysm](lendercataclysm.md): unlocks `ignis_ember`, `abyssal_pearl`, `remnant_hourglass`, `storm_eye` (`cataclysm:{wetness,bone_fracture,abyssal_fear}`, 4 boss loot tables).
- [The Twilight Forest](the-twilight-forest.md): unlocks `naga_scale`, `phylactery_shard`, `minotaur_horn`, `hydra_fang` (dimension-locked to `twilightforest:twilight_forest`, 4 boss loot tables).
- [Mowzie's Mobs](mowzies-mobs.md): unlocks `wrought_rivet`, `sky_naga_venom`, `sun_mask_shard`, `sculptor_chisel` (`mowziesmobs:sunblock`, 4 boss loot tables).
- [Ice and Fire CE](iceandfire-ce.md): unlocks `fire_dragonstone`, `lightning_dragonstone`, `gorgon_eye` (5 boss loot tables: male/female fire & lightning dragons, gorgon).
- `alexscaves` (not installed): gates `luxtructosaurus_scale`, `hullbreaker_lure`, `forsaken_fang` (inactive in this pack).

## Needs a runtime test

- Confirm whether killing `ars_nouveau:wilden_boss` triggers `kaelos_gems:boss/chimera_fang_0` despite Ars Nouveau's empty legacy `loot_tables/entities/wilden_boss.json`.
- Check dedicated-server / client startup logs for `UniqueGems.report()` confirming `SocketedGemsMixin` applied cleanly.
- Verify `storm` triggers on Apothic attribute crits (`ApothicCritMixin`) and renders acceptably with shaders enabled (or with `runeword_effects = false`).
- Confirm Kaelo arcane gems socket properly into `irons_apothic` spellbooks and staves and appear in JEI tooltips.

## Evidence

- `pack/mods/kaelos-gems-apotheosis-addon.pw.toml`: `kaelos_gems-1.21.1-2.0.3.jar`, `sha1:3af2df82e3f1c9a3542727447f7bc63b25b4c7b3`, CurseForge project `1681826` / file `10498099`, `side = "both"`.
- Archive metadata inspected via Python `zipfile`: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `kaelos_gems.mixins.json`, `kaelos_gems.soft.mixins.json`, `pack.mcmeta`.
- Data & lang inspected: all 432 JSONs under `data/kaelos_gems/gems/kaelos/`, `data/neoforge/loot_modifiers/global_loot_modifiers.json`, all 21 JSONs under `data/kaelos_gems/loot_modifiers/boss/`, `data/kaelos_gems/structure/empty.nbt`, and `.cache/mod-reference/kit/lang/kaelos-gems-apotheosis-addon.json` (558 keys).
- Decompiled source read under `.cache/mod-reference/src/kaelos-gems-apotheosis-addon/main/com/kaelo/gems/`: `KaelosGems.java`, `BossGemModifier.java`, `GemVariantCondition.java`, `GemConfig.java`, `GemFamilies.java`, `FamilyTable.java`, `TrophyTable.java`, `UniqueGems.java`, `RunewordTable.java`, `Runewords.java`, `RunewordAbilities.java`, `SpellbookCategory.java`, `SpellbookSlot.java`, `IronsApothicCompat.java`, `CurioGems.java`, `GemFx.java`, `GemSparks.java`, `mixin/{GemMixin,ApothicCritMixin,SocketedGemsMixin}.java`, `client/{GemTooltip,RunewordTooltip,CodexButton,GemCodexScreen}.java`.
- Runtime configs inspected: `.cache/mod-reference/server-config/kaelos_gems.toml` (and `.bak` diff), Prism `kaelos_gems.toml`, and Prism `kaelos_gems-client.toml`.
- Cross-mod jars verified: `lendercataclysm.pw.toml` (`f0310277167c82fd16a5c2bab220b5c5c262f133`), `ars-nouveau.pw.toml` (`34172009aa3bdef9449e863c4223fdbe947a891d`), `iceandfire-ce.pw.toml` (`1f534ee99ddbad4e82fa44dadac25e1e726e0cc3`), `mowzies-mobs.pw.toml` (`d64475cd77444b056ece6472c79d40293dc63c6c`), `irons-spells-n-spellbooks.pw.toml`, `apotheosis-x-irons-spellbooks-compat.pw.toml` (`83e33ba5b4af5c475fde71d1a701c626f70e765b`), and Prism `twilightforest-1.21.1-4.8.3345-universal.jar`.
- Generated by `.cache/mod-reference/kit/gen_kaelos-gems-apotheosis-addon_page.py`.
