from __future__ import annotations

from pathlib import Path
from textwrap import wrap

from PIL import Image, ImageDraw, ImageFilter, ImageFont


ROOT = Path(__file__).resolve().parent
PICS = ROOT / "pics"
OUTPUT_PNG = ROOT / "mysterious_land_quick_guide.png"
OUTPUT_PDF = ROOT / "mysterious_land_quick_guide.pdf"

PAGE_W = 1240
PAGE_H = 1754

BG = "#05070d"
PANEL = "#101726"
PANEL_ALT = "#162033"
INK = "#edf2ff"
MUTED = "#b6c2df"
GOLD = "#f6c453"
RED = "#da4d42"
GREEN = "#61b36d"
BLUE = "#63b5ff"
PURPLE = "#9d7dff"
ROAD = "#7f5b3b"
ROAD_HI = "#b88757"
GRASS = "#3f7637"
FOREST = "#245f30"
WATER = "#2f70d6"
MOUNTAIN = "#727b8c"


def load_font(name: str, size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        Path("C:/Windows/Fonts") / name,
        Path("C:/Windows/Fonts/consolab.ttf"),
        Path("C:/Windows/Fonts/consola.ttf"),
        Path("C:/Windows/Fonts/courbd.ttf"),
        Path("C:/Windows/Fonts/cour.ttf"),
    ]
    for candidate in candidates:
        if candidate.exists():
            try:
                return ImageFont.truetype(str(candidate), size=size)
            except OSError:
                continue
    return ImageFont.load_default()


FONT_TITLE = load_font("consolab.ttf", 54)
FONT_H2 = load_font("consolab.ttf", 28)
FONT_BODY = load_font("consola.ttf", 22)
FONT_SMALL = load_font("consola.ttf", 18)
FONT_TINY = load_font("consola.ttf", 16)


def rect(draw: ImageDraw.ImageDraw, box, fill, outline=None, width=0):
    draw.rectangle(box, fill=fill, outline=outline, width=width)


def panel(draw: ImageDraw.ImageDraw, box, fill=PANEL, accent="#31425f"):
    x0, y0, x1, y1 = box
    rect(draw, box, fill, "#6a7d9f", 3)
    rect(draw, (x0 + 6, y0 + 6, x1 - 6, y1 - 6), fill, accent, 2)


def shadow_text(draw: ImageDraw.ImageDraw, xy, text, font, fill, shadow="#000000"):
    x, y = xy
    draw.text((x + 2, y + 2), text, font=font, fill=shadow)
    draw.text((x, y), text, font=font, fill=fill)


def wrapped_text(draw: ImageDraw.ImageDraw, text, box, font, fill, line_gap=8):
    x0, y0, x1, y1 = box
    avg_char = max(8, draw.textlength("ABCDEFGHIJKLMNOPQRSTUVWXYZ", font=font) / 26)
    width_chars = max(14, int((x1 - x0) / avg_char))
    lines = []
    for raw in text.split("\n"):
        lines.extend(wrap(raw, width=width_chars) or [""])
    y = y0
    for line in lines:
        draw.text((x0, y), line, font=font, fill=fill)
        y += font.size + line_gap
        if y > y1:
            break


def draw_grass(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int):
    rect(draw, (x, y, x + w, y + h), GRASS)
    rect(draw, (x + 4, y + 5, x + w - 4, y + h - 4), "#4e8746")
    rect(draw, (x + 14, y + 8, x + 34, y + 18), "#5d9a4e")
    rect(draw, (x + 40, y + 22, x + 56, y + 38), "#2d5928")
    rect(draw, (x + 8, y + 34, x + 24, y + 52), "#2f6529")


def draw_forest_single(draw: ImageDraw.ImageDraw, x: int, y: int):
    rect(draw, (x + 28, y + 40, x + 40, y + 70), "#5b371a")
    rect(draw, (x + 25, y + 42, x + 43, y + 66), "#6f4620")
    rect(draw, (x + 12, y + 30, x + 54, y + 50), "#184623")
    rect(draw, (x + 8, y + 20, x + 58, y + 36), "#245f30")
    rect(draw, (x + 14, y + 10, x + 52, y + 24), "#2f7b3a")
    rect(draw, (x + 20, y + 4, x + 46, y + 12), "#4f9a50")
    rect(draw, (x + 16, y + 14, x + 22, y + 18), "#78b568")
    rect(draw, (x + 42, y + 16, x + 48, y + 20), "#78b568")


