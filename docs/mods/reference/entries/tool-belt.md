+++
path = "mods/tool-belt.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "runtime-data", "config", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Tool Belt

Tool Belt (`toolbelt`, `ToolBelt-1.21.1-2.2.10.jar`, `both` sides, BSD 3-clause, author `gigaherz`) adds an upgradeable wearable belt and radial quick-swap menu for tools and weapons (`2` `item` TSV rows, `0` empty-obtain; `13` lang keys, `0` mixins).

## In this pack

- **Build:** `ToolBelt-1.21.1-2.2.10.jar` (`sha1:96862e5d8df67d63b749fc15d18262f3736d1828`, CurseForge `260262` / file `8309722`, `side = "both"`, `pack/mods/tool-belt.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.10-beta,)`) and `minecraft` (`[1.21,1.22)`). Optional: `sewingkit` (`[2.0.1,)`, not installed). Uses `enumExtensions = "META-INF/enumextensions.json"`.
- **Mixins / overrides:** None.
- **Runtime configs:**
  - `toolbelt-common.toml`: `enableSewingKitSupport = true`, `anvilUpgrading = "AUTO"`, `enableGridCraftingRecipes = "AUTO"`, `customBeltSlotMode = "ON"` (keeps its custom belt slot active alongside [Curios API](curios.md)).
  - `toolbelt-server.toml`: `whitelist = []`, `blacklist = []`, `allowAllNonStackableItems = true`.
  - `toolbelt-client.toml`: `showBeltOnPlayers = true`, `beltItemScale = 0.5`, `releaseToSwap = false`, `clipMouseToCircle = false`, `allowClickOutsideBounds = false`, `displayEmptySlots = false`.

## Items and gear

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Tool Belt | `toolbelt:belt` | `crafting_shaped` ×1 (`toolbelt:belt`) |
| Belt Pouch | `toolbelt:pouch` | `crafting_shaped` ×1 (`toolbelt:pouch`) |

## Technical behaviour

- Ships `15` advancements, `12` recipes, `5` Curios slot definitions (`data/toolbelt/curios/`), and `2` `curios/tags/item/` entries.
- `pack.mcmeta` ships legacy `pack_format = 9`. Matches `docs/mods/utility.md:127`.

## Integrations

- **Optional:** `sewingkit` (not installed); includes slot definitions for [Curios API](curios.md).

## Evidence

- `pack/mods/tool-belt.pw.toml` (`ToolBelt-1.21.1-2.2.10.jar`, sha1 `96862e5d8df67d63b749fc15d18262f3736d1828`, CurseForge `260262` / `8309722`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`.
- Runtime configs: `toolbelt-{common,server,client}.toml`.
- Runtime inventory: `docs/mods/reference/data/tool-belt.tsv` (`2` items).
