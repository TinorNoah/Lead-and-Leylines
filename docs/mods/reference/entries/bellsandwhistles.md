+++
path = "mods/bellsandwhistles.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Create: Bells & Whistles

Create: Bells & Whistles (`bellsandwhistles`, `bellsandwhistles-0.4.7-1.21.1.jar`, `both` sides, GPL-3.0 license, author `lev`) is a Create addon adding decorative train pilots, bogie/door steps, grab bars, headlights, metro casings/panels/windows/trapdoors, ornate iron trapdoors, and station platforms (`36` item rows, `0` empty-obtain, `0` mixins, `0` configs).

## In this pack

- **Build:** `bellsandwhistles-0.4.7-1.21.1.jar` (`side = "both"`, `pack/mods/bellsandwhistles.pw.toml`).
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Items and gear

| Name | ID | Obtain |
| --- | --- | --- |
| Andesite Steps | `bellsandwhistles:andesite_bogie_steps` | `crafting_shaped×1`, `stonecutting×1`; mined |
| Andesite Door Step | `bellsandwhistles:andesite_door_step` | `crafting_shaped×1`, `stonecutting×1`; mined |
| Andesite Grab Bars | `bellsandwhistles:andesite_grab_rails` | `crafting_shaped×1`, `stonecutting×1`; mined |
| Andesite Pilot | `bellsandwhistles:andesite_pilot` | `crafting_shaped×1`; mined (used in `create_dragons_plus:sandpaper_polishing/bellsandwhistles/andesite_pilot`) |
| Brass Steps | `bellsandwhistles:brass_bogie_steps` | `crafting_shaped×1`, `stonecutting×1`; mined |
| Brass Door Step | `bellsandwhistles:brass_door_step` | `crafting_shaped×1`, `stonecutting×1`; mined |
| Brass Grab Bars | `bellsandwhistles:brass_grab_rails` | `crafting_shaped×1`, `stonecutting×1`; mined |
| Brass Pilot | `bellsandwhistles:brass_pilot` | `crafting_shaped×1`; mined |
| Copper Steps | `bellsandwhistles:copper_bogie_steps` | `crafting_shaped×1`, `stonecutting×1`; mined |
| Copper Door Step | `bellsandwhistles:copper_door_step` | `crafting_shaped×1`, `stonecutting×1`; mined |
| Copper Grab Bars | `bellsandwhistles:copper_grab_rails` | `crafting_shaped×1`, `stonecutting×1`; mined |
| Copper Pilot | `bellsandwhistles:copper_pilot` | `crafting_shaped×1`; mined |
| Corrugated Metro Casing | `bellsandwhistles:corrugated_metro_casing` | `crafting_shapeless×1`; mined |
| Corrugated Metro Panel | `bellsandwhistles:corrugated_metro_panel` | `crafting_shaped×1`, `crafting_shapeless×1`; mined |
| Headlight | `bellsandwhistles:headlight` | `crafting_shaped×2`; mined |
| Metal Pilot | `bellsandwhistles:metal_pilot` | `crafting_shaped×1`; mined |
| Metro Casing | `bellsandwhistles:metro_casing` | `crafting_shapeless×1`; mined |
| Metro Panel | `bellsandwhistles:metro_panel` | `crafting_shaped×1`, `crafting_shapeless×1`; mined |
| Metro Trapdoor | `bellsandwhistles:metro_trapdoor` | `crafting_shaped×1`; mined |
| Metro Window | `bellsandwhistles:metro_window` | `crafting_shapeless×1`; mined |
| Ornate Iron Trapdoor | `bellsandwhistles:ornate_iron_trapdoor` | `crafting_shapeless×1`; mined |
| Polished Andesite Pilot | `bellsandwhistles:polished_andesite_pilot` | `crafting_shaped×2`, `create:sandpaper_polishing×1`; mined |
| Polished Asurine Pilot | `bellsandwhistles:polished_asurine_pilot` | `crafting_shaped×1`; mined |
| Polished Calcite Pilot | `bellsandwhistles:polished_calcite_pilot` | `crafting_shaped×1`; mined |
| Polished Crimsite Pilot | `bellsandwhistles:polished_crimsite_pilot` | `crafting_shaped×1` [`bellsandwhistles:pilots/polished_crimsite_pilot.json`]; mined |
| Polished Deepslate Pilot | `bellsandwhistles:polished_deepslate_pilot` | `crafting_shaped×2`; mined |
| Polished Diorite Pilot | `bellsandwhistles:polished_diorite_pilot` | `crafting_shaped×2`; mined |
| Polished Dripstone Pilot | `bellsandwhistles:polished_dripstone_pilot` | `crafting_shaped×1`; mined |
| Polished Granite Pilot | `bellsandwhistles:polished_granite_pilot` | `crafting_shaped×2`; mined |
| Polished Limestone Pilot | `bellsandwhistles:polished_limestone_pilot` | `crafting_shaped×1`; mined |
| Polished Ochrum Pilot | `bellsandwhistles:polished_ochrum_pilot` | `crafting_shaped×1`; mined |
| Polished Scorchia Pilot | `bellsandwhistles:polished_scorchia_pilot` | `crafting_shaped×1`; mined |
| Polished Scoria Pilot | `bellsandwhistles:polished_scoria_pilot` | `crafting_shaped×1`; mined |
| Polished Tuff Pilot | `bellsandwhistles:polished_tuff_pilot` | `crafting_shaped×1`; mined |
| Polished Veridium Pilot | `bellsandwhistles:polished_veridium_pilot` | `crafting_shaped×1`; mined |
| Station Platform | `bellsandwhistles:station_platform` | `crafting_shapeless×1`, `stonecutting×1`; mined |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.0.0-beta,)`, `minecraft` `[1.21,1.21.2)`, `create` `[6.0.2,6.1.0)` ([create](create.md)). Retains template `example.invalid` placeholder URLs. No mixins, no access transformer, and no nested JarJar libraries.
- **Data:** `53` `recipe`, `36` `loot_table`, `2` `minecraft/tags`. Note upstream double-extension recipe ID `bellsandwhistles:pilots/polished_crimsite_pilot.json`.

## Integrations

- **Required dependency:** [create](create.md).
- **Sandpaper polishing recipe:** [create-dragons-plus](create-dragons-plus.md) (`create_dragons_plus:sandpaper_polishing/bellsandwhistles/andesite_pilot`).

## Evidence

- `pack/mods/bellsandwhistles.pw.toml` (`bellsandwhistles-0.4.7-1.21.1.jar`, sha1 `85944080f8bd47dad64a8193a70662cd9ddbb200`, `side = "both"`).
- `META-INF/neoforge.mods.toml`.
- Runtime inventory: `docs/mods/reference/data/bellsandwhistles.tsv` (`36` item rows, `0` empty-obtain).