def draw_forest_double(draw: ImageDraw.ImageDraw, x: int, y: int):
    rect(draw, (x + 35, y + 46, x + 49, y + 80), "#5b371a")
    rect(draw, (x + 81, y + 46, x + 95, y + 80), "#5b371a")
    rect(draw, (x + 32, y + 48, x + 52, y + 74), "#6f4620")
    rect(draw, (x + 78, y + 48, x + 98, y + 74), "#6f4620")
    rect(draw, (x + 14, y + 30, x + 116, y + 52), "#184623")
    rect(draw, (x + 8, y + 18, x + 122, y + 36), "#245f30")
    rect(draw, (x + 16, y + 8, x + 114, y + 24), "#2f7b3a")
    rect(draw, (x + 26, y + 2, x + 102, y + 12), "#4f9a50")
    rect(draw, (x + 18, y + 14, x + 24, y + 18), "#78b568")
    rect(draw, (x + 96, y + 12, x + 104, y + 18), "#78b568")


def draw_mountain(draw: ImageDraw.ImageDraw, x: int, y: int):
    rect(draw, (x + 8, y + 34, x + 38, y + 74), "#566070")
    rect(draw, (x + 30, y + 18, x + 64, y + 74), "#727b8c")
    rect(draw, (x + 46, y + 28, x + 72, y + 74), "#8e98a8")
    rect(draw, (x + 38, y + 10, x + 56, y + 24), "#dfe6ef")
    rect(draw, (x + 16, y + 54, x + 28, y + 64), "#414856")
    rect(draw, (x + 54, y + 48, x + 62, y + 58), "#5d6776")


def draw_water(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int):
    rect(draw, (x, y, x + w, y + h), WATER)
    rect(draw, (x + 6, y + 6, x + w - 6, y + h - 6), "#3f8cff")
    rect(draw, (x + 12, y + 14, x + 48, y + 18), "#a8ddff")
    rect(draw, (x + 64, y + 20, x + 116, y + 24), "#d3eeff")
    rect(draw, (x + 34, y + 30, x + 78, y + 34), "#a8ddff")


def draw_road(draw: ImageDraw.ImageDraw, pts, width=20):
    for x0, y0, x1, y1 in pts:
        rect(draw, (x0, y0, x1, y1), ROAD)
        inset = 2
        rect(draw, (x0 - 1, y0 - 1, x1 + 1, y1 + 1), ROAD)
        rect(draw, (x0 + inset, y0 + inset, x1 - inset, y1 - inset), ROAD_HI)
        if (x1 - x0) >= (y1 - y0):
            rect(draw, (x0 + 10, y0 + 6, x1 - 12, y0 + 10), "#c89a66")
            rect(draw, (x0 + 14, y1 - 12, x1 - 10, y1 - 8), "#8f623f")
        else:
            rect(draw, (x0 + 6, y0 + 10, x0 + 10, y1 - 12), "#c89a66")
            rect(draw, (x1 - 12, y0 + 14, x1 - 8, y1 - 10), "#8f623f")


def draw_portal(draw: ImageDraw.ImageDraw, x: int, y: int):
    rect(draw, (x + 10, y + 72, x + 58, y + 78), "#334155")
    rect(draw, (x + 14, y + 10, x + 54, y + 18), "#7c3aed")
    rect(draw, (x + 8, y + 18, x + 16, y + 68), "#8b5cf6")
    rect(draw, (x + 52, y + 18, x + 60, y + 68), "#8b5cf6")
    rect(draw, (x + 14, y + 68, x + 54, y + 76), "#8b5cf6")
    rect(draw, (x + 20, y + 20, x + 48, y + 66), "#2563eb")
    rect(draw, (x + 24, y + 24, x + 44, y + 62), "#67e8f9")
    rect(draw, (x + 14, y + 2, x + 18, y + 6), "#f4d8ff")
    rect(draw, (x + 52, y + 6, x + 56, y + 10), "#d6c2ff")
    rect(draw, (x + 18, y + 28, x + 22, y + 32), "#c4b5fd")
    rect(draw, (x + 46, y + 36, x + 50, y + 40), "#e9d5ff")


