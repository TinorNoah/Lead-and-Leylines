+++
path = "mods/growth-accelerator-tiers.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Growth Accelerator Tiers

Growth Accelerator Tiers (`growthacceleratortiers`, `growthacceleratortiers-2.0.1+1.21.1.jar`, `both` sides, LGPL-3.0, author `Satherov`) adds three tiered [applied-energistics-2](applied-energistics-2.md) Growth Accelerator blocks (Boosted, Cranked, Directional) and a Directional Modifier tool to aim the Directional Growth Accelerator. It registers **4** runtime items (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21.1.250,)`, `minecraft` `[1.21.1]`, `ae2` `[19.2.17,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no KubeJS or quest references).
- **Common config (`.cache/mod-reference/server-config/growthacceleratortiers-common.toml`, all defaults):**
  - `[general]`: `enable_conflicts = true` (Boosted / Directional accelerators conflict with other accelerators of the same type).
  - `[boosted_growth_accelerator]`: `60×` internal energy multiplier (AE2 default = `10`), `24` AE/t idle power (AE2 = `8`), `8.0×` speed multiplier.
  - `[cranked_growth_accelerator]`: `20×` internal energy multiplier, `8` AE/t idle power, `8.0×` speed multiplier.
  - `[directional_growth_accelerator]`: `20×` internal energy multiplier, `12` AE/t idle power, `2.0×` speed multiplier.

## Technical behaviour

- **Mixins (`growthacceleratortiers.mixins.json`):** `6` common mixins, `0` client, `0` server (no mixin plugin; targets optional modded budding blocks via `@Mixin`):
  - `BuddingAmethystBlockMixin` (vanilla `BuddingAmethystBlock`)
  - `BuddingCertusQuartzBlockMixin` (AE2 `BuddingCertusQuartzBlock`)
  - `BuddingEnergizedCrystalBlockMixin` (`BuddingEnergizedCrystalBlock`)
  - `BuddingEntroBlockMixin` (ExtendedAE `BlockBuddingEntro`)
  - `BuddingGeoreBlockMixin` (GeOre `BuddingGeoreBlock`)
  - `BuddingTimeCrystalBlockMixin` (Just Dire Things `TimeCrystalBuddingBlock`)
- **Lang:** 41 keys (`5` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Accelerators | `growthacceleratortiers:cranked_growth_accelerator` | Hand-cranked early-game accelerator (`4× #c:cobblestones`, `2× #c:ingots/iron`, `2× ae2:crank`, `#minecraft:planks`). `8.0×` speed, `8` AE/t equiv, `20×` buffer. |
| Accelerators | `growthacceleratortiers:boosted_growth_accelerator` | High-speed accelerator (`ae2:growth_accelerator`, `2× ae2:speed_card`, `ae2:fluix_pearl`, `2× #c:gems/emerald`, `2× #c:ingots/netherite`, `ae2:annihilation_core`). `8.0×` speed, `24` AE/t, `60×` buffer. |
| Accelerators | `growthacceleratortiers:directional_growth_accelerator` | Focused directional accelerator (`ae2:growth_accelerator`, `2× ae2:speed_card`, `ae2:fluix_pearl`, `2× #c:gems/diamond`, `2× #c:ingots/netherite`, `ae2:formation_core`). `2.0×` speed, `12` AE/t, `20×` buffer. |
| Tools | `growthacceleratortiers:directional_modifier` | Configures face direction of Directional Growth Accelerators (`#c:tools/wrench`, `2× ae2:fluix_pearl`, `#c:gems/certus_quartz`). |

## Integrations

- **Required dependency:** [applied-energistics-2](applied-energistics-2.md).
- **Targeted budding-block mixins:** [ex-pattern-provider](ex-pattern-provider.md) (`BlockBuddingEntro`), [just-dire-things](just-dire-things.md) (`TimeCrystalBuddingBlock`), plus GeOre / Energized Crystal (optional targets).

## Needs a runtime test

- Confirm whether `BuddingEnergizedCrystalBlockMixin` and `BuddingGeoreBlockMixin` log harmless missing-target warnings at boot (their target mods are optional/absent).

## Evidence

- Jar metadata & data: `growthacceleratortiers-2.0.1+1.21.1.jar` (`META-INF/neoforge.mods.toml`, `growthacceleratortiers.mixins.json`, `data/growthacceleratortiers/recipe/`).
- Decompiled source: `.cache/mod-reference/src/growth-accelerator-tiers/main/dev/satherov/growthacceleratortiers/mixins/` (6 mixins).
- Config: `.cache/mod-reference/server-config/growthacceleratortiers-common.toml`.
- Runtime data: `docs/mods/reference/data/growth-accelerator-tiers.tsv` (4 rows).
