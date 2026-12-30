+++
path = "mods/ars-technica.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Ars Technica

Ars Technica (`ars_technica`, `ars_technica-1.21.1-2.7.6.jar`, `both` sides) bridges Ars Nouveau and Create with Technomancer armor, a Source Motor, Transmutation Turret support, the Precise Relay, Create-themed crafting glyphs (`press`, `polish`, `pack`, `whirl`, `carve`, `fuse`, `insert`, `superheat`, `obliterate`, `telefeast`), and Schematicannon speed boosting. It registers 43 TSV IDs: 1 block (`precise_relay`), 8 `entity-other` helper entities, and 34 items.

Required dependencies: `ars_nouveau`, `create`. Bundled JarJar library: `sauce` (`sauce-1.21.1-0.0.16.46.jar`).

## In this pack

- **No pack overrides or KubeJS scripts:** Runs with default configs and no Armageddon gear locks.
- **Common config (`.cache/mod-reference/server-config/ars_technica-common.toml`):**
  - `Technomancer`: `armorMaxMana = 100`, `armorManaRegen = 4`, `schematicCannonSpeedBoostEnabled = true`, `schematicCannonSpeedBoostRange = 8.0`.
  - `Blocks`: `sourceMotorSpeedToSourceMultiplier = 4.0`.
  - `Glyph - Fuse`: `fluidCanBePlaced = true`, `fluidSourcesCanBePlaced = true`, `fluidMaxPlacementsPerFuse = 16`.
  - `Entity cooldown`: `runeMinCooldown = 5` / `runeMaxCooldown = 600`, `relayMinCooldown = 5` / `relayMaxCooldown = 600`.
  - `Transmutation Turret`: `transmutationTurretSourceCostMultiplier = 2.0`.
  - `Glyph - Obliterate`: `obliterateFortuneBaseChance = 0.15`.
- **Per-glyph configs:** Default TOMLs under `.cache/mod-reference/server-config/ars_technica/glyph_*.toml`.

### Problems found

- **Placeholder URLs in `META-INF/neoforge.mods.toml`:** `issueTrackerURL="http://my.issue.tracker/"` and commented `http://myurl.me/`.
- **Client animation filename warning (`docs/mods/known-client-asset-issues.md:57`):** Ships 5 `*_animations.json` files instead of `*.animation.json`.

## Technical behaviour

