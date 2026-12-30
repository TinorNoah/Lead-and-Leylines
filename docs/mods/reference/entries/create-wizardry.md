+++
path = "mods/create-wizardry.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Create: Wizardry

Create: Wizardry (`create_wizardry`, `create_wizardry-1.21.1-0.5.1-pre1.jar`, `both` sides) automates Iron's Spells 'n Spellbooks with Create using fluid Mana, Blood, and Liquid Lightning, Arcane Pipes/Pumps (preventing mana leak losses), the Mana Siphon, the Channeler, and the Blaze Caster. It registers 21 TSV IDs: 4 blocks, 2 mob effects, and 15 items.

Required dependencies: `create`, `curios`, `geckolib`, `irons_lib`, `irons_spellbooks`, `playeranimator`.

## In this pack

- **No pack overrides or KubeJS scripts:** Uses default config and no Armageddon gear locks.
- **Common config (`.cache/mod-reference/server-config/create_wizardry-common.toml`):**
  - **Mana Siphon:** `manaSiphonSmallRadius = 1`, `manaSiphonLargeRadius = 3`, `manaSiphonDrainPerOp = 1`, `manaSiphonSpellManaPerDamage = 1.25`, `manaSiphonTransformationDamagePercent = 0.25`, `playerManaPerMb = 5`, `manaSiphonDropKeyItems = true`, `manaSiphonDrainItems = true`, `manaSiphonScrollDrainPercent = 0.5`, `manaSiphonItemDrainPercent = 0.25`, `manaSiphonTransformDelayTicks = 100`, `manaSiphonSpecialIngotDrops = true`, `manaSiphonBrassDropChance = 0.05`, `manaSiphonRareDropChance = 0.01`, `manaSiphonRequiresRotation = true`.
  - **Mana Pipes & Depletion:** `manaLeakingEnabled = true`, `manaPipeLossRate = 0.05` (5% loss in non-arcane pipes), `manaDepletionEnabled = true`.
  - **Channeler:** `channelerCreeperRange = 2`, `channelerLightningRange = 8`.
  - **Blaze Caster:** `blazeCasterSuperheatDuration = 3600`, `blazeCasterSuperheatCooldownMult = 0.5`, `blazeCasterSuperheatDamageBonus = 0.1`.
- **Empty `obtain` items (2 in TSV):** `create_wizardry:mana_bucket` and `create_wizardry:lightning_bucket` are fluid buckets backed by `CWFluidRegistry.MANA` and `CWFluidRegistry.LIGHTNING` (produced in-world/machines via Mana Siphon and `ChannelerBlockEntity` capturing lightning strikes).

### Problems found

- **Cross-namespace data files:** Ships `220` files under `data/irons_spellbooks/`, plus `12` recipes and `6` advancements under `data/minecraft/` (mithril ore/crushed smelting and blasting, CEI ink mixing/compacting, and crying obsidian filling).
- **Empty legacy plural directory:** Contains an empty `data/create/advancements/` folder.
- **Placeholder URLs in `META-INF/neoforge.mods.toml`:** Commented `example.invalid` issue tracker and homepage URLs.
- **Fluid mana leak active:** `manaLeakingEnabled = true` causes `5%` mana loss in non-arcane Create fluid pipes and tanks via `FluidNetworkManaLeakMixin` and `FluidTankManaLeakMixin`.

## Technical behaviour

- **Mixins (`create_wizardry.mixins.json`, `JAVA_21`):** 9 common mixins (`AbstractSpellCastingMobMixin`, `BasinInkMixingMixin`, `EquipableNoDeployerSelfEquipMixin`, `FluidNetworkManaLeakMixin`, `FluidTankManaLeakMixin`, `FluidTransportBehaviourMixin`, `PipeLeakParticleMixin`, `ManualApplicationAdvancementMixin`, `NoopFluidMixin`), 0 client mixins.

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Depletion | `create_wizardry:mana_depletion` | Applied when mana is depleted by the siphon (`manaDepletionEnabled = true`). |
| Siphon Lock | `create_wizardry:siphon_lock` | Locks targets affected by Mana Siphon draining. |

