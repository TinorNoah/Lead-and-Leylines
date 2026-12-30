+++
path = "mods/easy-npc-config-ui.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Easy NPC: Config UI

Easy NPC: Config UI (`easy_npc_config_ui`, `easy_npc_config_ui-neoforge-1.21.1-7.24.0.jar`, `both` sides) supplies the GUI screens, editor wand, preset browser, and configuration commands for Easy NPC. It registers 2 TSV items (`easy_npc_config_ui:easy_npc_wand`, `easy_npc_config_ui:preset_browser`), both creative/operator authoring tools with no survival recipes.

Required dependency: `easy_npc`. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides or configs:** Used by pack builders/operators to author NPCs (e.g. Bastion Zero).
- **Empty `obtain` items (2 in TSV):** `easy_npc_config_ui:easy_npc_wand` and `easy_npc_config_ui:preset_browser` are authoring tools with no recipes, loot, or trades.

## Technical behaviour

- **Mixins:** None.
- **Code footprint:** 312 Java files; 881 lang keys (`65` tooltip/description/message/advancement keys).
- **`EasyNPCWandItem.java`:** While selected in hand, ticks every `30` ticks (`HIGHLIGHT_INTERVAL_TICKS = 30`) to highlight alive `EasyNPCBase` entities within `32.0` blocks (`80`-tick duration), sharing owned highlights with players within `64.0` blocks.
- **`PresetBrowserItem.java`:** Right-click opens `CustomMenuType.PRESET_BROWSER` on the server (`MenuManager.getMenuHandler().openCustomMenu`).
- **`PresetBrowserCommand.java`:** Registers `preset_browser` subcommand gated by `hasPermission(2)`.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Authoring tools (2) | `easy_npc_config_ui:{easy_npc_wand,preset_browser}` | Creative/operator tools (empty `obtain`). |

## Integrations

- **Core & wrapper mods:** [easy-npc-core](easy-npc-core.md), [easy-npc](easy-npc.md).

## Needs a runtime test

- Confirm whether `easy_npc_config_ui:preset_browser` checks operator permission if a survival player ever acquires the item (`PresetBrowserItem.use` itself does not check `hasPermission(2)`, unlike `PresetBrowserCommand`).

## Evidence

- Decompiled sources under `.cache/mod-reference/src/easy-npc-config-ui/main/`: `item/configuration/{EasyNPCWandItem,PresetBrowserItem}.java`, `commands/PresetBrowserCommand.java`.
- Runtime data: `docs/mods/reference/data/easy-npc-config-ui.tsv` (2 rows).
