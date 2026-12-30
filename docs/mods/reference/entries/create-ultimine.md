+++
path = "mods/create-ultimine.pw.toml"
kind = "integration"
status = "verified"
evidence = ["decompiled", "jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Create Ultimine

Create Ultimine (`createultimine`, `createultimine-1.21.1-neoforge-1.4.0.jar`, `both` sides, Kotlin for Forge `[5.3,)`, GNU GPLv3, author `ChAoS-UnItY`) adds [Create](create.md)-aware right-click handlers to FTB Ultimine (`ftbultimine`): manual item application, copycat material application, and wrench interactions (`0` TSV rows, `0` active mixins).

## In this pack

- **Build:** `createultimine-1.21.1-neoforge-1.4.0.jar` (`sha1:a7e4d9035a4b67d842a4fc8e548575cf10c29933`, `side = "both"`, `pack/mods/create-ultimine.pw.toml`).
- **Dependencies:** Requires `neoforge` (`[21.1.219,)`), `minecraft` (`[1.21.1,1.22)`), [Create](create.md) (`[6.0.10,)`), and `ftbultimine` (`[2101.1.14,)`).
- **Mixins:** `createultimine.mixins.json` exists with empty `mixins: []` and `client: []` arrays.
- **Pack overrides:** None under `pack/`.
- **Runtime config:** `createultimine-server.snbt`:
  - `features.copycat_application = true` — right-click copycat blocks with the held material while holding the Ultimine key.
  - `features.right_click_wrench = true` — right-click with a `WrenchItem` tagged `c:tools/wrench` while holding the Ultimine key to rotate/break across all selected blocks.
  - `features.manual_applications` — auto-populated map of loaded `create:item_application` recipe IDs (all `true` by default), refreshed on datapack reload by `ManualApplication`. Includes recipes from `create`, `alloyed`, `create_connected`, `create_enchantment_industry`, `create_wizardry`, `createcasing`, `createnuclear`, `irons_spellbooks`, `superbwarfare`, and `tfmg`.

## Technical behaviour

Registered in `CreateUltimine.java` against FTB Ultimine's `RegisterRightClickHandlerEvent`:

- `ManualApplication` — applies `create:item_application` recipes across the selected shape and syncs `features.manual_applications` on reload.
- `WrenchUse` — invokes `ItemStack.useOn` on each selected `BlockPos` when holding a `WrenchItem` matching `Items.TOOLS_WRENCH`.
- `CopycatApplication` — applies held material to `CopycatBlock` targets across the selected shape.

Command (`CreateUltimineCommands.java`):

- `/createultimine config` — requires a player with permission level `2`; opens FTB Library's server config editor (`createultimine-server`).

- **Doc drift (`docs/mods/content.md:25`):** Lists `createultimine-1.21.1-neoforge-1.3.2.jar`; the pack installs `1.4.0`.
- `docs/mods/rules.md:88` matches: Create Ultimine is an FTB Ultimine addon, not a standalone vein miner.

## Integrations

- **Required:** [Create](create.md) (`[6.0.10,)`) and `ftbultimine` (`[2101.1.14,)`).

## Evidence

- `pack/mods/create-ultimine.pw.toml` (`createultimine-1.21.1-neoforge-1.4.0.jar`, sha1 `a7e4d9035a4b67d842a4fc8e548575cf10c29933`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `createultimine.mixins.json`, and decompiled sources under `.cache/mod-reference/src/create-ultimine/main/`.
- Runtime config: `createultimine-server.snbt`.
