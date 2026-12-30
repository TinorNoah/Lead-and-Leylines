+++
path = "mods/easy-npc.pw.toml"
kind = "library"
status = "verified"
evidence = ["code", "data"]
checked = 2026-12-28
gaps = []
+++

# Easy NPC

Easy NPC (`easy_npc_bundle`, `easy_npc_bundle-neoforge-1.21.1-7.23.0.jar`, `both` sides) is a wrapper bundle mod intended to package Easy NPC Core and Easy NPC Config UI via Jar-in-Jar. It registers no items, blocks, entities, mixins, or lang keys (0 TSV rows).

Required dependencies: `easy_npc`, `easy_npc_config_ui`. Bundled JarJar libraries: none (`META-INF/jarjar/` is empty).

## In this pack

- **Direct CDN pin (`pack/mods/easy-npc.pw.toml`):** Pinned to a CurseForge CDN URL (`edge.forgecdn.net/files/10435/642/...`) with no `[update.curseforge]` block (`allowModDistribution = false` per `docs/mods/rules.md:55`).
- **No pack overrides or configs:** Single-class bootstrap jar.

### Problems found

- **Redundant empty wrapper jar at mismatched version:** `easy_npc_bundle-neoforge-1.21.1-7.23.0.jar` contains 0 nested JarJar archives while both standalone `easy-npc-core` (`7.24.0`) and `easy-npc-config-ui` (`7.24.0`) are already installed via CurseForge metadata.

## Technical behaviour

- **Mixins:** None.
- **Code footprint (1 Java file):** `EasyNPCBundleMod.java` (16 lines) only logs `"Loading Easy NPC Bundle"` and `"This bundle includes Easy NPC Core and Easy NPC Config UI"`.
- **Lang:** 0 keys.

## Integrations

- **Standalone mods installed alongside this wrapper:** [easy-npc-core](easy-npc-core.md) (`7.24.0`), [easy-npc-config-ui](easy-npc-config-ui.md) (`7.24.0`).

## Needs a runtime test

- Confirm whether any pack file or dependency checks for mod ID `easy_npc_bundle` before considering removal of this redundant `7.23.0` wrapper.

## Evidence

- Decompiled source under `.cache/mod-reference/src/easy-npc/main/`: `de/markusbordihn/easynpc/bundle/EasyNPCBundleMod.java`.
- Jar metadata: `.cache/mod-files/easy_npc_bundle-neoforge-1.21.1-7.23.0.jar` (`META-INF/neoforge.mods.toml`, empty `META-INF/jarjar/`).
- Pack files: `pack/mods/easy-npc{,-core,-config-ui}.pw.toml`, `docs/mods/rules.md:55`.
