+++
path = "mods/industrial-foregoing-souls.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Industrial Foregoing Souls

Industrial Foregoing Souls (`industrialforegoingsouls`, `industrial-foregoing-souls-1.21.1-1.10.7.jar`, `both` sides, MIT, authors `Buuz135, Rid`) adds Warden soul harvesting and tick-acceleration to [industrial-foregoing](industrial-foregoing.md): a Soul Laser Base (extracts souls from a live Warden beneath it), Soul Pipes, and Soul Surges (accelerate adjacent block entities, mobs, and random-ticking blocks). It registers **3** runtime items (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21,)`, `minecraft` `[1.21.0,1.22)`, `titanium` `[4.0.32,)`, `industrialforegoing` `[1.21-3.6.13,)`. Bundled JarJar libraries: none.

## In this pack

- **Progression integration (`pack/kubejs/server_scripts/fractured_realities_recipes.js:494`):** `industrialforegoingsouls:soul_surge` is required to craft `kubejs:fracture_seal_calamity`.
- **Pack overrides:** None under `pack/` (no config override).
- **Machines config (`.cache/mod-reference/server-config/industrialforegoingsouls/industrialforegoing-souls-machines.toml`, all defaults):**
  - `SOUL_AMOUNT_PER_PIPE = 4`.
  - `ConfigSoulLaserBase`: `SOUL_STORAGE_AMOUNT = 1350`, `MAX_PROGRESS = 20`, `KILL_WARDEN = false`, `DAMAGE_PER_OPERATION = 4`, `SOULS_PER_OPERATION = 2`.
  - `ConfigSoulSurge`: `SOUL_TIME = 300` ticks, `ACCELERATION_TICK = 4`, `ENTITIES_ACCELERATION_TICK = 4`, `BLOCK_ACCELERATION_TICK = 4`, `RANDOM_TICK_ACCELERATION_CHANCE = 0.03`.
  - Client-only `industrialforegoing-souls-client.toml` is also generated.

## Technical behaviour

- **No mixins.**
- **Acceleration safety tags:** Tags `industrialforegoingsouls:soul_surge` in both `c:tick_acceleration_disallowed` and `industrialforegoingsouls:cant_accelerate` so Soul Surges cannot accelerate each other.
- **Biome tag:** `data/industrialforegoingsouls/tags/worldgen/biome/deep_dark.json` (`minecraft:deep_dark`).
- **Lang:** 5 keys (`0` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Soul machinery | `industrialforegoingsouls:soul_laser_base` | Extracts `2` souls per `20` ticks (`4` damage, `KILL_WARDEN = false`); `1350` soul buffer. |
| Soul machinery | `industrialforegoingsouls:soul_network_pipe` | Transfers souls between laser bases and surges (`4` souls/pipe). |
| Soul machinery | `industrialforegoingsouls:soul_surge` | Tick accelerator (`300` t/soul, `+4` extra ticks; cannot self-accelerate). Required for `kubejs:fracture_seal_calamity`. |

## Integrations

- **Required dependencies:** [industrial-foregoing](industrial-foregoing.md), [titanium](titanium.md).
- **Used by:** [soulplied-energistics](soulplied-energistics.md) (AE2 key type), [applied-soul](applied-soul.md) (wireless collector/broadcast; note `SoulBroadcastLogic` multiplies `ACCELERATION_TICK` by `6`), [industrial-foregoing-extra](industrial-foregoing-extra.md) (`MixinSoulLaserBaseBlockEntity`).

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `industrial-foregoing-souls-1.21.1-1.10.7.jar` (`META-INF/neoforge.mods.toml`, `data/c/tags/block/tick_acceleration_disallowed.json`, `data/industrialforegoingsouls/tags/`).
- Pack files: `pack/kubejs/server_scripts/fractured_realities_recipes.js:494`.
- Config: `.cache/mod-reference/server-config/industrialforegoingsouls/industrialforegoing-souls-machines.toml`.
- Runtime data: `docs/mods/reference/data/industrial-foregoing-souls.tsv` (3 rows).
