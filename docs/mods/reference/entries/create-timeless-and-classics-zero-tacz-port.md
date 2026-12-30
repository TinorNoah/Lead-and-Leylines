+++
path = "mods/create-timeless-and-classics-zero-tacz-port.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# Timeless and Classics Zero: Creatified

Timeless and Classics Zero: Creatified (`tacz_c`, `tacz_c-1.0.2+neoforge.1.21.1.jar`, `both` sides, `Apache-2.0`, author(s) `Googly12`) adds Create-themed incomplete/component manufacturing items for TaCZ firearms and ammo (`104` TSV rows, `347` jar entries, `107` data, `210` assets).

## In this pack

- **Build:** `tacz_c-1.0.2+neoforge.1.21.1.jar` (`sha1:3468c424e12c4357e1d9b46b2c1e7886fa10c08c`, CurseForge `1542760` / file `8087867`, `side = "both"`, `pack/mods/create-timeless-and-classics-zero-tacz-port.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "tacz_c"`, `version = "1.0.2+neoforge.1.21.1"`, `displayName = "Timeless and Classics Zero: Creatified"`.
- **Declared non-loader dependencies:** `create` (required, `[6,)`), `tacz` (required, `[1,)`).
- **Mixins:** None.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Annealed Brass Cylinder | `tacz_c:annealed_brass_cylinder` | Obtain: recipe blasting×1 [tacz_c:brass_annealing]; Used in: 23: tacz_c:base_12g_cutting, tacz_c:booster_charge_40mm_cutting (+21) |
| Unprepared 40mm Grenade Booster Charge | `tacz_c:booster_charge_40mm` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:booster_charge_40mm_cutting (+1)]; Used in: 1: tacz_c:grenade_booster_charge_40mm |
| Brass Cup | `tacz_c:brass_cup` | Obtain: recipe create:cutting×1 [tacz_c:brass_cup_cutting] |
| Brass Cylinder | `tacz_c:brass_cylinder` | Obtain: recipe create:cutting×1 [tacz_c:brass_cylinder_cutting]; Used in: 1: tacz_c:brass_annealing |
| Small Cartridge Bullet | `tacz_c:bullet` | Obtain: recipe crafting_shaped×1, create:deploying×1 [tacz_c:bullet_deploying (+1)]; Used in: 11: tacz_c:bullet_22wmr_cap, tacz_c:bullet_3006_cap (+9) |
| Small Bullet Core | `tacz_c:bullet_core` | Obtain: recipe create:cutting×1 [tacz_c:bullet_core_cutting]; Used in: 2: tacz_c:bullet_deploying, tacz_c:bullet_recipe |
| Unprepared 12 Gauge Base | `tacz_c:case_12g` | Obtain: recipe create:cutting×1 [tacz_c:base_12g_cutting]; Used in: 1: tacz_c:bullet_12g |
| Unprepared .22 Winchester Magnum Bullet Casing | `tacz_c:case_22wmr` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_22wmr (+1)]; Used in: 1: tacz_c:bullet_22wmr |
| Unprepared .30-06 Springfield Bullet Casing | `tacz_c:case_3006` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_3006 (+1)]; Used in: 1: tacz_c:bullet_3006 |
| Unprepared .308 Winchester Bullet Casing | `tacz_c:case_308` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_308 (+1)]; Used in: 1: tacz_c:bullet_308 |
| Unprepared .338 Lapua Bullet Casing | `tacz_c:case_338` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_338 (+1)]; Used in: 1: tacz_c:bullet_338 |
| Unprepared .357 Magnum Bullet Casing | `tacz_c:case_357mag` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_357mag (+1)]; Used in: 1: tacz_c:bullet_357mag |
| Unprepared 45-70 Bullet Casing | `tacz_c:case_4570` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_4570 (+1)]; Used in: 1: tacz_c:bullet_4570 |
| Unprepared .45 ACP Bullet Casing | `tacz_c:case_45acp` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_45acp (+1)]; Used in: 1: tacz_c:bullet_45acp |
| Unprepared 4.6mm AP Bullet Casing | `tacz_c:case_4630` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_4630 (+1)]; Used in: 1: tacz_c:bullet_4630 |
| Unprepared .500 Magnum Bullet Casing | `tacz_c:case_500mag` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_500mag (+1)]; Used in: 1: tacz_c:bullet_500mag |
| Unprepared .50 AE Bullet Casing | `tacz_c:case_50ae` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_50ae (+1)]; Used in: 1: tacz_c:bullet_50ae |
| Unprepared .50 BMG Bullet Casing | `tacz_c:case_50bmg` | Obtain: recipe create:sequenced_assembly×2 [tacz_c:bullet_50bmg (+1)]; Used in: 1: tacz_c:bullet_50bmg |
| Unprepared 5.45x39mm Bullet Casing | `tacz_c:case_54539` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_54539 (+1)]; Used in: 1: tacz_c:bullet_54539 |
| Unprepared 5.56x45mm Bullet Casing | `tacz_c:case_55645` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_55645 (+1)]; Used in: 1: tacz_c:bullet_55645 |
| Unprepared 5.7x28mm AP Bullet Casing | `tacz_c:case_5728` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_5728 (+1)]; Used in: 1: tacz_c:bullet_5728 |
| Unprepared 5.8mm DBP87 Bullet Casing | `tacz_c:case_5842` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_5842 (+1)]; Used in: 1: tacz_c:bullet_5842 |
| Unprepared 6.8x51mm Fury Bullet Casing | `tacz_c:case_6851fury` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_6851fury (+1)]; Used in: 1: tacz_c:bullet_6851fury |
| Unprepared 7.62x25mm Tokarev Bullet Casing | `tacz_c:case_76225` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_76225 (+1)]; Used in: 1: tacz_c:bullet_76225 |
| Unprepared 7.62x39mm Bullet Casing | `tacz_c:case_76239` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_76239 (+1)]; Used in: 1: tacz_c:bullet_76239 |
| Unprepared 7.62x54mm Bullet Casing | `tacz_c:case_76254` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_76254 (+1)]; Used in: 1: tacz_c:bullet_76254 |
| Unprepared 8mm Mauser Bullet Casing | `tacz_c:case_792x57` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_792x57 (+1)]; Used in: 1: tacz_c:bullet_792x57 |
| Unprepared 9mm Bullet Casing | `tacz_c:case_9mm` | Obtain: recipe create:cutting×1, create:sequenced_assembly×1 [tacz_c:bullet_9mm (+1)]; Used in: 1: tacz_c:bullet_9mm |
| Prepared 12 Gauge Bullet Casing | `tacz_c:casefull_12g` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_12g]; Used in: 1: tacz_c:bullet_12g_cap |
| Prepared .22 Winchester Magnum Bullet Casing | `tacz_c:casefull_22wmr` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_22wmr]; Used in: 1: tacz_c:bullet_22wmr_cap |
| Prepared .30-06 Springfield Bullet Casing | `tacz_c:casefull_3006` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_3006]; Used in: 1: tacz_c:bullet_3006_cap |
| Prepared .308 Winchester Bullet Casing | `tacz_c:casefull_308` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_308]; Used in: 1: tacz_c:bullet_308_cap |
| Prepared .338 Lapua Bullet Casing | `tacz_c:casefull_338` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_338]; Used in: 1: tacz_c:bullet_338_cap |
| Prepared .357 Magnum Bullet Casing | `tacz_c:casefull_357mag` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_357mag]; Used in: 1: tacz_c:bullet_357mag_cap |
| Prepared 45-70 Bullet Casing | `tacz_c:casefull_4570` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_4570]; Used in: 1: tacz_c:bullet_4570_cap |
| Prepared .45 ACP Bullet Casing | `tacz_c:casefull_45acp` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_45acp]; Used in: 1: tacz_c:bullet_45acp_cap |
| Prepared 4.6mm AP Bullet Casing | `tacz_c:casefull_4630` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_4630]; Used in: 1: tacz_c:bullet_4630_cap |
| Prepared .500 Magnum Bullet Casing | `tacz_c:casefull_500mag` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_500mag]; Used in: 1: tacz_c:bullet_500mag_cap |
| Prepared .50 AE Bullet Casing | `tacz_c:casefull_50ae` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_50ae]; Used in: 1: tacz_c:bullet_50ae_cap |
| Prepared .50 BMG Bullet Casing | `tacz_c:casefull_50bmg` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_50bmg]; Used in: 1: tacz_c:bullet_50bmg_cap |
| Prepared 5.45x39mm Bullet Casing | `tacz_c:casefull_54539` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_54539]; Used in: 1: tacz_c:bullet_54539_cap |
| Prepared 5.56x45mm Bullet Casing | `tacz_c:casefull_55645` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_55645]; Used in: 1: tacz_c:bullet_55645_cap |
| Prepared 5.7x28mm AP Bullet Casing | `tacz_c:casefull_5728` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_5728]; Used in: 1: tacz_c:bullet_5728_cap |
| Prepared 5.8mm DBP87 Bullet Casing | `tacz_c:casefull_5842` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_5842]; Used in: 1: tacz_c:bullet_5842_cap |
| Prepared 6.8x51mm Fury Bullet Casing | `tacz_c:casefull_6851fury` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_6851fury]; Used in: 1: tacz_c:bullet_6851fury_cap |
| Prepared 7.62x25mm Tokarev Bullet Casing | `tacz_c:casefull_76225` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_76225]; Used in: 1: tacz_c:bullet_76225_cap |
| Prepared 7.62x39mm Bullet Casing | `tacz_c:casefull_76239` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_76239]; Used in: 1: tacz_c:bullet_76239_cap |
| Prepared 7.62x54mm Bullet Casing | `tacz_c:casefull_76254` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_76254]; Used in: 1: tacz_c:bullet_76254_cap |
| Prepared 8mm Mauser Bullet Casing | `tacz_c:casefull_792x57` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_792x57]; Used in: 1: tacz_c:bullet_792x57_cap |
| Prepared 9mm Bullet Casing | `tacz_c:casefull_9mm` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_9mm]; Used in: 1: tacz_c:bullet_9mm_cap |
| Copper Cup | `tacz_c:copper_cup` | Obtain: recipe create:cutting×1 [tacz_c:copper_cup_cutting] |
| Empty Cartridge Primer Cups | `tacz_c:empty_primer_cups` | Obtain: recipe create:cutting×1 [tacz_c:primer_cutting]; Used in: 1: tacz_c:primer_recipe |
| 40mm Grenade Explosive Charge | `tacz_c:explosive_charge_40mm` | Obtain: recipe create:mechanical_crafting×1 [tacz_c:grenade_explosive_charge_40mm]; Used in: 1: tacz_c:grenade_booster_charge_40mm |
| 40mm Grenade Fuse | `tacz_c:fuse_40mm` | Obtain: recipe create:mechanical_crafting×1 [tacz_c:grenade_fuse_40mm]; Used in: 1: tacz_c:grenade_40mm_assembly |
| Fuseless 40mm Grenade | `tacz_c:fuseless_40mm` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:grenade_booster_charge_40mm]; Used in: 1: tacz_c:grenade_40mm_assembly |
| Gunpowder Cake | `tacz_c:gunpowder_cake` | Obtain: recipe create:mixing×1 [tacz_c:gunpowder_cake_mix]; Used in: 1: tacz_c:gunpowder_cake_drying |
| Dry Gunpowder Cake | `tacz_c:gunpowder_cake_dry` | Obtain: recipe smoking×1 [tacz_c:gunpowder_cake_drying]; Used in: 2: tacz_c:gunpowder_cylinder_compact, tacz_c:gunpowder_pellet_press |
| Gunpowder Charge | `tacz_c:gunpowder_charge` | Obtain: recipe crafting_shapeless×1, create:pressing×1 [tacz_c:gunpowder_charge_recipe (+1)]; Used in: 6: tacz_c:bullet_338, tacz_c:bullet_50bmg (+4) |
| Gunpowder Cylinder | `tacz_c:gunpowder_cylinder` | Obtain: recipe create:compacting×1 [tacz_c:gunpowder_cylinder_compact]; Used in: 3: tacz_c:grenade_explosive_charge_40mm, tacz_c:rpg_booster_charge_recipe (+1) |
| Gunpowder Grains | `tacz_c:gunpowder_grains` | Obtain: recipe crafting_shapeless×1 [tacz_c:gunpowder_grains_recipe]; Used in: 14: tacz_c:bullet_22wmr, tacz_c:bullet_357mag (+12) |
| Gunpowder Pellets | `tacz_c:gunpowder_pellets` | Obtain: recipe crafting_shapeless×2 [tacz_c:gunpowder_pellets_recipe (+1)]; Used in: 16: tacz_c:bullet_12g, tacz_c:bullet_3006 (+14) |
| Large Cartridge Bullet | `tacz_c:large_bullet` | Obtain: recipe crafting_shaped×1, create:sequenced_assembly×1 [tacz_c:large_bullet_deploying (+1)]; Used in: 13: tacz_c:bullet_3006_cap, tacz_c:bullet_308_cap (+11) |
| Large Bullet Core | `tacz_c:large_bullet_core` | Obtain: recipe create:cutting×1 [tacz_c:large_bullet_core_cutting]; Used in: 2: tacz_c:large_bullet_deploying, tacz_c:large_bullet_recipe |
| Metal Pellets | `tacz_c:pellets` | Obtain: recipe create:mechanical_crafting×1 [tacz_c:pellets_recipe_mechanical]; Used in: 1: tacz_c:bullet_12g |
| Cartridge Primer | `tacz_c:primer` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:primer_recipe]; Used in: 25: tacz_c:bullet_12g, tacz_c:bullet_22wmr (+23) |
| Cartridge Primer Anvils | `tacz_c:primer_anvils` | Obtain: recipe create:cutting×1 [tacz_c:primer_anvil_cutting]; Used in: 1: tacz_c:primer_recipe |
| Primer Mix | `tacz_c:primer_mix` | Obtain: recipe crafting_shapeless×1 [tacz_c:primer_mix_recipe]; Used in: 1: tacz_c:primer_recipe |
| Red Paper | `tacz_c:red_paper` | Obtain: recipe create:mixing×1 [tacz_c:red_paper_mix]; Used in: 2: tacz_c:shell_case_cutting, tacz_c:tnt_recipe |
| RPG-7 Rocket Booster Charge | `tacz_c:rpg_booster_charge` | Obtain: recipe create:mechanical_crafting×1 [tacz_c:rpg_booster_charge_recipe]; Used in: 1: tacz_c:rpg_rocket_assembly |
| RPG-7 Rocket Sustainer Motor | `tacz_c:rpg_sustainer_motor` | Obtain: recipe create:mechanical_crafting×1 [tacz_c:rpg_sustainer_motor_recipe]; Used in: 1: tacz_c:rpg_rocket_assembly |
| RPG-7 Rocket Warhead | `tacz_c:rpg_warhead` | Obtain: recipe create:mechanical_crafting×1 [tacz_c:rpg_warhead_recipe]; Used in: 1: tacz_c:rpg_rocket_assembly |
| 12 Gauge Shell Tube | `tacz_c:shell_case` | Obtain: recipe create:cutting×1 [tacz_c:shell_case_cutting]; Used in: 1: tacz_c:bullet_12g |
| Thin Brass Sheet | `tacz_c:thin_brass_sheet` | Obtain: recipe create:cutting×1 [tacz_c:thin_brass_sheet_cutting]; Used in: 3: tacz_c:brass_cup_cutting, tacz_c:primer_anvil_cutting (+1) |
| Thin Copper Sheet | `tacz_c:thin_copper_sheet` | Obtain: recipe create:cutting×1 [tacz_c:thin_copper_sheet_cutting]; Used in: 1: tacz_c:copper_cup_cutting |
| Uncrimped 12 Gauge Bullet | `tacz_c:unfinished_12g` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_12g_cap]; Used in: 1: tacz_c:bullet_12g_cap |
| Unfinished .22 Winchester Magnum Bullet | `tacz_c:unfinished_22wmr` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_22wmr_cap]; Used in: 1: tacz_c:bullet_22wmr_cap |
| Unfinished .30-06 Springfield Bullet | `tacz_c:unfinished_3006` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_3006_cap]; Used in: 1: tacz_c:bullet_3006_cap |
| Unfinished .308 Winchester Bullet | `tacz_c:unfinished_308` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_308_cap]; Used in: 1: tacz_c:bullet_308_cap |
| Unfinished .338 Lapua Bullet | `tacz_c:unfinished_338` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_338_cap]; Used in: 1: tacz_c:bullet_338_cap |
| Unfinished .357 Magnum Bullet | `tacz_c:unfinished_357mag` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_357mag_cap]; Used in: 1: tacz_c:bullet_357mag_cap |
| Unfinished 40mm Grenade | `tacz_c:unfinished_40mm` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:grenade_40mm_assembly]; Used in: 1: tacz_c:grenade_40mm_assembly |
| Unfinished 45-70 Bullet Casing | `tacz_c:unfinished_4570` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_4570_cap]; Used in: 1: tacz_c:bullet_4570_cap |
| Unfinished .45 ACP Bullet | `tacz_c:unfinished_45acp` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_45acp_cap]; Used in: 1: tacz_c:bullet_45acp_cap |
| Unfinished 4.6mm AP Bullet Casing | `tacz_c:unfinished_4630` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_4630_cap]; Used in: 1: tacz_c:bullet_4630_cap |
| Unfinished .500 Magnum Bullet | `tacz_c:unfinished_500mag` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_500mag_cap]; Used in: 1: tacz_c:bullet_500mag_cap |
| Unfinished .50 AE Bullet | `tacz_c:unfinished_50ae` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_50ae_cap]; Used in: 1: tacz_c:bullet_50ae_cap |
| Unfinished .50 BMG Bullet | `tacz_c:unfinished_50bmg` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_50bmg_cap]; Used in: 1: tacz_c:bullet_50bmg_cap |
| Unfinished 5.45x39mm Bullet | `tacz_c:unfinished_54539` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_54539_cap]; Used in: 1: tacz_c:bullet_54539_cap |
| Unfinished 5.56x45mm Bullet | `tacz_c:unfinished_55645` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_55645_cap]; Used in: 1: tacz_c:bullet_55645_cap |
| Unfinished 5.7x28mm AP Bullet Casing | `tacz_c:unfinished_5728` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_5728_cap]; Used in: 1: tacz_c:bullet_5728_cap |
| Unfinished 5.8mm DBP87 Bullet | `tacz_c:unfinished_5842` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_5842_cap]; Used in: 1: tacz_c:bullet_5842_cap |
| Unfinished 6.8x51mm Fury Bullet | `tacz_c:unfinished_6851fury` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_6851fury_cap]; Used in: 1: tacz_c:bullet_6851fury_cap |
| Unfinished 7.62x25mm Tokarev Bullet | `tacz_c:unfinished_76225` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_76225_cap]; Used in: 1: tacz_c:bullet_76225_cap |
| Unfinished 7.62x39mm Bullet | `tacz_c:unfinished_76239` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_76239_cap]; Used in: 1: tacz_c:bullet_76239_cap |
| Unfinished 7.62x54mm Bullet | `tacz_c:unfinished_76254` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_76254_cap]; Used in: 1: tacz_c:bullet_76254_cap |
| Unfinished 8mm Mauser Bullet | `tacz_c:unfinished_792x57` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_792x57_cap]; Used in: 1: tacz_c:bullet_792x57_cap |
| Unfinished 9mm Bullet | `tacz_c:unfinished_9mm` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_9mm_cap]; Used in: 1: tacz_c:bullet_9mm_cap |
| Unfinished .50 BMG Bullet Casing | `tacz_c:unfinished_case_50bmg` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:case_50bmg_cutting]; Used in: 1: tacz_c:case_50bmg_cutting |
| Unfinished 12 Gauge Bullet Casing | `tacz_c:unfinished_casefull_12g` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:bullet_12g]; Used in: 1: tacz_c:bullet_12g |
| Unfinished Large Cartridge Bullet | `tacz_c:unfinished_large_bullet` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:large_bullet_deploying]; Used in: 1: tacz_c:large_bullet_deploying |
| Unfinished Cartridge Primers Cups | `tacz_c:unfinished_primers` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:primer_recipe]; Used in: 1: tacz_c:primer_recipe |
| Unfinished RPG-7 Rocket | `tacz_c:unfinished_rpg_rocket` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:rpg_rocket_assembly]; Used in: 1: tacz_c:rpg_rocket_assembly |
| Unfinished 12 Gauge Shell Wad | `tacz_c:unfinished_wad` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:wad_12g]; Used in: 1: tacz_c:wad_12g |
| 12 Gauge Shell Wad | `tacz_c:wad` | Obtain: recipe create:sequenced_assembly×1 [tacz_c:wad_12g]; Used in: 1: tacz_c:bullet_12g |

## Integrations

- **Requires:** Create (`[6,)`) and TaCZ (`[1,)`).

## Evidence

- `pack/mods/create-timeless-and-classics-zero-tacz-port.pw.toml` (`tacz_c-1.0.2+neoforge.1.21.1.jar`, sha1 `3468c424e12c4357e1d9b46b2c1e7886fa10c08c`, CurseForge `1542760` / file `8087867`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/create-timeless-and-classics-zero-tacz-port.tsv` (`104` rows).
