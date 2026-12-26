#!/usr/bin/env python3
"""Generate the Bastion Zero spawn hub structure (stdlib only, deterministic).

    python3 scripts/build_bastion_zero.py          # writes the .nbt into the datapack
    python3 scripts/build_bastion_zero.py out.nbt  # writes somewhere else

x is east, z is south, y=0 is the court floor and the Anchor stands at 0,0. The arrival
hall is south. pack/kubejs/server_scripts/bastion_zero.js places the result; people
and displays come from data/lead_leylines/function/bastion_zero/populate.mcfunction.
"""

from __future__ import annotations

import gzip
import json
import math
import random
import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/structure/bastion_zero.nbt"
R, Y_MIN, Y_MAX = 50, -16, 42  # half width, lowest and highest layer in the file
DATA_VERSION = 3955  # Minecraft 1.21.1

rng = random.Random(7)
V: dict[tuple[int, int, int], tuple] = {}
K = "kubejs:bastion_"
AIR = "minecraft:air"
DIRS = {"north": (0, -1), "south": (0, 1), "east": (1, 0), "west": (-1, 0)}
OPP = {"north": "south", "south": "north", "east": "west", "west": "east"}


OFFSET = [0, 0]


def shifted(dx, dz, draw):
    """Draw a building moved by dx, dz."""
    OFFSET[:] = dx, dz
    draw()
    OFFSET[:] = 0, 0


def b(x, y, z, block, nbt=None, **props):
    """Set one block. Bare names are vanilla."""
    x, z = x + OFFSET[0], z + OFFSET[1]
    if ":" not in block:
        block = "minecraft:" + block
    V[x, y, z] = (block, tuple(sorted((k, str(v).lower()) for k, v in props.items())), nbt)


def at(x, y, z):
    return V.get((x + OFFSET[0], y, z + OFFSET[1]), (AIR, (), None))[0]


def fill(x0, y0, z0, x1, y1, z1, block, **props):
    for x in range(min(x0, x1), max(x0, x1) + 1):
        for y in range(min(y0, y1), max(y0, y1) + 1):
            for z in range(min(z0, z1), max(z0, z1) + 1):
                b(x, y, z, pick(block), **props)


def pick(block):
    """A block, or a list of (block, weight)."""
    if isinstance(block, str):
        return block
    return rng.choices([m for m, _ in block], [w for _, w in block])[0]


def stairs(x, y, z, block, facing, half="bottom", shape="straight"):
    b(x, y, z, block, facing=facing, half=half, shape=shape, waterlogged=False)


def slab(x, y, z, block, kind="bottom"):
    b(x, y, z, block, type=kind, waterlogged=False)


def leaf(x, y, z, block):
    if at(x, y, z) == AIR:
        b(x, y, z, block, persistent=True, distance=1, waterlogged=False)


def disc(r, cx=0, cz=0, r0=-1.0):
    n = int(r) + 1
    for dx in range(-n, n + 1):
        for dz in range(-n, n + 1):
            d = math.hypot(dx, dz)
            if r0 < d <= r:
                yield cx + dx, cz + dz


def lamp(x, y, z, facing="up", metal="industrial_iron", color="yellow"):
    b(x, y, z, f"createdeco:{color}_{metal}_lamp", facing=facing, inverted=True, lit=True, waterlogged=False)


def railing(x, y, z, *sides, metal="industrial_iron"):
    b(x, y, z, f"createdeco:{metal}_catwalk_railing", waterlogged=False, **{d: d in sides for d in DIRS})


def book(title, author, *pages):
    def component(text):
        return json.dumps({"text": text}, ensure_ascii=False)

    return {
        "id": "minecraft:written_book",
        "count": 1,
        "components": {
            "minecraft:written_book_content": {
                "title": {"raw": title},
                "author": author,
                "pages": [{"raw": component(p)} for p in pages],
                "resolved": Byte(1),
            }
        },
    }


class Byte(int):
    pass


def lectern(x, y, z, facing, item):
    b(x, y, z, "lectern", {"id": "minecraft:lectern", "Book": item, "Page": 0}, facing=facing, has_book=True, powered=False)


def sign(x, y, z, facing, *lines, wood="spruce", glow=False):
    text = [json.dumps({"text": t}, ensure_ascii=False) for t in (list(lines) + [""] * 4)[:4]]
    side = {"messages": text, "color": "black", "has_glowing_text": Byte(glow)}
    empty = {"messages": ['""'] * 4, "color": "black", "has_glowing_text": Byte(0)}
    b(x, y, z, f"{wood}_wall_sign", {"id": "minecraft:sign", "front_text": side, "back_text": empty, "is_waxed": Byte(1)},
      facing=facing, waterlogged=False)


# ---------------------------------------------------------------- materials

BRICK = [(K + "brick", 60), ("stone_bricks", 16), ("cracked_stone_bricks", 9), ("mossy_stone_bricks", 7), (K + "brick_patched", 8)]
CONCRETE = [(K + "concrete", 8), (K + "concrete_cracked", 1)]
HULL = [(K + "plating", 5), (K + "plating_riveted", 1)]
FLOOR = [(K + "tile", 7), (K + "tile_worn", 2)]
PATH = [(K + "concrete", 6), ("polished_andesite", 5), ("andesite", 2), (K + "tile_worn", 1)]
LAWN = [("grass_block", 12), ("moss_block", 2), ("rooted_dirt", 1)]
COPPER = [("waxed_oxidized_cut_copper", 6), ("waxed_weathered_cut_copper", 3), ("waxed_exposed_cut_copper", 1)]
BRICK_STAIRS, BRICK_SLAB, BRICK_WALL = K + "brick_stairs", K + "brick_slab", K + "brick_wall"
HULL_STAIRS, HULL_SLAB = K + "plating_stairs", K + "plating_slab"
PANEL_STAIRS, PANEL_SLAB = K + "panel_stairs", K + "panel_slab"


def inside(x, z, r):
    """The octagonal outline of the base."""
    return max(abs(x), abs(z)) <= r and abs(x) + abs(z) <= r * 1.7


# ---------------------------------------------------------------- ground

PIT = 10


def ground():
    for x in range(-R, R + 1):
        for z in range(-R, R + 1):
            if not inside(x, z, 46):
                if inside(x, z, 48):  # breathing room outside the wall
                    for y in range(1, Y_MAX + 1):
                        b(x, y, z, AIR)
                continue
            d = math.hypot(x, z)
            for y in range(1, Y_MAX + 1):
                b(x, y, z, AIR)
            deep = Y_MIN if d <= 21 or not inside(x, z, 42) else -4
            for y in range(deep, -1):
                b(x, y, z, "stone" if inside(x, z, 42) else pick(BRICK))
            b(x, -1, z, "dirt")
            b(x, 0, z, pick(LAWN))
    # plaza around the Anchor
    for x, z in disc(24):
        d = math.hypot(x, z)
        ang = (math.degrees(math.atan2(z, x)) - 15) % 60
        block = pick(PATH)
        if 13.5 < d <= 14.6 or 21.4 < d <= 22.4:
            block = K + "brick"
        elif 22.4 < d:
            block = pick([(K + "tile_worn", 2), ("gravel", 1), ("grass_block", 2), ("moss_block", 1)])
        elif 14.6 < d <= 21.4 and min(ang, 60 - ang) * d * math.pi / 180 < 0.75:
            block = K + "conduit"  # six cable runs, one per emitter
        elif 17.4 < d <= 18.3:
            block = "polished_deepslate"
        if block == K + "conduit":
            b(x, 0, z, block, axis="x" if abs(x) > abs(z) else "z")
        else:
            b(x, 0, z, block)
    # main roads and the ring road
    for x in range(-44, 45):
        for z in range(-44, 45):
            if not inside(x, z, 43) or math.hypot(x, z) <= 22.4:
                continue
            axis = min(abs(x), abs(z))
            ring = not inside(x, z, 38)
            diagonal = abs(abs(x) - abs(z)) <= 2 and math.hypot(x, z) < 34
            if axis <= 2 or ring or diagonal:
                edge = axis == 2 and not ring
                b(x, 0, z, K + "brick" if edge else pick([(K + "concrete", 3), ("polished_andesite", 4), ("andesite", 2), (K + "brick", 2), ("gravel", 1), ("moss_block", 1)]))


