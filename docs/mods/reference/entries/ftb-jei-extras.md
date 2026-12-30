+++
path = "mods/ftb-jei-extras.pw.toml"
kind = "integration"
status = "verified"
evidence = ["decompiled", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# FTB JEI Extras

FTB JEI Extras (`ftbjeiextras`, `ftb-jei-extras-21.1.7.jar`, `client` side, All Rights Reserved, author `FTB Team`) is a stand-in JEI plugin mod adding extra recipe categories for [ExtendedAE](ex-pattern-provider.md) (and dormant support for `geneticsresequenced`, which is not installed) (`0` TSV rows, `0` lang keys, `0` mixins, `0` configs).

## In this pack

- **Build:** `ftb-jei-extras-21.1.7.jar` (`sha1:ef01126201a805991bbfe5351cff7d0a9e3a077b`, CurseForge `1103259` / file `6695679`, `side = "client"`, `pack/mods/ftb-jei-extras.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Declares only `neoforge` (`[21.1.0,)`) and `minecraft` (`[1.21.1, 1.22)`) — omits `jei`.
- **Mixins / configs / overrides:** None.

## Technical behaviour

- **Plugins (`ExtendedPluginLoader.java`):** Registers only two conditional JEI plugins:
  - `ExtendedAePlugin` (`extendedae`, installed via [ExtendedAE](ex-pattern-provider.md)): registers `CrystalFixerRecipeCategory`, `CircuitCutterRecipeCategory`, and `AssemblerRecipeCategory`.
  - `GeneticsResequencedPlugin` (`geneticsresequenced`, **not installed** in this pack — dormant).
- **Doc & catalog mismatch:** Both `docs/mods/utility.md:32` (*"FTB quest/filter pages in JEI."*) and `docs/installed/catalog.toml` (*"Quest recipes in JEI."*) misdescribe this mod; it adds JEI categories for ExtendedAE (and Genetics Resequenced), not FTB Quests or FTB Filter System.

## Integrations

- **Active target:** [ExtendedAE](ex-pattern-provider.md) (`extendedae`) and `jei` (undeclared in TOML).
- **Dormant target:** `geneticsresequenced` (not installed).

## Evidence

- `pack/mods/ftb-jei-extras.pw.toml` (`ftb-jei-extras-21.1.7.jar`, sha1 `ef01126201a805991bbfe5351cff7d0a9e3a077b`, CurseForge `1103259` / `6695679`, `side = "client"`).
- `META-INF/neoforge.mods.toml` and decompiled `ExtendedPluginLoader.java`, `ExtendedAePlugin.java`, `GeneticsHelpers.java`.