## Resources, machines and logistics

| Name | ID | Notes |
| --- | --- | --- |
| Arcane Essence Cluster | `create_wizardry:arcane_essence_cluster` | Decorative/resource crystal block. |
| Blood Fluid Block | `create_wizardry:blood_fluid_block` | In-world fluid block (missing lang key in TSV: `block.create_wizardry.blood_fluid_block`). |
| Encased Arcane Pipe | `create_wizardry:encased_arcane_pipe` | Leak-free encased fluid pipe for mana. |
| Glass Arcane Pipe | `create_wizardry:glass_arcane_pipe` | Leak-free transparent fluid pipe for mana. |
| Arcane Block | `create_wizardry:arcane_block` | Storage/decorative block. |
| Arcane Casing | `create_wizardry:arcane_casing` | Machine casing used for Arcane logistics. |
| Arcane Pipe | `create_wizardry:arcane_pipe` | Standard leak-free fluid pipe for mana. |
| Smart Arcane Pipe | `create_wizardry:smart_arcane_pipe` | Filtered leak-free arcane pipe. |
| Arcane Pump | `create_wizardry:arcane_pump` | Kinetic pump for arcane fluids. |
| Blaze Caster | `create_wizardry:blaze_caster` | Automated spellcasting burner (`blazeCasterSuperheatDuration = 3600`). |
| Incomplete Blaze Caster | `create_wizardry:incomplete_blaze_caster` | Sequenced assembly intermediate. |
| Channeler | `create_wizardry:channeler` | Captures lightning strikes (`channelerLightningRange = 8`) into liquid lightning via `ChannelerBlockEntity`. |
| Mana Siphon | `create_wizardry:mana_siphon` | Drains mana from mobs/players/items/scrolls when powered by rotation (`manaSiphonRequiresRotation = true`). |
| Crushed Raw Mithril | `create_wizardry:crushed_mithril` | Create ore-processing intermediate for mithril. |
| Mithril Nugget | `create_wizardry:mithril_nugget` | Nugget form of mithril. |
| Bucket o' Blood | `create_wizardry:blood_bucket` | Fluid bucket for liquid blood. |
| Bucket of Mana | `create_wizardry:mana_bucket` | Fluid bucket for liquid mana (empty `obtain` in TSV; siphon fluid). |
| Bucket o' Liquid Lightning | `create_wizardry:lightning_bucket` | Fluid bucket for liquid lightning (empty `obtain` in TSV; channeler fluid). |
| Caster's Scone | `create_wizardry:casters_scone` | Food item. |

## Integrations

- **Required dependencies:** [create](create.md), [curios](curios.md), [geckolib](geckolib.md), [irons-lib](irons-lib.md), [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md), [playeranimator](playeranimator.md).
- **Connected pack mod:** [create-enchantment-industry](create-enchantment-industry.md) (CEI ink mixing/compacting recipes under `data/minecraft/recipe/`).

## Needs a runtime test

- Confirm whether `create_wizardry`'s `cei_*` ink mixing/compacting recipes and `mithril_scrap` recipes coexist cleanly with `create-enchantment-industry` and `irons-spells-n-spellbooks`.
- Confirm `block.create_wizardry.blood_fluid_block` renders without an exposed lang key if placed.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/create-wizardry/main/`: `CWItems.java:24-27`, `ChannelerBlockEntity.java`.
- Jar metadata & data: `create_wizardry-1.21.1-0.5.1-pre1.jar` (`create_wizardry.mixins.json`, `META-INF/neoforge.mods.toml`, `data/create/advancements/`, `data/minecraft/recipe/`).
- Config: `.cache/mod-reference/server-config/create_wizardry-common.toml`.
- Runtime data: `docs/mods/reference/data/create-wizardry.tsv` (21 rows).
