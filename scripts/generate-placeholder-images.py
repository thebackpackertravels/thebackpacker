#!/usr/bin/env python3
"""Generate illustrated landscape covers so no trip card or hero is ever blank.

Run from the project root:  python3 scripts/generate-placeholder-images.py
Needs: pip install pillow numpy

Output
  public/images/<trip-slug>/cover.jpg   one per trip (4:3)
  public/images/site/<name>.jpg         shared site imagery

These are stand-ins. To use real photos, save them over the same file names
(e.g. public/images/kashmir-paradise-on-earth/cover.jpg). No code changes needed.
"""
import pathlib, random, math, zlib
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "images"
W, H, SS = 1400, 1050, 2  # final size, supersample factor

# theme -> (sky_top, sky_bottom, ridge colours far->near, mood)
THEMES = {
    "snow":     dict(sky=((24, 52, 104), (255, 190, 140)), ridges=[(120, 140, 190), (84, 108, 160), (52, 76, 122), (28, 44, 82)], snow=True, sun=(255, 222, 170)),
    "valley":   dict(sky=((70, 140, 205), (250, 226, 180)), ridges=[(130, 170, 190), (84, 140, 130), (48, 106, 88), (26, 72, 58)], snow=False, sun=(255, 240, 200)),
    "lake":     dict(sky=((40, 90, 160), (255, 214, 170)), ridges=[(110, 150, 190), (70, 112, 150), (40, 78, 112)], snow=True, sun=(255, 232, 190), water=True),
    "desert":   dict(sky=((250, 150, 90), (255, 224, 150)), ridges=[(226, 160, 90), (206, 130, 70), (176, 100, 52), (140, 76, 40)], snow=False, sun=(255, 245, 210), dunes=True),
    "temple":   dict(sky=((60, 40, 100), (255, 170, 110)), ridges=[(150, 120, 160), (110, 86, 132), (72, 56, 104), (38, 30, 70)], snow=True, sun=(255, 214, 140)),
    "forest":   dict(sky=((50, 110, 150), (220, 236, 200)), ridges=[(110, 160, 150), (66, 120, 104), (36, 86, 70), (18, 56, 46)], snow=False, sun=(255, 250, 220), pines=True),
    "waterfall":dict(sky=((90, 150, 190), (230, 240, 230)), ridges=[(120, 160, 150), (74, 120, 104), (40, 84, 68), (22, 56, 44)], snow=False, sun=(255, 250, 230), fall=True),
    "winter":   dict(sky=((60, 84, 130), (226, 232, 246)), ridges=[(176, 190, 220), (140, 156, 196), (104, 122, 170), (70, 88, 136)], snow=True, sun=(255, 255, 255), pines=True),
    "palace":   dict(sky=((60, 70, 130), (255, 180, 120)), ridges=[(150, 120, 140), (110, 90, 112), (66, 56, 84)], snow=False, sun=(255, 220, 160), water=True, palace=True),
}

TRIPS = {
    "manali-sissu-kasol-2n3d": "valley", "bir-barot-valley": "forest",
    "manali-solang-sissu-kasol-manikaran-5n6d": "snow", "mcleodganj-triund-trek": "snow",
    "winter-spiti-expedition-7n8d": "winter", "chitkul-sangla-kalpa-kinnaur": "valley",
    "tirthan-jibhi-jalori": "waterfall", "auli-gorson-bugyal": "winter",
    "chakrata-tiger-falls-1n2d": "waterfall", "chardham-yatra-9n10d-ex-haridwar": "temple",
    "chardham-yatra-standard-8n9d-ex-haridwar": "temple", "chopta-tungnath-chandrashila": "snow",
    "do-dham-kedarnath-badrinath-delhi-to-delhi": "temple", "harshil-valley-5d4n": "valley",
    "kanatal-tehri-lake-1n2d": "lake", "kedarnath-badrinath-tungnath-7n8d": "temple",
    "kedarnath-3n4d": "temple", "kedarnath-tungnath-5n6d": "temple",
    "mussoorie-landour-1n2d": "forest", "jaisalmer-longewala-2n3d": "desert",
    "udaipur-mount-abu-2n3d": "palace", "kashmir-paradise-on-earth": "lake",
}
SITE = {
    "desert": "desert", "snowPeaks": "snow", "peak": "temple", "lake": "lake", "waterfall": "waterfall",
    "hiker": "snow", "group": "valley", "camp": "forest", "river": "valley", "snow": "winter", "road": "valley",
}

