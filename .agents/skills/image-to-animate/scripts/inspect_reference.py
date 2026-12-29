"""Report alpha bounds, sampled colors and brightness for a local reference. Read-only."""
import argparse
import json
import math
from collections import Counter
from pathlib import Path

from PIL import Image, ImageOps


def inspect(file, region):
    with Image.open(file) as source:
        if source.width * source.height > 50_000_000:
            raise ValueError("Use a reference of at most 50 megapixels.")
        image = ImageOps.exif_transpose(source)
        w, h = image.size
        x, y, width, height = region or (0, 0, w, h)
        if min(x, y) < 0 or min(width, height) < 1 or x + width > w or y + height > h:
            raise ValueError(f"Region must fit inside {w} x {h} (x y width height).")
        pixels = image.crop((x, y, x + width, y + height)).convert("RGBA")

    # Alpha bounds are exact for the region. Treat faint antialiasing as empty.
    bounds = pixels.getchannel("A").point(lambda a: 255 if a >= 16 else 0).getbbox()
    if not bounds:
        raise ValueError("No visible pixels in the selected region.")
    l, t, r, b = bounds
    step = max(1, math.ceil(math.sqrt(width * height / 180000)))
    histogram = Counter()
    colors = {}
    for j in range(0, height, step):
        for i in range(0, width, step):
            red, green, blue, alpha = pixels.getpixel((i, j))
            if alpha < 16:
                continue
            # Quantize for grouping, then report each bin's alpha-weighted mean.
            key = (red >> 5, green >> 5, blue >> 5)
            v = colors.setdefault(key, [0, 0, 0, 0])
            v[0] += red * alpha
            v[1] += green * alpha
            v[2] += blue * alpha
            v[3] += alpha
            histogram[round(.22 * red + .68 * green + .10 * blue)] += alpha
    if not colors:
        raise ValueError("Select a smaller region containing opaque detail.")
    total = sum(histogram.values())
    levels = []
    for percentile in (.1, .5, .9):
        count = 0
        for level in sorted(histogram):
            count += histogram[level]
            if count >= total * percentile:
                levels.append(level)
                break
    palette = []
    for red, green, blue, weight in sorted(colors.values(), key=lambda v: -v[3])[:10]:
        code = "#" + "".join(f"{round(v / weight):02x}" for v in (red, green, blue))
        palette.append({"hex": code, "visiblePercent": round(100 * weight / total, 2)})
    return {"size": [w, h], "regionXYWH": [x, y, width, height],
            "alphaBoundsXYWH": [x + l, y + t, r - l, b - t], "sampleStep": step,
            "printLumaP10P50P90": levels, "palette": palette}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path)
    parser.add_argument("--region", type=int, nargs=4, metavar=("X", "Y", "W", "H"))
    args = parser.parse_args()
    try:
        print(json.dumps(inspect(args.file, args.region), indent=2))
    except (ValueError, OSError, Image.DecompressionBombError) as exc:
        parser.error(str(exc))
