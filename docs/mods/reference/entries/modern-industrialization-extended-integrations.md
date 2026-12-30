+++
path = "mods/modern-industrialization-extended-integrations.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Modern Industrialization Extended Integrations

Modern Industrial Extended Integration (`miei`, `miei-1.21.1-1.0.19.jar`, `both` sides, MIT, author `Saereth`) adds optional cross-mod hatches and matching recipe conditions for [modern-industrialization](modern-industrialization.md) multiblocks. Its own namespace holds **1** TSV item (`miei:kinetic_coupler`); the **22** active hatches register under `modern_industrialization:*` (`20` additional hatches are absent because their target mods or IV tier casings are not installed).

Required dependencies: `neoforge` `[21.1.219,)`, `modern_industrialization` `[2.5.8,)`. Active optional deps: `replication`, `create`, `mekanism`, `tempad`, `ars_nouveau`, `oritech`, `jei`, `jade`. Absent optional deps: `pneumaticcraft`, `nautec`, `nuclearcraft`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no KubeJS or quest references).
- **Stale doc note:** `docs/mods/deferred.md:91` still states MIEI was dropped on 2026-09-26 (due to an older MI 2.5.8 `iv` casing crash), whereas `1.0.19` is currently installed and skips `iv_*` hatches when IV casings are absent.
- **Common config (`.cache/mod-reference/server-config/miei-common.toml`, all defaults):**
  - `chronon_item_slot = true` (gives the Chronon Input Hatch a slot to drain charged Tempad cells/batteries; if `false`, only draws from nearby Metronomes).
  - `stack_stress_hatches = true` (sums spare stress across multiple Stress Input Hatches on different kinetic networks).
- **Unobtainable item (`miei:kinetic_coupler`):** Loot table `mined miei:kinetic_coupler` only — no crafting recipe appears in `data/modern-industrialization-extended-integrations.tsv`.

## Technical behaviour

- **Mixins (`miei.mixins.json`, plugin `MIEIMixinPlugin`):** `14` common + `3` client (`0` server):
  - Core MI (8 common): `ConfigurableItemSlotAccessor`, `CrafterComponentAccessor`, `CrafterComponentMixin`, `CraftingMultiblockGuiMixin`, `HatchFlagsMixin`, `MachineMenuCommonMixin`, `MultiblockHatchesMixin`, `MultiblockMachineBlockEntityAccessor`.
  - Conditional compat (6 common): `replication.MatterPipeBlockMixin` (active), `nuclearcraft.BeamConnectionMixin` (absent), and `4` `tesseract.*` mixins/accessors (`ModularCrafterComponent{Accessor,Mixin}`, `MultipliedCrafterComponent{Accessor,Mixin}` — active via `tesseract-api-neoforge`).
  - Client (3): `client.CraftingMultiblockGuiNoEnergyMixin`, `client.MachineCategoryNoEnergyMixin`, `client.MachineCategoryParamsNoEnergyMixin`.
- **Lang:** 92 keys (`0` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| MIEI namespace (1) | `miei:kinetic_coupler` | Loot table only (`no crafting recipe` in TSV). |
| Create stress hatches (7) | `modern_industrialization:{bronze,steel,lv,mv,hv,ev,superconductor}_stress_input_hatch` | Active (`stack_stress_hatches = true`). |
| Ars Nouveau source hatches (5) | `modern_industrialization:{lv,mv,hv,ev,superconductor}_source_input_hatch` | Active. |
| Mekanism chemical hatches (4) | `modern_industrialization:{ev,superconductor}_chemical_{input,output}_hatch` | Active. |
| Replication matter hatches (4) | `modern_industrialization:{ev,superconductor}_matter_{input,output}_hatch` | Active. |
| Tempad & Oritech hatches (2) | `modern_industrialization:chronon_input_hatch`, `modern_industrialization:enderic_laser_hatch` | Active (`chronon_item_slot = true`). |

## Integrations

- **Required dependency:** [modern-industrialization](modern-industrialization.md).
- **Active optional integrations:** [create](create.md), [ars-nouveau](ars-nouveau.md), [mekanism](mekanism.md), [replication](replication.md), [tempad](tempad.md), [oritech](oritech.md), [tesseract-api-neoforge](tesseract-api-neoforge.md), [jei](jei.md), [jade](jade.md).

## Needs a runtime test

- Confirm whether `miei:kinetic_coupler` has an alternate/in-world recipe or is intentionally unobtainable.
- Update stale note in `docs/mods/deferred.md:91` (MIEI `1.0.19` is installed).

## Evidence

- Jar metadata & data: `miei-1.21.1-1.0.19.jar` (`META-INF/neoforge.mods.toml`, `miei.mixins.json`, `data/modern_industrialization/loot_table/blocks/`).
- Config: `.cache/mod-reference/server-config/miei-common.toml`.
- Runtime data: `docs/mods/reference/data/modern-industrialization-extended-integrations.tsv` (1 row), `.cache/mod-reference/runtime/blocks.json` (22 active / 20 absent hatches).
