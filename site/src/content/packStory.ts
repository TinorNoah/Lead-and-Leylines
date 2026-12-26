export const JVM_ARGS_SNIPPET = `-XX:+UseG1GC
-XX:+ParallelRefProcEnabled
-XX:MaxGCPauseMillis=200
-XX:+UnlockExperimentalVMOptions
-XX:+DisableExplicitGC
-XX:+AlwaysPreTouch
-XX:G1NewSizePercent=30
-XX:G1MaxNewSizePercent=40
-XX:G1HeapRegionSize=8M
-XX:G1ReservePercent=20
-XX:G1HeapWastePercent=5
-XX:G1MixedGCCountTarget=4
-XX:InitiatingHeapOccupancyPercent=15
-XX:G1MixedGCLiveThresholdPercent=90
-XX:G1RSetUpdatingPauseTimePercent=5
-XX:SurvivorRatio=32
-XX:+PerfDisableSharedMem
-XX:MaxTenuringThreshold=1
-Dfml.loginTimeout=150
-Dfml.readTimeout=150`;

export const FAQ_ITEMS = [
  {
    q: "Why shouldn’t I give the game 12 GB on a 16 GB PC?",
    a: "Java needs about 2 GB on top of what you set, and your graphics card and Windows need some too. Go too high and the PC starts swapping to disk, which stutters or crashes the game. Use 8 to 9 GB on a 16 GB PC, and 10 to 12 GB if you have 24 GB or more.",
  },
  {
    q: "Can I play only the machines, or only the magic?",
    a: "Early on, yes. You can lean on factories and guns, or on spells and rituals. Later quests need both.",
  },
  {
    q: "Why can’t I get into the Nether or the Twilight Forest?",
    a: "They’re locked until you beat the right Keeper: Arion for the Twilight Forest, Eldorath for the Nether. Once someone on your team has done it, everyone can go.",
  },
  {
    q: "Is there a public server or a Discord?",
    a: "Not yet. You can host your own: each GitHub release includes a server zip.",
  },
  {
    q: "What is Lead and Leylines Patches?",
    a: "A small mod we make ourselves. It fixes problems that only show up when these particular mods run together.",
  },
];

export { PACK_CREDITS } from "@/content/credits";
