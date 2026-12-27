+++
path = "mods/akashic-tome.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-26
gaps = []
+++

# Akashic Tome

One book that stores other mods' guide books and turns into any of them on demand. Every player meets it: it is the first quest reward in the pack.

## In this pack

- The **Welcome** quest (Getting Started chapter) gives a tome that already holds ten guides, plus 50 XP. The pack switches off the first-join guide books of its content mods, so this is where those guides come from.
- **Lost Your Tome?** in the same chapter sells the same filled tome for 10 levels, as often as wanted. Guides the player added are not in it.
- An empty tome is a shapeless recipe: a book and anything in `#c:bookshelves` (55 bookshelves here).
- The mod config is untouched defaults. Nothing under `pack/` overrides the mod itself; the two filled tomes live in `pack/config/ftbquests/quests/chapters/getting_started.snbt`.

Guides in the quest tome:

| Name | ID | Also obtainable another way |
|---|---|---|
| Armageddon encyclopedia | `patchouli:guide_book` with book `armageddon_mod:thearmageddonencyclopedia` | No recipe or loot. The tome is the only source |
| Atomic Additions manual | `patchouli:guide_book` with book `atomicadditions:atomic_manual` | Craftable |
| Animal Pens guide | `patchouli:guide_book` with book `animal_pen:guide_book` | Craftable |
| Familiar Guide | `alshanex_familiars:familiar_guide` | No recipe or loot. The mod can hand it out on first join, but the pack sets `giveGuideOnFirstJoin = false`, so the tome is the only source |
| Singulo Handbook | `singulo:handbook` | Craftable |
| Information Panel (Industrial Core) | `industrial_core:manual` | Craftable |
| Holotablet (Celestech) | `celestech:holotablet` | Craftable |
| ParCool Guide | `parcool:parcool_guide` | Craftable |
| World Ledger | `worldledger:ledger_book` | Craftable |
| Quantum Codex (Theoretical Sciences) | `theoreticalsciences:quantum_codex` | Craftable, and in observatory ruin chests |

## Items and gear

| Name | ID | What it does | How to get it |
|---|---|---|---|
| Akashic Tome | `akashictome:tome` | Holds any number of books in one slot and changes into the chosen one | Welcome quest, Lost Your Tome? quest, or book + bookshelf |

How it works:

- **Add a book.** Put the tome and one book in a crafting grid. One book per craft. A second book from the same mod is stored under its own number, so both stay reachable.
- **Pick a book.** Right-click opens a grid of the stored books, six to a row. Click one and the item in hand becomes that book, named "Akashic Tome (book name)". It works from either hand.
- **Pick by looking.** With the tome in hand, aim at a block from a mod whose book is stored. The screen shows that book, and sneak + right-click switches straight to it.
- **Go back.** Left-click the air with the book in the main hand.
- **Take a book out.** While it is changed into a book, sneak + drop. The plain book and the tome with the rest land as two items. The book can be crafted back in. It loses any custom name it had.
- **Read the contents.** Hold Shift on the tooltip for a list grouped by mod.

What it accepts. The item must not be from vanilla, and its ID path must contain one of: book, tome, lexicon, nomicon, manual, knowledge, pedia, compendium, guide, codex, dictionary, journal, tablet, grimoire, bestiary. A few extra IDs are allowed by name, all for mods this pack lacks. The check is a plain text match, so in this pack it also takes things that are not guides:

- spell books and tomes, such as `irons_spellbooks:*_spell_book`, `ars_nouveau:caster_tome`, and `apothic_enchanting:*_tome`;
- modded bookshelves, such as `biomeswevegone:*_bookshelf`;
- odd matches, such as `mekanism:energy_tablet`, `mekanism:dictionary`, and `spectrum:crafting_tablet`;
- the pack's own Leyline Tablets, `kubejs:lore_tablet_verdant`, `kubejs:lore_tablet_crucible`, and `kubejs:lore_tablet_dominion`, so a player can keep the found story tablets in the tome.

About 350 items in the pack pass the check. Vanilla written books never do, so a story book given as `minecraft:written_book` cannot be stored.

A tome filled by a quest or script needs the `akashictome:defined_mod` component on every stored book. Without it the book shows in the list, but clicking it does nothing. Both quest tomes have it.

Stored items keep their data, so an inscribed spell book comes back unchanged. The stored books live on the item itself, whichever book it currently shows. If that item is consumed, burned, or lost while changed, everything inside goes with it.

## Integrations

- [Patchouli](patchouli.md): all Patchouli guides are one item, `patchouli:guide_book`. The tome tells them apart by the mod that owns the book, so each files under its own mod.
- [FTB Quests](ftb-quests-forge.md): hands out both filled tomes.
- `pack/kubejs/server_scripts/first_join_guides.js` removes the login copies of the Singulo, Industrial Core, and World Ledger guides, because the tome already has them.
- Guides from [Armageddon](armageddon.md), [Alshanex's Familiars](alshanexs-familiars.md), [Animal Pens](animal-pens.md), [Mekanism Atomic Additions](mekanism-atomic-additions.md), [Voltex](voltex.md) (Industrial Core), [Singulo](singulo.md), [Celestech](celestech.md), [ParCool](parcool.md), [World Ledger](worldledger.md), and [Theoretical Sciences](theoretical-sciences.md) come pre-filled.

## Needs a runtime test

- Whether a spell book works in full (casting, Curios slot) while it is the shape of the tome. The code keeps the item and its data, but adds a custom name and the tome contents to it.
- The crafting preview writes a mod tag (`akashictome:defined_mod`) onto the book in the grid. A book taken back out without crafting may then refuse to stack with clean copies.

## Evidence

- `vazkii.akashictome.AttachementRecipe`: `isTarget` (accept rules), `assemble`.
- `vazkii.akashictome.MorphingHandler`: `makeMorphedStack`, `getStackFromMod`, `onItemDropped`, `onPlayerLeftClick`.
- `vazkii.akashictome.TomeItem`, `client.TomeScreen`, `client.HUDHandler`, `network.MessageMorphTome`, `network.MessageUnmorphTome`.
- `akashictome-common.toml` as generated on the pack server: all defaults.
- `net.alshanex.alshanex_familiars.event.PlayerJoinHandler` and `pack/config/alshanex_familiars-server.toml`: Familiar Guide source.
- `pack/kubejs/startup_scripts/fractured_realities_items.js`: the Leyline Tablets.
- `pack/config/ftbquests/quests/chapters/getting_started.snbt`, quests `1000000000000502` and `1000000000000580`.
