// Remove broken upstream tag references that are missing from registries so
// minecraft:needs_stone_tool (and its downstream tool-tier tags) and
// smartstock:farmer_harvestable load cleanly without LMFT warnings.
ServerEvents.tags('block', event => {
  event.remove('minecraft:needs_stone_tool', [
    'industrialforegoingextra:breeding_chamber',
    'industrialforegoingextra:bee_spawner',
    'industrialforegoingextra:bee_fishing_device',
    'industrialforegoingextra:bee_converter',
  ])

  event.remove('smartstock:farmer_harvestable', '#c:crops')
})

// Arcane Kinetics turns Iron's Spells blood into Create Wizardry blood in every fluid stack, so
// Mekanism lists two identical prefilled tanks and crashes the creative inventory. Mekanism skips
// hidden fluids. Drop this if Arcane Kinetics or Create Wizardry leaves the pack.
ServerEvents.tags('fluid', event => {
  event.add('c:hidden_from_recipe_viewers', 'irons_spellbooks:blood')
})
