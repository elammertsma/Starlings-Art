# Builds the tidal flat's layout map from the Waddenzee photo: for every direction on the ground
# (s = sideways / forward, q = eye height / forward distance) what the flat is like there, read off
# the photo below its horizon.
#   red    how wet: 0 dry sand, rising with how much of the low sky the sand mirrors in the photo,
#          EDGE where the mirror is whole (the water's edge), over that open water, deeper inward
#   green  how much the sand glitters: how many puddles too small to tell apart lie there
# The photo's brightness is taken apart for that. Wet sand in it is a dim, even mirror with
# sparkles on it; averaged, the sparkles make it look as bright as a pool, which it is not. So the
# mirror is read from the middle of every neighbourhood (between the sparkles and the dark clods), set
# against the brightness of open water, and the sparkles are counted separately.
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
SAND_MOST = 0.8  # the largest share of wet sand that mirrors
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
share = sample(blur(np.clip((lin(mean) - lin(DRY)) / (lin(whole) - lin(DRY)), 0, 1), 3.0, 12.0), px, py)
K = sample(glit, px, py)
# The shader turns red into a mirror as smoothstep(red / EDGE) squared: store what gives the photo's.
# The shader reads red / EDGE, squared, as the share of the sand that mirrors. Sand never mirrors
# whole: that is water.
water = (G >= 0.97).astype(np.float32)
deep = np.clip((blur(water, 2.0, 4.0) - 0.5) * 2, 0, 1) * water
m = np.sqrt(np.clip(share, 0, 1) ** SHEEN * SAND_MOST)
red = np.where(water > 0, EDGE + 0.02 + (1 - EDGE - 0.02) * deep, np.minimum(EDGE * m, EDGE - 0.03))
out = np.stack([red, np.clip(K, 0, 1), np.zeros_like(red)], axis=2)
out = (np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8)
Image.fromarray(out, 'RGB').save(sys.argv[2], optimize=True)
if len(sys.argv) > 3:
    Image.fromarray(out, 'RGB').resize((COLS * 3, ROWS * 3), Image.BICUBIC).save(sys.argv[3])
print(out.shape, 'horizon row', HOR, 'water share %.3f' % water.mean(), 'gloss mean %.3f' % np.clip(G, 0, 1).mean(), 'glitter mean %.3f max %.2f' % (K.mean(), K.max()))
