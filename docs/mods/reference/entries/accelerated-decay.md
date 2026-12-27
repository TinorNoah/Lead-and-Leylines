+++
path = "mods/accelerated-decay.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "runtime-data"]
checked = 2026-12-26
gaps = []
+++

# Accelerated Decay

Leaves that lose their tree fall within seconds instead of waiting for vanilla random ticks. Players notice it every time they fell a tree: the canopy is gone quickly and the saplings, sticks, and apples are on the ground at once. It adds no items, blocks, commands, or config.

## In this pack

Active as shipped. The mod has no config file, and nothing under `pack/` touches it. All numbers below are constants in the code.

Without it, trees still decay, only at vanilla speed.

## Technical behaviour

- **Trigger.** A mixin on `LevelChunk.setBlockState` watches block changes on the server thread. When a leaf block that was still supported becomes unsupported, its position joins a queue for that dimension. Unsupported means: in `#minecraft:leaves`, `persistent=false`, `distance=7`.
- **Speed.** Each dimension breaks `5 + queue size / 20` leaves per tick, so at least about 100 leaves a second, and big canopies go faster. It stops early after 2 ms of work in a tick. The queue holds at most 100,000 positions; extra leaves decay the vanilla way. It lives in memory only, so leaves still queued when the server stops also fall back to vanilla decay.
- **Drops.** Each leaf drops its normal loot with no tool and no player, the same as vanilla decay. Waterlogged leaves leave their water behind.
- **Feedback.** Break particles and sound play for one leaf every 4 ticks, not for every leaf, so a large tree does not roar.
- **Safety.** The state is checked again just before breaking. A leaf that found a new log, or whose chunk has unloaded, is dropped from the queue and left to vanilla random ticks.

What it does not touch:

- Leaves placed by a player (`persistent=true`) never decay.
- Leaves already unsupported before the mod saw them (old chunks, world generation) are not queued. They wait for random ticks.
- Tree parts without both vanilla leaf properties are ignored, even when they carry the leaves tag. Examples here: BetterEnd fur, cave bush, helix tree leaves, and umbrella tree membrane, Regions Unexplored Joshua leaves, Spawn dangling date leaves, and Spectrum jade vine petals.

Most modded leaves in the pack extend the vanilla `LeavesBlock` (Ars Nouveau archwood, Oh The Biomes We've Gone, Twilight Forest including thorn and beanstalk leaves, Spawn date leaves, Spectrum colored trees, BetterNether, Eternal Starlight, Deeper and Darker, Regions Unexplored), so they speed up too.

## Evidence

- `pro.mikey.accelerateddecay.AcceleratedDecay`: `onLeafStateChanged`, `levelTick`, `isDecaying`, `breakLeaf`, and the constants at the top of the class.
- `pro.mikey.accelerateddecay.mixins.LevelChunkMixin`: inject at the return of `LevelChunk.setBlockState`.
- `pro.mikey.accelerateddecay.neoforge.AcceleratedDecayNeoforge`: runs from `LevelTickEvent.Post`.
- Leaf classes: `.cache/mod-reference/runtime/tags_block.json` (`minecraft:leaves`) against `classes.json`, then the class signatures in each mod's jar.
- Pinned build is 21.1.1. `docs/mods/utility.md` still names the 21.0.0 jar.
