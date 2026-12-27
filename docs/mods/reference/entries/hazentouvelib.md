+++
path = "mods/hazentouvelib.pw.toml"
kind = "library"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-27
gaps = []
+++

# HazentouveLib

Shared library for Hazen's Iron's Spells addons. It is not only code: it registers three extra spell schools (Radiance, Shadow, Cosmic) with their attributes, runes and upgrade orbs, one fire block, one status effect, and a wing curio slot. [Hazen 'N Stuff](hazen-n-stuff.md) is the only installed mod that declares it as a dependency and supplies nearly everything that uses it. [Mana Sub Zero](mana-sub-zero.md) also calls its classes but does not declare it, so removing the library would break both.

Players notice the schools, the runes and orbs, and pink fire on End Stone. The rest is invisible.

## In this pack

- No pack file configures or overrides it. It has no config file of its own.
- **Reachable:** the three runes, the three upgrade orbs, the three schools, the Hexed effect, the wing slot, and Ender Fire (by lighting ordinary End Stone, see below).
- **Creative-only:** `hazentouvelib:ender_igniter`, `hazentouvelib:crude_metal`, `hazentouvelib:crude_metal_block`, `hazentouvelib:steel_block`, `hazentouvelib:steel_nugget`, `hazentouvelib:steel_ingot`. No recipe, loot table, trade or code path gives them. The two blocks only drop themselves when mined.
- `hazentouvelib:steel_ingot` counts as `c:ingots/steel`, so it would work in the pack's steel recipes, but Almost Unified hides it and makes `alltheores:steel_ingot` instead. The nugget and block carry no steel tags and craft nothing. There is no recipe between ingot, nugget and block.
- **Registered but unused by any installed mod:** ender-fire and soul-fire spell damage (`HLSpellDamageSource`), the "explosions leave ender fire" flag, the mithril tool tier, the mace-staff, magic-axe and magic pickaxe-axe base classes, and ability keys 2 to 5. The plain pickaxe-axe base is used: Hazen 'N Stuff's craftable Pickaxe Axe (`hazennstuff:pickaxe_axe`, `hazennstuff:pickaxe_axe_divine_gold`) is built on it.

## Items and gear

| Name | ID | How to get it | What it does |
|---|---|---|---|
| Radiance Rune | `hazentouvelib:radiance_rune` | Blank Rune surrounded by 8 radiance focus items. The only radiance focus is `hazennstuff:glowing_mushroom` (any mushroom + `hazennstuff:prismatic_shard` makes 2; also in the shared Iron's focus loot) | Used by 13 Hazen 'N Stuff recipes, including the Glassweaver set. Jewelry material: +2.5% Radiance Spell Power (multiplied total), quality 1.5 |
| Shadow Rune | `hazentouvelib:shadow_rune` | Blank Rune and 8 shadow focus items: `hazennstuff:shadow_scale` (extra Phantom loot) or `hazennstuff:nightmare_fuel` (extra Wither Skeleton loot, and the shared Iron's focus loot) | Used by 23 Hazen 'N Stuff recipes, including the Elder Guardian set. Jewelry material: +2.5% Shadow Spell Power, quality 1.5 |
| Cosmic Rune | `hazentouvelib:cosmic_rune` | Blank Rune and 8 `hazennstuff:stardust`, or a rare Void Wanderer drop (`hazennstuff:void_wanderer`: 2.5% on a player kill, more with Looting). Stardust is that mob's common drop, 0 to 1 each, and is in the shared Iron's focus loot | Used by 11 Hazen 'N Stuff recipes, including the Astraconic Weaver set. Jewelry material: +2.5% Cosmic Spell Power, quality 1.5 |
| Radiance, Shadow and Cosmic Upgrade Orbs | `hazentouvelib:{radiance,shadow,cosmic}_upgrade_orb` | Iron's plain Upgrade Orb surrounded by 8 matching runes. From scratch that is 64 focus items and 8 Blank Runes per orb | Iron's upgrade orbs worth +5% spell power of that school (multiplied base) per upgrade |
| Ender Igniter | `hazentouvelib:ender_igniter` | Creative only | Unbreakable flint and steel that places Ender Fire on any surface that can hold fire. Tooltip: "Lights ender fire." |
| Crude Metal | `hazentouvelib:crude_metal` | Creative only | No use |
| Crude Metal Block | `hazentouvelib:crude_metal_block` | Creative only | Decoration. Hardness 0.8, needs a stone pickaxe |
| Steel Ingot | `hazentouvelib:steel_ingot` | Creative only, hidden by Almost Unified | Accepted as `c:ingots/steel` |
| Steel Nugget | `hazentouvelib:steel_nugget` | Creative only | No use |
| Steel Block | `hazentouvelib:steel_block` | Creative only | Decoration. Hardness 0.8, needs a stone pickaxe |

**The focus items also pick the school in Iron's Scroll Forge.** Glowing Mushroom forges Radiance scrolls. Shadow Scale or Nightmare Fuel forges Shadow scrolls, now including Wither Skull. Stardust forges Cosmic scrolls, now including Black Hole and Starfall. The old Blood and Ender focuses no longer give those three spells.

Any of the three runes plus a Shriving Stone (`irons_spellbooks:shriving_stone`) turns back into a Blank Rune.

**Steel jewelry** (`hazentouvelib:steel`, a material for [Iron's Gems 'n Jewelry](irons-jewelry.md)) accepts any `c:ingots/steel`, so the pack's normal steel works. Quality 1. What it adds depends on the kind of bonus the jewelry pattern has: +3 armor for attribute bonuses, Resistance for good effects, Rend for harmful effects, or knockback (base strength 3) for action bonuses.

**Wing slot.** The library adds one Curios slot named Wings (`wing`) to players. In this pack it accepts three Hazen 'N Stuff items, and **none that a player can obtain gives flight**:

- `hazennstuff:arbitrium_wings` is craftable and the recipe uses up an Elytra, but the item does not let the wearer glide. Its code looks up the [Caelus](caelus.md) flight attribute and never adds it. It is a cosmetic that plays a flight animation, and cancels fall distance, while something else (such as an Elytra in the chest slot) keeps the player gliding.
- `hazennstuff:angel_wings` and `hazennstuff:fallen_angel_wings` have no recipe or loot. They use the library's base wing class, which does grant elytra flight through Caelus, cancels fall distance while gliding, and starts gliding **by itself** as soon as the wearer is falling, not on the ground and not in water.

## Abilities and progression

| Name | ID | What it does here |
|---|---|---|
| Radiance school | `hazentouvelib:radiance` | Spells: Prismatic Shift, Terraprismic Barrage, Syringe Barrage, Call Forth Terraprisma (all `hazennstuff`). Death message: "was overwhelmed by the light..." |
| Shadow school | `hazentouvelib:shadow` | Spells: Arcane Cards, Night's Edge Strike, Shadow Reaver, Umbrashift Barrage (all `hazennstuff`), plus Iron's own **Wither Skull**, which Hazen 'N Stuff moves out of Blood by default |
| Cosmic school | `hazentouvelib:cosmic` | Spells: Shooting Star, Moonkissed, Cosmic Bolt, Evercomet Barrage (all `hazennstuff`), plus Iron's own **Black Hole** and **Starfall**, moved out of Ender by default |
| Hexed | `hazentouvelib:hexed` | Harmful effect. Each time a hexed **player** starts a spell, they take 15% of their max health (at least 1) as `corrupt_magic` damage, which ignores armor, shields, enchantments, effects and resistance. Mobs that cast are not hurt by it |
| Ender Fire | `hazentouvelib:ender_fire` | Pink fire, light level 10. See below |

Each school has a spell power and a magic resist attribute (`hazentouvelib:{radiance,shadow,cosmic}_{spell_power,magic_resist}`), default 1.0, range 0 to 10, added to every living entity type. The generated AttributeFix files leave those ranges alone.

Moving the three Iron's spells means Blood gear no longer boosts Wither Skull and Ender gear no longer boosts Black Hole or Starfall. The matching Shadow and Cosmic gear does.

**Apotheosis affixes.** [Iron's Apothic](apotheosis-x-irons-spellbooks-compat.md) has affixes for Radiance and Shadow, but none for Cosmic. On melee weapons, staves and (except the mana one) spellbooks they give spell power (from 2% on common to at least 10% on mythic), cheaper spells of that school (from 5% to at least 20%), and +1 spell level from rare up.

**Where Hexed comes from.** The Shadow Reaver spell applies it for 5 seconds to every living thing except the caster within 4 blocks of where the projectile lands, allies included, whether it hits a creature or a block. The Scroll Sheath curio applies it for 5 seconds when its ability triggers, and hits an already hexed target for 1.5 times the damage. Both are in [Hazen 'N Stuff](hazen-n-stuff.md). It works as an anti-mage debuff in player fights.

The same `hazentouvelib:corrupt_magic` damage is the price of two Hazen 'N Stuff spells: Violent Regurgitation costs the caster 40% of current health, and Prismatic Shift 50% of max health when cast during Chaos State.

**Ender Fire.** A mixin on `BaseFireBlock.getState` turns any fire placed on `minecraft:end_stone` into Ender Fire. That covers flint and steel, fire charges, fireballs and lightning, so players can make it without the igniter.

- It never burns out on End Stone (or on the dimension's normal infinite-burn blocks), and it spreads to flammable neighbours like normal fire.
- Standing in it deals 0.2 `ender_fire` damage per hit and adds 3 ticks of ender burning for every tick of contact. Burning drops by 1 per tick, so time in the fire adds up.
- After leaving, the victim takes normal vanilla burn damage until the timer ends, with a pink flame overlay in place of the orange one. The library defines a stronger percent-of-health burn, but nothing calls it.
- Water pauses it rather than putting it out. Vanilla clears the burn at the start of each tick in water, so no burn damage lands there, but the library sets it again at the end of the tick. The timer falls 3 per tick in water instead of 1, and whatever is left keeps burning on land.
- It counts as fire damage, so Fire Resistance and fire-immune mobs ignore it. Fire Protection shortens the added burn, from 3 ticks to 2 at level III, 1 at V and 0 at VII. This pack's Apotheosis config allows it up to IX.
- It only affects living entities. Dropped items inside it are not burned by the block.
- No mob is on its immunity list (`hazentouvelib:ender_fire_immune` does not exist in the final tags).

## Creatures and NPCs

The library adds no creatures. It changes vanilla Endermen and holds two base classes.

| Name | ID | What the library does |
|---|---|---|
| Enderman | `minecraft:enderman` | Every Enderman now attacks "astral constructs" on sight. The only member is the Void Wanderer (`hazennstuff:void_wanderer`, 150 health, 10 armor, 8 damage), which in turn attacks every mob that is not an astral construct. The two fight wherever they meet, and the Wanderer spawns in 31 End biomes |
| Servant of Ender | `hazennstuff:servant_of_ender` | Enderman behaviour from the library: stare aggro, teleporting, projectile dodging, water damage, and calm while the player wears a Carved Pumpkin. Attacks every mob that is not a spawn of ender |
| The Recluse | `hazennstuff:the_recluse` | Teleports, dodges projectiles and is hurt by water in the same way, but staring at it does nothing and the pumpkin makes no difference. It trades with players and turns on one only after being hurt by them. It is not peaceful to others: it attacks every mob that is not a spawn of ender |

## Integrations

- [Hazen 'N Stuff](hazen-n-stuff.md): declares it as required. The library's item tags decide which spellbooks and armor accept its enchantments, and its item rarities colour the names. Supplies the focus items, spells, armor, wings and mobs. Its Garments of the First Flamebearer armor uses the library's Ability 1 key (H by default).
- [Mana Sub Zero](mana-sub-zero.md): uses its tags and one of its custom item rarities.
- [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md): required. Hosts the schools, orbs and focus tag.
- [Iron's Gems 'n Jewelry](irons-jewelry.md): four extra materials.
- [Curios](curios.md) and [Caelus](caelus.md): the wing slot, and flight for the two unobtainable wings.
- [Iron's Apothic](apotheosis-x-irons-spellbooks-compat.md): Radiance and Shadow affixes, only loaded when this library is present.
- [Additional Attributes](additional-attributes.md) generates its own per-school attributes for the three schools.

## Needs a runtime test

- Whether flint and steel on End Stone gives Ender Fire in this pack, since other installed mods also patch fire placement (Prometheus, Moonlight, Create Crafts & Additions). Their code does not appear to undo it.
- That the burn really pauses in water and resumes afterwards. The order comes from reading `Entity.baseTick` and the library's end-of-tick handler.

## Evidence

- Schools and attributes: `Registries/HLSchoolRegistry`, `HLAttributeRegistry`. Spell membership: the `HLSchoolRegistry` references in each Hazen 'N Stuff spell class, and `HnSSpellEvents.modifySpellSchool` for the three Iron's spells.
- Hexed: `Setup/HLServerEvents.onPlayerCastEvent`; applied in `hazennstuff` `ShadowReaver` and `ScrollSheath.handleAbility`.
- Ender Fire: `Blocks/EnderFire/EnderFireBlock` (`entityInside`, `tick`), `EnderFireData` (`serverTick`, `addEnderFireTicks`), `Mixins/Blocks/AbstractFireMixin`, tag `hazentouvelib:ender_fire_base_block` = `minecraft:end_stone`.
- Endermen: `Mixins/Entities/EnderManMixin`, `Entities/AbstractSpellCastingEnderman`, `hazennstuff` `TheRecluseEntity.registerGoals`, runtime tags `hazentouvelib:astral_construct` and `hazentouvelib:spawns_of_ender`.
- Client mixins (`EntityRenderDispatcherMixin`, `InGameOverlayRendererMixin`) only swap the flame art.
- Wings: `Items/Curios/Wings/WingCurioItem.curioTick`, `data/hazentouvelib/curios/`, and the bytecode of `hazennstuff` `ArbitriumWings.getAttributeModifiers`, which discards the Caelus attribute and returns an empty map.
- Scroll Forge: `irons_spellbooks` `ScrollForgeMenu.setupResultSlot` and `SchoolRegistry.getSchoolsFromFocus`. Affixes: `data/irons_apothic/affixes/elemental/school_radiance/` and `school_shadow/`.
- Orb and jewelry numbers: `data/hazentouvelib/irons_spellbooks/upgrade_orb_type/`, `data/hazentouvelib/irons_jewelry/material/`.