def draw_monster(draw: ImageDraw.ImageDraw, x: int, y: int):
    rect(draw, (x + 16, y + 14, x + 48, y + 28), "#771d1d")
    rect(draw, (x + 12, y + 28, x + 52, y + 58), "#c02626")
    rect(draw, (x + 14, y + 30, x + 50, y + 54), "#dc2626")
    rect(draw, (x + 18, y + 10, x + 26, y + 16), "#fff1f2")
    rect(draw, (x + 38, y + 10, x + 46, y + 16), "#fff1f2")
    rect(draw, (x + 20, y + 32, x + 28, y + 40), "#0f172a")
    rect(draw, (x + 36, y + 32, x + 44, y + 40), "#0f172a")
    rect(draw, (x + 25, y + 48, x + 39, y + 52), "#f59e0b")
    rect(draw, (x + 18, y + 16, x + 22, y + 22), "#f8fafc")
    rect(draw, (x + 42, y + 16, x + 46, y + 22), "#f8fafc")


def draw_wizard(draw: ImageDraw.ImageDraw, x: int, y: int):
    rect(draw, (x + 26, y + 8, x + 38, y + 14), "#f5e6c8")
    rect(draw, (x + 20, y + 14, x + 44, y + 24), "#312e81")
    rect(draw, (x + 16, y + 24, x + 48, y + 32), "#6d28d9")
    rect(draw, (x + 22, y + 32, x + 42, y + 46), "#f8fafc")
    rect(draw, (x + 20, y + 28, x + 44, y + 40), "#e5e7eb")
    rect(draw, (x + 18, y + 40, x + 46, y + 70), "#7c3aed")
    rect(draw, (x + 22, y + 70, x + 28, y + 84), "#4c1d95")
    rect(draw, (x + 38, y + 70, x + 44, y + 84), "#4c1d95")
    rect(draw, (x + 48, y + 22, x + 52, y + 74), "#6b3f1f")
    rect(draw, (x + 44, y + 18, x + 56, y + 28), "#7dd3fc")
    rect(draw, (x + 24, y + 18, x + 28, y + 22), "#111827")
    rect(draw, (x + 36, y + 18, x + 40, y + 22), "#111827")


def draw_knight(draw: ImageDraw.ImageDraw, x: int, y: int):
    rect(draw, (x + 24, y + 10, x + 42, y + 22), "#cbd5e1")
    rect(draw, (x + 22, y + 22, x + 44, y + 42), "#94a3b8")
    rect(draw, (x + 25, y + 24, x + 41, y + 38), "#b9c4d1")
    rect(draw, (x + 26, y + 42, x + 32, y + 56), "#64748b")
    rect(draw, (x + 36, y + 42, x + 42, y + 56), "#64748b")
    rect(draw, (x + 46, y + 14, x + 54, y + 44), "#e2e8f0")
    rect(draw, (x + 16, y + 22, x + 22, y + 46), "#7c4a24")
    rect(draw, (x + 12, y + 28, x + 18, y + 40), "#8c5c30")
    rect(draw, (x + 27, y + 14, x + 31, y + 18), "#111827")
    rect(draw, (x + 35, y + 14, x + 39, y + 18), "#111827")


def draw_mage(draw: ImageDraw.ImageDraw, x: int, y: int):
    rect(draw, (x + 26, y + 8, x + 40, y + 16), "#1e1b4b")
    rect(draw, (x + 22, y + 16, x + 44, y + 22), "#7c3aed")
    rect(draw, (x + 24, y + 22, x + 42, y + 44), "#8b5cf6")
    rect(draw, (x + 28, y + 44, x + 34, y + 56), "#5b21b6")
    rect(draw, (x + 36, y + 44, x + 42, y + 56), "#5b21b6")
    rect(draw, (x + 44, y + 14, x + 48, y + 42), "#78350f")
    rect(draw, (x + 40, y + 10, x + 52, y + 16), "#60a5fa")
    rect(draw, (x + 28, y + 12, x + 32, y + 16), "#fde68a")
    rect(draw, (x + 36, y + 12, x + 40, y + 16), "#fde68a")


