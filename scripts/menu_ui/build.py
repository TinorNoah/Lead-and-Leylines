#!/usr/bin/env python3
"""Rebuild the title-menu art. Run from anywhere:

    uv run --with pillow python scripts/menu_ui/build.py [--pictures DIR]

Always redraws the UI kit: logo, buttons, sliders, icons, progress bar, menu fade and the plain
dusk sky behind other menus.
--pictures DIR also imports title.png, title_dim.png, world_loading.png and glow.png
from DIR. Every picture must be 16:9, because the glow layer in the title layout
repeats the background's crop maths for that shape.
"""

import argparse
import json
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
PACK = HERE.parents[1] / "pack"
RES = PACK / "global_packs/required_resources/lead-leylines-menu/assets"
SPRITES = RES / "minecraft/textures/gui/sprites"
ART = RES / "lead_leylines_menu/textures"
# Drippy draws before resource packs load, so its pictures must be plain files.
LOCAL = PACK / "config/fancymenu/assets/lead_leylines"
BLUR = {"texture": {"blur": True, "clamp": True}}  # smooth scaling; without it a resized picture shimmers


# "#RRGGBB" as RGBA.
def rgb(h, a=255):
    return (int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16), a)


def save(im, path, meta=None):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, optimize=True)
    if meta:
        Path(f"{path}.mcmeta").write_text(json.dumps(meta, indent=2) + "\n", "utf-8", newline="\n")


# --- logo: one font pixel is one GUI pixel -------------------------------------

# Jacquard's own L reads as a J or an I, so this one is drawn by hand on its grid.
L_GLYPH = """
....#...............
...###..............
..#####.............
.#######............
#..#####............
...####.............
...####.............
...####.............
...####.............
...####.............
...####.............
...####.............
...####.............
...####.............
...####.............
...####.............
...####..........#..
...####.........###.
...####........#####
...####.......#####.
...####......#####..
..################..
.################...
.##.############....
#.....########......
"""
AND_GLYPH = """
...................##
...................##
...................##
.#####..######...####
##...##.##...##.##.##
.....##.##...##.##.##
.######.##...##.##.##
##...##.##...##.##.##
##...##.##...##.##.##
.######.##...##..####
"""


def glyph(rows):
    rows = rows.split()
    m = Image.new("1", (len(rows[0]), len(rows)))
    m.putdata([c == "#" for r in rows for c in r])
    return m


def text_mask(text, font, size):
    m = Image.new("1", (200, 60))
    ImageDraw.Draw(m).text((8, 8), text, 1, font=ImageFont.truetype(str(HERE / font), size))
    return m.crop(m.getbbox())


