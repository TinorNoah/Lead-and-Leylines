+++
path = "mods/armageddon-tooltips.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "runtime-data"]
checked = 2026-12-27
gaps = []
+++

# Armageddon Tooltips

Adds one line to an item's tooltip saying which [Armageddon](armageddon.md) tier it belongs to. Holding Shift changes the line to the boss that unlocks it, such as "Slay The Iron Colossus to unlock."

## In this pack

- It reads the same item tags that Armageddon uses for its locks (`forge:iron_tools`, `forge:diamond_armor`, and so on). Gear from other mods that the [pack scripts](../pack/kubejs-scripts.md) add to those tags gets the right label too, so this mod is how a player learns that, say, a modded chestplate is Elvenite tier.
- The line always shows. It does not disappear once the player has beaten that boss, and it does not know which bosses anyone has beaten.
- An item in two tiers shows both lines. Several weapons are in both the Netherite and Elvenite tags, such as `armageddon_mod:the_holy_sword`; Armageddon then needs both bosses beaten.
- The Shadow tier (Nyxaris) has no label. Bloody armor shows its line twice.
- It labels only tools and armor. Locked blocks and ores show nothing.
- No items, creatures, or config. It is marked for both sides, but the tooltip code runs only on the client. Its one data file adds the five vanilla iron tools to `forge:iron_tools`, where Armageddon already has them.

Removing it loses only the labels. The locks stay.

## Evidence

- `TooltipProcedure.onItemTooltip`: a client event with one tag check per tier. `data/forge/tags/item/iron_tools.json` in the jar.
- Double-tier items: the running pack's item tags.
