// Apokinetics prints a donation message in chat on join. Its "Don't Show Again" is saved per world
// and there is no config to turn it off everywhere, so drop the listener that sends it.
// Do this on login: client scripts first load before Apokinetics has registered the listener.
const $NeoForge = Java.loadClass('net.neoforged.neoforge.common.NeoForge')
const $DonationPrompt = Java.loadClass('com.fishguy129.apokinetics.client.DonationPromptClient')

ClientEvents.loggedIn(event => $NeoForge.EVENT_BUS.unregister($DonationPrompt))
