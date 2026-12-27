# People, floating instruments and the hologram of Bastion Zero. Run at the Anchor (0, floor, 0) of a placed structure.
# The fixed UUIDs and the tag make it safe to run again.
kill @e[tag=bastion_zero,distance=..80]
kill ba5710e0-0000-4000-8000-000000000001
kill ba5710e0-0000-4000-8000-000000000002
kill ba5710e0-0000-4000-8000-000000000003
kill ba5710e0-0000-4000-8000-000000000004
kill ba5710e0-0000-4000-8000-000000000005
kill ba5710e0-0000-4000-8000-000000000006
kill ba5710e0-0000-4000-8000-000000000007
kill ba5710e0-0000-4000-8000-000000000008
execute positioned ~3.5 ~1 ~31.5 rotated 25 0 run easy_npc preset import data easy_npc:preset/humanoid/commander_vance.npc.snbt ~ ~ ~ ba5710e0-0000-4000-8000-000000000001
execute positioned ~3.5 ~1 ~31.5 run tp ba5710e0-0000-4000-8000-000000000001 ~ ~ ~ 25 0
execute positioned ~-25.5 ~1 ~-28.5 rotated -45 0 run easy_npc preset import data easy_npc:preset/humanoid_slim/archivist_lyra.npc.snbt ~ ~ ~ ba5710e0-0000-4000-8000-000000000002
execute positioned ~-25.5 ~1 ~-28.5 run tp ba5710e0-0000-4000-8000-000000000002 ~ ~ ~ -45 0
execute positioned ~35.5 ~1 ~10.5 rotated 60 0 run easy_npc preset import data easy_npc:preset/humanoid/warden_kael.npc.snbt ~ ~ ~ ba5710e0-0000-4000-8000-000000000003
execute positioned ~35.5 ~1 ~10.5 run tp ba5710e0-0000-4000-8000-000000000003 ~ ~ ~ 60 0
execute positioned ~25.5 ~1 ~-27.5 rotated 90 0 run easy_npc preset import data easy_npc:preset/humanoid/dr_aris_solis.npc.snbt ~ ~ ~ ba5710e0-0000-4000-8000-000000000004
execute positioned ~25.5 ~1 ~-27.5 run tp ba5710e0-0000-4000-8000-000000000004 ~ ~ ~ 90 0
execute positioned ~-35.5 ~1 ~22.5 rotated -90 0 run easy_npc preset import data easy_npc:preset/humanoid/maren_tull.npc.snbt ~ ~ ~ ba5710e0-0000-4000-8000-000000000005
execute positioned ~-35.5 ~1 ~22.5 run tp ba5710e0-0000-4000-8000-000000000005 ~ ~ ~ -90 0
execute positioned ~20.5 ~1 ~28.5 rotated -130 0 run easy_npc preset import data easy_npc:preset/humanoid_slim/pell.npc.snbt ~ ~ ~ ba5710e0-0000-4000-8000-000000000006
execute positioned ~20.5 ~1 ~28.5 run tp ba5710e0-0000-4000-8000-000000000006 ~ ~ ~ -130 0
execute positioned ~-14.5 ~1 ~36.2 rotated 180 0 run easy_npc preset import data easy_npc:preset/humanoid/oren_vash.npc.snbt ~ ~ ~ ba5710e0-0000-4000-8000-000000000007
execute positioned ~-14.5 ~1 ~36.2 run tp ba5710e0-0000-4000-8000-000000000007 ~ ~ ~ 180 0
execute positioned ~-3.5 ~1 ~-35.5 rotated -60 0 run easy_npc preset import data easy_npc:preset/humanoid_slim/ilse_varn.npc.snbt ~ ~ ~ ba5710e0-0000-4000-8000-000000000008
execute positioned ~-3.5 ~1 ~-35.5 run tp ba5710e0-0000-4000-8000-000000000008 ~ ~ ~ -60 0