def draw_archer(draw: ImageDraw.ImageDraw, x: int, y: int):
    rect(draw, (x + 24, y + 10, x + 42, y + 20), "#f1c27d")
    rect(draw, (x + 22, y + 20, x + 44, y + 40), "#166534")
    rect(draw, (x + 26, y + 40, x + 32, y + 56), "#14532d")
    rect(draw, (x + 36, y + 40, x + 42, y + 56), "#14532d")
    rect(draw, (x + 44, y + 14, x + 48, y + 42), "#854d0e")
    rect(draw, (x + 48, y + 16, x + 52, y + 40), "#d1d5db")
    rect(draw, (x + 18, y + 16, x + 22, y + 36), "#854d0e")
    rect(draw, (x + 28, y + 12, x + 32, y + 16), "#111827")
    rect(draw, (x + 36, y + 12, x + 40, y + 16), "#111827")


def draw_goblin(draw: ImageDraw.ImageDraw, x: int, y: int):
    rect(draw, (x + 22, y + 12, x + 44, y + 24), "#84cc16")
    rect(draw, (x + 20, y + 14, x + 24, y + 20), "#65a30d")
    rect(draw, (x + 42, y + 14, x + 46, y + 20), "#65a30d")
    rect(draw, (x + 24, y + 24, x + 42, y + 40), "#65a30d")
    rect(draw, (x + 26, y + 40, x + 32, y + 54), "#3f6212")
    rect(draw, (x + 36, y + 40, x + 42, y + 54), "#3f6212")
    rect(draw, (x + 44, y + 18, x + 50, y + 42), "#9a3412")
    rect(draw, (x + 46, y + 14, x + 54, y + 22), "#d97706")
    rect(draw, (x + 28, y + 16, x + 32, y + 20), "#7f1d1d")
    rect(draw, (x + 36, y + 16, x + 40, y + 20), "#7f1d1d")


def draw_potion(draw: ImageDraw.ImageDraw, x: int, y: int, color):
    rect(draw, (x + 22, y + 10, x + 42, y + 18), "#d6d6d6")
    rect(draw, (x + 18, y + 18, x + 46, y + 48), color)
    rect(draw, (x + 24, y + 24, x + 40, y + 40), "#ffffff55")
    rect(draw, (x + 20, y + 48, x + 44, y + 54), "#b4b4b4")


def draw_gift(draw: ImageDraw.ImageDraw, x: int, y: int):
    rect(draw, (x + 16, y + 24, x + 48, y + 54), "#dc2626")
    rect(draw, (x + 18, y + 26, x + 46, y + 52), "#ef4444")
    rect(draw, (x + 30, y + 20, x + 34, y + 56), "#fde68a")
    rect(draw, (x + 18, y + 36, x + 46, y + 40), "#fde68a")
    rect(draw, (x + 24, y + 14, x + 30, y + 20), "#fbbf24")
    rect(draw, (x + 34, y + 14, x + 40, y + 20), "#fbbf24")


def draw_mushroom(draw: ImageDraw.ImageDraw, x: int, y: int):
    rect(draw, (x + 28, y + 36, x + 36, y + 58), "#eed7b6")
    rect(draw, (x + 18, y + 22, x + 46, y + 38), "#c94b3c")
    rect(draw, (x + 22, y + 18, x + 42, y + 24), "#e46454")
    rect(draw, (x + 24, y + 26, x + 28, y + 30), "#fff3dd")
    rect(draw, (x + 34, y + 28, x + 38, y + 32), "#fff3dd")


def add_header_background(base: Image.Image):
    theme = Image.open(PICS / "theme_pic.png").convert("RGB")
    theme = theme.resize((PAGE_W, 520))
    theme = theme.filter(ImageFilter.GaussianBlur(radius=2))
    overlay = Image.new("RGBA", (PAGE_W, 520), (5, 7, 13, 105))
    theme_rgba = theme.convert("RGBA")
    theme_rgba.alpha_composite(overlay)
    fade = Image.new("L", (PAGE_W, 520), 255)
    mask = ImageDraw.Draw(fade)
    mask.rectangle((0, 400, PAGE_W, 520), fill=80)
    fade = fade.filter(ImageFilter.GaussianBlur(radius=36))
    theme_rgba.putalpha(fade)
    base.alpha_composite(theme_rgba, (0, 0))


