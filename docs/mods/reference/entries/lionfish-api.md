+++
path = "mods/lionfish-api.pw.toml"
kind = "library"
status = "verified"
evidence = ["code", "runtime-data"]
checked = 2026-12-26
gaps = []
+++

# Lionfish API

Model and animation library by L_Ender. [L_Ender's Cataclysm](lendercataclysm.md) requires it: 82 of its 123 model classes (bosses, mobs, altars, weapons, projectiles) are built on it, and Ender Guardian, Ignis, the Harbinger, and the Leviathan also time their attacks with it. The models of others (Netherite Monstrosity, Maledictus, Scylla, The Prowler, the Draugr family, Kobolediator) are plain vanilla-style models that do not touch it. It registers no items, blocks, entities, or commands. Players never see it directly.

## In this pack

- Required on client and server. Cataclysm lists it as a required dependency (version 3.1), so NeoForge refuses to start the pack without it.
- No config file, and nothing under `pack/` touches it.
- The jar holds an "optifine" warning screen (`STOP USING OPTIFINE`, with links to Xenon and Oculus). It opens on the first title screen only when the class `net.optifine.Config` exists, so it does not appear in this pack.

## Technical behaviour

| Part | What it does | Used here by |
|---|---|---|
| `IAnimatedEntity`, `Animation`, `AnimationHandler`, `AnimationAI` | Tick-timed attack animations. The server picks an animation, sends its index to every player tracking the entity (`lionfishapi:animation_message`), and counts ticks. Attack goals fire their hits on set ticks. | Cataclysm's Ender Guardian, Ender Golem, Ignis, Ignited Revenant, Harbinger, Leviathan, Amethyst Crab, Coral Golem, the Deeplings, Lionfish, Koboleton, Endermaptera, Watcher, and the pet Modern Remnant and Baby Leviathan |
| `AdvancedModelBox`, `AdvancedEntityModel`, `ModelAnimator`, `AdvancedAnimations` | Client model parts and keyframe playback | The 82 Cataclysm models above. The keyframe part (`AdvancedAnimations`) drives only Wadjet, Coralssus, the sandstorms, the Phantom Halberd, the Axe Blade, the Door of Seal, and the Boss Respawner. |
| `LegSolver` | Reads the block height under each leg so big models stand on slopes | Clawdian, Ancient Remnant |
| `DynamicChain` | Physics for hanging or trailing model parts | Wadjet |
| `EntityMixin` on `Entity.move` | For any living entity that is not moving up, looks for fluid within one block and posts `StandOnFluidEvent`. If a listener cancels it, the entity stands on the fluid surface with fall distance reset. | One listener: Cataclysm's Ignitium Boots. Any living wearer, mobs included, walks on lava, and sneaking sinks. |
| `ItemBlockRenderTypesMixin` on `getRenderLayer(FluidState)` | Posts `EventGetFluidRenderType` so a mod can change a fluid's render layer | No installed mod listens |

The library has no gameplay of its own. Lava walking is the only player-visible effect that comes through its mixins, and Cataclysm decides who gets it.

The animation packet is registered as optional, so this mod alone does not block a client that lacks it. Cataclysm still requires it.

`AnimationHandler.updateAnimations` posts one `AnimationEvent.Start` object but reads the animation from a second, unposted one. A listener can cancel an animation but cannot swap it. No installed mod tries to.

## Integrations

| Mod | Link |
|---|---|
| [L_Ender's Cataclysm](lendercataclysm.md) | Hard dependency. The only mod whose metadata asks for this library. |
| [Cataclysm & Nouveau](cataclysm-nouveau.md) | Plays Ignis, Ender Guardian, and Harbinger animations for its glyphs. Its `HarbingerAnimationMixin` patches `AnimationHandler.sendAnimationMessage` so its hidden spell copies of those bosses set the animation but send no packet. |
| [Cataclysm epicfight stun compat](cataclysm-epicfight-stun-compat.md) | Two Leviathan mixins use the `Animation` type |
| [AllTheLeaks](alltheleaks.md) | `ModelAnimatorMixin` clears the entity held by each `ModelAnimator` when the client changes level, which fixes a memory leak in this library |
| [Check Engine](check-engine.md) | Has `lionfishapi` in its shared-library list (`CrashRules.SHARED`), which it uses to leave libraries out when it names crash suspects |

## Evidence

- Jar `lionfishapi-3.1.jar`, sha1 matches `pack/mods/lionfish-api.pw.toml`.
- `LionfishAPI.setupPackets`, `AnimationHandler`, `AnimationMessage`, `mixin/EntityMixin.fluidCollision`, `mixin/client/ItemBlockRenderTypesMixin`, `client/event/ClientSetUp`.
- Consumers: a scan of every installed jar, and the jars bundled inside them, for `lionfishapi` in class files and mod metadata.
- Lava walking: Cataclysm `ServerEventHandler.StandOnFluidEventEvent` (feet item is `IGNITIUM_BOOTS`, not sneaking, fluid is lava or flowing lava).
- Leak fix: AllTheLeaks `mixin/core/main/ModelAnimatorMixin`, issue entry `lionfishapi/UntrackedIssue001`.
