# Mod reference

What every installed mod, addon, library, gun pack, datapack, resource pack, and shader actually does in this pack, read from the exact builds the pack pins. It describes the pack as it is. Story plans live elsewhere (`docs/plan/`, `docs/story/`) and are not evidence here.

## Look something up

[Search the mod reference](SEARCH.md) has copyable examples for the live API and offline lookups.

| You have | Go to |
|---|---|
| A mod | [INDEX.md](INDEX.md), or `entries/<packwiz file name>.md` |
| A creature, boss, place, item, spell, gun, machine, or food | The matching list in [topics/](topics/), or `rg "Name or id" docs/mods/reference` |
| An exact ID | `python3 scripts/mod_reference.py show <id>`: source mod, class, recipes in and out, loot tables, spawns, tags, pages |
| Something the pack itself added or changed | [KubeJS scripts](pack/kubejs-scripts.md), [datapacks](pack/datapacks.md), [configs](pack/configs.md), [quests](pack/quests.md) |
| What is still unproven | "Needs a runtime test" on each page, and `gaps` in [coverage.json](coverage.json) |

## What is here

| Path | Made by | Holds |
|---|---|---|
| `entries/*.md` | By hand, from code | One page per packwiz entry |
| `pack/*.md` | By hand | The pack's own scripts, datapacks, configs, and quests |
| `data/*.tsv` | `mod_reference.py data` | Every named ID a mod registers, with stats, how the final pack data makes it obtainable, and what uses it |
| `topics/*.md`, `INDEX.md` | `mod_reference.py index` | Lists built from the tables in the pages |
| `coverage.json` | `mod_reference.py stamp` | Build, download hash, override hashes, evidence, and date for each page |

Keeping it current is part of every mod change: [docs/installed/MAINTENANCE.md](../../installed/MAINTENANCE.md#mod-reference).

`data/*.tsv` columns: `kind`, `id`, `name`, `stats`, `obtain`, `used_in`. An empty `obtain` means no recipe, loot table, or villager trade in the final data gives the item. It may still come from code (a boss drop, a machine, a right-click), or it may be creative-only. The page says which.

## Scope

The scope is every `*.pw.toml` under `pack/`, which is also exactly the metafile list in `pack/index.toml`. Current totals: [INDEX.md](INDEX.md). How that lines up with the other lists:

- [`docs/installed/catalog.json`](../../installed/catalog.json) leaves out shader packs: `installed_catalog.py` has no `shaderpacks` kind. The reference covers them.
- [`docs/mods/manifest.md`](../manifest.md) and `jar-metadata.json` cover `pack/mods/` only.
- One jar can hold several mods. `mod_ids` and `bundled` in [coverage.json](coverage.json) list the IDs inside each file.
- KubeJS items, global packs, quests, NPC presets, and configs are not packwiz entries. They have the four pages under [pack/](pack/).

## Page format

Front matter, then sections. Leave out a section that does not apply.

```text
+++
path = "mods/example.pw.toml"
kind = "content"            # content addon integration library client performance fix gun-pack datapack resource-pack shader
status = "verified"         # verified: the code was read and every ID is explained. partial: say why in gaps
evidence = ["code", "data", "runtime-data"]   # also: config, upstream, playtest
checked = 2026-12-26
gaps = []
+++
```

1. `# Display name`, then one short paragraph: what it is for, who uses it, whether players notice.
2. `## In this pack`: what is obtainable here and what is not. Disabled, replaced, unfinished, creative-only, and unreachable content. Every pack override, by path. For technical mods: what it changes and what breaks without it.
3. The content sections that apply, with exactly these headings, because the topic lists are built from them:
   `## Creatures and NPCs`, `## Bosses, raids and events`, `## Dimensions, biomes and structures`, `## Companions, mounts and golems`, `## Items and gear`, `## Abilities and progression`, `## Weapons and vehicles`, `## Resources, machines and logistics`, `## Food and farming`, `## Lore and guidance`.
4. `## Integrations`: which installed mods it changes or needs, with links to their pages.
5. `## Needs a runtime test`: claims the code suggests but only play can settle.
6. `## Evidence`: classes, methods, and data paths behind the claims that matter, plus upstream links used as leads.

Tables in a content section always start with `| Name | ID | ...`. The ID goes in backticks. One row per distinct thing; one row with a glob for a family of variants (`` `chipped:*_oak_planks` ``, `` `mod:{red,blue}_lamp` ``). Every ID in the page's TSV must be matched by an ID or glob on the page, and the text must say what the family does. Do not use a bare `` `mod:*` `` to silence the check.

## Evidence rules

- Read the build the pack pins. Match the jar to the packwiz hash first. Wikis, store pages, and changelogs are leads.
- A registered ID, lang key, or config option is not proof of gameplay. Follow it to the code that uses it, then check loot conditions, spawn rules, configs, and pack overrides.
- Keep three kinds of evidence apart. **Code and data**: read in the jar. **Runtime data**: from a booted server's final registries and recipes. **Playtest**: someone did it in the game.
- When sources disagree, write down both, with paths, and what this build does.
- Say "not found" or "not confirmed" when that is the truth.