def build_map_panel(draw: ImageDraw.ImageDraw, box):
    x0, y0, x1, y1 = box
    panel(draw, box, fill="#0e1623", accent="#30445e")
    inner = (x0 + 20, y0 + 46, x1 - 20, y1 - 20)
    ix0, iy0, ix1, iy1 = inner
    draw_grass(draw, ix0, iy0, ix1 - ix0, iy1 - iy0)

    draw_forest_double(draw, ix0 + 8, iy0 + 6)
    draw_forest_single(draw, ix0 + 120, iy0 + 24)
    draw_forest_double(draw, ix0 + 390, iy0 + 2)
    draw_forest_single(draw, ix0 + 470, iy0 + 96)
    draw_mountain(draw, ix0 + 542, iy0 + 2)
    draw_water(draw, ix0 + 468, iy0 + 120, 148, 42)

    rect(draw, (ix0 + 24, iy0 + 86, ix0 + 112, iy0 + 146), "#8f6a46")
    rect(draw, (ix0 + 28, iy0 + 90, ix0 + 108, iy0 + 142), "#bd8b59")
    draw_road(draw, [
        (ix0 + 86, iy0 + 108, ix0 + 170, iy0 + 136),
        (ix0 + 168, iy0 + 80, ix0 + 196, iy0 + 136),
        (ix0 + 196, iy0 + 80, ix0 + 314, iy0 + 108),
        (ix0 + 286, iy0 + 80, ix0 + 314, iy0 + 160),
        (ix0 + 314, iy0 + 80, ix0 + 462, iy0 + 108),
        (ix0 + 314, iy0 + 132, ix0 + 520, iy0 + 160),
        (ix0 + 460, iy0 + 80, ix0 + 488, iy0 + 160),
        (ix0 + 488, iy0 + 80, ix0 + 572, iy0 + 108),
    ])

    rect(draw, (ix0 + 36, iy0 + 100, ix0 + 50, iy0 + 116), "#7a4f29")
    rect(draw, (ix0 + 60, iy0 + 96, ix0 + 70, iy0 + 118), "#d1d5db")
    rect(draw, (ix0 + 62, iy0 + 92, ix0 + 68, iy0 + 96), "#f8fafc")

    draw_knight(draw, ix0 + 120, iy0 + 82)
    draw_monster(draw, ix0 + 346, iy0 + 60)
    draw_wizard(draw, ix0 + 364, iy0 + 112)
    draw_portal(draw, ix0 + 500, iy0 + 42)

    rect(draw, (ix0 + 338, iy0 + 118, ix0 + 344, iy0 + 124), GOLD)
    rect(draw, (ix0 + 352, iy0 + 132, ix0 + 358, iy0 + 138), GOLD)
    rect(draw, (ix0 + 366, iy0 + 118, ix0 + 372, iy0 + 124), GOLD)
    rect(draw, (ix0 + 352, iy0 + 104, ix0 + 358, iy0 + 110), GOLD)

    rect(draw, (ix0 + 282, iy0 + 66, ix0 + 288, iy0 + 72), "#0f172a")
    rect(draw, (ix0 + 292, iy0 + 66, ix0 + 298, iy0 + 72), "#0f172a")
    rect(draw, (ix0 + 302, iy0 + 66, ix0 + 308, iy0 + 72), "#0f172a")
    draw.text((x0 + 24, y0 + 12), "HOW A ROUND LOOKS", font=FONT_H2, fill=GOLD)


def bullet(draw, x, y, title, body, icon_fn=None):
    if icon_fn:
        icon_fn(draw, x, y + 6)
    draw.multiline_text((x + 110, y), title, font=FONT_H2, fill=INK, spacing=4)
    title_lines = title.count("\n") + 1
    body_top = y + 40 + (title_lines - 1) * (FONT_H2.size + 4)
    wrapped_text(draw, body, (x + 110, body_top, x + 498, body_top + 86), FONT_SMALL, MUTED, 6)


