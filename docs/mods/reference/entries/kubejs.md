+++
path = "mods/kubejs.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# KubeJS

KubeJS (`kubejs`, `kubejs-neoforge-2101.7.2-build.381.jar`, `both` sides, `GNU LGPLv3`, author `latvian.dev`) is the JavaScript scripting engine powering the pack's custom items, recipe gates, dimension locks, and Bastion Zero hub (`0` `data_ids`, `36` jar data files, `35` jar asset files, `0` lang keys).

## In this pack

- **Build:** `kubejs-neoforge-2101.7.2-build.381.jar` (`sha1:c795402c73988ed0c03ce61767f9606aa1d606d8`, CurseForge `238086` / file `9396059`, `side = "both"`, `pack/mods/kubejs.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `MANIFEST.MF`):** `modId = "kubejs"`, `version = "2101.7.2-build.381"`, no `pack.mcmeta`.
- **Dependencies:** Requires `neoforge` (`[21.1.199,)`, `AFTER`, `BOTH`) and `rhino` (`[2101.2.7-build.81,)`, `AFTER`, `BOTH`). Optional (`CLIENT`): `jei` (`[19.25.0.322,)`, `AFTER`), `roughlyenoughitems` (`[16.0.799,)`, `AFTER`), `emi` (`[1.1.22,)`, `AFTER`), `betteradvancedtooltips` (`[2101.1.0-build.1,)`, `BEFORE`).
- **Bundled jar-in-jar (`META-INF/jarjar/metadata.json`):**
  - `com.github.rtyley:animated-gif-lib-for-java` (`animated-gif-lib-1.7`)
  - `dev.latvian.apps:tiny-java-server` (`1.0.0-build.33`)
  - `dev.latvian.mods:better-advanced-tooltips` (`2101.1.0-build.1`, superseded by standalone [Better Advanced Tooltips](better-advanced-tooltips.md) `2101.1.0-build.5`)
- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens broad vanilla internals across NBT, tags, recipes/ingredients, mob effect attributes, commands/gamerules, smithing template constants, and client UI.
- **Mixins (`kubejs.mixins.json`, plugin `dev.latvian.mods.kubejs.KubeJSMixinPlugin`, `JAVA_21`, `defaultRequire = 1`, `maxShiftBy = 2`):** `70` common, `17` client, `0` server.
- **Jar data directories (`36` files):** `data/minecraft/kubejs`, `data/extendedcrafting/kubejs`, `data/dankstorage/kubejs`, and `data/kubejs/kubejs` (plus two example textures).
- **Pack scripts (`pack/kubejs/`):** Documented in full on [KubeJS scripts](../pack/kubejs-scripts.md) (story items, `deployable_airbase`, Bastion Zero hub and ward, dimension locks, boss-summon and gated recipes, Armageddon gear tags, first-join guide removal, tag fixes, and Apokinetics prompt suppression).

## Technical behaviour

- **Better Advanced Tooltips dependency note:** `docs/mods/utility.md:118-119` describes Better Advanced Tooltips as required by KubeJS `377+`; in `2101.7.2-build.381`, `neoforge.mods.toml` marks `betteradvancedtooltips` as `type = "optional"` (`CLIENT`) while bundling `2101.1.0-build.1` via Jar-in-Jar.

## Integrations

- **Required:** [Rhino](rhino.md) (`[2101.2.7-build.81,)`).
- **Optional:** [Just Enough Items (JEI)](jei.md), [Better Advanced Tooltips](better-advanced-tooltips.md) (standalone build supersedes bundled jar), `roughlyenoughitems` (not installed), `emi` (not installed).
- **Pack scripts:** [KubeJS scripts](../pack/kubejs-scripts.md).

## Evidence

- `pack/mods/kubejs.pw.toml` (`kubejs-neoforge-2101.7.2-build.381.jar`, sha1 `c795402c73988ed0c03ce61767f9606aa1d606d8`, CurseForge `238086` / `9396059`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `META-INF/jarjar/metadata.json`, and `kubejs.mixins.json` (`70` common, `17` client).
- Pack scripts reference: [KubeJS scripts](../pack/kubejs-scripts.md).
