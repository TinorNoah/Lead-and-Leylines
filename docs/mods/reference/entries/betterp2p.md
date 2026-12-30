+++
path = "mods/betterp2p.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Better P2P

Better P2P (`betterp2p`, `betterp2p-1.6.0.jar`, `both` sides, GPL-3.0, Kotlin for Forge `[5,)`, authors `Lasm Gratel, dyedquartz, AE2UEL Team, GlodBlock, heisluft`) adds the **Advanced Memory Card** — a GUI tool for inspecting, renaming, merging, retyping, binding, and unbinding AE2 P2P tunnel networks across dimensions. It registers **1** runtime item (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21.1.209,)`, `minecraft` `[1.21.1]`, `kotlinforforge` `[5,)`, `ae2` `[19.2.7,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **No mixins:** Pure Forge/NeoForge addon using AE2 APIs and network packets (`C2SChangeP2PType`, etc.).
- **Data note:** Ships one placeholder structure file `data/betterp2p/structure/empty.nbt` (no worldgen usage).

## Technical behaviour

- **Card modes (`BetterMemoryCardModes`):** `OUTPUT`, `INPUT`, `MERGE`, and `UNBIND` (`isBinding = this != UNBIND`).
- **GUI capabilities (`GuiAdvancedMemoryCard`):**
  - Lists P2P networks grouped by frequency, showing input/output/offline/unbound status, dimension, coordinates, distance, side, and channel usage.
  - Supports multi-select (`Click`, `Shift+Click`, `Ctrl+A`), tag/type search filtering (`AND` semantics), renaming networks, switching individual tunnel roles (`+ In` / `+ Out`), creating a new network, merging networks into the largest one, unbinding tunnels, and batch-changing P2P tunnel types (`C2SChangeP2PType`).
  - Includes dynamic/small/normal/large GUI scaling.
- **Lang:** 62 keys (`7` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Tools | `betterp2p:advanced_memory_card` | Shapeless craft: `ae2:memory_card` + `ae2:network_tool`. Opens the P2P network management GUI. |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [kotlin-for-forge](kotlin-for-forge.md).

## Needs a runtime test

- Confirm modded P2P tunnel types (`appliedcreate:stress_p2p_tunnel`, `appmek:chemical_p2p_tunnel`, etc.) appear cleanly in the Advanced Memory Card type selector.

## Evidence

- Jar metadata & data: `betterp2p-1.6.0.jar` (`META-INF/neoforge.mods.toml`, `data/betterp2p/recipe/advanced_memory_card.json`, `data/betterp2p/structure/empty.nbt`).
- Decompiled source: `.cache/mod-reference/src/betterp2p/main/dev/lasm/betterp2p/` (`item/BetterMemoryCardModes.java`, `client/gui/GuiAdvancedMemoryCard.java`, `network/packet/C2SChangeP2PType.java`).
- Runtime data: `docs/mods/reference/data/betterp2p.tsv` (1 row).
