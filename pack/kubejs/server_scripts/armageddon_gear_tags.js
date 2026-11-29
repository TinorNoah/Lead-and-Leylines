// Maps modded progression weapons, tools, and armor into Armageddon's verified
// `forge:*_tools` and `forge:*_armor` tier tags so no modded combat/power item
// bypasses the 12-Keeper progression chain.

ServerEvents.tags('item', event => {
  // Tier 1: Iron Keeper (The Iron Colossus)
  event.add('forge:iron_tools', [
    /^simplyswords:iron_/,
    /^mekanismtools:bronze_/,
    /^mekanismtools:lapis_lazuli_/,
    /^mekanismtools:osmium_/,
  ])
  event.add('forge:iron_armor', [
    /^mekanismtools:bronze_.*(helmet|chestplate|leggings|boots)$/,
    /^mekanismtools:lapis_lazuli_.*(helmet|chestplate|leggings|boots)$/,
    /^mekanismtools:osmium_.*(helmet|chestplate|leggings|boots)$/,
  ])

  // Tier 2: Emerald Keeper (Arion, Tyrant of the Emerald Wrath)
  event.add('forge:emerald_tools', [
    /^twilightforest:ironwood_(sword|pickaxe|axe|shovel|hoe)$/,
    /^twilightforest:steeleaf_(sword|pickaxe|axe|shovel|hoe)$/,
    /^twilightforest:knightmetal_(sword|pickaxe|axe)$/,
    /^simplyswords:gold_/,
    /^marvel:captain_america_shield$/,
    /^marvel:wolverine_claws$/,
  ])
  event.add('forge:emerald_armor', [
    /^twilightforest:(ironwood|steeleaf|knightmetal)_(helmet|chestplate|leggings|boots)$/,
    /^aquamirae:three_bolt_(helmet|chestplate|leggings|boots)$/,
    /^marvel:(captain_america|spider_man|spider_gwen|daredevil)_.*(helmet|chestplate|leggings|boots)$/,
  ])

  // Tier 3: Diamond Keeper (Eldorath, the Ancient Builder)
  event.add('forge:diamond_tools', [
    /^twilightforest:fiery_(sword|pickaxe)$/,
    /^iceandfire:dragonbone_(sword|pickaxe|axe|shovel|hoe|bow)/,
    /^simplyswords:diamond_/,
    /^betternether:cincinnasite_.*(sword|pickaxe|axe|shovel|hoe)/,
    /^betternether:nether_ruby_(sword|pickaxe|axe|shovel|hoe)/,
    /^mekanismtools:refined_glowstone_(sword|pickaxe|axe|shovel|hoe)/,
    /^mekanismtools:refined_obsidian_(sword|pickaxe|axe|shovel|hoe)/,
  ])
  event.add('forge:diamond_armor', [
    /^twilightforest:(fiery|phantom|yeti|arctic)_(helmet|chestplate|leggings|boots)$/,
    /^iceandfire:armor_(red|bronze|green|gray|blue|white|sapphire|silver|electric|amethyst|copper|black)_(helmet|chestplate|leggings|boots)$/,
    /^betternether:(cincinnasite|nether_ruby)_(helmet|chestplate|leggings|boots)$/,
    /^mekanismtools:(refined_glowstone|refined_obsidian)_(helmet|chestplate|leggings|boots)$/,
    /^marvel:ant_man_.*(helmet|chestplate|leggings|boots)$/,
  ])

  // Tier 4: Netherite Keeper (Zoranth, the Forgotten One)
  event.add('forge:netherite_tools', [
    /^deeperdarker:warden_(sword|pickaxe|axe|shovel|hoe)$/,
    /^iceandfire:dragonsteel_(fire|ice|lightning)_(sword|pickaxe|axe|shovel|hoe)$/,
    /^betterend:(terminite|aeternium)_(sword|pickaxe|axe|shovel|hoe)$/,
    /^simplyswords:netherite_/,
    /^simplyswords:runic_/,
    /^marvel:adamantium_claws$/,
  ])
  event.add('forge:netherite_armor', [
    /^deeperdarker:warden_(helmet|chestplate|leggings|boots)$/,
    /^iceandfire:dragonsteel_(fire|ice|lightning)_(helmet|chestplate|leggings|boots)$/,
    /^betterend:(terminite|aeternium)_(helmet|chestplate|leggings|boots)$/,
    /^eternal_starlight:(thermal_springstone|deepsilver)_(helmet|chestplate|leggings|boots)$/,
    /^marvel:black_panther_.*(helmet|chestplate|leggings|boots)$/,
  ])

  // Tier 5: Elvenite Keeper (The Elvenite Paladin)
  event.add('forge:elvenite_tools', [
    /^cataclysm:(the_incinerator|soul_render|meat_shredder|laser_gatling|void_forge|tidal_claws|infernal_forge|gauntlet_of_guard|gauntlet_of_bulwark|gauntlet_of_maelstrom|wrath_of_the_desert|ceraunus|astrape)$/,
    /^mekanism:meka_tool$/,
    /^marvel:(mjolnir|stormbreaker)$/,
  ])
  event.add('forge:elvenite_armor', [
    /^cataclysm:(ignitium|cursium)_(helmet|chestplate|elytra_chestplate|leggings|boots)$/,
    /^eternal_starlight:(aethersent|starlit_diamond)_(helmet|chestplate|leggings|boots)$/,
    /^mekanism:mekasuit_(helmet|bodyarmor|pants|boots)$/,
    /^marvel:.*(mark_|war_machine|thor|vibranium).*(helmet|chestplate|leggings|boots)$/,
  ])

  // Tier 6+: Voiderite Keeper (Vaedric, the Fallen Wanderer)
  event.add('forge:voiderite_tools', [
    /^modern_industrialization:quantum_sword$/,
  ])
  event.add('forge:voiderite_armor', [
    /^modern_industrialization:quantum_(helmet|chestplate|leggings|boots)$/,
    /^advanced_ae:quantum_(helmet|chestplate|leggings|boots)$/,
  ])
})