def main():
    base = Image.new("RGBA", (PAGE_W, PAGE_H), BG)
    add_header_background(base)
    draw = ImageDraw.Draw(base)

    panel(draw, (50, 34, PAGE_W - 50, 240), fill="#0c1320", accent="#364867")
    shadow_text(draw, (86, 72), "MYSTERIOUS LAND", FONT_TITLE, GOLD)
    shadow_text(draw, (86, 134), "A Teacher Guide", FONT_H2, INK)
    wrapped_text(
        draw,
        "An interactive board game for reviewing any question bank. Made with love for teachers and students.",
        (86, 172, 860, 224),
        FONT_BODY,
        MUTED,
        6,
    )
    draw_knight(draw, 948, 86)
    draw_mage(draw, 994, 84)
    draw_archer(draw, 1040, 86)
    draw_goblin(draw, 1086, 86)

    build_map_panel(draw, (50, 274, 720, 620))

    panel(draw, (752, 274, PAGE_W - 50, 620), fill=PANEL_ALT, accent="#405170")
    draw.text((776, 294), "BASIC FLOW", font=FONT_H2, fill=GOLD)
    steps = [
        "1. Press SPACE or click\nROLL DICE to pick the turn.",
        "2. Move with the arrows,\nkeyboard arrows, or numpad",
        "3. Roads are the only walkable\ntiles. Fog clears as champions move.",
        "4. Monsters and the wizard can\ntrigger questions in the 3x3 view.",
        "5. Use items, survive fights,\nand reach the portal to win.",
    ]
    y = 338
    for step in steps:
        wrapped_text(draw, step, (782, y, PAGE_W - 86, y + 84), FONT_SMALL, INK, 4)
        y += 48

    panel(draw, (50, 654, PAGE_W - 50, 1160), fill="#0d1522", accent="#344764")
    draw.text((74, 676), "WHAT TO WATCH FOR", font=FONT_H2, fill=GOLD)
    bullet(draw, 74, 726, "Monsters", "When a monster enters the champion's 3x3 view, a question can trigger. Beat it to clear the road.", draw_monster)
    bullet(draw, 620, 726, "Wizard", "Accept the wizard's deal for a risky question and a strong card, or reject it and move on.", draw_wizard)
    bullet(draw, 74, 874, "Potions", "Health potions heal. Mana potions refill movement for the current turn.", lambda d, x, y: (draw_potion(d, x, y, "#ef4444"), draw_potion(d, x + 48, y, "#3b82f6")))
    bullet(draw, 620, 874, "Gift Boxes", "Open gifts for a bonus. Some help a lot. Some do not.", draw_gift)
    bullet(draw, 74, 1022, "Portal", "Get any living champion to the portal first to win.", draw_portal)
    bullet(draw, 620, 1022, "The Mushroom at\nthe End of the World", "A high-nutrition mushroom grows where a monster is defeated.", draw_mushroom)

    panel(draw, (50, 1192, PAGE_W - 50, 1504), fill="#0f1928", accent="#3c4d68")
    draw.text((74, 1216), "HOST TIPS", font=FONT_H2, fill=GOLD)
    tips = [
        "Set up the question bank before class. Use Random if you want automatic draws.",
        "Reveal answer is only for the host. It does not change the game state.",
        "Health, mana, shields, revive wings, and slay cards all appear in the top champion strip.",
    ]
    y = 1272
    for tip in tips:
        rect(draw, (76, y + 5, 90, y + 19), GOLD)
        wrapped_text(draw, tip, (106, y, PAGE_W - 96, y + 64), FONT_BODY, INK, 4)
        y += 74

    panel(draw, (50, 1536, PAGE_W - 50, 1686), fill="#131f31", accent="#415777")
    draw.text((74, 1560), "CONTROLS", font=FONT_H2, fill=GOLD)
    wrapped_text(
        draw,
        "ROLL DICE: click button or press SPACE   |   MOVE: on-screen arrows, keyboard arrows, or numpad 8 2 4 6   |   INTERACTING WITH OBJECTS: step onto potions and gifts; monsters and the wizard trigger when they enter the 3x3 view.",
        (74, 1608, PAGE_W - 74, 1664),
        FONT_SMALL,
        INK,
        6,
    )

    rgb = base.convert("RGB")
    rgb.save(OUTPUT_PNG, quality=95)
    rgb.save(OUTPUT_PDF, resolution=150.0)


if __name__ == "__main__":
    main()
