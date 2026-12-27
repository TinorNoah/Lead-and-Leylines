# Bastion Zero

The spawn hub of new worlds: a walled research base around **the Anchor**, a stone nobody understands, where people from several colliding worlds have gathered to find out why it is happening. The player arrives there the same way everyone else did.

## Writing rules

The player knows nothing yet, and neither do the people they meet. Keep it that way.

- What everybody knows: worlds are running into each other, people from them ended up here, and this place exists to find out why. **Nothing else is established fact.**
- Never put a mod, item, boss, tier, or act name in anyone's mouth. The quest book handles instructions.
- Characters report what they saw and stop short of explaining it. Theories contradict each other, and nobody confirms one.
- Speak like a person with a life elsewhere: a job, a habit, somebody they miss. One odd, concrete detail beats a paragraph of lore.
- Answers come later, and only partly. New lines are tied to the story advancements below.

## The base

| Place | Where (from the Anchor) | Who | What it is for |
|---|---|---|---|
| Arrival hall | south | Commander Vance | Players spawn here, facing the Anchor |
| Ferry landing | south courtyard | — | A torn bow, the last timetable and a bell with no boat to call |
| Archive | north-west tower | Archivist Lyra | Four floors of books from seven worlds, under a torn dome |
| Map hall | north | Ilse Varn | The live map table, with a gap in the middle |
| Laboratory | north-east | Dr. Aris Solis | Leftovers from the seams, and a locked room |
| Commons and bunks | south-west | Maren Tull | Food, beds, one extra place at the table |
| Infirmary tent | south-west | Oren Vash | |
| Workshop | south-east | Pell | Working benches, and Gerald |
| Camp by the east wall | east | Warden Kael | Will not sleep indoors |
| Listening gallery | under the Anchor | nobody | Stairs on the east and west sides |

[`scripts/build_bastion_zero.py`](../scripts/build_bastion_zero.py) generates the structure file, 101×101 blocks with a 15-layer foundation. Edit the script and run it; never edit the `.nbt`. Lectern texts are in its `BOOKS`. The base uses the pack's own blocks ([`bastion_zero_blocks.js`](../pack/kubejs/startup_scripts/bastion_zero_blocks.js)) plus Create, Create Deco, Supplementaries, and Handcrafted. If one of those mods is removed, its blocks vanish from the base.

People, door plates, and the floating map pieces come from [`populate.mcfunction`](../pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/function/bastion_zero/populate.mcfunction).

## The night watch

From spawn, face north. The gold line connects the workshop and the Commons. The rotated pylons leave the approach to the Anchor open. Keep the skylight open above (0, 38) or Minecraft will choose the roof as the spawn floor. Each brass plaque takes an empty main-hand right-click and can replay its recording.

| Instrument | Offset from the Anchor floor (x, y, z) | Opens for the listener |
|---|---|---|
| Bell at Intake | −5, 2, 32 · south face | Immediately |
| Spanner at the orange flags | 16, 2, 24 · west face | Iron Keeper advancement |
| Tide gauge at the teal flags | −16, 2, 24 · east face | Gold Keeper advancement |

The three hidden advancements belong to the listener. FTB Quests links their optional tasks in order. The world travel ledger never substitutes for a personal victory here. [The Night Ferry](plan/story-and-realities.md) explains what the residents know on each return.

A successful placement sets `ll_first_watch`. Older worlds retain their terrain and existing residents. The water-stained datapad from Vance’s quest plays every eligible recording there. Reopen it after each fight. On a protected server, sneak and right-click the air with the datapad to hear eligible recordings without touching the blocks.

## Placement

[`bastion_zero.js`](../pack/kubejs/server_scripts/bastion_zero.js) runs once, on the first start of a new world. It asks the terrain generator for heights around the nearest Big Lost City landmark, picks the most level dry site, places the base, carries the foundations down to solid ground, and builds steps from the south gate to the terrain. Then it sets world spawn inside the arrival hall with `spawnRadius 0`. The structure only generates in new worlds.

## The ward

The same script keeps players safe at spawn:

- Within 56 blocks of the Anchor, no hostile mob can appear by any means, and any that walks in is removed within half a second. Neutral mobs stop attacking.
- Within 128 blocks, wild hostile spawns are cancelled. The ward also cancels block use with Keeper summoners and Gate Pearls inside this square before a charge is spent. Walk 100 blocks beyond the south gate for a safe margin.

InControl (`pack/config/incontrol/spawn.json`) also blocks hostile spawns within 96 blocks, but only for mobs that use the normal spawn checks, so it is not enough alone.

In the story this is an open question. Nothing that hunts will cross the wall, and nobody knows why.

## The people

Dialogue lives in the Easy NPC presets under [`data/easy_npc/preset/`](../pack/global_packs/required_data/lead-leylines-fractured-realities/data/easy_npc/preset), and only there. The namespace must stay `easy_npc`. Skins are in `pack/kubejs/assets/kubejs/textures/entity/`; Lyra, Pell, and Ilse use the slim model. All eight wear the same teal armband.

Each conversation opens at `start` and branches through buttons (`OPEN_NAMED_DIALOG`). An entry with an `ADVANCEMENT` condition replaces the opening once the player has earned it; the highest `Priority` wins.

| Advancement | Priority | Mood at the base |
|---|---|---|
| `lead_leylines:watch_bell` | 2 | Vance, Maren and Pell hear the signal |
| `armageddon_mod:the_iron_keeper` | 5 | A hinge moves, the contact closes and a voice comes through |
| `armageddon_mod:the_gold_keeper` | 8 | Ilse and Solis offer new leads at the landing |
| `lead_leylines:watch_tide` | 9 | Maren asks the listener to touch the brass |
| `lead_leylines:collision_1_nether` | 10 | Something noticed |
| `lead_leylines:collision_2_orbital` | 20 | Something is looking back |
| `lead_leylines:act1_anchor_failed` | 30 | Grief, and doubt about what they were trying to fix |
| `lead_leylines:act2_sovereigns_crown` | 40 | Quiet, and careful hope |
