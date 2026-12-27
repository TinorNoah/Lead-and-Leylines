+++
path = "mods/irons-lib.pw.toml"
kind = "library"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-27
gaps = []
+++

# Iron's Lib

Shared library for Iron's mods. [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) and [Iron's Gems 'n Jewelry](irons-jewelry.md) need it. Players can meet three things directly: a Transmog Table that changes how armor looks, a Patreon Statue block, and eight combat and utility attributes that show up on gear. It also gives burning entities a blue flame when soul fire lit them.

## In this pack

- No pack file configures or overrides it, and it has no config file. AttributeFix generates a file for each of its attributes and leaves the ranges alone.
- Both blocks are craftable. Much of the cosmetic content is locked to the mod author's Patreon supporters. The server checks this against a list it downloads. Five looks are free for everyone (below).
- **Not used by any installed item:** the charging-spear system. [Ace's Spell Utils](aces-spell-utils.md) has base classes for it, but no installed mod registers a spear.
- `irons_patreon_lib:player_statue` and `irons_patreon_lib:transmog_table` are leftovers from the mod's old name, "Patreon Lib". They have no item. They exist so old worlds load, and when mined they drop the current versions. The old table replaces itself with the new one when used.
- Removing the mod breaks Iron's Spells, Iron's Gems 'n Jewelry and their addons.

## Items and gear

| Name | ID | How to get it | What it does |
|---|---|---|---|
| Patreon Transmog Table | `irons_lib:transmog_table` (old: `irons_patreon_lib:transmog_table`) | Gold ingot above a Smithing Table | Put in one item that can be worn in an armor slot (elytra, carved pumpkins and heads count), pick a look, and apply it. Costs nothing and changes no stats. Can be removed again at the same table. Some looks can be dyed any color |
| Patreon Statue | `irons_lib:player_statue` (old: `irons_patreon_lib:player_statue`) | Stonecutter: 1 Chiseled Stone Bricks | Two-block-tall statue, 16 rotations. Shows a supporter's skin turned to stone, in one of 31 poses. Keeps its player and pose when mined |

**Free transmogs** (no Patreon status needed): Wizard Robes (all armor slots, dyeable), Wizard Hat, Pumpkin Head - Happy, Pumpkin Head - Sad, and Merrymancer Hat (all helmet only; both hats are dyeable).

**Supporter-only transmogs** (Acolyte tier or higher): Red Rogue, Silver Sorcerer (chestplate only), Adventurer, Witch-Hunter, Traveler, Ruby Warrior, Onyx Shadow, Sapphire Scholar, Autumn Knight, Merrymancer. The table lists them for everyone but refuses to apply them. Armor that already has one shows "Missing transmog permissions" and renders as normal armor when the wearer lacks the tier.

**Statue rules.** Use a name tag carrying a supporter's Minecraft name on the statue to set the skin (Wizard tier or higher; the tag is used up). Once a name is set, crouch and right-click to choose or mirror the pose. A statue with no name opens an empty "Unknown" screen with no poses, and shows a plain stand-in figure. Any other name does nothing. An operator can force a name with `/irons_lib statue set_player`, but the client still only draws skins of supporters at that tier, so everyone else shows as the plain default statue. A statue of a story character is therefore not possible with this block. The poses include a few jokes: "Him", "Dinnerbone", "Marionette", "Dafoe I" and "Dafoe II".

## Dimensions, biomes and structures

The library has no structures of its own, but its structure processor fills in statues inside three Iron's Spells structures.

| Name | ID | What appears |
|---|---|---|
| Catacombs | `irons_spellbooks:catacombs` | Statues in the starting piece, an armor-stand room and a large crypt |
| Ice Spider Den | `irons_spellbooks:ice_spider_den` | Statue in one 5x5 decoration piece |
| Pyromancer Tower | `irons_spellbooks:pyromancer_tower` | Statues in two cellar dungeon rooms |

When such a piece generates, `irons_lib:randomize_player_statue` gives each statue the skin of a random real supporter (Wizard tier or higher) and a random pose. If the server has not downloaded the supporter list yet, the statue generates blank and stays that way until a player uses a name tag on it. Players will find stone figures of real people in these ruins; mining one returns it with its skin.

## Abilities and progression

Eight attributes, added to every living entity type.

| Name | ID | Default | Effect |
|---|---|---|---|
| Armor Pierce | `irons_lib:armor_pierce` | 0 | Ignores this many armor points of the target |
| Mining Speed | `irons_lib:mining_speed` | 100% | Multiplies block breaking speed |
| Experience Gained | `irons_lib:experience_gained` | 100% | Multiplies XP from mobs and mined blocks |
| Arrow Damage | `irons_lib:arrow_damage` | 100% | Multiplies damage from arrows and tridents |
| Projectile Damage | `irons_lib:projectile_damage` | 100% | Multiplies damage from every projectile. Stacks with Arrow Damage |
| Critical Damage | `irons_lib:crit_damage` | 100% | Adds the amount above 100% to the critical hit multiplier |
| Dodge Chance | `irons_lib:dodge_chance` | 100% (= no dodge) | The amount above 100% is the chance to cancel a hit completely, from any damage source, with a puff of smoke. The target then gets the usual brief after-hit protection (about half a second, against hits no stronger than the last one). Gear does not use this version here, see below |
| Healing Received | `irons_lib:healing_received` | 100% | Multiplies all healing |

**Attribute remap.** [Apothic Attributes](apothic-attributes.md) is installed and has the same stats. For Armor Pierce, Mining Speed, Experience Gained, Arrow Damage, Critical Damage and Dodge Chance, bonuses on worn or held items and on Curios are converted to the `apothic_attributes` version, so tooltips and totals line up with Apotheosis gear. Projectile Damage and Healing Received are not converted. Bonuses from potion effects are not converted either: they stay on the `irons_lib` attribute and multiply separately.

What the conversion changes in play:

- **Dodge from gear is Apothic's dodge.** It can avoid a melee hit from a nearby attacker or a projectile, not spells, area damage, fire or falls. The "any damage source" dodge in the table only happens if a command raises `irons_lib:dodge_chance`.
- **Arrow Damage** raises the arrow's base damage when it is fired.
- **Critical Damage** starts from Apothic's 150% and also counts for its random crits.

**Where the bonuses come from here.** Jewelry amounts are multiplied by the piece's quality.

- [Iron's Gems 'n Jewelry](irons-jewelry.md): Amethyst and Platinum +1 Armor Pierce, Gold and Peridot +10% Mining Speed, Lapis +10% Experience, Moonstone +10% Arrow Damage, Onyx +15% Critical Damage, Sapphire +3% Dodge (the only installed gear with dodge from this library).
- [Spellbooks of Twilight](spellbooks-of-twilight-irons-spells-x-the-twilight.md): Knightmetal jewelry +1 Armor Pierce, Steeleaf jewelry +5% Critical Damage.
- [Hazen 'N Stuff](hazen-n-stuff.md): jewelry made with an Archery Rune +75% Arrow Damage, with a Permafrost Shard or Solar Core +150% Critical Damage. Archery Upgrade Orb +5% Arrow Damage. Effects: Tyrant's Grace +100% and the Archer set bonus +10% Arrow Damage, Harmonized for Critical Damage, Dryad's Blessing +5% Healing Received. Its armor and curios add more.

## Technical behaviour

- **Charging spears (unused).** Any item with the `irons_lib:kinetic_weapon` data component can be held with right-click to charge. Damage is the attacker's base attack damage plus closing speed times the item's multiplier, and it can knock back or dismount. `irons_lib:attack_range` sets reach and `irons_lib:use_effects` lets the user sprint while charging. A script could give these components to an item without a new mod.
- **Soul fire look.** Burns started by soul fire blocks, or by addon code (Mana Sub Zero's Pyrium Chakram, 1.5 seconds), show a blue flame on the entity and on screen. It changes only the look, not the damage. `/irons_lib soulfire <targets> <seconds>` does the same for operators.
- **Supporter list.** The server fetches the list from `code.redspace.io` at start and every 5 minutes (it pauses while a dedicated server is empty). The request sends a random server ID saved with the world, the player count, whether the server is dedicated, and the mod version. If it fails, a copy saved in the world is used. The list also fills the credits pages of The Chronicle (`irons_spellbooks:chronicle`).
- **Mixins.** `LivingEntity.getDamageAfterArmorAbsorb` for Armor Pierce, `Item.use` and `getUseDuration` for spears, `Entity.setRemainingFireTicks` and `BaseFireBlock.entityInside` for soul fire. The rest are client rendering hooks for transmog, capes and spear poses.
- **Datapack hook.** Files under `data/<namespace>/irons_lib_attribute_remap/` (`from`, `to`) add more attribute remaps. The pack ships none.
- Operator commands: `/irons_lib statue generate`, `statue set_player`, `statue give_all` (one statue per listed supporter), `soulfire`.

## Integrations

- [GeckoLib](geckolib.md): required, draws the transmog armor.
- [Curios](curios.md) and [Apothic Attributes](apothic-attributes.md): attribute remap.
- [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md): statues in structures, the Tyros statue block, The Chronicle's names, and the Mining Speed part of its haste and slow effects.
- [Ace's Spell Utils](aces-spell-utils.md), [HazentouveLib](hazentouvelib.md) and [Mana Sub Zero](mana-sub-zero.md): armor rendering, soul fire and spear base classes.
- [ArcaneMag](arcanemag.md) and [Create: Wizardry](create-wizardry.md): both declare it as required.
- [Hazen 'N Stuff](hazen-n-stuff.md) and [Spellbooks of Twilight](spellbooks-of-twilight-irons-spells-x-the-twilight.md): use its attributes.

## Needs a runtime test

- Whether transmogs still show on the player with Epic Fight's animated models. The hook sits in the vanilla armor layer.
- Whether `/irons_lib statue generate` fails on a dedicated server. Its code uses client-only classes.
- How the `irons_lib` and Apothic versions of a stat add up when a potion effect and gear give the same bonus.

## Evidence

- `registry/IronsLibRegistries`, `transmog/TransmogManager` (looks, tiers, slots, dyes), `transmog/block/transmog_table/TransmogTableMenu`, `statue/block/statue_block/player/PlayerStatueBlock`, `statue/client/StatueTextureManager`, `statue/worldgen/RandomizePlayerStatueProcessor`.
- `attribute/AttributeEventsHandler`, `internal/mixin/CommonLivingEntityMixin`, `internal/compat/CompatHandler` (the six remaps), `internal/compat/curios/CuriosProxyImpl`.
- Dodge after conversion: Apothic Attributes `AttributeEvents.dodge`. Jewelry scaling: `irons_jewelry` `AttributeBonusType.modifier`. Statue screen without a name: `StatuePoseScreen.init`.
- `kinetic_weapon/KineticWeaponHandler`, `soulfire/SoulFireHooks`, `patreon/PatreonHandler`, `internal/registry/CommandHandler`.
- Statue placement: `irons_spellbooks` structure files containing `player_statue`, and its three `*_randomization` / `*_randomizer` processor lists.
- Users of the library: class references in the installed Iron's Spells addon jars.
