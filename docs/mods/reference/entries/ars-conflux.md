+++
path = "mods/ars-conflux.pw.toml"
kind = "library"
status = "verified"
evidence = ["code", "data", "config"]
checked = 2026-12-28
gaps = []
+++

# Ars Conflux

Ars Conflux (`ars_conflux`, `ars-conflux-0.1.59-mc1.21.1-neoforge.jar`, `both` sides) is a shared execution and compatibility library powering the four boss-ability Ars Nouveau glyph addons (`aquamirae-nouveau`, `bomd-nouveau`, `cataclysm-nouveau`, `mowzie-nouveau`). It has no TSV items/entities of its own, but players **do** notice its active gameplay tweaks to base Ars Nouveau: it converts native Discount Rings from flat discounts to percentage discounts (`10%` / `20%`) and raises mana attribute ceilings.

Required dependency: `ars_nouveau`.

## In this pack

- **No pack overrides or KubeJS scripts:** Runs with default configs.
- **Server config (`.cache/mod-reference/server-config/ars_conflux-server.toml`):**
  - `mana_discounts.percentage_discount_rings = true`, `lesser_ring_reduction = 0.1` (`10%`), `greater_ring_reduction = 0.2` (`20%`).
  - `schools.damage_rules = false`, `ars_trigger_billing.enabled = false`, `addon_upfront_billing.enabled = false`.
  - `active_casting.chant_mode = "MAXIMUM"`, `hex_linker.{chanting,cooldowns} = true`, `zero.{chanting,cooldowns} = true`, `addon_cooldowns.preserve_on_death = true`.
- **Startup config (`.cache/mod-reference/server-config/ars_conflux-startup.toml`):**
  - `mana_attribute_limits.enabled = true`, `maximum_mana = 1000000`, `maximum_regeneration = 100000`.
  - `optional_content.enable_elemental_phalanx = false`, `enable_nearby_allies = false`, `enable_neg_form_propagators = true`.
  - `compatibility.enable_augment_extensions = true`, `enable_zero_compatibility = true`, `enable_zero_native_fixes = true`, `zero_previous_phase_targets = true`.
  - `schools.power_attributes = []`.
- **AttributeFix defaults:** Registers `.cache/mod-reference/server-config/attributefix/ars_conflux/{confluence_spell_power,cooldown_reduction,cast_time_reduction}.json`.

### Problems found

- **Large mixin footprint:** `ars_conflux.mixins.json` registers **87 common + 12 client** mixins (`JAVA_21`). (The dossier file truncated the common list at 60 entries.)
- **Silent mechanic change to Ars Nouveau Discount Rings:** Even without noticing the library directly, `percentage_discount_rings = true` changes Ars Nouveau's Lesser/Greater Discount Rings from flat mana reductions to `10%`/`20%` via `DiscountRingPercentageMixin`.

## Technical behaviour

- **Mixins (`ars_conflux.mixins.json`, `JAVA_21`):** 87 common mixins (covering `DiscountRingPercentageMixin`, `NativeManaDiscountMixin`, `RangedAttributeAccess`, active caster/bow/crossbow/sword chanting and cooldown dispatch, spell validation/augment limits, projectile homing/reflection/conversion, and optional Hex/Elemental/Zero/Neg compat hooks) and 12 client mixins (glyph icon/GUI/order/page rendering, candidate and radial projectile previews, school power language).
- **Jar data files (`10` files):**
  - `4` conditional glyph recipes under `data/ars_conflux/recipe/` (`glyph_carian_phalanx`, `glyph_nearby_allies`, `glyph_propagate_carian_phalanx`, `glyph_propagate_nearby_allies`) — `elemental_phalanx` and `nearby_allies` are disabled in `ars_conflux-startup.toml`.
  - `6` glyph ability tags under `data/ars_nouveau/conflux/glyph_abilities/` (`glyph_blink`, `glyph_harm`, `glyph_heal`, `glyph_heal_other`, `glyph_regeneration`, `glyph_shield`).

## Integrations

- **Required dependency:** [ars-nouveau](ars-nouveau.md).
- **Installed dependent addons:** [aquamirae-nouveau](aquamirae-nouveau.md), [bomd-nouveau](bomd-nouveau.md), [cataclysm-nouveau](cataclysm-nouveau.md), [mowzie-nouveau](mowzie-nouveau.md).

## Needs a runtime test

- Confirm Discount Ring percentage reductions (`10%`/`20%`) and `maximum_mana = 1000000` interact cleanly with Ars Nouveau and Mana Unifier at high spell costs.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/ars-conflux/main/`: `dev/arsconflux/mixin/DiscountRingPercentageMixin.java`.
- Jar metadata & data: `ars-conflux-0.1.59-mc1.21.1-neoforge.jar` (`ars_conflux.mixins.json` — 87 common, 12 client; `data/ars_conflux/recipe/glyph_carian_phalanx.json`; `data/ars_nouveau/conflux/glyph_abilities/glyph_blink.json`).
- Configs: `.cache/mod-reference/server-config/ars_conflux-server.toml`, `.cache/mod-reference/server-config/ars_conflux-startup.toml`.
