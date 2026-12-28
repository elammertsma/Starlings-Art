# Builds the tidal flat's layout map from the Waddenzee photo: for every direction on the ground
# (s = sideways / forward, q = eye height / forward distance) what the flat is like there, read off
# the photo below its horizon.
#   red    how wet: 0 dry sand, rising with the share of the low sky the sand mirrors, EDGE where
#          the mirror is whole (the water's edge), over that open water, deeper inward
#   green  how broken the sand's shine is: where the photo glitters, the grain shows more in it
# Open water is what is bright, smooth and large in the photo: the pool. The rest is sand, as wet as
# the photo's brightness says there, and as wet as the water in a halo around the pool.
# python3 layout_map.py photo.webp out.png [preview.png]
import sys, math
import numpy as np
from PIL import Image
from numpy.lib.stride_tricks import sliding_window_view

PITCH = math.radians(13.92); TV = math.tan(math.radians(42.69) / 2)
S_MAX = 0.70; Q_MAX = 0.135; COLS = 384; ROWS = 144
EDGE = 0.6      # red at the water's edge (the shader's EDGE)
DRY = 0.15      # the photo's brightness of dry sand
WATER = 0.50    # of open water up close
SAND_MOST = 0.75  # the largest share of wet sand that mirrors, away from open water
HALO = (28.0, 90.0)  # how far the water's wetness reaches into the sand beside it (photo pixels: up, across)
SHEEN = 1.0     # under 1 lifts the faint sheen of damp sand against the photo's own
WATER_FAR = 0.42  # and near the horizon, where the sky it mirrors is dimmer

im = Image.open(sys.argv[1]).convert('RGB')
W, H = im.size
TH = TV * W / H
a = np.asarray(im).astype(np.float32) / 255
luma = 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
HOR = (1 + math.tan(PITCH) / TV) / 2 * H - 0.5  # the horizon's row
def lin(c):
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
def blur(x, sy, sx):
    for sigma, axis in ((sy, 0), (sx, 1)):
        if sigma <= 0: continue
        r = int(math.ceil(sigma * 3)); k = np.exp(-0.5 * (np.arange(-r, r + 1) / sigma) ** 2); k /= k.sum()
        x = np.apply_along_axis(lambda v: np.convolve(np.pad(v, r, mode='edge'), k, mode='valid'), axis, x)
    return x.astype(np.float32)
