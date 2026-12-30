+++
path = "mods/little-big-redstone.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Little Big Redstone

Little Big Redstone (`little_big_redstone`, `little-big-redstone-1.9.15-1.21.1.jar`, `both` sides, MIT, author `Swedz`) compresses full redstone logic circuits into single Microchip blocks, paired with Logic Arrays, Floppy Disks (circuit blueprints), Sticky Notes (in-world note entities), and 19 logic gate/component items. It registers **105** TSV rows (`1` `entity-other`, `85` items, `19` `logic-part` registry entries; `1` empty-obtain row: `debugger`).

Required dependencies: `guideme`, `tesseract_api`. Bundled JarJar libraries: none.

## In this pack

- **Quests (`pack/config/ftbquests/quests/chapters/useful_mods.snbt:1002-1024`):** Filter task accepting `#little_big_redstone:microchips`.
- **Reward tables:** `useful_utilities.snbt:85` (`little_big_redstone:redstone_bit`).
- **Pack overrides:** None under `pack/` (no server config shipped; client-only `little_big_redstone-client.toml`).
- **Stale doc note:** `docs/mods/content.md:89` still lists `little-big-redstone-1.9.11-1.21.1.jar` instead of `1.9.15`.
- **Empty TSV obtain row (`little_big_redstone:debugger`):** Creative/debug component with no crafting recipe.

## Technical behaviour

- **Mixins (`little_big_redstone.mixins.json`):** `2` common mixins, `0` client, `0` server:
  - `MicrochipWatcherPlayerMixin` (`Player`) — implements `MicrochipWatcher` storing `@Unique BlockPos watchedMicrochip`.
  - `StickyNoteWatcherPlayerMixin` (`Player`) — implements `StickyNoteWatcher` storing `@Unique Integer watchedStickyNote`.
- **Lang:** 312 keys (`85` tooltip/description/message/advancement keys).

## Items and gear

### Intermediates (2)

| Name | ID | Notes |
| --- | --- | --- |
| Redstone Bit | `little_big_redstone:redstone_bit` | Base logic ingredient (`useful_utilities.snbt:85` reward). |
| Redstone Circuit Board | `little_big_redstone:redstone_circuit_board` | Base ingredient for all 16 colored Microchips. |

### Colored blocks, arrays, disks, and notes (64)

| Family | IDs | Notes |
| --- | --- | --- |
| Microchips (16) | `little_big_redstone:{white,light_gray,gray,black,brown,red,orange,yellow,lime,green,cyan,light_blue,blue,purple,magenta,pink}_microchip` | Single-block redstone circuit housing (`#little_big_redstone:microchips` quest filter). |
| Logic Arrays (16) | `little_big_redstone:{white,light_gray,gray,black,brown,red,orange,yellow,lime,green,cyan,light_blue,blue,purple,magenta,pink}_logic_array` | Portable storage/carrier for logic components. |
| Floppy Disks (16) | `little_big_redstone:{white,light_gray,gray,black,brown,red,orange,yellow,lime,green,cyan,light_blue,blue,purple,magenta,pink}_floppy_disk` | Saves and copies microchip circuit layouts. |
| Sticky Notes (16) | `little_big_redstone:{white,light_gray,gray,black,brown,red,orange,yellow,lime,green,cyan,light_blue,blue,purple,magenta,pink}_sticky_note` | Places `little_big_redstone:sticky_note` annotation entities. |

### Logic components (19 items + 19 `logic-part` entries)

| Name | ID | Notes |
| --- | --- | --- |
| AND Gate | `little_big_redstone:and_gate` | Outputs signal when all inputs are active. |
| Battery | `little_big_redstone:battery` | Stores/maintains charge inside a microchip circuit. |
| Calculator | `little_big_redstone:calculator` | Performs arithmetic/comparison logic on signal strengths. |
| Comparator | `little_big_redstone:comparator` | Compares two signal inputs. |
| Debugger | `little_big_redstone:debugger` | **Empty TSV obtain:** creative/debug logic component, no survival recipe. |
| I/O Port | `little_big_redstone:io` | Connects internal circuit logic to a face of the microchip block. |
| NAND Gate | `little_big_redstone:nand_gate` | Inverted AND gate. |
| NOR Gate | `little_big_redstone:nor_gate` | Inverted OR gate. |
| NOT Gate | `little_big_redstone:not_gate` | Inverts input signal. |
| OR Gate | `little_big_redstone:or_gate` | Outputs signal when any input is active. |
| Pulse Throttler | `little_big_redstone:pulse_throttler` | Rate-limits / throttles redstone pulses. |
| Randomizer | `little_big_redstone:randomizer` | Outputs a randomized signal. |
| Reader | `little_big_redstone:reader` | Reads block/container signal values like a comparator. |
| RS NOR Latch | `little_big_redstone:rs_nor_latch` | Bistable set/reset latch. |
| Selector | `little_big_redstone:selector` | Routes between inputs based on a selector signal. |
| Sequencer | `little_big_redstone:sequencer` | Steps through timed delays / sequences. |
| T Flip-Flop | `little_big_redstone:t_flip_flop` | Toggles output state on each rising edge. |
| Tag | `little_big_redstone:tag` | Labels/routes named wireless signals inside a microchip. |
| XOR Gate | `little_big_redstone:xor_gate` | Outputs signal when inputs differ. |

## Creatures and NPCs

| Entity | ID | Notes |
| --- | --- | --- |
| Sticky Note | `little_big_redstone:sticky_note` | Non-living `entity-other` (`misc`) placed by any of the 16 colored Sticky Note items. |

## Integrations

- **Required dependencies:** [guideme](guideme.md), [tesseract-api-neoforge](tesseract-api-neoforge.md).

## Needs a runtime test

- Update stale jar filename `1.9.11` → `1.9.15` in `docs/mods/content.md:89`.

## Evidence

- Jar metadata & data: `little-big-redstone-1.9.15-1.21.1.jar` (`META-INF/neoforge.mods.toml`, `little_big_redstone.mixins.json`, `data/little_big_redstone/recipe/`).
- Decompiled source: `.cache/mod-reference/src/little-big-redstone/main/net/swedz/little_big_redstone/mixin/` (both mixins).
- Pack files: `pack/config/ftbquests/quests/chapters/useful_mods.snbt:1002-1024`, `pack/config/ftbquests/quests/reward_tables/useful_utilities.snbt:85`.
- Runtime data: `docs/mods/reference/data/little-big-redstone.tsv` (105 rows).