# Seven pieces of ground, leaning towards a gap in the middle
summon block_display ~1.99 ~3.05 ~-33.50 {Tags:["bastion_zero"],billboard:"fixed",brightness:{sky:15,block:15},block_state:{Name:"minecraft:grass_block"},transformation:{translation:[-.17f,-.17f,-.17f],scale:[0.34f,0.238f,0.34f],left_rotation:[0.000f,0.350f,0f,0.937f],right_rotation:[0f,0f,0f,1f]}}
summon block_display ~1.53 ~3.23 ~-32.51 {Tags:["bastion_zero"],billboard:"fixed",brightness:{sky:15,block:15},block_state:{Name:"minecraft:netherrack"},transformation:{translation:[-.17f,-.17f,-.17f],scale:[0.34f,0.238f,0.34f],left_rotation:[0.156f,0.218f,0f,0.963f],right_rotation:[0f,0f,0f,1f]}}
summon block_display ~0.10 ~3.05 ~-32.14 {Tags:["bastion_zero"],billboard:"fixed",brightness:{sky:15,block:15},block_state:{Name:"minecraft:end_stone"},transformation:{translation:[-.17f,-.17f,-.17f],scale:[0.34f,0.238f,0.34f],left_rotation:[0.195f,-0.078f,0f,0.978f],right_rotation:[0f,0f,0f,1f]}}
summon block_display ~-0.85 ~3.23 ~-33.00 {Tags:["bastion_zero"],billboard:"fixed",brightness:{sky:15,block:15},block_state:{Name:"minecraft:amethyst_block"},transformation:{translation:[-.17f,-.17f,-.17f],scale:[0.34f,0.238f,0.34f],left_rotation:[0.087f,-0.315f,0f,0.945f],right_rotation:[0f,0f,0f,1f]}}
summon block_display ~-0.99 ~3.05 ~-34.05 {Tags:["bastion_zero"],billboard:"fixed",brightness:{sky:15,block:15},block_state:{Name:"minecraft:packed_ice"},transformation:{translation:[-.17f,-.17f,-.17f],scale:[0.34f,0.238f,0.34f],left_rotation:[-0.087f,-0.315f,0f,0.945f],right_rotation:[0f,0f,0f,1f]}}
summon block_display ~0.10 ~3.23 ~-34.86 {Tags:["bastion_zero"],billboard:"fixed",brightness:{sky:15,block:15},block_state:{Name:"minecraft:smooth_sandstone"},transformation:{translation:[-.17f,-.17f,-.17f],scale:[0.34f,0.238f,0.34f],left_rotation:[-0.195f,-0.078f,0f,0.978f],right_rotation:[0f,0f,0f,1f]}}
summon block_display ~1.43 ~3.05 ~-34.40 {Tags:["bastion_zero"],billboard:"fixed",brightness:{sky:15,block:15},block_state:{Name:"minecraft:polished_deepslate"},transformation:{translation:[-.17f,-.17f,-.17f],scale:[0.34f,0.238f,0.34f],left_rotation:[-0.156f,0.218f,0f,0.963f],right_rotation:[0f,0f,0f,1f]}}

# Door plates
summon text_display ~0.5 ~6.9 ~25.94 {Tags:["bastion_zero"],billboard:"fixed",alignment:"center",background:0,shadow:1b,Rotation:[180f,0f],text:'{"text":"INTAKE","color":"#d3cdbd"}',transformation:{translation:[0f,0f,0f],scale:[1.3f,1.3f,1.3f],left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f]}}
summon text_display ~0.5 ~5.6 ~-23.94 {Tags:["bastion_zero"],billboard:"fixed",alignment:"center",background:0,shadow:1b,Rotation:[0f,0f],text:'{"text":"MAP ROOM","color":"#d3cdbd"}',transformation:{translation:[0f,0f,0f],scale:[1.3f,1.3f,1.3f],left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f]}}
summon text_display ~-19.2 ~5.4 ~-19.2 {Tags:["bastion_zero"],billboard:"fixed",alignment:"center",background:0,shadow:1b,Rotation:[-45f,0f],text:'{"text":"ARCHIVE","color":"#d3cdbd"}',transformation:{translation:[0f,0f,0f],scale:[1.3f,1.3f,1.3f],left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f]}}
summon text_display ~15.94 ~5.9 ~-20.5 {Tags:["bastion_zero"],billboard:"fixed",alignment:"center",background:0,shadow:1b,Rotation:[90f,0f],text:'{"text":"LABORATORY","color":"#d3cdbd"}',transformation:{translation:[0f,0f,0f],scale:[1.3f,1.3f,1.3f],left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f]}}
summon text_display ~-16.9 ~4.9 ~25.5 {Tags:["bastion_zero"],billboard:"fixed",alignment:"center",background:0,shadow:1b,Rotation:[-90f,0f],text:'{"text":"COMMONS","color":"#d3cdbd"}',transformation:{translation:[0f,0f,0f],scale:[1.3f,1.3f,1.3f],left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f]}}
summon text_display ~17.4 ~6.4 ~25.5 {Tags:["bastion_zero"],billboard:"fixed",alignment:"center",background:0,shadow:1b,Rotation:[90f,0f],text:'{"text":"WORKSHOP","color":"#d3cdbd"}',transformation:{translation:[0f,0f,0f],scale:[1.3f,1.3f,1.3f],left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f]}}
summon text_display ~28.9 ~1.4 ~3.05 {Tags:["bastion_zero"],billboard:"fixed",alignment:"center",background:0,shadow:1b,Rotation:[180f,0f],text:'{"text":"LISTENING GALLERY","color":"#d3cdbd"}',transformation:{translation:[0f,0f,0f],scale:[1.3f,1.3f,1.3f],left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f]}}
summon text_display ~-27.9 ~1.4 ~3.05 {Tags:["bastion_zero"],billboard:"fixed",alignment:"center",background:0,shadow:1b,Rotation:[180f,0f],text:'{"text":"LISTENING GALLERY","color":"#d3cdbd"}',transformation:{translation:[0f,0f,0f],scale:[1.3f,1.3f,1.3f],left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f]}}