def pct(x, wy, wx, p):
    xp = np.pad(x, ((wy // 2, wy // 2), (wx // 2, wx // 2)), mode='edge')
    v = sliding_window_view(xp, (wy, wx)).reshape(x.shape[0], x.shape[1], -1)
    return np.percentile(v, p, axis=2).astype(np.float32)

y0 = int(HOR) - 2
ground = luma[y0:]
# What lies between the sparkles. Far off everything is a streak a pixel or two high: the
# neighbourhood is one row there, and grows to five rows up close.
rows = np.arange(ground.shape[0]) + y0 - HOR
base = np.where((rows < 45)[:, None], pct(ground, 1, 21, 30), np.where((rows < 100)[:, None], pct(ground, 3, 21, 35), pct(ground, 5, 21, 35)))
# What share of the sand mirrors: its sparkles count, they are the hollows that hold water. So this
# is read from the photo's brightness as it is, evened out a little.
mean = blur(ground, 1.5, 6.0)
whole = (WATER_FAR + (WATER - WATER_FAR) * np.clip(rows / 60.0, 0, 1))[:, None]
gloss = np.clip((lin(base) - lin(DRY)) / (lin(whole) - lin(DRY)), 0, 1.5)
# Open water is not always bright (it mirrors dark cloud as well), but it is smooth, which wet sand
# that bright never is.
rough = blur(np.abs(ground - blur(ground, 1.5, 2.5)), 2.0, 6.0)
def ramp(x, lo, hi):
    return np.clip((x - lo) / (hi - lo), 0, 1)
gloss = np.maximum(gloss, ramp(base, 0.34, 0.40) * (1 - ramp(rough, 0.016, 0.03)))
# The sparkles: what is brighter than its own surroundings at the size of a pixel or two. Not the
# rim of a pool, which is that too.
spark = np.maximum(ground - blur(ground, 1.5, 2.5) - 0.02, 0)
pool = (blur(gloss, 1.0, 3.0) >= 0.9).astype(np.float32)
rim = np.clip(blur(pool, 2.5, 5.0) * 4, 0, 1)
glit = blur(spark * (1 - rim), 2.0, 9.0) / 0.017
# Far off the bright streaks are water, not glitter.
glit *= ramp(rows, 30, 60)[:, None]

s = (np.arange(COLS) + 0.5) / COLS * 2 * S_MAX - S_MAX
q = (np.arange(ROWS) + 0.5) / ROWS * Q_MAX
S, Q = np.meshgrid(s, q)
yv = (Q * math.cos(PITCH) + math.sin(PITCH)) / (Q * math.sin(PITCH) - math.cos(PITCH))
xv = S * (math.cos(PITCH) - yv * math.sin(PITCH))
px = (xv / TH + 1) / 2 * W - 0.5
py = (1 - yv / TV) / 2 * H - 0.5 - y0
def sample(a, px, py):
    x0 = np.clip(np.floor(px).astype(int), 0, a.shape[1] - 2); yy = np.clip(np.floor(py).astype(int), 0, a.shape[0] - 2)
    fx = np.clip(px - x0, 0, 1); fy = np.clip(py - yy, 0, 1)
    return (a[yy, x0] * (1 - fx) + a[yy, x0 + 1] * fx) * (1 - fy) + (a[yy + 1, x0] * (1 - fx) + a[yy + 1, x0 + 1] * fx) * fy
# The map's cells are five photo pixels wide: average over that before reading.
G = sample(blur(gloss, 0.7, 2.2), px, py)
share = sample(blur(np.clip((lin(mean) - lin(DRY)) / (lin(whole) - lin(DRY)), 0, 1), 1.2, 4.0), px, py)
K = sample(glit, px, py)
# The shader turns red into a mirror as smoothstep(red / EDGE) squared: store what gives the photo's.
# The shader reads red / EDGE, squared, as the share of the sand that mirrors. Sand never mirrors
# whole: that is water.
# Open water is the pool; a bright speck of a few pixels is a sparkle, not a pool.
water = ((G >= 0.97) & (sample(blur(pool, 4.0, 14.0), px, py) > 0.7)).astype(np.float32)
# Only the pool: a small smooth patch among the sand reads as a flat disc, and is left as wet sand.
def largest(mask):
    lab = np.zeros(mask.shape, np.int32); sizes = [0]
    for y, x in zip(*np.nonzero(mask)):
        if lab[y, x]: continue
        n = len(sizes); lab[y, x] = n; stack = [(y, x)]; c = 0
        while stack:
            cy, cx = stack.pop(); c += 1
            for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                if 0 <= ny < mask.shape[0] and 0 <= nx < mask.shape[1] and mask[ny, nx] and not lab[ny, nx]:
                    lab[ny, nx] = n; stack.append((ny, nx))
        sizes.append(c)
    keep = np.array(sizes) >= 0.01 * mask.size
    return keep[lab].astype(np.float32)
water = largest(water > 0)
deep = np.clip((blur(water, 2.0, 4.0) - 0.5) * 2, 0, 1) * water
# Sand beside open water is as wet as the water, and dries out with distance from it over a band
# about as high in the picture as the pool: a halo around the water. Elsewhere it is as wet as
# the photo's brightness says, which never comes to as much.
halo = sample(np.clip(2.2 * blur(pool, HALO[0], HALO[1]), 0, 1), px, py)
# Where the photo's sand is dark right beside the water (a bank that stands higher), less of it.
halo *= np.clip(blur(share, 1.5, 3.0) * 2.5, 0.4, 1.0)
m = np.sqrt(np.maximum(halo, np.clip(share, 0, 1) ** SHEEN * SAND_MOST))
red = np.where(water > 0, EDGE + 0.02 + (1 - EDGE - 0.02) * deep, np.minimum(EDGE * m, EDGE - 0.005))
out = np.stack([red, np.clip(K, 0, 1), np.zeros_like(red)], axis=2)
out = (np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8)
Image.fromarray(out, 'RGB').save(sys.argv[2], optimize=True)
if len(sys.argv) > 3:
    Image.fromarray(out, 'RGB').resize((COLS * 3, ROWS * 3), Image.BICUBIC).save(sys.argv[3])
print(out.shape, 'horizon row', HOR, 'water share %.3f' % water.mean(), 'gloss mean %.3f' % np.clip(G, 0, 1).mean(), 'glitter mean %.3f max %.2f' % (K.mean(), K.max()))