def pit_and_gallery():
    """The well the Anchor hangs in, with a listening gallery wrapped around it underground."""
    for x, z in disc(21):
        d = math.hypot(x, z)
        if d <= PIT:
            for y in range(-13, 1):
                b(x, y, z, AIR)
            b(x, -14, z, "kubejs:rift_scar" if d < 5 or rng.random() < 0.45 else pick([("cobbled_deepslate", 2), (K + "concrete_cracked", 2), ("gravel", 1)]))
            if d > 6 and rng.random() < 0.25:
                b(x, -13, z, pick(["cobbled_deepslate", ("cobbled_deepslate_slab")][0:1] and [("cobbled_deepslate", 2), ("tuff", 1), ("kubejs:anchor_shard_dim", 1)]))
        elif d <= PIT + 1.2:
            for y in range(-14, 0):
                band = y in (-13, -5, -4)
                b(x, y, z, K + "plating_riveted" if band else pick([(K + "concrete", 5), (K + "concrete_cracked", 2), (K + "brick", 2)]))
            if int((math.degrees(math.atan2(z, x)) + 7.5) // 15) % 2 == 0:
                for y in range(-11, -7):
                    b(x, y, z, "create:framed_glass")
        elif d <= 18:
            for y in range(-11, -5):
                b(x, y, z, AIR)
            b(x, -12, z, K + "grate" if d < 12.6 else pick(FLOOR))
            b(x, -5, z, K + "plating")
            if d > 17:
                for y in range(-11, -5):
                    b(x, y, z, K + "panel_trim" if y == -10 else K + "panel")
    # broken lip so the hole reads as something that happened, not something that was dug
    for x, z in disc(PIT + 2.4, r0=PIT):
        d, a = math.hypot(x, z), math.degrees(math.atan2(z, x))
        b(x, 0, z, K + "hazard" if d <= PIT + 1.2 else pick([(K + "concrete", 3), (K + "concrete_cracked", 2)]))
    for x, z in disc(PIT + 1.2, r0=PIT):
        sides = [s for s, (dx, dz) in DIRS.items() if math.hypot(x + dx, z + dz) <= PIT]
        if sides:
            railing(x, 1, z, *sides)
    # gallery ribs, lights, cable trays
    for i in range(24):
        a = math.radians(i * 15 + 7.5)
        x, z = round(16.6 * math.cos(a)), round(16.6 * math.sin(a))
        if abs(z) <= 2 and abs(x) > 12:
            continue
        for y in range(-11, -5):
            b(x, y, z, K + "girder", axis="y")
        x2, z2 = round(14.3 * math.cos(a)), round(14.3 * math.sin(a))
        b(x2, -5, z2, K + ("light_teal" if i % 3 == 0 else "light"))
    # stairs down, east and west
    for s in (1, -1):
        up = "east" if s > 0 else "west"
        for i in range(13):
            x, y = s * (16 + i), -11 + i
            for z in (-1, 0, 1):
                for h in range(1, 5):
                    if y + h <= 0:
                        b(x, y + h, z, AIR)
                if y < 0:
                    stairs(x, y, z, BRICK_STAIRS, up)
                    b(x, y - 1, z, K + "brick")
            for z in (-2, 2):
                for h in range(0, 5):
                    if y + h < 0:
                        b(x, y + h, z, K + ("light" if h == 3 and i % 3 == 1 else "concrete"))
        for i in range(2, 13):
            x = s * (16 + i)
            if i > 5:
                b(x, 0, 0, AIR); b(x, 0, 1, AIR); b(x, 0, -1, AIR)
                railing(x, 1, 2, "north"); railing(x, 1, -2, "south")
            else:
                for z in (-1, 0, 1):
                    b(x, 0, z, K + "grate")
        for i in range(6, 12):  # reopen the well above the steps
            x, y = s * (16 + i), -11 + i
            for z in (-1, 0, 1):
                for yy in range(y + 1, 4):
                    b(x, yy, z, AIR)
        x = s * 21
        for z in (-1, 0, 1):
            railing(x, 1, z, "east" if s > 0 else "west")
        for z in (-1, 0, 1):
            b(s * 27, 0, z, K + "hazard"); b(s * 28, 0, z, K + "hazard")
            b(s * 27, -1, z, K + "concrete")
    gallery_props()


def gallery_props():
    def polar(r, deg):
        return round(r * math.cos(math.radians(deg))), round(r * math.sin(math.radians(deg)))

    # recorders and instruments on the outer wall, facing in
    for deg, block in ((60, "console_wave"), (66, "console_static"), (72, "console_wave"), (110, "server_rack"), (116, "server_rack"),
                       (240, "console_map"), (247, "console_wave"), (290, "server_rack"), (297, "sample_drawers"), (304, "sample_drawers")):
        x, z = polar(16.6, deg)
        face = ("south" if z < 0 else "north") if abs(z) > abs(x) else ("east" if x < 0 else "west")
        b(x, -11, z, K + "crate" if "console" in block else "kubejs:" + block, **({} if "console" in block else {"facing": face}))
        b(x, -10, z, "kubejs:" + block, facing=face)
    x, z = 0, -16
    for dx in (-2, -1, 0, 1, 2):
        b(dx, -11, -16, "handcrafted:dark_oak_desk", facing="south", color="none", waterlogged=False)
    b(-2, -10, -16, "kubejs:console_wave", facing="south")
    b(2, -10, -16, "kubejs:console_static", facing="south")
    b(1, -10, -16, "supplementaries:hourglass", facing="up")
    b(0, -11, -14, "handcrafted:spruce_chair", facing="south", color="cyan", waterlogged=False)
    lectern(-4, -11, -15, "south", BOOKS["listening"])
    # somebody has been sleeping down here
    b(1, -11, 16, "handcrafted:dark_oak_nightstand", facing="north", color="none", waterlogged=False)
    b(1, -10, 16, "candle", candles=2, lit=True, waterlogged=False)
    b(-1, -11, 16, "light_gray_carpet"); b(0, -11, 16, "cyan_carpet"); b(-2, -11, 16, "white_carpet")
    b(-3, -11, 15, "supplementaries:sack", open=True, waterlogged=False)


# ---------------------------------------------------------------- the Anchor

def anchor():
    def chunk(cx, cy, cz, ry_dn, ry_up, r, lean=(0.0, 0.0), turn=0.4, core="kubejs:anchor_shard"):
        c, s = math.cos(turn), math.sin(turn)
        for y in range(math.floor(cy - ry_dn), math.ceil(cy + ry_up) + 1):
            t = (y - cy) / (ry_up if y >= cy else ry_dn)
            rad = r * (1 - abs(t) ** 1.35)
            if rad < 0.35:
                continue
            ox, oz = cx + lean[0] * (y - cy), cz + lean[1] * (y - cy)
            n = int(r) + 3
            for dx in range(-n, n + 1):
                for dz in range(-n, n + 1):
                    px, pz = round(ox) + dx, round(oz) + dz
                    u, w = (px - ox) * c - (pz - oz) * s, (px - ox) * s + (pz - oz) * c
                    m = max(abs(u) * 1.05 + abs(w) * 0.55, abs(w) * 1.2)
                    if m <= rad + 0.3:
                        vein = abs(math.sin(px * 0.9 + y * 0.45) + math.cos(pz * 0.8 - y * 0.35)) < 0.55
                        block = core if vein else pick([("kubejs:anchor_shard_dim", 7), ("crying_obsidian", 1), ("obsidian", 1)])
                        b(px, y, pz, block, **({} if True else {}))

    chunk(0, 3, 0, 13, 15, 5.0, lean=(0.10, -0.06))
    # the crown that broke away and never fell
    chunk(3, 24, -3, 4, 8, 2.9, lean=(0.16, -0.1), turn=1.0)
    for cx, cy, cz, dn, up, r in ((-6, 15, 3, 2, 4, 1.6), (6, 13, 5, 2, 3, 1.4), (-4, 22, -5, 2, 3, 1.3), (7, 20, -6, 1, 2, 1.0),
                                  (-7, 8, -4, 1, 3, 1.1), (1, 19, 6, 1, 2, 1.0), (7, 5, -4, 1, 2, 0.9), (-2, 29, 2, 1, 2, 0.8)):
        chunk(cx, cy, cz, dn, up, r, turn=cx * 0.7)
    # clean break between the body and the crown
    for (x, y, z), (block, _, _) in list(V.items()):
        if "anchor_shard" in block and 17 <= y <= 18 and abs(x) < 5 and abs(z) < 5:
            b(x, y, z, AIR)


def emitters():
    """Six pylons leaning over the well. Whatever they do, they do it together."""
    for i in range(6):
        a = math.radians(i * 60 + 15)
        ux, uz = math.cos(a), math.sin(a)
        bx, bz = round(15.6 * ux), round(15.6 * uz)
        for dx in (-1, 0, 1):
            for dz in (-1, 0, 1):
                b(bx + dx, 0, bz + dz, K + "concrete")
                if dx or dz:
                    slab(bx + dx, 1, bz + dz, HULL_SLAB)
        for y in range(1, 5):
            b(bx, y, bz, K + "girder", axis="y")
        for y in range(5, 13):
            r = 15.6 - (y - 4) * 0.42
            x, z = round(r * ux), round(r * uz)
            b(x, y, z, K + "girder" if y < 11 else K + "plating_riveted", **({"axis": "y"} if y < 11 else {}))
            if y in (5, 7, 9):
                r2 = r + 1
                b(round(r2 * ux), y, round(r2 * uz), K + "conduit", axis="y")
        x, z = round(11.6 * ux), round(11.6 * uz)
        b(x, 13, z, K + "light_teal")
        b(round(10.6 * ux), 13, round(10.6 * uz), K + "plating")
        b(round(9.6 * ux), 13, round(9.6 * uz), "lightning_rod", facing="west" if ux > 0.3 else "east" if ux < -0.3 else ("north" if uz > 0 else "south"), powered=False, waterlogged=False)
        b(x, 14, z, "lightning_rod", facing="up", powered=False, waterlogged=False)
        b(bx, 4, bz, K + "light_teal")
        # cable from the pylon foot to the plaza edge, on posts
        for r in (20,):
            px, pz = round(r * ux), round(r * uz)
            b(px, 1, pz, BRICK_WALL, up=True)
            lamp(px, 2, pz, color="blue")


# ---------------------------------------------------------------- outer wall

def perimeter():
    for x in range(-46, 47):
        for z in range(-46, 47):
            if not inside(x, z, 46) or inside(x, z, 42.2):
                continue
            a = math.degrees(math.atan2(z, x)) % 360
            repaired = 20 < a < 34 or 118 < a < 137 or 196 < a < 206 or 300 < a < 322
            outer = not inside(x, z, 45)
            inner = inside(x, z, 43.4)
            body = HULL if repaired else BRICK
            for y in range(0, 8):
                b(x, y, z, pick(body))
            b(x, 7, z, K + ("grate" if repaired else "tile"))
            if outer:
                along = z if abs(x) >= abs(z) else x
                b(x, 8, z, pick(body))
                if along % 4 in (0, 1):
                    b(x, 9, z, pick(body))
                    slab(x, 10, z, HULL_SLAB if repaired else BRICK_SLAB)
                else:
                    slab(x, 9, z, HULL_SLAB if repaired else BRICK_SLAB)
            if inner:
                near = [s for s, (dx, dz) in DIRS.items() if inside(x + dx, z + dz, 42.2)]
                if near:
                    railing(x, 8, z, *near)
                    if (x + z) % 7 == 0:
                        b(x, 4, z, K + "light")
                    if (x + z) % 7 in (3, 4):
                        b(x, 6, z, K + "conduit", axis="x" if near[0] in ("north", "south") else "z")
    # outside plinth and buttresses
    for x in range(-48, 49):
        for z in range(-48, 49):
            if inside(x, z, 46) or not inside(x, z, 47):
                continue
            along = z if abs(x) >= abs(z) else x
            for y in range(Y_MIN, 1):
                b(x, y, z, pick(BRICK))
            face = ("west" if x > 0 else "east") if abs(x) >= abs(z) else ("north" if z > 0 else "south")
            if along % 8 == 0:
                for y in range(1, 6):
                    b(x, y, z, pick(BRICK))
                stairs(x, 6, z, BRICK_STAIRS, face)
            else:
                stairs(x, 1, z, BRICK_STAIRS, face)
    for sx, sz in ((44, 31), (31, 44)):
        for mx in (1, -1):
            for mz in (1, -1):
                tower(sx * mx, sz * mz)
    # stairs up to the wall walk: two flights against the inner face
    for s in (1, -1):
        for i in range(7):
            for w in (0, 1):
                x, z = s * (41 - w), s * (6 + i)
                stairs(x, 1 + i, z, BRICK_STAIRS, "south" if s > 0 else "north")
                for y in range(1, 1 + i):
                    b(x, y, z, pick(BRICK))
        for w in (0, 1):
            for j in range(2):
                b(s * (41 - w), 7, s * (13 + j), K + "tile")
                for y in range(1, 7):
                    b(s * (41 - w), y, s * (13 + j), pick(BRICK))
        for j in range(6, 15):
            railing(s * 40, max(2, min(8, j - 4)), s * j, "west" if s > 0 else "east") if j > 12 else None
        for z in range(12, 16):
            x = s * 42
            if at(x, 8, s * z).startswith("createdeco"):
                b(x, 8, s * z, AIR)


def tower(cx, cz):
    for x, z in disc(4.4, cx, cz):
        d = math.hypot(x - cx, z - cz)
        for y in range(Y_MIN, 13):
            wall = d > 3.3
            if wall or y <= 0 or y in (7, 12):
                b(x, y, z, pick(BRICK))
            else:
                b(x, y, z, AIR)
        if d > 3.3:
            b(x, 13, z, K + "plating_riveted" if (x + z) % 3 else K + "light_teal")
        else:
            b(x, 12, z, K + "tile")
    for x, z in disc(5.3, cx, cz, 4.4):  # overhang under the lamp ring
        f = ("west" if x > cx else "east") if abs(x - cx) >= abs(z - cz) else ("north" if z > cz else "south")
        stairs(x, 12, z, BRICK_STAIRS, f, "top")
        slab(x, 13, z, HULL_SLAB)
    for h in range(9):  # roof: a steep slate cone over a copper skirt
        r = 5.2 - h * 0.6
        for x, z in disc(r, cx, cz):
            if math.hypot(x - cx, z - cz) > r - 1.1:
                f = ("west" if x > cx else "east") if abs(x - cx) >= abs(z - cz) else ("north" if z > cz else "south")
                stairs(x, 14 + h, z, "waxed_oxidized_cut_copper_stairs" if h in (0, 5) else "deepslate_tile_stairs", f)
            else:
                b(x, 14 + h, z, "deepslate_tiles")
    b(cx, 23, cz, K + "light_teal")
    b(cx, 24, cz, "lightning_rod", facing="up", powered=False, waterlogged=False)
    # slits, and doors onto the wall walk
    for f, (dx, dz) in DIRS.items():
        for y in (3, 4, 9, 10):
            if at(cx + dx * 4, y, cz + dz * 4) != AIR:
                b(cx + dx * 4, y, cz + dz * 4, "create:framed_glass" if y > 6 else "iron_bars", **({} if y > 6 else {k: False for k in (*DIRS, "waterlogged")}))
    lamp(cx, 11, cz, "down")
    # openings where the walk passes through
    for x, z in disc(4.4, cx, cz, 3.3):
        if inside(x, z, 44.2) and not inside(x, z, 42.2):
            for y in (8, 9, 10):
                b(x, y, z, AIR)


# ---------------------------------------------------------------- generic hall

def hall(x0, z0, x1, z1, h, wall, pillar, cornice, bay=4, glass="create:framed_glass", win=(2, 4), floor=FLOOR, y=0, skip=()):
    """A rectangular shell: plinth, recessed bays with windows, pillars, trim and cornice."""
    fill(x0, y, z0, x1, y, z1, floor)
    fill(x0 + 1, y + 1, z0 + 1, x1 - 1, y + h, z1 - 1, AIR)
    for x in range(x0, x1 + 1):
        for z in range(z0, z1 + 1):
            ex, ez = x in (x0, x1), z in (z0, z1)
            if not (ex or ez):
                continue
            side = "west" if x == x0 else "east" if x == x1 else "north" if z == z0 else "south"
            n, last = (z - z0, z1 - z0) if ex else (x - x0, x1 - x0)
            mid = (n - last / 2)
            is_pillar = (ex and ez) or abs(mid) % bay == bay / 2
            for yy in range(1, h + 1):
                if is_pillar:
                    axis = {"axis": "y"} if "girder" in pillar or "log" in pillar else {}
                    b(x, y + yy, z, pillar, **axis)
                elif yy == h:
                    b(x, y + yy, z, K + "panel_trim" if "panel" in str(wall) else K + "plating_riveted" if "plating" in str(wall) else pick(wall))
                elif win[0] <= yy <= win[1] and side not in skip and abs((abs(mid) % bay)) != bay / 2:
                    b(x, y + yy, z, glass)
                else:
                    b(x, y + yy, z, pick(wall))
            dx, dz = DIRS[side]
            if is_pillar and not (ex and ez):
                stairs(x + dx, y + 1, z + dz, BRICK_STAIRS, OPP[side])
            stairs(x + dx, y + h, z + dz, cornice, OPP[side], "top")
    for cx, dx in ((x0, -1), (x1, 1)):
        for cz, dz in ((z0, -1), (z1, 1)):
            slab(cx + dx, y + h, cz + dz, cornice.replace("stairs", "slab"), "top")


def flat_roof(x0, z0, x1, z1, y, top=K + "plating", rim=HULL_SLAB):
    fill(x0, y, z0, x1, y, z1, top)
    for x in range(x0, x1 + 1):
        for z in range(z0, z1 + 1):
            if x in (x0, x1) or z in (z0, z1):
                slab(x, y + 1, z, rim)


def gable(x0, z0, x1, z1, y, stair, block, gable_fill, over=1):
    """Roof with its ridge along x."""
    zs, ze, i = z0 - over, z1 + over, 0
    while zs + i <= ze - i:
        for x in range(x0 - over, x1 + over + 1):
            if zs + i == ze - i:
                b(x, y + i, zs + i, block)
            else:
                stairs(x, y + i, zs + i, stair, "south")
                stairs(x, y + i, ze - i, stair, "north")
        for x in (x0, x1):
            for z in range(zs + i + 1, ze - i):
                b(x, y + i, z, pick(gable_fill))
        for x in range(x0 + 1, x1):
            for z in range(zs + i + 1, ze - i):
                b(x, y + i, z, AIR)
        i += 1
    return y + i - 1


def doorway(x0, z0, x1, z1, h, y=0):
    fill(x0, y + 1, z0, x1, y + h, z1, AIR)


# ---------------------------------------------------------------- south: arrival hall

def arrival_hall():
    hall(-10, 27, 10, 44, 8, K + "panel", K + "girder", HULL_STAIRS, win=(5, 7))
    flat_roof(-10, 27, 10, 44, 9)
    # raised skylight over the middle
    for x in range(-5, 6):
        for z in range(31, 41):
            edge = x in (-5, 5) or z in (31, 40)
            b(x, 9, z, AIR if not edge else K + "plating_riveted")
            b(x, 10, z, "create:framed_glass" if edge else AIR)
            b(x, 11, z, K + "plating" if edge else "light_blue_stained_glass")
    for z in range(31, 41, 3):
        for x in range(-4, 5):
            b(x, 11, z, K + "girder", axis="x")
    # Leave one skylight bay open. A glass roof makes Minecraft spawn players on top.
    fill(-1, 11, 38, 1, 11, 39, AIR)
    for x in (-2, 2):
        fill(x, 11, 38, x, 11, 39, K + "girder", axis="z")
    # south gate, out into the world
    fill(-4, 0, 43, 4, 0, 48, K + "tile")
    fill(-5, 1, 42, 5, 9, 46, K + "plating")
    fill(-3, 1, 42, 3, 5, 47, AIR)
    fill(-2, 6, 42, 2, 6, 47, AIR)
    for z in range(42, 47):
        b(-3, 6, z, K + "plating_riveted"); b(3, 6, z, K + "plating_riveted")
        b(-4, 3, z, K + "light"); b(4, 3, z, K + "light")
    fill(-3, 0, 45, 3, 0, 46, K + "hazard")
    for x in (-6, 6):
        for y in range(1, 11):
            b(x, y, 46, K + "girder", axis="y"); b(x, y, 47, K + "girder", axis="y")
        b(x, 11, 46, K + "light_teal"); b(x, 11, 47, K + "light_teal")
    for x in range(-6, 7):
        b(x, 10, 46, K + "plating_riveted"); b(x, 10, 45, K + "plating")
    fill(-1, 7, 47, 0, 8, 47, K + "plating")
    emblem(-1, 8, 47, "south")
    for x in range(-3, 4):  # drawn-up portcullis
        b(x, 6, 45, "iron_bars", east=True, west=True, north=False, south=False, waterlogged=False) if abs(x) < 3 else None
    # north doors, towards the Anchor
    doorway(-2, 27, 2, 27, 5)
    fill(-3, 1, 26, -3, 6, 27, K + "plating_riveted"); fill(3, 1, 26, 3, 6, 27, K + "plating_riveted")
    fill(-3, 6, 26, 3, 6, 27, K + "plating_riveted")
    for x in (-2, 0, 2):
        b(x, 6, 26, K + "light")
    # floor: guide line and emblem
    fill(-1, 0, 28, 1, 0, 44, K + "tile")
    for z in list(range(28, 34)) + list(range(39, 44)):
        b(-2, 0, z, K + "conduit", axis="z"); b(2, 0, z, K + "conduit", axis="z")
    for i, t in enumerate(("tl", "tr", "bl", "br")):
        b(-1 + i % 2, 0, 35 + i // 2, "kubejs:emblem_" + t)
    # intake desk, east side
    for z in range(30, 36):
        b(5, 1, z, "handcrafted:dark_oak_counter", facing="west", counter="smooth_stone", type=1 + z % 3)
    b(5, 2, 30, "kubejs:console_map", facing="west")
    b(5, 2, 33, "handcrafted:stackable_book", facing="west", books=3, seed=12)
    b(5, 2, 34, "supplementaries:hourglass", facing="up")
    b(7, 1, 32, "handcrafted:spruce_chair", facing="west", color="blue", waterlogged=False)
    lectern(5, 1, 36, "west", BOOKS["intake"])
    for z in range(29, 36):
        for y in (2, 3):
            b(10, y, z, K + "panel")
    for z in (30, 31, 32, 33):
        b(9, 1, z, "kubejs:sample_drawers", facing="west")
        b(9, 2, z, "handcrafted:spruce_shelf", facing="west", shape="single", type=1 + z % 5)
    # waiting side, west: benches, unclaimed luggage, the board
    for z in (30, 31, 32, 33):
        b(-9, 2, z, "kubejs:notice_board", facing="east"); b(-9, 3, z, "kubejs:notice_board", facing="east")
        b(-9, 1, z, K + "panel_trim"); b(-9, 4, z, HULL_SLAB, type="bottom", waterlogged=False)
    for z, sh in ((35, "right"), (36, "middle"), (37, "left")):
        b(-8, 1, z, "handcrafted:spruce_bench", facing="east", color="blue", shape=sh, waterlogged=False)
    for x, y, z, bl, pr in ((-8, 1, 40, "barrel", {"facing": "up", "open": False}), (-9, 1, 40, "supplementaries:sack", {"open": False, "waterlogged": False}),
                            (-9, 1, 41, K + "crate", {}), (-9, 2, 41, "supplementaries:globe_sepia", {"facing": "east"}), (-8, 1, 41, "chest", {"facing": "east", "type": "single", "waterlogged": False}),
                            (-7, 1, 41, "supplementaries:lunch_basket", {"dyed": False, "facing": "east", "hanging": False, "open": False, "waterlogged": False}),
                            (-9, 1, 39, "decorated_pot", {"facing": "east", "cracked": False, "waterlogged": False}),
                            (8, 1, 41, K + "crate", {}), (9, 1, 41, K + "crate", {}), (9, 2, 41, K + "crate", {}), (9, 1, 40, "barrel", {"facing": "up", "open": False})):
        b(x, y, z, bl, **pr)
    sign(-9, 3, 40, "east", "UNCLAIMED", "please do not", "open. some of it", "is ticking")
    sign(-9, 5, 31, "east", "MISSING /", "FOUND /", "FOUND TWICE")
    sign(9, 4, 31, "west", "INTAKE", "", "one name each,", "please")
    for x in (-7, 7):
        for z in (30, 36, 42):
            lamp(x, 8, z, "down")
    for x, z in ((-9, 28), (9, 28), (9, 37), (-9, 43)):
        b(x, 1, z, "potted_fern")


def emblem(x, y, z, facing):
    order = (("tl", 0, 0), ("tr", 1, 0), ("bl", 0, -1), ("br", 1, -1))
    for name, i, dy in order:
        b(x + i, y + dy, z, "kubejs:emblem_" + name)


# ---------------------------------------------------------------- north: map hall

def map_hall():
    x0, z0, x1, z1 = -14, -41, 14, -26
    hall(x0, z0, x1, z1, 9, K + "plating", K + "girder", HULL_STAIRS, bay=4, win=(2, 7))
    flat_roof(x0, z0, x1, z1, 10)
    fill(-9, 10, -38, 9, 10, -29, K + "plating")
    for x in range(-9, 10):
        for z in range(-38, -28):
            edge = x in (-9, 9) or z in (-38, -29)
            b(x, 10, z, AIR if not edge else K + "plating_riveted")
            b(x, 11, z, "create:framed_glass" if edge and (x + z) % 4 else K + "girder" if edge else AIR, **({"axis": "y"} if edge and not (x + z) % 4 else {}))
            b(x, 12, z, K + "plating")
    b(0, 12, -34, K + "light"); b(-4, 12, -34, K + "light"); b(4, 12, -34, K + "light")
    mast(0, 13, -34)
    fill(x0 + 1, 1, z0, x1 - 1, 7, z0, K + "panel")  # blind north wall
    # entrance with steps of light
    doorway(-2, z1, 2, z1, 5)
    for x in (-3, 3):
        fill(x, 1, z1, x, 7, z1 + 1, K + "plating_riveted")
        b(x, 4, z1 + 1, K + "light_teal")
    fill(-3, 6, z1, 3, 7, z1 + 1, K + "plating_riveted")
    fill(-1, 7, z1 + 2, 0, 8, z1 + 2, AIR)
    emblem(-1, 7, z1 + 1, "south")
    # holo table: 5x3, everything in the room points at it
    for x in range(-2, 3):
        for z in range(-35, -32):
            b(x, 1, z, "kubejs:holo_table")
    for x, z, f in ((-4, -34, "east"), (4, -34, "west"), (-1, -31, "north"), (1, -31, "north"), (0, -37, "south")):
        b(x, 1, z, "handcrafted:spruce_chair", facing=f, color="cyan", waterlogged=False)
    for x in range(-3, 4):
        for z in (-36, -32):
            b(x, 0, z, K + "conduit", axis="x")
    # wall of the world: consoles, clocks and chalkboards on the north side
    for x in range(-12, 13):
        if x % 4 == 0:
            for y in range(1, 9):
                b(x, y, -40, K + "girder", axis="y")
            continue
        g = (x + 12) // 4
        b(x, 1, -40, K + "crate")
        if g in (0, 5):
            for y in (2, 3, 4):
                b(x, y, -40, "kubejs:chalkboard", facing="south")
        elif g in (1, 4):
            b(x, 1, -40, "kubejs:server_rack", facing="south")
            for y in (2, 3):
                b(x, y, -40, "kubejs:server_rack", facing="south")
        else:
            b(x, 2, -40, "kubejs:console_wave" if x % 4 == 1 else "kubejs:console_map", facing="south")
            b(x, 3, -40, "kubejs:console_map" if x % 4 == 1 else "kubejs:console_static" if x == 2 else "kubejs:console_wave", facing="south")
        b(x, 5, -40, K + "panel_trim")
    for x in (-6, -2, 2, 6):  # seven clocks were hung; four still agree to be looked at
        b(x + 1, 6, -40, "supplementaries:clock_block", facing="south", two_faced=False)
    # mezzanine on the west: Ilse's drafting loft
    for x in range(-13, -8):
        for z in range(-40, -26):
            b(x, 5, z, "createdeco:industrial_iron_catwalk", bottom=True, waterlogged=False) if x < -8 else None
        # rail
    for z in range(-39, -26):
        railing(-9, 6, z, "east", metal="brass")
    for i in range(5):
        for w in (0, 1):
            stairs(-8 + 4 - i, 1 + i, -28 + w - 0, K + "tile_stairs", "west")
            for y in range(1, 1 + i):
                b(-8 + 4 - i, y, -28 + w, K + "panel")
    b(-9, 6, -28, AIR); b(-9, 6, -27, AIR)
    for z in (-36, -35, -34, -33):
        b(-13, 6, z, "handcrafted:dark_oak_desk", facing="east", color="none", waterlogged=False)
    b(-13, 7, -36, "supplementaries:globe", facing="east")
    b(-13, 7, -34, "handcrafted:stackable_book", facing="east", books=4, seed=40)
    b(-11, 6, -35, "handcrafted:spruce_chair", facing="west", color="red", waterlogged=False)
    lectern(-12, 6, -31, "east", BOOKS["maps"])
    for z in (-39, -38):
        for y in (6, 7):
            b(-13, y, z, "kubejs:sample_drawers", facing="east")
    b(-13, 6, -29, "loom", facing="east"); b(-13, 6, -30, "cartography_table")
    # east side: Vance's corner
    for z in (-36, -35, -34):
        b(11, 1, z, "handcrafted:dark_oak_desk", facing="west", color="none", waterlogged=False)
    b(11, 2, -34, "handcrafted:terracotta_cup", facing="west", pieces=1, waterlogged=False)
    b(12, 1, -35, "handcrafted:spruce_chair", facing="west", color="black", waterlogged=False)
    for z in (-38, -37, -32, -31):
        for y in (1, 2, 3):
            b(13, y, z, "kubejs:notice_board" if y > 1 else K + "crate", **({"facing": "west"} if y > 1 else {}))
    lectern(11, 1, -31, "west", BOOKS["orders"])
    b(13, 1, -40, "supplementaries:safe", facing="south", open=False, waterlogged=False)
    for x in (-6, 0, 6):
        for z in (-38, -29):
            lamp(x, 9, z, "down")


def roofscape():
    """Plant, planters and cable runs so the big roofs look lived on."""
    for x in range(-12, 13):  # map hall
        if x % 4:
            b(x, 11, -40, K + "conduit", axis="x")
    for x in (-12, -11, 11, 12):
        for z in (-37, -36, -31, -30):
            b(x, 11, z, K + "vent")
            slab(x, 12, z, HULL_SLAB)
    for x0, z0 in ((-8, 28), (7, 28), (-8, 39), (7, 39)):  # arrival hall: herb beds
        for x in (x0, x0 + 1):
            for z in range(z0, z0 + 4):
                b(x, 10, z, K + "crate")
                plant = pick([("moss_block", 2), ("moss_carpet", 1), ("azalea_leaves", 1), ("flowering_azalea_leaves", 1)])
                b(x, 11, z, plant, **({"persistent": True} if "leaves" in plant else {}))
    for z in range(33, 38):
        b(-9, 10, z, K + "conduit", axis="z"); b(9, 10, z, K + "conduit", axis="z")
    for x, z in ((-2, 29), (2, 29)):
        b(x, 10, z, K + "vent"); slab(x, 11, z, HULL_SLAB)


def mast(x, y, z):
    for i in range(12):
        b(x, y + i, z, K + "girder", axis="y")
    for i, w in ((3, 3), (7, 2)):
        for d in range(-w, w + 1):
            if d:
                b(x + d, y + i, z, "iron_bars", east=True, west=True, north=False, south=False, waterlogged=False)
        lamp(x - w, y + i + 1, z, color="blue"); lamp(x + w, y + i + 1, z, color="blue")
    b(x, y + 12, z, K + "light_teal")
    b(x, y + 13, z, "lightning_rod", facing="up", powered=False, waterlogged=False)


# ---------------------------------------------------------------- north-west: the archive tower

def archive():
    cx, cz, r = -27, -27, 9.4
    for x, z in disc(r, cx, cz):
        d = math.hypot(x - cx, z - cz)
        ang = math.degrees(math.atan2(z - cz, x - cx)) % 360
        wall = d > r - 1.4
        b(x, 0, z, pick(FLOOR) if d < 6 or wall else pick([("dark_oak_planks", 5), ("spruce_planks", 1)]))
        for y in range(1, 21):
            if wall:
                rib = (ang + 7.5) % 45 < 13
                block = pick(BRICK)
                if y in (7, 14, 20):
                    block = "chiseled_stone_bricks" if (x + z) % 3 == 0 else K + "brick"
                elif rib:
                    block = "deepslate_bricks"
                elif (y % 7) in (3, 4, 5):
                    block = "create:framed_glass" if (ang + 7.5) % 45 < 37 and (ang + 7.5) % 45 > 20 else pick(BRICK)
                b(x, y, z, block)
            else:
                b(x, y, z, AIR)
                if y in (7, 14) and (d > 4.6):
                    b(x, y, z, "dark_oak_planks")
    for x, z in disc(r + 1, cx, cz, r):
        f = ("west" if x > cx else "east") if abs(x - cx) >= abs(z - cz) else ("north" if z > cz else "south")
        stairs(x, 1, z, BRICK_STAIRS, f)
        for y in (7, 14):
            slab(x, y, z, BRICK_SLAB, "top")
        stairs(x, 20, z, BRICK_STAIRS, f, "top")
    # galleries: rails, books
    for y in (0, 7, 14):
        for x, z in disc(5.6, cx, cz, 4.6):
            if y:
                sides = [s for s, (dx, dz) in DIRS.items() if math.hypot(x + dx - cx, z + dz - cz) <= 4.6]
                if sides:
                    railing(x, y + 1, z, *sides, metal="brass")
        for x, z in disc(r - 1.4, cx, cz, r - 2.5):
            ang = math.degrees(math.atan2(z - cz, x - cx)) % 360
            if 18 < ang < 72:  # doorway side, kept clear
                continue
            for h in (1, 2, 3):
                if h < 3 or (ang + 7.5) % 45 < 20:
                    if (ang + 7.5) % 45 < 20 or h == 1:
                        b(x, y + h, z, pick([("bookshelf", 6), ("chiseled_bookshelf", 1), ("kubejs:sample_drawers", 1)]), **{})
    for k, (block, props, n) in list(V.items()):
        if block == "minecraft:chiseled_bookshelf" and not props:
            b(*k, block, facing="south", **{f"slot_{i}_occupied": rng.random() < 0.6 for i in range(6)})
        if block == "kubejs:sample_drawers" and not props:
            dx, dz = cx - k[0], cz - k[2]
            b(*k, block, facing=("east" if dx > 0 else "west") if abs(dx) > abs(dz) else ("south" if dz > 0 else "north"))
    # spiral stair hugging the opening
    for i in range(28):
        a = math.radians(200 + i * 14.5)
        y = i // 2 + (1 if i else 1)
        for rr in (4.2, 3.2):
            x, z = round(cx + rr * math.cos(a)), round(cz + rr * math.sin(a))
            if at(x, i // 2 + 1, z) == AIR or True:
                slab(x, i // 2 + 1, z, "dark_oak_slab", "bottom" if i % 2 == 0 else "top")
    for x, z in disc(5.0, cx, cz, 2.6):  # headroom through the galleries
        pass
    for y, turn in ((8, 34), (15, 223)):
        for x, z in disc(6.2, cx, cz, 3.4):
            off = (math.degrees(math.atan2(z - cz, x - cx)) - turn + 180) % 360 - 180
            if abs(off) < 20 and "railing" in at(x, y, z):
                b(x, y, z, AIR)
    # dome with one torn section, and the telescope looking out of it
    for x in range(cx - 11, cx + 12):
        for z in range(cz - 11, cz + 12):
            for y in range(21, 32):
                d = math.sqrt((x - cx) ** 2 + (z - cz) ** 2 + ((y - 20) * 1.02) ** 2)
                if 8.7 < d <= 9.8:
                    a = math.degrees(math.atan2(z - cz, x - cx))
                    if -8 < a - 45 < 26 and y < 30 and rng.random() < 0.97:
                        continue
                    rib = abs(((a + 360) % 45) - 0) < 5 and y < 29
                    b(x, y, z, K + "plating_riveted" if rib else pick(COPPER))
    for i in range(-5, 11):  # barrel
        x, y, z = cx + round(i * 0.62), 21 + round(i * 0.62) + 2, cz + round(i * 0.62)
        if y < 20:
            continue
        for dx, dy, dz in ((0, 0, 0), (1, 0, 0), (0, 0, 1), (0, 1, 0)):
            b(x + dx, y + dy, z + dz, "cut_copper" if i in (-5, 2, 9) else K + "plating")
    b(cx + 6, 29, cz + 6, "light_blue_stained_glass"); b(cx + 7, 30, cz + 7, "light_blue_stained_glass")
    # ground floor: reading table, star floor, lamp
    for x, z in disc(2.4, cx, cz):
        b(x, 0, z, "lapis_block" if (x, z) == (cx, cz) else "polished_deepslate")
    b(cx, 1, cz, "supplementaries:pedestal", up=False, down=False, waterlogged=False)
    b(cx, 2, cz, "supplementaries:globe", facing="south")
    for x, z, f in ((cx + 2, cz + 4, "north"), (cx + 1, cz + 4, "north"), (cx + 4, cz + 1, "west")):
        pass
    lectern(cx + 3, 1, cz - 3, "south", BOOKS["archive"])
    for y in range(8, 21):
        b(cx, y, cz, "chain", axis="y", waterlogged=False)
    b(cx, 7, cz, "lantern", hanging=True, waterlogged=False)
    # door towards the plaza (south-east), with a porch
    for t in range(5, 13):
        for w in (-1, 0, 1):
            x, z = cx + round(t * 0.71 + w * 0.71), cz + round(t * 0.71 - w * 0.71)
            b(x, 0, z, K + "tile")
            for y in range(1, 5 if w == 0 else 4):
                b(x, y, z, AIR)
            x, z = x + 1, z
            b(x, 0, z, K + "tile")
            for y in range(1, 4):
                b(x, y, z, AIR)
    for dx, dz in ((9, 4), (4, 9)):
        b(cx + dx, 1, cz + dz, BRICK_WALL, up=True); b(cx + dx, 2, cz + dz, BRICK_WALL, up=True)
        b(cx + dx, 3, cz + dz, "lantern", hanging=False, waterlogged=False)


# ---------------------------------------------------------------- north-east: the wet lab

def laboratory():
    x0, z0, x1, z1 = 18, -37, 36, -18
    hall(x0, z0, x1, z1, 6, K + "panel", K + "panel_trim", PANEL_STAIRS, bay=6, win=(2, 5), glass="light_blue_stained_glass")
    fill(x0, 7, z0, x1, 7, z1, K + "tile")
    hall(x0 + 3, z0 + 3, x1 - 3, z1 - 3, 5, K + "panel", K + "girder", PANEL_STAIRS, bay=4, win=(2, 4), y=7)
    flat_roof(x0 + 3, z0 + 3, x1 - 3, z1 - 3, 13, K + "panel", PANEL_SLAB)
    for x in range(x0, x1 + 1):  # terrace rail
        for z in range(z0, z1 + 1):
            s = [n for n, c in (("west", x == x0), ("east", x == x1), ("north", z == z0), ("south", z == z1)) if c]
            if s:
                railing(x, 8, z, *s)
    # roof plant: vents, dish
    for x, z in ((24, -31), (25, -31), (24, -30), (25, -30)):
        b(x, 14, z, K + "vent"); slab(x, 15, z, HULL_SLAB)
    for x, z in disc(3.3, 30, -25):
        d = math.hypot(x - 30, z + 25)
        slab(x, 17 + (d > 1.5) + (d > 2.6), z, "smooth_quartz_slab", "bottom")
    for y in range(14, 17):
        b(30, y, -25, K + "girder", axis="y")
    b(30, 18, -25, "lightning_rod", facing="up", powered=False, waterlogged=False)
    b(30, 19, -25, K + "light_teal")
    # doors: plaza corner and terrace
    doorway(x0, -23, x0, -21, 3)
    for z in (-24, -20):
        for y in range(1, 5):
            b(x0, y, z, K + "plating_riveted")
    fill(x0, 4, -24, x0, 4, -20, K + "plating_riveted")
    b(x0 - 1, 5, -22, K + "light_teal")
    fill(x0 - 4, 0, -23, x0 - 1, 0, -21, K + "tile")
    doorway(x0 + 3, -28, x0 + 3, -27, 3, 7)
    # tanks along the east wall, visible from outside
    for z in range(z0 + 2, z1 - 1, 2):
        b(x1 - 1, 1, z, K + "plating_riveted")
        b(x1 - 1, 2, z, "kubejs:specimen_tank"); b(x1 - 1, 3, z, "kubejs:specimen_tank")
        slab(x1 - 1, 4, z, HULL_SLAB)
        b(x1 - 1, 1, z + 1, K + "conduit", axis="z")
    # the locked room: one tank, stood well away from everything else
    for x in range(28, 34):
        for z in range(-36, -30):
            if x == 28 or z == -31:
                for y in range(1, 7):
                    b(x, y, z, "tinted_glass" if 2 <= y <= 4 else K + "hazard" if y == 1 else K + "plating")
    for x, z in ((31, -34), (32, -34), (31, -33), (32, -33)):
        b(x, 0, z, "kubejs:rift_scar")
    b(31, 1, -34, "kubejs:specimen_tank"); b(31, 2, -34, "kubejs:specimen_tank"); b(31, 3, -34, "kubejs:specimen_tank")
    b(28, 1, -33, "iron_door", facing="east", half="lower", hinge="left", open=False, powered=False)
    b(28, 2, -33, "iron_door", facing="east", half="upper", hinge="left", open=False, powered=False)
    sign(27, 3, -34, "west", "It is not alive.", "It is not", "asleep either.", "- A.S.")
    # benches
    for z in range(-34, -22, 1):
        if z in (-29, -28):
            continue
        b(23, 1, z, "smooth_quartz"); b(24, 1, z, "kubejs:desk_papers" if z % 3 else "smooth_quartz")
    for z, bl, p in ((-33, "brewing_stand", {"has_bottle_0": True, "has_bottle_1": False, "has_bottle_2": True}), (-31, "kubejs:console_wave", {"facing": "west"}),
                     (-26, "kubejs:console_static", {"facing": "west"}), (-24, "amethyst_cluster", {"facing": "up", "waterlogged": False}), (-25, "supplementaries:hourglass", {"facing": "up"})):
        b(24 if "console" in bl else 23, 2, z, bl, **p)
    for z in (-32, -26):
        b(21, 1, z, "handcrafted:spruce_chair", facing="east", color="white", waterlogged=False)
    for x in range(20, 27):
        for y in (2, 3, 4):
            if x != 23:
                b(x, y, z0 + 1, "kubejs:chalkboard" if x < 23 else "kubejs:notice_board", facing="south")
        b(x, 1, z0 + 1, "kubejs:sample_drawers", facing="south")
    lectern(26, 1, -21, "west", BOOKS["lab"])
    for x in (21, 27, 32):
        for z in (-34, -28, -22):
            b(x, 7, z, K + "light")
    # stairs to the upper floor along the south wall
    for i in range(7):
        x = 26 + i
        for z in (-20, -19):
            stairs(x, 1 + i, z, K + "tile_stairs", "east")
            for y in range(1, 1 + i):
                b(x, y, z, K + "panel")
            for y in range(2 + i, 8):
                b(x, y, z, AIR)
    for x in range(27, 33):
        railing(x, 8, -21, "south")
    # upstairs: racks and a cot nobody admits to using
    for z in range(-33, -22, 2):
        for y in (8, 9, 10):
            b(x1 - 4, y, z, "kubejs:server_rack", facing="west")
    for x in range(23, 27):
        b(x, 8, -33, "handcrafted:dark_oak_desk", facing="south", color="none", waterlogged=False)
    b(24, 9, -33, "kubejs:console_map", facing="south"); b(26, 9, -33, "kubejs:console_wave", facing="south")
    b(24, 8, -31, "handcrafted:spruce_chair", facing="north", color="white", waterlogged=False)
    bed(22, 8, -24, "south", "light_gray")
    for x in (24, 30):
        for z in (-31, -25):
            lamp(x, 12, z, "down")


def bed(x, y, z, facing, color, wood="dark_oak"):
    """Foot at x,y,z; the head lies one block towards `facing`."""
    dx, dz = DIRS[facing]
    for part, k in (("foot", 0), ("head", 1)):
        b(x + dx * k, y, z + dz * k, f"handcrafted:{wood}_fancy_bed", facing=facing, part=part, shape="single", occupied=False, color=color)


# ---------------------------------------------------------------- south-west: the commons

def commons():
    x0, z0, x1, z1 = -38, 18, -19, 32
    timber = [("white_terracotta", 1), ("calcite", 2), ("diorite", 0)]
    hall(x0, z0, x1, z1, 5, timber, "stripped_spruce_log", "spruce_stairs", bay=4, win=(2, 3), glass="glass", floor=[("spruce_planks", 3), ("dark_oak_planks", 1)])
    for x in range(x0, x1 + 1):  # stone footing, timber band
        for z in range(z0, z1 + 1):
            if x in (x0, x1) or z in (z0, z1):
                b(x, 1, z, pick(BRICK))
                b(x, 5, z, "stripped_spruce_log", axis="x" if z in (z0, z1) else "z")
    top = gable(x0, z0, x1, z1, 6, "deepslate_tile_stairs", "deepslate_tiles", timber)
    for x in (x0, x1):  # gable timbering and round window
        for y in range(6, 12):
            b(x, y, 25, "stripped_spruce_log", axis="y")
        for z in (23, 24, 26, 27):
            b(x, 8, z, "stripped_spruce_log", axis="z")
        b(x, 7, 24, "glass"); b(x, 7, 26, "glass")
    for x in range(x0 + 3, x1, 5):  # tie beams
        for z in range(z0 + 1, z1):
            b(x, 6, z, "stripped_spruce_log", axis="z")
        lamp(x, 5, 25, "down", metal="brass"); lamp(x, 5, 21, "down", metal="brass"); lamp(x, 5, 29, "down", metal="brass")
    # hearth and chimney, north wall
    for y in range(1, 16):
        for x in range(-30, -26):
            for z in (17, 18):
                b(x, y, z, pick(BRICK))
    for x in (-29, -28):
        b(x, 1, 18, "campfire", facing="south", lit=True, signal_fire=False, waterlogged=False)
        b(x, 2, 18, AIR)
        b(x, 0, 18, "deepslate_bricks")
        b(x, 16, 17, "campfire", facing="south", lit=True, signal_fire=True, waterlogged=False)
        b(x, 15, 17, "hay_block", axis="y")
    for x in range(-30, -26):
        stairs(x, 3, 19, BRICK_STAIRS, "north", "top")
    # doors east and north-east
    for z in (24, 25, 26):
        for y in (1, 2, 3):
            b(x1, y, z, AIR)
    b(x1, 4, 25, "stripped_spruce_log", axis="z")
    for z in (23, 27):
        for y in range(1, 5):
            b(x1, y, z, "stripped_spruce_log", axis="y")
    for z in range(23, 28):
        stairs(x1 + 1, 4, z, "waxed_oxidized_cut_copper_stairs", "west")
    fill(x1 + 1, 0, 24, x1 + 5, 0, 26, PATH)
    # long table laid for more people than are here
    for i, x in enumerate(range(-31, -22)):
        sh = "east_west_center"
        b(x, 1, 25, "handcrafted:spruce_table", color="none", shape=sh if 0 < i < 8 else ("west_center" if i == 0 else "east_center"), waterlogged=False)
        for z, f in ((24, "south"), (26, "north")):
            b(x, 1, z, "handcrafted:spruce_chair", facing=f, color=("red", "blue", "none", "cyan", "yellow", "none", "purple", "green", "none")[i], waterlogged=False)
        if i % 2 == 0:
            b(x, 2, 25, "handcrafted:white_plate", facing="north", pieces=1 + i % 3, waterlogged=False)
        elif i == 3:
            b(x, 2, 25, "candle", candles=3, lit=True, waterlogged=False)
        elif i == 5:
            b(x, 2, 25, "cake", bites=2)
    # kitchen, west end
    for z, bl, p in ((20, "smoker", {"facing": "east", "lit": True}), (21, "handcrafted:oven", {"facing": "east", "lit": True}), (22, "handcrafted:spruce_counter", {"facing": "east", "counter": "calcite", "type": 1}),
                     (23, "handcrafted:spruce_counter", {"facing": "east", "counter": "calcite", "type": 2}), (24, "barrel", {"facing": "up", "open": False}), (26, "water_cauldron", {"level": 3}), (25, "handcrafted:spruce_counter", {"facing": "east", "counter": "calcite", "type": 3})):
        b(x0 + 1, 1, z, bl, **p)
    b(x0 + 1, 3, 21, "handcrafted:kitchen_hood", facing="east")
    for z in (22, 23, 24, 25):
        b(x0 + 1, 3, z, "handcrafted:spruce_shelf", facing="east", shape="single", type=1 + z % 5)
    for z in range(20, 25):
        b(-34, 1, z, "handcrafted:spruce_counter", facing="west", counter="smooth_stone", type=1 + z % 3)
    b(-34, 2, 22, "cake", bites=0)
    for x in (-36, -35):
        b(x, 1, 19, "barrel", facing="south", open=False)
    lectern(-21, 1, 30, "north", BOOKS["commons"])
    # bunks: south extension
    hall(-32, 33, -20, 39, 4, timber, "stripped_spruce_log", "spruce_stairs", bay=4, win=(2, 3), glass="glass", floor=[("spruce_planks", 3), ("dark_oak_planks", 1)])
    for x in range(-33, -18):
        for z in range(33, 41):
            slab(x, 5, z, "deepslate_tile_slab", "bottom") if x in (-33, -19) or z == 40 else b(x, 5, z, "deepslate_tiles")
    for x in range(-31, -20):
        b(x, 0, 32, "dark_oak_planks")
    doorway(-27, 32, -26, 33, 3)
    for i, x in enumerate((-31, -29, -27, -25, -23)):
        bed(x, 1, 37, "south", ("red", "blue", "white", "green", "orange")[i], "spruce")
        b(x + 1, 1, 38, "handcrafted:spruce_nightstand", facing="north", color="none", waterlogged=False)
    b(-30, 2, 38, "candle", candles=1, lit=False, waterlogged=False); b(-26, 2, 38, "potted_dandelion")
    lamp(-29, 4, 36, "down", metal="brass"); lamp(-23, 4, 36, "down", metal="brass")
    infirmary()


def infirmary():
    """A desert field tent pitched against the commons, because the first patients could not be moved."""
    x0, z0, x1, z1 = -18, 34, -12, 40
    fill(x0, 0, z0, x1, 0, z1, [("smooth_sandstone", 3), ("cut_sandstone", 1)])
    for x in range(x0, x1 + 1):
        for z in range(z0, z1 + 1):
            for y in range(1, 9):
                b(x, y, z, AIR)
            h = 5 - abs(x + 15) // 2
            b(x, h + 1, z, ("white_wool", "light_gray_wool", "white_wool", "cyan_wool")[(z - z0) % 4])
            if z == z0 or x in (x0, x1):
                if not (z == z0 and abs(x + 15) <= 1):
                    for y in range(1, h + 1):
                        b(x, y, z, "white_wool" if y > 1 else "smooth_sandstone")
    for z in (z0, z1):
        for x in (x0, x1):
            for y in range(1, 5):
                b(x, y, z, "stripped_acacia_log", axis="y")
    for x, c in ((-17, "white"), (-15, "white"), (-13, "cyan")):
        bed(x, 1, 38, "south", c, "acacia")
    b(-13, 1, 35, "kubejs:sample_drawers", facing="west"); b(-13, 2, 35, "supplementaries:jar", waterlogged=False)
    b(-17, 1, 36, "handcrafted:acacia_nightstand", facing="south", color="none", waterlogged=False)
    b(-17, 2, 36, "candle", candles=4, lit=True, waterlogged=False)
    lectern(-13, 1, 37, "north", BOOKS["infirmary"])
    b(-15, 5, 37, "lantern", hanging=True, waterlogged=False)


# ---------------------------------------------------------------- south-east: the workshop

def workshop():
    x0, z0, x1, z1 = 19, 18, 38, 34
    fill(x0, 0, z0, x1, 0, z1, [(K + "concrete", 6), (K + "concrete_cracked", 1), (K + "tile_worn", 2)])
    ribs = range(x0, x1 + 1, 5)
    for x in range(x0, x1 + 1):
        end = x in (x0, x1)
        rib = (x - x0) % 5 == 0 or end
        for z in range(z0 - 1, z1 + 2):
            t = (z - (z0 + z1) / 2) / ((z1 - z0) / 2 + 1)
            top = 5 + round(6.5 * math.sqrt(max(0, 1 - t * t)))
            nxt = 5 + round(6.5 * math.sqrt(max(0, 1 - ((abs(z + (1 if t > 0 else -1) - (z0 + z1) / 2)) / ((z1 - z0) / 2 + 1)) ** 2)))
            for y in range(1, 14):
                b(x, y, z, AIR) if z0 <= z <= z1 else None
            for y in range(min(nxt, top - 1) + 1 if abs(t) < 1 else 1, top + 1):
                if rib:
                    b(x, y, z, K + "plating_riveted")
                elif abs(t) < 0.3:
                    b(x, y, z, "create:framed_glass")
                else:
                    b(x, y, z, pick([("waxed_weathered_cut_copper", 5), ("waxed_exposed_cut_copper", 3), ("waxed_oxidized_cut_copper", 2)]))
            if z in (z0 - 1, z1 + 1):
                for y in range(1, 6):
                    b(x, y, z, K + "girder" if rib else pick(HULL) if y < 3 or y == 5 else "create:industrial_iron_window", **({"axis": "y"} if rib else {}))
            if x == x1:
                for y in range(1, top):
                    b(x, y, z, K + "girder" if (z - z0) % 4 == 0 else "create:industrial_iron_window" if y in (3, 4, 5, 7, 8) else pick(HULL), **({"axis": "y"} if (z - z0) % 4 == 0 else {}))
    # open west front: gantry, hazard sill
    for z in range(z0 - 1, z1 + 2):
        b(x0, 0, z, K + "hazard")
    for z in (z0 - 1, z1 + 1):
        for y in range(1, 6):
            b(x0, y, z, K + "girder", axis="y")
    for z in range(z0, z1 + 1):
        b(x0 + 5, 9, z, K + "girder", axis="z")
    for y in range(6, 9):
        b(x0 + 5, y, 26, "chain", axis="y", waterlogged=False)
    b(x0 + 5, 5, 26, K + "plating_riveted")
    # the thing on the chain: a machine from two worlds that fused on arrival
    for x, y, z, bl, p in ((24, 3, 26, "create:brass_casing", {}), (24, 4, 26, "alloyed:steel_block", {}), (23, 3, 26, "create:large_cogwheel", {"axis": "x", "waterlogged": False}),
                           (25, 3, 26, "kubejs:server_rack", {"facing": "east"}), (24, 2, 26, "kubejs:anchor_shard_dim", {}), (24, 3, 25, "create:andesite_casing", {}), (24, 3, 27, "create:brass_casing", {})):
        b(x, y, z, bl, **p)
    for x in range(22, 27):
        for z in range(24, 29):
            if x in (22, 26) or z in (24, 28):
                b(x, 0, z, K + "hazard")
    # drive wall: cogs that still turn if somebody feeds them
    for x, y, bl in ((30, 3, "large_cogwheel"), (32, 4, "cogwheel"), (33, 6, "large_cogwheel"), (35, 3, "large_cogwheel")):
        b(x, y, z0, "create:" + bl, axis="z", waterlogged=False)
    # benches and stores
    for x in range(28, 37):
        b(x, 1, z1, K + "crate" if x % 3 else "barrel", **({} if x % 3 else {"facing": "north", "open": False}))
        if x % 2:
            b(x, 2, z1, "handcrafted:spruce_shelf", facing="north", shape="single", type=1 + x % 5)
    for z in (21, 22, 23):
        b(37, 1, z, "smithing_table") if z == 22 else b(37, 1, z, "handcrafted:dark_oak_desk", facing="west", color="none", waterlogged=False)
    b(37, 1, 25, "anvil", facing="north"); b(37, 1, 27, "blast_furnace", facing="west", lit=True); b(37, 1, 28, "blast_furnace", facing="west", lit=False)
    b(37, 1, 30, "crafting_table"); b(37, 1, 31, "grindstone", face="floor", facing="west"); b(37, 1, 32, "stonecutter", facing="west")
    for z in (21, 22, 23):
        b(37, 3, z, "kubejs:chalkboard", facing="west")
    lectern(34, 1, 21, "west", BOOKS["workshop"])
    for x in (24, 29, 34):
        for z in (22, 30):
            lamp(x, 8, z, "down")
            b(x, 9, z, "chain", axis="y", waterlogged=False); b(x, 10, z, K + "girder", axis="x")
    # yard: containers from a harbour that is not here any more
    for x in range(20, 27):
        for z in (37, 38):
            for y in (1, 2):
                if inside(x, z, 41):
                    b(x, y, z, K + "plating" if x in (20, 26) else ("cyan_terracotta" if y == 1 else "cyan_concrete"))
    for x in range(22, 26):
        for z in (37, 38):
            b(x, 3, z, "orange_terracotta" if (x + z) % 2 else "orange_concrete") if inside(x, z, 41) else None
    b(28, 1, 37, K + "crate"); b(29, 1, 37, K + "crate"); b(28, 2, 37, K + "crate"); b(28, 1, 38, "barrel", facing="up", open=False)


# ---------------------------------------------------------------- gardens, camp, memorial

def tree(x, z, h, leaves, log, spread=3):
    for y in range(1, h + 1):
        b(x, y, z, log, axis="y")
    for i in range(5):
        a = i * 1.256 + x
        ox, oz = x + round(math.cos(a) * spread * 0.6), z + round(math.sin(a) * spread * 0.6)
        for dx in range(-3, 4):
            for dy in range(-1, 3):
                for dz in range(-3, 4):
                    if dx * dx + dz * dz + dy * dy * 2.2 < 7.2 + rng.random() * 2:
                        leaf(ox + dx, h + dy + (i % 2), oz + dz, leaves)
    b(x, 0, z, "rooted_dirt")


def gardens():
    flora = [("short_grass", 9), ("fern", 3), ("azure_bluet", 1), ("cornflower", 1), ("oxeye_daisy", 1), ("allium", 1)]
    for (x, y, z), (block, _, _) in list(V.items()):
        if y == 0 and block in ("minecraft:grass_block", "minecraft:moss_block") and at(x, 1, z) == AIR and rng.random() < 0.34 and inside(x, z, 41):
            b(x, 1, z, pick(flora))
    # west garden: every world sent one tree; not all of them took
    tree(-34, -9, 6, "cherry_leaves", "cherry_log")
    tree(-31, 9, 6, "oak_leaves", "oak_log")
    tree(33, 10, 7, "dark_oak_leaves", "dark_oak_log")
    tree(-13, 29, 6, "azalea_leaves", "oak_log", 2)
    for y in range(1, 6):  # the one that did not
        b(-37, y, 8, "stripped_birch_log", axis="y")
    b(-38, 4, 8, "stripped_birch_log", axis="x"); b(-37, 6, 9, "stripped_birch_log", axis="z")
    # lamp posts and benches on the roads
    for x, z in ((4, -24), (-4, -24), (30, 4), (-30, 4), (30, -4), (-30, -4), (37, 4), (-37, -4), (15, -23), (-17, -15), (18, 14), (-18, 14), (17, -14)):
        lamp_post(x, z)
    for x, z, f in ((25, 5, "north"), (-25, 5, "north"), (25, -5, "south"), (-25, -5, "south")):
        for i, sh in ((-1, "left" if f == "north" else "right"), (0, "middle"), (1, "right" if f == "north" else "left")):
            b(x + i, 1, z, "handcrafted:spruce_bench", facing=f, color="none", shape=sh, waterlogged=False)
    memorial()
    kael_camp()


def furnish():
    """Things in the middle of rooms: rugs, islands, half-finished work."""
    def rug(x0, z0, x1, z1, inner, border):
        for x in range(x0, x1 + 1):
            for z in range(z0, z1 + 1):
                if at(x, 1, z) == AIR:
                    b(x, 1, z, f"{border if x in (x0, x1) or z in (z0, z1) else inner}_carpet")

    # map room: a rug under the table, reading corner, stacked chart crates under the loft
    rug(-5, -37, 5, -31, "cyan", "gray")
    for x, z, f, sh in ((7, -28, "north", "left"), (8, -28, "north", "middle"), (9, -28, "north", "right")):
        b(x, 1, z, "handcrafted:dark_oak_couch", facing=f, color="cyan", shape=sh, waterlogged=False)
    b(8, 1, -30, "handcrafted:dark_oak_side_table", facing="north", color="none", waterlogged=False)
    b(8, 2, -30, "supplementaries:globe_sepia", facing="north")
    for x, y, z in ((-12, 1, -38), (-13, 1, -38), (-13, 2, -38), (-13, 1, -37), (-13, 1, -33), (-13, 1, -32), (-12, 1, -32), (-13, 2, -32)):
        b(x, y, z, K + "crate")
    b(-12, 1, -35, "barrel", facing="up", open=False); b(-13, 1, -30, "chest", facing="east", type="single", waterlogged=False)
    # arrival hall: somewhere to stand while you remember your name
    rug(-7, 34, -5, 38, "light_blue", "blue")
    for z in (29, 41):
        for x in (-4, 4):
            b(x, 1, z, BRICK_WALL, up=True); lamp(x, 2, z, color="blue")
    # commons: hearth chairs
    for x, f in ((-31, "east"), (-26, "west")):
        b(x, 1, 21, "handcrafted:spruce_chair", facing=f, color="orange", waterlogged=False)
    rug(-30, 20, -27, 22, "orange", "brown")
    for x in (-24, -22):
        b(x, 1, 19, "bookshelf"); b(x, 2, 19, "supplementaries:jar", waterlogged=False)
    b(-23, 1, 19, "jukebox", has_record=False)
    # laboratory island
    for x in (28, 29):
        for z in (-27, -26, -25):
            b(x - 1, 1, z + 1, "smooth_quartz" if z != -26 else "kubejs:desk_papers")
    b(27, 2, -26, "supplementaries:jar", waterlogged=False); b(28, 2, -24, "amethyst_cluster", facing="up", waterlogged=False)
    b(27, 2, -24, "kubejs:specimen_tank")
    # workshop: parts island, a cart that never got its wheels
    for x in (28, 29, 30):
        b(x, 1, 25, "smithing_table" if x == 29 else "handcrafted:dark_oak_desk", **({} if x == 29 else {"facing": "south", "color": "none", "waterlogged": False}))
    b(28, 2, 25, "create:cogwheel", axis="y", waterlogged=False); b(30, 2, 25, "kubejs:console_static", facing="south")
    for x in range(27, 32):
        for z in (28, 29):
            slab(x, 1, z, HULL_SLAB, "top")
    for x in (27, 31):
        for z in (27, 30):
            b(x, 1, z, "create:large_cogwheel", axis="z", waterlogged=False)
    b(28, 2, 28, K + "crate"); b(29, 2, 29, K + "crate"); b(28, 2, 29, "barrel", facing="up", open=False)
    # gallery: rest of the ring
    for x, z, f in ((-12, 11, "north"), (-11, 12, "north"), (11, 12, "north"), (12, 11, "north")):
        b(x, -11, z, "kubejs:sample_drawers", facing=f); b(x, -10, z, "handcrafted:stackable_book", facing=f, books=2, seed=9 + abs(x))
    for x, z in ((12, -11), (-12, -11), (11, -12), (-11, -12)):
        b(x, -11, z, K + "crate")


def lamp_post(x, z):
    if at(x, 1, z) not in (AIR, "minecraft:short_grass", "minecraft:fern", "minecraft:azure_bluet", "minecraft:cornflower", "minecraft:oxeye_daisy", "minecraft:allium"):
        return
    b(x, 0, z, K + "brick")
    b(x, 1, z, K + "brick")
    for y in (2, 3, 4):
        b(x, y, z, BRICK_WALL, up=True)
    lamp(x, 5, z)


def memorial():
    """East garden wall: names carved in several alphabets."""
    for z in range(-15, -7):
        for y in range(1, 5):
            b(36, y, z, "polished_deepslate" if y < 4 else "chiseled_deepslate")
        slab(36, 5, z, "polished_deepslate_slab")
        b(35, 0, z, K + "tile"); b(34, 0, z, K + "tile")
    for z in (-14, -12, -11, -9):
        b(35, 1, z, "candle", candles=1 + abs(z) % 4, lit=True, waterlogged=False)
    b(35, 1, -13, "potted_blue_orchid"); b(35, 1, -10, "potted_white_tulip")
    sign(35, 3, -12, "west", "For everyone who", "was standing", "in the wrong", "half of the room", wood="dark_oak", glow=True)
    sign(35, 3, -10, "west", "", "...and Tomas,", "who may yet", "walk in", wood="dark_oak")


def kael_camp():
    """Kael will not sleep indoors."""
    cx, cz = 32, 13
    b(37, 1, 8, "campfire", facing="west", lit=True, signal_fire=False, waterlogged=False)
    for x, z in ((36, 7), (38, 7), (36, 9), (38, 9)):
        b(x, 0, z, "coarse_dirt")
    b(35, 1, 8, "stripped_spruce_log", axis="z"); b(35, 1, 9, "stripped_spruce_log", axis="z")
    b(37, 1, 10, "stripped_spruce_log", axis="x")
    for z in range(10, 14):
        pass
    b(39, 1, 6, "target", power=0) if inside(39, 6, 41) else None
    b(39, 2, 6, "target", power=0)
    lectern(34, 1, 6, "south", BOOKS["patrol"])


def ferry_landing():
    """A strip of Maren's old waterfront, cut clean through the south court."""
    # The painted line joins the three stations and clears the sightline to the Anchor.
    for x in range(-18, 18):
        for z in range(24, 27):
            if at(x, 1, z) in ("minecraft:short_grass", "minecraft:fern", "minecraft:azure_bluet",
                              "minecraft:cornflower", "minecraft:oxeye_daisy", "minecraft:allium"):
                b(x, 1, z, AIR)
            b(x, 0, z, "spruce_planks" if z != 25 else "yellow_terracotta")
        if x % 4 == 0:
            b(x, 0, 25, K + "light")
    for z in range(26, 35):
        b(0, 0, z, "yellow_terracotta" if z % 4 else K + "light")

    # A tide pool with a submerged keel, broken moorings and the remains of a bow.
    for x in range(-17, -6):
        for z in range(17, 24):
            if ((x + 12) / 5.3) ** 2 + ((z - 20) / 3.4) ** 2 > 1:
                continue
            b(x, -1, z, "prismarine" if (x + z) % 4 else "sea_lantern")
            b(x, 0, z, "water", level=0)
            b(x, 1, z, AIR)
    for x in range(-16, -8):
        b(x, 0, 20, "stripped_dark_oak_log", axis="x")
        if x < -12:
            continue
        width = min(2, -9 - x)
        fill(x, 1, 20 - width, x, 1, 20 + width, "spruce_planks")
        for side in (-1, 1):
            z = 20 + width * side
            b(x, 2, z, "dark_oak_planks")
            slab(x, 3, z, "spruce_slab")
    b(-9, 3, 20, "stripped_dark_oak_log", axis="y")
    b(-9, 4, 20, "lantern", hanging=False, waterlogged=False)
    b(-12, 2, 20, "barrel", facing="up", open=False)
    for x in (-17, -15, -10, -7):
        fill(x, 0, 23, x, 1, 23, "stripped_spruce_log", axis="y")
        if x in (-15, -7):
            b(x, 2, 23, "lantern", hanging=False, waterlogged=False)
    lectern(-14, 1, 23, "south", BOOKS["crossing"])

    # High pennants hang clear of the main road. Each half of the pier has its own colour.
    for side, cloth in ((-1, "cyan"), (1, "orange")):
        for n in (5, 16):
            fill(side * n, 1, 23, side * n, 6, 23, "stripped_spruce_log", axis="y")
            b(side * n, 7, 23, "lantern", hanging=False, waterlogged=False)
        for n in range(6, 16):
            h = 6 if n in (6, 7, 14, 15) else 5
            b(side * n, h, 23, "chain", axis="x", waterlogged=False)
            if n in (6, 9, 12, 15):
                b(side * n, h - 1, 23, cloth + "_wool")
                b(side * n, h - 2, 23, "white_wool")
            if n in (7, 14):
                b(side * n, h - 1, 23, "lantern", hanging=True, waterlogged=False)

    # Dry ticket booth in Intake. The first plaque faces the player as they arrive.
    for x in (-6, -5, -4):
        b(x, 1, 32, "dark_oak_planks")
        slab(x, 4, 32, "waxed_weathered_cut_copper_slab")
        stairs(x, 4, 33, "waxed_weathered_cut_copper_stairs", "north")
    for x in (-6, -4):
        fill(x, 2, 32, x, 3, 32, "stripped_spruce_log", axis="y")
    b(-5, 3, 32, K + "light")
    sign(-5, 3, 33, "south", "NIGHT FERRY", "03:15", "Ring for", "passage", wood="birch")
    b(-5, 2, 32, "kubejs:watch_bell", facing="south")
    sign(-4, 2, 33, "south", "Right-click", "the bell", "with an", "empty hand", wood="birch")
    for x, glyph, facing in ((-16, "tide", "east"), (16, "spanner", "west")):
        b(x, 1, 24, K + "plating_riveted")
        b(x, 2, 24, "kubejs:watch_" + glyph, facing=facing)
        slab(x, 3, 24, "waxed_exposed_cut_copper_slab")
    # Directions hang from the door frame, visible as you step out.
    for x, dest in ((-3, "Commons"), (3, "Workshop")):
        sign(x, 3, 28, "south", "", "<  " + dest if x < 0 else dest + "  >", "Gold line", wood="birch")

    assert at(-5, 2, 33) == AIR, "bell blocked"
    for x in range(-15, 16):
        assert at(x, 2, 24) == AIR, (x, "plaque blocked")
        assert at(x, 1, 25) == at(x, 2, 25) == AIR, (x, "gold line blocked")
    for z in range(12, 45):
        assert at(0, 1, z) == at(0, 2, z) == AIR, (z, "blocked approach")


# ---------------------------------------------------------------- words people left lying around

BOOKS = {
    "crossing": book("Night Ferry", "M. Tull",
        "LOW WATER RUN\n\nOne bell. Someone waiting.\n\nTwo bells. Boat on its way.\n\nThree bells. Hold the boat. Someone is still coming.",
        "The last boat went out at a quarter past three. Six on board, counting the baby. I sent down five bowls. Tomas came back for the sixth.",
        "The kitchen split along the drain. I had the pot. He had the bowl.\n\nI heard three bells.\n\nI have kept the landing lit."),
    "intake": book("Intake Ledger", "The front desk",
        "INTAKE\n\nWrite your name.\nWrite where you are from.\nWrite the last ordinary thing you remember.\n\nDo not correct anyone else's entry. They are not wrong. They are just not from where you are from.",
        "Osk, glazier. A city with nine bridges. I was counting change.\n\nHaldis. The ice road. My dog had stopped to listen to something.\n\nJun Amari. Level 40, Block C. The lift doors opened.",
        "Brother Wen. A monastery I have been told does not exist. Ringing the noon bell. I heard it answered.\n\nPell. Under a boiler. (Still have the spanner.)\n\nUnnamed child, approx. 6. \"It was my birthday.\"",
        "[The next line is blank. Somebody has left the pen beside it.]"),
    "orders": book("Standing Orders", "Cmdr. Vance",
        "1. Nobody goes out alone after dark.\n\n2. If you meet someone who looks like you, be polite and come and get me.\n\n3. The lights on the wall stay on. If one goes out, I want to be woken.",
        "4. We do not know who is responsible. We do not know that anyone is. Anyone who tells you otherwise is selling something.\n\n5. Eat. Maren keeps count.",
        "6. Rule six was agreed unanimously on the second day. Nobody can remember what it was, and the page is in my handwriting.\n\nLeave the number in."),
    "maps": book("On the Matter of the Coast", "Ilse Varn",
        "Surveyed the south shore on Monday. Rocky, two inlets, a wreck.\n\nSurveyed it again on Thursday. Two inlets, no wreck. A lighthouse, lit.",
        "I do not make mistakes of that size.\n\nThe keeper gave me tea. He says the light has been in his family for ninety years. He asked me what had happened to the wreck.",
        "New method. I no longer draw what is there. I draw what has stayed.\n\nSo far the sheet has one mark on it, and we are standing on it."),
    "archive": book("Seven Hands", "Lyra",
        "Seven peoples have brought me their oldest stories. I hoped the differences would teach me something.\n\nIt is the likenesses that keep me awake.",
        "In each there is a house with many rooms. In each somebody is told not to open a door.\n\nIn four of them the door is opened out of greed. In two, out of love.",
        "In the last, the oldest, nobody opens it at all.\n\nIt is opened from the other side.\n\nI have not shown this to the others yet. A story is not evidence."),
    "lab": book("Bench Notes (loose)", "A. Solis",
        "Sample 12: a brick. Ordinary.\nSample 13: the same brick. I mean the same one. Same chip, same thumbprint in the clay. Found eleven miles away, four centuries older.",
        "Whoever pressed a thumb into that clay did it once.\n\nWe have two.",
        "Things I can rule out: weather, war, a clever hoax, me being asleep.\n\nThings I cannot rule out: page continues\n\n[It does not.]"),
    "listening": book("Night Listening", "Several hands",
        "02:10 Nothing.\n02:40 Nothing.\n03:15 The hum drops a half tone, then comes back. Like someone shifting their weight.",
        "02:10 Nothing.\n03:15 Again. Same minute.\n\nMoved the clock to another room. It still happens at 03:15 by the clock.",
        "03:14 Decided to hum the note back to it, as a joke.\n\n03:15 It waited for me to finish. Then three taps against the pipe. Maren ran upstairs."),
    "commons": book("Kitchen Book", "Maren Tull",
        "FEEDING SEVENTY FROM SEVEN KITCHENS\n\nEverybody's gran made a flat bread. Everybody's gran made it properly and all the others make it wrong. Start there. Nobody has ever hit anyone over soup.",
        "Laid seventy-one places by accident Tuesday. Somebody came in out of the rain before I could clear it.\n\nI have laid one extra ever since.",
        "Do not ask people what they miss. Ask them what it tasted like."),
    "infirmary": book("Ward Notes", "Oren Vash",
        "Bed 1: exposure. Mending.\n\nBed 2: twins. They arrived together, holding hands. One is nineteen. One is forty-four.\n\nThey would like us to stop measuring them.",
        "Bed 3: empty.\n\nBed 3 was made this morning with the sheet turned down on the left, which none of us do. The pillow was warm.",
        "I treat what I can reach."),
    "workshop": book("Job Sheet", "Pell",
        "JOB 41: The thing on the chain.\n\nHalf of it's ours. I know that boiler plate, I've burned myself on it. The other half grew. No weld. No seam. The bolts carry on into it like roots.",
        "It isn't plugged into anything.\n\nIt was warm when they brought it in and it's still warm.\n\nI've named it Gerald so I stop being scared of it.",
        "JOB 42. Run a wire from the ferry bell to the boiler.\n\nIron contact seized. Brass will do for now.\n\nSomebody keeps writing HOLD in the margin. Maren, is that you?"),
    "patrol": book("Patrol Tally", "Kael",
        "Day. North ridge. Tracks, four toes.\nDay. North ridge. Same tracks, five toes.\n\nNight. Something large walked the whole way round the wall. It did not try the gate. It was pacing us out.",
        "They stop at the light. All of them. Hungry ones too.\n\nThe others are glad of it.\n\nI have hunted my whole life. An animal does not stop at a light. It stops at a bigger animal."),
}


# ---------------------------------------------------------------- output

def build():
    ground()
    perimeter()
    pit_and_gallery()
    anchor()
    emitters()
    archive()
    shifted(-1, 1, laboratory)
    map_hall()
    commons()
    shifted(-1, -1, workshop)
    arrival_hall()
    roofscape()
    furnish()
    gardens()
    ferry_landing()
    assert all(at(0, y, 38) == AIR for y in range(1, Y_MAX + 1)), "roof above world spawn"


def tag(value):
    """(nbt type id, payload) for a Python value."""
    if isinstance(value, Byte):
        return 1, struct.pack(">b", value)
    if isinstance(value, bool):
        return 1, struct.pack(">b", value)
    if isinstance(value, int):
        return 3, struct.pack(">i", value)
    if isinstance(value, str):
        raw = value.encode("utf-8")
        return 8, struct.pack(">H", len(raw)) + raw
    if isinstance(value, dict):
        out = b""
        for k, v in value.items():
            t, p = tag(v)
            name = k.encode()
            out += bytes([t]) + struct.pack(">H", len(name)) + name + p
        return 10, out + b"\0"
    items = [tag(v) for v in value]
    kind = items[0][0] if items else 0
    assert all(t == kind for t, _ in items)
    return 9, bytes([kind]) + struct.pack(">i", len(items)) + b"".join(p for _, p in items)


def write(path: Path) -> None:
    palette: dict[tuple, int] = {}
    blocks = []
    for (x, y, z), (name, props, nbt) in sorted(V.items(), key=lambda i: (i[0][1], i[0][2], i[0][0])):
        assert abs(x) <= R and abs(z) <= R and Y_MIN <= y <= Y_MAX, (x, y, z, name)
        state = palette.setdefault((name, props), len(palette))
        entry = {"pos": [x + R, y - Y_MIN, z + R], "state": state}
        if nbt:
            entry["nbt"] = nbt
        blocks.append(entry)
    root = {
        "DataVersion": DATA_VERSION,
        "size": [2 * R + 1, Y_MAX - Y_MIN + 1, 2 * R + 1],
        "palette": [{"Name": n, **({"Properties": dict(p)} if p else {})} for n, p in palette],
        "blocks": blocks,
        "entities": [],
    }
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(gzip.compress(b"\x0a\0\0" + tag(root)[1], 9, mtime=0))
    solid = sum(1 for v in V.values() if v[0] != AIR)
    print(f"{path.name}: {solid} blocks, {len(palette)} states, {path.stat().st_size // 1024} KiB")


if __name__ == "__main__":
    build()
    write(Path(sys.argv[1]) if len(sys.argv) > 1 else OUT)