def letter(im, mask, x, y, bands, edge, depth):
    """Block lettering: face in flat colour steps, lit top-left, solid edge below."""
    w, h = mask.size
    on = lambda i, j: 0 <= i < w and 0 <= j < h and mask.getpixel((i, j))
    pts = [(i, j) for j in range(h) for i in range(w) if on(i, j)]
    lo, hi = (tuple(int(c * k) for c in rgb(edge)[:3]) + (255,) for k in (0.62, 1.0))
    for i, j in pts:  # dark outline so the word holds on a bright sky
        for d in range(depth + 1):
            for ox, oy in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                p = (x + i + ox, y + j + d + oy)
                if im.getpixel(p)[3] == 0:
                    im.putpixel(p, rgb("#0B1014", 235))
    for d in range(depth, 0, -1):
        for i, j in pts:
            im.putpixel((x + i, y + j + d), lo if d == depth else hi)
    for i, j in pts:
        k = min(len(bands) - 2, 1 + (min(j, 24) * (len(bands) - 2)) // 25)
        c = bands[k]
        if not on(i, j - 1):
            c = bands[0]
        elif not on(i + 1, j) or not on(i, j + 1):
            c = bands[min(k + 1, len(bands) - 1)]
        im.putpixel((x + i, y + j), rgb(c))


def logo():
    im = Image.new("RGBA", (140, 76), (0, 0, 0, 0))
    ox, oy = 4, 3  # logo origin inside the PNG; the layout places it at (24 - ox, 24 - oy)
    lead = text_mask("Lead", "jersey-25.ttf", 41)
    brass = ["#FFE9B0", "#F4CD78", "#E9BB62", "#DBA64C", "#CD9139", "#BE7C2A", "#A2651E"]
    letter(im, lead, ox, oy, brass, "#5C3814", 3)
    letter(im, glyph(AND_GLYPH), ox + 77, oy + 15, ["#E6DCC8", "#C8B99F", "#C8B99F", "#A89A80"], "#4A4234", 1)
    for rx, ry in ((1, 2), (1, 20)):  # two rivets in the L of Lead
        for dx, dy, c in ((0, 0, "#8A5520"), (1, 0, "#8A5520"), (0, 1, "#8A5520"), (1, 1, "#FFE9B0"), (2, 1, "#8A5520"), (1, 2, "#8A5520")):
            im.putpixel((ox + rx + dx, oy + ry + dy), rgb(c))
    top = 36  # Leylines cap line: baseline 85 - cap height 25 = 60 = 24 + 36
    full = text_mask("Leylines", "jacquard-24.ttf", 43)
    word = Image.new("1", (full.width - 27 + 20 + 2, full.height))
    word.paste(glyph(L_GLYPH), (0, 0))
    word.paste(full.crop((27, 0, full.width, full.height)), (22, 0))
    teal = ["#E9FFFA", "#BEFFF0", "#9DF3E2", "#7BE3D0", "#5CD0BD", "#3FBEAC", "#2C9C8D"]
    letter(im, word, ox, oy + top, teal, "#0E4A4E", 3)
    return im


# --- buttons, sliders, icons ----------------------------------------------------

STEEL = {
    #            outline    top       fill      grain     bottom    strip     strip lo  rivet
    "":          ("#0E141A", "#74889C", "#4A5A6C", "#455567", "#2C3846", "#D4A537", "#9A7222", "#8296AA"),
    "_highlighted": ("#3FBEAC", "#8DA4B8", "#5C7084", "#576B7F", "#364656", "#8FFBE5", "#3FBEAC", "#A9BDCE"),
    "_disabled": ("#0E141A", "#3A4652", "#2A333D", "#27303A", "#1C232B", "#4A5560", "#363F49", "#434E5A"),
}


def plate(state, w=200, h=20, strip=True):
    line, top, fill, grain, bottom, s, slo, rivet = map(rgb, STEEL[state])
    im = Image.new("RGBA", (w, h), line)
    d = ImageDraw.Draw(im)
    d.rectangle((1, 1, w - 2, h - 2), fill)
    for y in range(5, h - 4, 4):  # faint rolled-steel grain; plain rows tile without a seam
        d.line((1, y, w - 2, y), grain)
    d.line((1, 1, w - 2, 1), top)
    d.line((1, h - 3, w - 2, h - 3), grain)
    d.line((1, h - 2, w - 2, h - 2), bottom)
    d.line((w - 2, 2, w - 2, h - 2), bottom)
    if strip:
        d.rectangle((1, 1, 2, h - 2), s)
        d.rectangle((1, h - 4, 2, h - 2), slo)
        d.line((3, 1, 3, h - 2), bottom)
        for y in (3, h - 5):  # rivet pair at the right end
            im.putpixel((w - 5, y), rivet)
            im.putpixel((w - 4, y), rivet)
            im.putpixel((w - 5, y + 1), bottom)
            im.putpixel((w - 4, y + 1), bottom)
    return im


def nine(w, h, left, top, right, bottom):
    border = {"left": left, "top": top, "right": right, "bottom": bottom}
    return {"gui": {"scaling": {"type": "nine_slice", "width": w, "height": h, "border": border}}}


GLOBE = """
...............
...............
......#####....
....##..#..##..
....#..###..#..
...#..#.#.#..#.
...#..#.#.#..#.
...###########.
...#..#.#.#..#.
...#..#.#.#..#.
....#..###..#..
....##..#..##..
......#####....
...............
...............
"""
PERSON = """
...............
.......###.....
.......###.....
.......###.....
...............
...###########.
...###########.
......#####....
......#####....
......#####....
......##.##....
......##.##....
.....##...##...
.....##...##...
...............
"""


def icon(rows):
    m = glyph(rows)
    im = Image.new("RGBA", (15, 15), (0, 0, 0, 0))
    for colour, dy in (("#1B232C", 1), ("#F5E9D3", 0)):
        im.paste(rgb(colour), (0, dy), m.convert("L"))
    return im


def ui_kit():
    for state in STEEL:
        save(plate(state), SPRITES / f"widget/button{state}.png", nine(200, 20, 4, 3, 7, 4))
    for state in ("", "_highlighted"):
        track = plate("_disabled", strip=False)
        if state:
            ImageDraw.Draw(track).rectangle((0, 0, 199, 19), outline=rgb("#3FBEAC"))
        save(track, SPRITES / f"widget/slider{state}.png", nine(200, 20, 3, 3, 3, 4))
        handle = plate(state, 8, 20, strip=False)
        ImageDraw.Draw(handle).rectangle((3, 4, 4, 14), rgb(STEEL[state][5]))
        save(handle, SPRITES / f"widget/slider_handle{state}.png", nine(8, 20, 2, 3, 2, 4))
    save(icon(GLOBE), SPRITES / "icon/language.png")
    save(icon(PERSON), SPRITES / "icon/accessibility.png")

    frame = Image.new("RGBA", (134, 4), rgb("#0B1014", 235))
    ImageDraw.Draw(frame).rectangle((1, 1, 132, 2), rgb("#2A333D"))
    fill = Image.new("RGBA", (134, 4), (0, 0, 0, 0))
    for x in range(1, 133):
        fill.putpixel((x, 1), rgb("#BEFFF0"))
        fill.putpixel((x, 2), rgb("#3FBEAC"))
    # Smoothstep fade, 290 GUI pixels wide, stretched to the window height by the layouts.
    fade = Image.new("RGBA", (290, 1))
    for x in range(290):
        t = 1 - x / 289
        fade.putpixel((x, 0), rgb("#06181F", round(225 * t * t * (3 - 2 * t))))
    mark = logo()
    for folder in (ART, LOCAL):
        save(mark, folder / "logo.png")
        save(frame, folder / "progress_frame.png")
        save(fill, folder / "progress_fill.png")
        save(fade, folder / "fade.png")


def dusk_panorama(n=128):
    """Plain dusk sky for vanilla and modded menus that have no picture of their own."""
    stops = [(-90, "#040D12"), (-12, "#0A1A22"), (0, "#5A3F30"), (14, "#2C3436"), (45, "#0B2530"), (90, "#071820")]

    def sky(x, y, z):
        a = math.degrees(math.atan2(y, math.hypot(x, z)))
        for (a0, c0), (a1, c1) in zip(stops, stops[1:]):
            if a <= a1:
                t = max(0, (a - a0) / (a1 - a0))
                return tuple(round(p + (q - p) * t) for p, q in zip(rgb(c0)[:3], rgb(c1)[:3]))
        return rgb(stops[-1][1])[:3]

    side, up, down = (Image.new("RGB", (n, n)) for _ in range(3))
    for j in range(n):
        for i in range(n):
            u, v = (i + 0.5) / n * 2 - 1, 1 - (j + 0.5) / n * 2
            side.putpixel((i, j), sky(u, v, 1))
            up.putpixel((i, j), sky(u, 1, v))
            down.putpixel((i, j), sky(u, -1, v))
    for k, face in enumerate((side, side, side, side, up, down)):
        save(face, RES / f"minecraft/textures/gui/title/background/panorama_{k}.png", BLUR)


def pictures(src):
    for name in ("title", "title_dim", "world_loading", "glow"):
        im = Image.open(src / f"{name}.png")
        assert im.width * 9 == im.height * 16, f"{name}.png is {im.size}, not 16:9"
        assert name != "glow" or "A" in im.getbands(), "glow.png needs a transparent background"
        im = im.convert("RGBA" if name == "glow" else "RGB")
        if im.width > 2560:
            im = im.resize((2560, 1440), Image.LANCZOS)
        save(im, ART / f"{name}.png", BLUR)
        if name == "title_dim":  # start-up screen: exact at 1080p, where most windows open
            save(im.resize((1920, 1080), Image.LANCZOS), LOCAL / "start.png")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--pictures", type=Path)
    args = ap.parse_args()
    ui_kit()
    dusk_panorama()
    if args.pictures:
        pictures(args.pictures)
