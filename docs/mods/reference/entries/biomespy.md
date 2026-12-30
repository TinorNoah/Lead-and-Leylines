+++
path = "mods/biomespy.pw.toml"
kind = "performance"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# BiomeSpy

BiomeSpy (`biomespy`, `biomespy-neoforge-1.21.1-1.4.0.jar`, `both` sides, LGPL-3.0, author `MoePus`) accelerates biome and structure searches (such as `/locate`) with [terrablender-neoforge](terrablender-neoforge.md)-aware mixins and does not alter generated biomes. It registers **0** items, blocks, entities, or biomes.

Required dependencies: `neoforge` `[21.1.152,)`, `minecraft` `[1.21, 1.21.1)`. Note `META-INF/neoforge.mods.toml` retains commented `example.invalid` URLs and an empty description. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Default config (`.cache/mod-reference/server-config/biomespy.json`, no pack override):** `radius_multiplier = 2`, `resolution_divider = 1`.
- **Stale doc note:** `docs/mods/worldgen.md:54` still lists `1.3.3` while the installed jar is `1.4.0`.

## Technical behaviour

- **Common mixins (`biomespy.mixins.json`, 8 common; `biomespy.neoforge.mixins.json` is empty):**
  - Core: `ChunkGeneratorMixin` (cancels and replaces `ChunkGenerator.getNearestGeneratedStructure` for `MultiNoiseBiomeSource` using `StructureChecker`), `MultiNoiseBiomeSourceMixin`, `MultiNoiseBiomeSourceAccessor`, `StructureCheckMixin`, `StructureCheckAccessor`, `StructureManagerAccessor`.
  - Conditional TerraBlender compat (gated by `com.moepus.biomespy.MixinPlugin` on `terrablender` being loaded — **active** in this pack): `compat.terrablender.LevelUtilsMixin` and `compat.terrablender.ParameterListMixin`.
- **Structure tag (`data/biomespy/tags/worldgen/structure/uninit_safe.json`):** Lists `minecraft:buried_treasure`, `minecraft:igloo`, and `#minecraft:ruined_portal` as safe to check without full initialization.
- **Lang:** 0 keys.

## Integrations

- **TerraBlender compat:** [terrablender-neoforge](terrablender-neoforge.md) activates `LevelUtilsMixin` and `ParameterListMixin`.

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `biomespy-neoforge-1.21.1-1.4.0.jar` (`META-INF/neoforge.mods.toml`, `biomespy.mixins.json`, `biomespy.neoforge.mixins.json`, `data/biomespy/tags/worldgen/structure/uninit_safe.json`).
- Decompiled source: `.cache/mod-reference/src/biomespy/main/com/moepus/biomespy/` (`MixinPlugin.java`, `mixin/ChunkGeneratorMixin.java`).
- Config defaults: `.cache/mod-reference/server-config/biomespy.json`.