- **Mixins (`ars_technica.mixins.json`, `JAVA_21`):** 12 common mixins (`SchematicannonMixin`, `RuneBlockMixin`, `RuneTileMixin`, `RelayBlockMixin`, `AnimatedMagicArmorMixin`, `BacktankUtilMixin`, `TurretMixin`, `ContainmentJarMixin`, `PedestalMixin`, `EffectCrushMixin`, `ArcaneWrenchItemStackMixin`, `ArcaneWrenchEnchantingApparatusRecipeMixin`) and 6 client mixins (`CrushingCategoryMixin`, `ArcaneWrenchPartialItemModelRendererMixin`, `CraftingButtonMixin`, `GlyphButtonMixin`, `GlyphItemMixin`, `GuiSpellBookMixin`).
- **Compat recipes in jar:** Includes `62` recipes under `ars_technica/recipe/`, `2` under `create_enchantment_industry/`, and `1` under `starbunclemania/` (not installed).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Arcane transformation entities (`entity-other`) | `ars_technica:{arcane_compact_entity,arcane_fusion_entity,arcane_hammer_entity,arcane_pack_entity,arcane_polish_entity,arcane_press_entity,arcane_whirl_entity,item_projectile_entity}` | 8 summoned visual/effect entities driving `compact`, `fusion`, `hammer`, `pack`, `polish`, `press`, `whirl`, and item projectile glyphs. |

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| Precise Relay | `ars_technica:precise_relay` | Relay block with configurable cooldown (`5–600` ticks). |
| Artificer's Cap | `ars_technica:artificer_cap` | Obtain: recipe ars_nouveau:dye×1, sauce:armor_upgrade×2 [ars_technica:artificer_cap (+2)] |
| Artificer's Pants | `ars_technica:artificer_pants` | Obtain: recipe ars_nouveau:dye×1, sauce:armor_upgrade×2 [ars_technica:artificer_pants (+2)] |
| Artificer's Shoes | `ars_technica:artificer_shoes` | Obtain: recipe ars_nouveau:dye×1, sauce:armor_upgrade×2 [ars_technica:artificer_shoes (+2)] |
| Artificer's Tunic | `ars_technica:artificer_tunic` | Obtain: recipe ars_nouveau:dye×1, sauce:armor_upgrade×2 [ars_technica:artificer_tunic (+2)] |
| Blank Disc | `ars_technica:blank_disc` | Obtain: recipe ars_nouveau:enchanting_apparatus×1 [ars_technica:blank_disc] |
| Calibrated Precision Mechanism | `ars_technica:calibrated_precision_mechanism` | Obtain: recipe ars_nouveau:enchanting_apparatus×1 [ars_technica:calibrated_precision_mechanism] |
| Gargantuan Experience Gem | `ars_technica:gargantuan_experience_gem` | Obtain: recipe crafting_shapeless×1 [ars_technica:gargantuan_experience_gem] |
| Giant Experience Gem | `ars_technica:giant_experience_gem` | Obtain: recipe crafting_shapeless×2 [ars_technica:giant_experience_gem (+1)] |
| Glyph of Apply | `ars_technica:glyph_apply` | Obtain: recipe ars_nouveau:glyph×1 [ars_technica:glyph_apply] |
| Glyph of Carve | `ars_technica:glyph_carve` | Obtain: recipe ars_nouveau:glyph×1 [ars_technica:glyph_carve] |
| Glyph of Fuse | `ars_technica:glyph_fuse` | Obtain: recipe ars_nouveau:glyph×1 [ars_technica:glyph_fuse] |
| Glyph of Insert | `ars_technica:glyph_insert` | Obtain: recipe ars_nouveau:glyph×1 [ars_technica:glyph_insert] |
| Glyph of Obliterate | `ars_technica:glyph_obliterate` | Obtain: recipe ars_nouveau:glyph×1 [ars_technica:glyph_obliterate] |
| Glyph of Pack | `ars_technica:glyph_pack` | Obtain: recipe ars_nouveau:glyph×1 [ars_technica:glyph_pack] |
| Glyph of Polish | `ars_technica:glyph_polish` | Obtain: recipe ars_nouveau:glyph×1 [ars_technica:glyph_polish] |
| Glyph of Press | `ars_technica:glyph_press` | Obtain: recipe ars_nouveau:glyph×1 [ars_technica:glyph_press] |
| Glyph of Superheat | `ars_technica:glyph_superheat` | Obtain: recipe ars_nouveau:glyph×1 [ars_technica:glyph_superheat] |
| Glyph of Telefeast | `ars_technica:glyph_telefeast` | Obtain: recipe ars_nouveau:glyph×1 [ars_technica:glyph_telefeast] |
| Glyph of Whirl | `ars_technica:glyph_whirl` | Obtain: recipe ars_nouveau:glyph×1 [ars_technica:glyph_whirl] |
| Machinaguard's Boots | `ars_technica:machinaguard_boots` | Obtain: recipe ars_nouveau:dye×1, sauce:armor_upgrade×2 [ars_technica:dye_machinaguard_boots (+2)] |
| Machinaguard's Chestplate | `ars_technica:machinaguard_chestplate` | Obtain: recipe ars_nouveau:dye×1, sauce:armor_upgrade×2 [ars_technica:dye_machinaguard_chestplate  |
| Machinaguard's Helmet | `ars_technica:machinaguard_helmet` | Obtain: recipe ars_nouveau:dye×1, sauce:armor_upgrade×2 [ars_technica:dye_machinaguard_helmet (+2) |
| Machinaguard's Leggings | `ars_technica:machinaguard_leggings` | Obtain: recipe ars_nouveau:dye×1, sauce:armor_upgrade×2 [ars_technica:dye_machinaguard_leggings (+ |
| Mark of Technomancy | `ars_technica:mark_of_technomancy` | Obtain: recipe ars_nouveau:enchanting_apparatus×1 [ars_technica:mark_of_technomancy] |
| Music Disc | `ars_technica:pocket_factory` | Obtain: recipe crafting_shaped×1 [ars_technica:pocket_factory]; loot dungeons_arise:chests/mines_t |
| Source Motor | `ars_technica:source_motor` | Obtain: recipe crafting_shaped×1 [ars_technica:source_motor] |
| Spy Monocle | `ars_technica:spy_monocle` | Obtain: recipe ars_nouveau:enchanting_apparatus×1 [ars_technica:spy_monocle] |
| Technomancer's Boots | `ars_technica:technomancer_boots` | Obtain: recipe ars_nouveau:dye×1, sauce:armor_upgrade×2 [ars_technica:dye_techno_boots (+2)] |
| Technomancer's Robes | `ars_technica:technomancer_chestplate` | Obtain: recipe ars_nouveau:dye×1, sauce:armor_upgrade×2 [ars_technica:dye_techno_robes (+2)] |
| Technomancer's Hat | `ars_technica:technomancer_helmet` | Obtain: recipe ars_nouveau:dye×1, sauce:armor_upgrade×2 [ars_technica:dye_techno_hat (+2)] |
| Technomancer's Leggings | `ars_technica:technomancer_leggings` | Obtain: recipe ars_nouveau:dye×1, sauce:armor_upgrade×2 [ars_technica:dye_techno_leggings (+2)] |
| Thread of Pressure | `ars_technica:thread_pressure` | Obtain: recipe ars_nouveau:enchanting_apparatus×1 [ars_technica:thread_pressure] |
| Focus of Transmutation | `ars_technica:transmutation_focus` | Obtain: recipe ars_nouveau:enchanting_apparatus×1 [ars_technica:transmutation_focus] |
| Transmutation Infused Turret | `ars_technica:transmutation_turret` | Obtain: recipe ars_nouveau:enchanting_apparatus×1 [ars_technica:transmutation_turret]; mined ars_t |

## Integrations

- **Required dependencies:** [ars-nouveau](ars-nouveau.md), [create](create.md).
- **Connected pack mods:** [create-enchantment-industry](create-enchantment-industry.md), [curios](curios.md).

## Needs a runtime test

- Confirm `Glyph - Fuse` (`fluidSourcesCanBePlaced = true`, max `16`) and `SchematicannonMixin` speed boosting respect claim protection.

## Evidence

- Jar metadata & data: `ars_technica-1.21.1-2.7.6.jar` (`ars_technica.mixins.json`, `META-INF/neoforge.mods.toml`, bundled `sauce-1.21.1-0.0.16.46.jar`).
- Config: `.cache/mod-reference/server-config/ars_technica-common.toml`.
- Runtime data: `docs/mods/reference/data/ars-technica.tsv` (43 rows).
