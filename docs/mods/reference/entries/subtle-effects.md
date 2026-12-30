+++
path = "mods/subtle-effects.pw.toml"
kind = "client"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Subtle Effects

Subtle Effects (`subtle_effects`, `SubtleEffects-neoforge-1.21.1-1.15.3.jar`, `client` side, `All rights reserved`, author `MincraftEinstein`) adds ambient particles and subtle sound details across blocks, items, entities, and environments (`0` TSV rows, `858` outer jar files, `0` data, `338` assets, `384` main decompiled Java files).

## In this pack

- **Build:** `SubtleEffects-neoforge-1.21.1-1.15.3.jar` (`sha1:886b352836f2453ed73e6b7b3142fdf34a6cdd72`, direct ForgeCDN URL `files/9671/909/SubtleEffects-neoforge-1.21.1-1.15.3.jar` with no `[update]` table in `pack/mods/subtle-effects.pw.toml`, `side = "client"`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "subtle_effects"`, `version = "1.15.3"`, `displayName = "Subtle Effects"`, `pack_format = 34`, `29`-line access transformer. Bundles `mixinconstraints 1.1.0` (`19` decompiled files).
- **Dependencies:** Requires `neoforge` `[21.1.200,)`, `minecraft` `[1.21.1, 1.21.2)`, and `fzzy_config` `[0.7.7+1.21,)` (`side = "CLIENT"`).
- **Mixins (`com.moulberry.mixinconstraints.ConstraintsMixinPlugin`, `required: true`, `defaultRequire = 1`):** `32` common + `100` client = `132` mixins (`0` server):
  - `subtle_effects.mixins.json`: `29` common + `92` client.
  - `subtle_effects.neoforge.mixins.json`: `3` common (`common.NeoForgeEnchantmentMenuMixin`, `common.NeoForgeStonecutterMenu$2Mixin`, `common.block.dispenser.NeoForgeShearsDispenseItemBehaviorMixin`) + `8` client (`client.ClientPacketListenerMixin`, `client.NeoForgeMultiPlayerGameModeMixin`, `client.compat.BetterModListModSearchMixin`, `client.compat.ModListScreenMixin`, `client.entity.NeoForgeClientEntityMixin`, `client.fluid.FluidTypeMixin`, `client.item.NeoForgeSpawnEggItemAccessor`, `client.particle.NeoForgeParticleEngineMixin`).
- **Pack overrides:** None under `pack/config/`.
- **Doc drift:** `docs/mods/performance.md:45` still lists `SubtleEffects-neoforge-1.21.1-1.15.1.jar`, whereas the installed jar is `1.15.3`.

## Technical behaviour

- Registers ambient visual/particle and sound effects gated through Fzzy Config (`[modProperties] fzzy_config = "subtle_effects"`), using `mixinconstraints` for conditional compatibility mixins.

## Integrations

- **Fzzy Config:** Required configuration library (`>= 0.7.7+1.21`).

## Evidence

- `pack/mods/subtle-effects.pw.toml` (`SubtleEffects-neoforge-1.21.1-1.15.3.jar`, sha1 `886b352836f2453ed73e6b7b3142fdf34a6cdd72`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/jarjar/metadata.json`, and `subtle_effects*.mixins.json`.
