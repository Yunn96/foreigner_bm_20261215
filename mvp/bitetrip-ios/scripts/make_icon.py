"""BiteTrip app icon: the Night Dining result plate (charcoal, gold ring, warm paper dish).

  python3 scripts/make_icon.py   → store/app-icon-1024.png (1024×1024, sRGB, no alpha)
"""
import hashlib
import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT.parent / "food-roulette"
DISH = "WP_D001"  # Bibimbap, warm-paper-v1
SCALE = 2048
CHARCOAL, CHARCOAL_LIGHT = (30, 35, 38), (44, 50, 52)
GOLD, LINE = (230, 195, 132), (74, 76, 68)
PAPER_IN, PAPER_OUT = (241, 229, 205), (230, 214, 181)


def radial(size, inner, outer, radius_ratio=0.5):
    """Radial gradient image (center → edge) without numpy."""
    gradient = Image.radial_gradient("L").resize((size, size), Image.Resampling.BICUBIC)
    gradient = gradient.point(lambda v: min(255, int(v / radius_ratio * 0.5)))
    return Image.composite(Image.new("RGB", (size, size), outer), Image.new("RGB", (size, size), inner), gradient)


def disc(size, box):
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse(box, fill=255)
    return mask


def main():
    manifest = json.loads((APP / "public/data/food-art.json").read_text())
    row = next(item for item in manifest["foods"] if item["id"] == DISH)
    source = APP / row["url"].lstrip("/")
    if hashlib.sha256(source.read_bytes()).hexdigest() != row["sha256"]:
        raise SystemExit("Illustration changed: " + DISH)

    s = SCALE
    icon = radial(s, CHARCOAL_LIGHT, CHARCOAL, 0.75)
    c = s // 2
    ring_r, plate_r = int(s * 0.405), int(s * 0.37)
    # soft shadow under the plate
    shadow = Image.new("L", (s, s), 0)
    ImageDraw.Draw(shadow).ellipse((c - ring_r, c - ring_r + s * 0.02, c + ring_r, c + ring_r + s * 0.02), fill=150)
    icon.paste(Image.new("RGB", (s, s), (12, 14, 15)), (0, 0), shadow.filter(ImageFilter.GaussianBlur(s * 0.03)))
    # gold ring, thin dark line, cream plate
    icon.paste(Image.new("RGB", (s, s), GOLD), (0, 0), disc(s, (c - ring_r, c - ring_r, c + ring_r, c + ring_r)))
    line_r = int(s * 0.386)
    icon.paste(Image.new("RGB", (s, s), LINE), (0, 0), disc(s, (c - line_r, c - line_r, c + line_r, c + line_r)))
    icon.paste(radial(s, PAPER_IN, PAPER_OUT, 0.42), (0, 0), disc(s, (c - plate_r, c - plate_r, c + plate_r, c + plate_r)))
    # dish illustration inside the plate
    with Image.open(source) as dish:
        dish = dish.convert("RGBA")
        bbox = dish.getbbox()
        dish = dish.crop(bbox) if bbox else dish
        target = int(plate_r * 2 * 0.86)
        dish.thumbnail((target, target), Image.Resampling.LANCZOS)
        clip = disc(s, (c - plate_r, c - plate_r, c + plate_r, c + plate_r))
        layer = Image.new("RGBA", (s, s), (0, 0, 0, 0))
        layer.paste(dish, (c - dish.width // 2, c - dish.height // 2), dish)
        alpha = Image.composite(layer.getchannel("A"), Image.new("L", (s, s), 0), clip)
        icon.paste(layer.convert("RGB"), (0, 0), alpha)
    out = ROOT / "store/app-icon-1024.png"
    out.parent.mkdir(parents=True, exist_ok=True)
    icon.resize((1024, 1024), Image.Resampling.LANCZOS).convert("RGB").save(out, "PNG", optimize=True)
    print(out)


if __name__ == "__main__":
    main()
