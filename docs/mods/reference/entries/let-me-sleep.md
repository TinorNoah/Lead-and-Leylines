+++
path = "mods/let-me-sleep.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Let Me Sleep

Let Me Sleep (`letmesleep`, `LetMeSleep-v21.1.0-mc1.21.1-NeoForge.jar`, `both` sides, MPL-2.0, author `Fuzs`) customizes sleeping, waking, and bed check rules (`0` TSV rows, `0` lang keys).

## In this pack

- **Build:** `LetMeSleep-v21.1.0-mc1.21.1-NeoForge.jar` (`sha1:7992248cc56a5071e50c0dce4b28152d5a310d2e`, CurseForge `322764` / file `8351869`, `side = "both"`, `pack/mods/let-me-sleep.pw.toml`).
- **Bundled jar-in-jar (`META-INF/jarjar/metadata.json`):** `neoforgedatapackextensions-neoforge-21.1.2.jar` (`neoforgedatapackextensions` `21.1.2`).
- **Dependencies (`META-INF/neoforge.mods.toml`, uppercase `type = "REQUIRED"`):** `minecraft` (`[1.21.1,1.21.2)`), `neoforge` (`[21.1.21,)`), `neoforgedatapackextensions` (bundled), and `puzzleslib` (`[21.1.48,)`).
- **Mixins (`6` common, `1` client, `0` server):**
  - `letmesleep.common.mixins.json`: common `LivingEntityMixin`, `MonsterMixin`, `PlayerMixin`, `ServerLevelMixin`, `ServerPlayerMixin`; client `client.CameraMixin`.
  - `letmesleep.neoforge.mixins.json`: common `ServerPlayerNeoForgeMixin`.
- **Pack overrides:** None under `pack/`.
- **Runtime configs:**
  - `letmesleep-server.toml`:
    - `[going_to_sleep]`: `instant_sleeping = false`, `allow_sleeping_during_rain = true`.
    - `[going_to_sleep.bed_checks]`: `remove_range_check = true`, `remove_monsters_nearby_check = false`, `remove_obstruction_check = false`.
    - `[going_to_sleep.nearby_monsters]`: `ignore_monsters_when_not_angry = true`, `ignore_monsters_outside_of_reach = true`, `ignore_persistent_monsters = true`, `reveal_nearby_monsters = true`.
    - `[waking_up]`: `health_restored = 20`, `wake_up_time = 0`, `always_reset_weather_cycle = true`, `hunger_consumed = 1`.
  - `letmesleep-client.toml`: `falling_asleep_animation = true`.

## Technical behaviour

- `pack.mcmeta` declares `pack_format = 48` (`supported_formats = [0, 2147483647]`).
- Ships `3` `data_maps` plus tags under `damage_type/`, `entity_type/`, and `mob_effect/`.

## Integrations

- **Required:** `puzzleslib` and bundled `neoforgedatapackextensions`.

## Evidence

- `pack/mods/let-me-sleep.pw.toml` (`LetMeSleep-v21.1.0-mc1.21.1-NeoForge.jar`, sha1 `7992248cc56a5071e50c0dce4b28152d5a310d2e`, CurseForge `322764` / `8351869`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `pack.mcmeta`, and mixin config lists from dossier.
- Runtime configs: `letmesleep-{server,client}.toml`.
