+++
path = "mods/applied-mekanistics.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Applied Mekanistics

Applied Mekanistics (`appmek`, `Applied-Mekanistics-1.6.3.jar`, `both` sides, author `ramidzkh`) bridges [applied-energistics-2](applied-energistics-2.md) and [mekanism](mekanism.md), adding a custom `appmek:chemical` ME key type, ME Chemical Storage Cells (`1k`–`256k`), Portable Chemical Cells (`1k`–`256k`), a Chemical P2P Tunnel, ME Storage access on Mekanism QIO Dashboards, and JEI/EMI/Jade integration. It registers **12** runtime items (`1` empty-obtain row: `chemical_p2p_tunnel`).

Required dependencies: `neoforge` `[21.0,)`, `ae2` `[19.2.10,20.0.0)`, `mekanism` `[10.7.14,11-)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Empty TSV obtain row (`appmek:chemical_p2p_tunnel`):** Obtained by in-world attunement of `ae2:me_p2p_tunnel` using any item in `#appmek:p2p_attunements/chemical_p2p_tunnel` (`mekanism:basic_chemical_tank`, `advanced_chemical_tank`, `elite_chemical_tank`, `ultimate_chemical_tank`, `creative_chemical_tank`).
- **Radioactive chemical safety:** Both `ChemicalStorageCell` and `ChemicalPortableCellItem` reject any chemical that fails `ChemicalAttributeValidator.DEFAULT.process(...)` (e.g., radioactive chemicals), and both mixins prevent voiding those chemicals via AE2 Matter Condensers or `voidOverflow`.

## Technical behaviour

- **Mixins (`appmek.mixins.json`):** `2` common mixins, `0` client, `0` server:
  - `CondenserMEStorageMixin` (targets `appeng.blockentity.misc.CondenserMEStorage`) — cancels `insert` (returns `0L`) for any `MekanismKey` failing `ChemicalAttributeValidator.DEFAULT.process(...)`.
  - `MEInventoryHandlerMixin` (targets `MEInventoryHandler`) — forces `voidOverflow` to `false` on `insert` for any `MekanismKey` failing `ChemicalAttributeValidator.DEFAULT.process(...)`.
- **Key type (`MekanismKeyType.java`):** Registers `appmek:chemical` with `125` mB per operation, `8000` mB per byte, `1000` mB per unit (`B`).
- **QIO integration (`QioSupport.java`):** Exposes `AECapabilities.ME_STORAGE` on `mekanism:qio_dashboard` via `QioStorageAdapter`, bound to the connected ME grid node's owning player profile ID (`ISecurityObject`).
- **Cell capacities (`AMItems.java`, `ChemicalStorageCell.java`, `ChemicalPortableCellItem.java`):** Standard chemical cells use AE2 `StorageTier.SIZE_{1K,4K,16K,64K,256K}` with `bytes / 128` bytes per type and **`5` total types**; portable chemical cells use the same tiers with **`18` total types**.
- **Compat plugins:** Includes `AMJeiPlugin`, `AMEmiPlugin`, and `AMJadePlugin`.
- **Lang:** 15 keys (`0` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Housing | `appmek:chemical_cell_housing` | Housing for `1k`–`256k` chemical storage cells (also reused in `ae2_mega_things` chemical disk recipes). |
| P2P tunnel | `appmek:chemical_p2p_tunnel` | **Empty TSV obtain:** in-world attunement of `ae2:me_p2p_tunnel` using any chemical tank in `#appmek:p2p_attunements/chemical_p2p_tunnel`. |
| Chemical storage cells (5) | `appmek:chemical_storage_cell_{1k,4k,16k,64k,256k}` | AE2 `StorageTier.SIZE_*`, `5` types, `bytes / 128` B/type; blocks non-default-validated chemicals; supports AE2 cell upgrade/disassembly recipes. |
| Portable chemical cells (5) | `appmek:portable_chemical_cell_{1k,4k,16k,64k,256k}` | AE2 `StorageTier.SIZE_*`, `18` types; blocks non-default-validated chemicals; supports AE2 cell upgrade/disassembly recipes. |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [mekanism](mekanism.md).
- **Used by:** [ae2-mega-things](ae2-mega-things.md) (`chemical_cell_housing` in chemical disk drive recipes).
- **Built-in plugins:** [jei](jei.md), [jade](jade.md), EMI (not installed).

## Needs a runtime test

- Confirm `QioSupport` security check behaves as expected on multiplayer when an ME Storage Bus attaches to a `mekanism:qio_dashboard`.

## Evidence

- Jar metadata & data: `Applied-Mekanistics-1.6.3.jar` (`META-INF/neoforge.mods.toml`, `appmek.mixins.json`, `data/appmek/recipe/`, `data/appmek/tags/item/p2p_attunements/chemical_p2p_tunnel.json`).
- Decompiled source: `.cache/mod-reference/src/applied-mekanistics/main/me/ramidzkh/mekae2/` (`AMItems.java`, `item/ChemicalStorageCell.java`, `item/ChemicalPortableCellItem.java`, `ae2/MekanismKeyType.java`, `qio/QioSupport.java`, `mixin/CondenserMEStorageMixin.java`, `mixin/MEInventoryHandlerMixin.java`).
- Runtime data: `docs/mods/reference/data/applied-mekanistics.tsv` (12 rows).
