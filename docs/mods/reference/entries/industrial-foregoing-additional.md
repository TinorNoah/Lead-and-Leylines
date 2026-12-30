+++
path = "mods/industrial-foregoing-additional.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Industrial Foregoing: Additional

Industrial Foregoing: Additional (`industrialforegoingadditional`, `industrialforegoingadditional-1.2.2.jar`, `both` sides, MIT, author `MrPup(minecraftkus)`) extends [industrial-foregoing](industrial-foregoing.md) with an Ultimate Machine Frame, Tier 3–5 Speed/Efficiency/Processing addons, 6 new machines (Solidifier, Repair Machine, Block Detector, Factory Constructor, Polishing Machine, Upgraded Constructor), 2 fluids (`darkest_void`, `dirty_mineral_water`), polished gems, Netherite Gear, and a Plastic Elytra. It registers **25** TSV rows (`2` block-only fluids + `23` items; `2` empty-obtain bucket rows).

Required dependencies: `neoforge` `21,`, `minecraft` `[1.21.0,1.22]`, `titanium` `[3.2.8,)`, `industrialforegoing` `[1.21-3.6.2,)`. Optional: `jei` `[19.11.0,)`. Note `docs/mods/rules.md:55` flags `allowModDistribution = false`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no KubeJS or quest references).
- **Bug / balance catch (`ElytraSpeedMixin.java`):** `applyElytraSpeedBoost` injects into `LivingEntity.travel` after `isFallFlying()` **without actually checking the return value of `isFallFlying()`**. Wearing `plastic_elytra` in the chest slot scales `deltaMovement` by `1.05×` every tick up to `MaxSpeed = 2`, even while walking, jumping, or falling on the ground.
- **Configs (`.cache/mod-reference/server-config/industrialforegoingadditional/`, all defaults):**
  - `industrial-foregoing-additional.toml`: Solidifier (`10k` FE, `64k` mB, `100` t, `90` FE/t), Repair Machine (`64k` mB, `1` mB → `1` durability, `90` FE/t, `10k` FE), Block Detector (`100` t, `40` FE/op, `10k` FE), Upgraded Constructor / Polishing Machine / Factory Constructor (`100` t, `90` FE/t, `10k` FE, `8k` in / `16k` out mB tanks).
  - `industrial-foregoing-additional-item.toml`: `PlasticElytraConfig.MaxSpeed = 2`, `maxDurability = 1200`.
- **Empty TSV obtain rows (2):** `industrialforegoingadditional:darkest_void_bucket` and `industrialforegoingadditional:dirty_mineral_water_bucket` (fluid buckets filled from fluid blocks/tanks; `darkest_void` fluid itself is extracted via `industrialforegoing:laser_drill_fluid`).

## Technical behaviour

- **Mixins (`industrialforegoingadditional.mixins.json`):** `1` common + `1` client (`0` server):
  - `ElytraSpeedMixin` (common, `LivingEntity`) — boosts `deltaMovement` by `1.05×` up to `MaxSpeed` whenever `PLASTIC_ELYTRA` is equipped (missing `isFallFlying()` guard).
  - `ElytraLayerMixin` (client, `ElytraLayer`) — forces rendering and returns `textures/entity/plastic_elytra.png` for `PLASTIC_ELYTRA`.
- **Lang:** 24 keys (`0` tooltip/description/message/advancement keys; note block keys for the 2 fluid blocks are untranslated in `en_us.json`).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Machines (6) | `industrialforegoingadditional:factory_constructor`, `industrialforegoingadditional:upgraded_constructor`, `industrialforegoingadditional:polishing_machine`, `industrialforegoingadditional:repair_machine`, `industrialforegoingadditional:solidifier`, `industrialforegoingadditional:block_detector` | `100` t, `90` FE/t (`block_detector`: `40` FE/op). Progression starts at `factory_constructor` (`dissolution_chamber`). |
| Tier 3–5 addons (9) | `industrialforegoingadditional:{speed,efficiency,processing}_addon_tier_{3,4,5}` | Tiers 3–4 crafted in Dissolution Chamber; Tier 5 crafted in Upgraded Constructor using polished gems. |
| Gear & materials (6) | `industrialforegoingadditional:plastic_elytra`, `industrialforegoingadditional:machine_frame_ultimate`, `industrialforegoingadditional:netherite_gear`, `industrialforegoingadditional:polished_{amethyst_shard,diamond,emerald}` | `plastic_elytra` (`1200` durability, `apothic_attributes:elytra_flight +1`, **always-on speed bug**). |
| Fluids & buckets (4) | `industrialforegoingadditional:darkest_void`, `industrialforegoingadditional:dirty_mineral_water`, `industrialforegoingadditional:darkest_void_bucket`, `industrialforegoingadditional:dirty_mineral_water_bucket` | `darkest_void` via `laser_drill_fluid`; bucket items empty in TSV. |

## Integrations

- **Required dependencies:** [industrial-foregoing](industrial-foregoing.md), [titanium](titanium.md).
- **Optional:** [jei](jei.md).

## Needs a runtime test

- Confirm whether `ElytraSpeedMixin`'s missing `isFallFlying()` check causes unintended ground/jump acceleration when wearing `plastic_elytra`.

## Evidence

- Jar metadata & data: `industrialforegoingadditional-1.2.2.jar` (`META-INF/neoforge.mods.toml`, `industrialforegoingadditional.mixins.json`, `data/industrialforegoingadditional/recipe/`, `data/industrialforegoing/recipe/`).
- Decompiled source: `.cache/mod-reference/src/industrial-foregoing-additional/main/net/mrpup/industrialforegoingadditional/mixin/` (`ElytraSpeedMixin.java`, `ElytraLayerMixin.java`).
- Configs: `.cache/mod-reference/server-config/industrialforegoingadditional/industrial-foregoing-additional{,-item}.toml`.
- Runtime data: `docs/mods/reference/data/industrial-foregoing-additional.tsv` (25 rows).