def lerp(a, b, t): return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))

def ridge(rng, n, base, amp, rough=0.55, seed_pts=6):
    pts = [rng.uniform(-1, 1) for _ in range(seed_pts)]
    while len(pts) < n:
        new = []
        for a, b in zip(pts, pts[1:]):
            new += [a, (a + b) / 2 + rng.uniform(-1, 1) * amp_scale(len(pts))]
        new.append(pts[-1]); pts = new
    pts = pts[:n]
    return [base + p * amp for p in pts]

def amp_scale(n): return 0.9 / math.sqrt(max(n / 6, 1))

def make(theme_name, seed):
    th = THEMES[theme_name]; rng = random.Random(seed)
    w, h = W * SS, H * SS
    # sky gradient
    y = np.linspace(0, 1, h)[:, None]
    top, bot = np.array(th["sky"][0]), np.array(th["sky"][1])
    sky = (top + (bot - top) * (y ** 0.8))[:, None, :].repeat(w, axis=1) if False else None
    arr = np.zeros((h, w, 3), dtype=np.float32)
    g = (y ** 0.85)
    for c in range(3): arr[:, :, c] = top[c] + (bot[c] - top[c]) * g
    img = Image.fromarray(arr.astype("uint8"))
    d = ImageDraw.Draw(img, "RGBA")
    # sun / glow
    sx, sy = int(w * rng.uniform(0.25, 0.75)), int(h * rng.uniform(0.30, 0.42))
    glow = Image.new("RGBA", img.size, (0, 0, 0, 0)); gd = ImageDraw.Draw(glow)
    for r, a in [(520, 28), (360, 40), (220, 70), (110, 160), (70, 255)]:
        gd.ellipse([sx - r * SS, sy - r * SS, sx + r * SS, sy + r * SS], fill=(*th["sun"], a))
    glow = glow.filter(ImageFilter.GaussianBlur(40 * SS)); img.paste(glow, (0, 0), glow)
    d = ImageDraw.Draw(img, "RGBA")
    # stars for night-ish skies
    if th["sky"][0][2] < 110 and th["sky"][0][0] < 70:
        for _ in range(140):
            x, yy = rng.randint(0, w), rng.randint(0, int(h * 0.4)); r = rng.choice([1, 1, 2]) * SS
            d.ellipse([x - r, yy - r, x + r, yy + r], fill=(255, 255, 255, rng.randint(90, 200)))
    # clouds
    for _ in range(6):
        cx, cy = rng.randint(0, w), rng.randint(int(h * .08), int(h * .38))
        for k in range(7):
            rx, ry = rng.randint(90, 220) * SS, rng.randint(18, 40) * SS
            ox = cx + rng.randint(-200, 200) * SS
            d.ellipse([ox - rx, cy - ry, ox + rx, cy + ry], fill=(255, 255, 255, 34))
    img = img.filter(ImageFilter.GaussianBlur(1.2 * SS)); d = ImageDraw.Draw(img, "RGBA")

    horizon = int(h * 0.62)
    n = 220
    ridges = th["ridges"]
    for i, col in enumerate(ridges):
        t = i / max(len(ridges) - 1, 1)
        base = horizon - (1 - t) * h * 0.22 + t * h * 0.02
        amp = h * (0.16 - 0.05 * t)
        ys = ridge(rng, n, base, amp)
        if th.get("dunes"):
            ys = [base + math.sin(k / n * math.pi * (3 + i) + rng.random()) * amp * 0.45 for k in range(n)]
        xs = [k * w / (n - 1) for k in range(n)]
        poly = list(zip(xs, ys)) + [(w, h), (0, h)]
        # atmospheric haze: far ridges lighter
        haze = lerp(col, th["sky"][1], 0.25 * (1 - t))
        d.polygon(poly, fill=(*haze, 255))
        if th["snow"] and i < len(ridges) - 1:
            # snow caps on the highest points
            cutoff = min(ys) + (max(ys) - min(ys)) * (0.28 if i == 0 else 0.2)
            for k in range(1, n - 1):
                if ys[k] < cutoff and ys[k] <= ys[k - 1] and ys[k] <= ys[k + 1]:
                    depth = (cutoff - ys[k]) * 1.3
                    d.polygon([(xs[k], ys[k]), (xs[k] - depth * 0.8, ys[k] + depth), (xs[k] + depth * 0.8, ys[k] + depth)], fill=(250, 252, 255, 200))
        if th.get("pines") and i >= len(ridges) - 2:
            for k in range(0, n, 3):
                if rng.random() < 0.7:
                    px, py = xs[k], ys[k] + 4 * SS; ph = rng.randint(28, 60) * SS * (0.6 + t)
                    pc = lerp(col, (10, 30, 24), 0.35)
                    for j in range(3):
                        tw = ph * (0.38 - j * 0.08); ty = py - ph + j * ph * 0.3
                        d.polygon([(px, ty), (px - tw, ty + ph * 0.42), (px + tw, ty + ph * 0.42)], fill=(*pc, 255))
    # water / reflections
    if th.get("water"):
        wy = int(h * 0.80)
        water = Image.new("RGBA", img.size, (0, 0, 0, 0)); wd = ImageDraw.Draw(water)
        wd.rectangle([0, wy, w, h], fill=(*lerp(th["sky"][1], th["ridges"][0], 0.5), 255))
        for k in range(60):
            yy = rng.randint(wy, h); ww = rng.randint(80, 360) * SS
            xx = rng.randint(0, w)
            wd.line([xx, yy, xx + ww, yy], fill=(255, 255, 255, rng.randint(25, 80)), width=SS * 2)
        img.paste(water, (0, 0), water); d = ImageDraw.Draw(img, "RGBA")
        if th.get("palace"):
            px0 = int(w * 0.58); base = wy
            for bx, bw, bh in [(0, 220, 150), (240, 120, 230), (380, 180, 170), (580, 90, 260), (690, 200, 150)]:
                x0 = px0 + bx * SS - 300 * SS
                d.rectangle([x0, base - bh * SS, x0 + bw * SS, base], fill=(238, 206, 160, 255))
                for wx in range(int(x0 + 14 * SS), int(x0 + bw * SS - 10 * SS), 34 * SS):
                    d.rectangle([wx, base - bh * SS + 28 * SS, wx + 12 * SS, base - bh * SS + 62 * SS], fill=(120, 80, 60, 255))
                d.polygon([(x0 - 6 * SS, base - bh * SS), (x0 + bw * SS / 2, base - bh * SS - 36 * SS), (x0 + bw * SS + 6 * SS, base - bh * SS)], fill=(200, 160, 110, 255))
    if th.get("fall"):
        fx = int(w * rng.uniform(0.4, 0.6)); top_y = int(h * 0.46)
        for k in range(14):
            ox = rng.randint(-14, 14) * SS
            d.line([fx + ox, top_y, fx + ox + rng.randint(-6, 6) * SS, h * 0.9], fill=(255, 255, 255, rng.randint(70, 150)), width=rng.randint(3, 9) * SS)
    # foreground
    fg = Image.new("RGBA", img.size, (0, 0, 0, 0)); fd = ImageDraw.Draw(fg)
    ys = ridge(rng, n, h * 0.9, h * 0.05)
    fcol = lerp(th["ridges"][-1], (8, 14, 24), 0.55)
    fd.polygon(list(zip([k * w / (n - 1) for k in range(n)], ys)) + [(w, h), (0, h)], fill=(*fcol, 255))
    img.paste(fg, (0, 0), fg)
    img = img.resize((W, H), Image.LANCZOS)
    # grain + vignette
    a = np.asarray(img).astype(np.float32)
    a += np.random.default_rng(seed).normal(0, 3.0, a.shape)
    yy, xx = np.mgrid[0:H, 0:W]; v = 1 - 0.28 * (((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2) / 2
    a *= v[:, :, None]
    return Image.fromarray(np.clip(a, 0, 255).astype("uint8"))

def main():
    for slug, theme in TRIPS.items():
        p = OUT / slug / "cover.jpg"; p.parent.mkdir(parents=True, exist_ok=True)
        make(theme, zlib.crc32(slug.encode()) & 0xFFFF).save(p, quality=82, optimize=True, progressive=True)
    for name, theme in SITE.items():
        p = OUT / "site" / f"{name}.jpg"; p.parent.mkdir(parents=True, exist_ok=True)
        make(theme, zlib.crc32(name.encode()) & 0xFFFF).save(p, quality=80, optimize=True, progressive=True)
    print(f"Generated {len(TRIPS)} trip covers and {len(SITE)} site images in {OUT}")

if __name__ == "__main__":
    main()
