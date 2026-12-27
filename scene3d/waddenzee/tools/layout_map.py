# Builds the tidal flat's layout map from the Waddenzee photo: for every direction on the ground
# (s = sideways / forward, q = eye height / forward distance) how wet the flat is there, 0 drained
# sand to 1 standing water, read off the photo's brightness below its horizon.
# python3 layout_map.py photo.webp out.png [preview.png]
import sys, math
import numpy as np
from PIL import Image, ImageFilter

PITCH = math.radians(13.92); TV = math.tan(math.radians(42.69) / 2)
S_MAX = 0.70; Q_MAX = 0.135; COLS = 384; ROWS = 128

im = Image.open(sys.argv[1]).convert('RGB')
W, H = im.size
TH = TV * W / H
luma = np.asarray(im.convert('L')).astype(np.float32) / 255
def blur(a, sigma, axis):
    r = int(math.ceil(sigma * 3)); k = np.exp(-0.5 * (np.arange(-r, r + 1) / sigma) ** 2); k /= k.sum()
    return np.apply_along_axis(lambda v: np.convolve(np.pad(v, r, mode='edge'), k, mode='valid'), axis, a)
# The flat's features lie flat in the picture: blurred wide and not high, creeks stay whole.
luma = blur(blur(luma, 5.0, 1), 1.4, 0)

s = (np.arange(COLS) + 0.5) / COLS * 2 * S_MAX - S_MAX
q = (np.arange(ROWS) + 0.5) / ROWS * Q_MAX
S, Q = np.meshgrid(s, q)
yv = (Q * math.cos(PITCH) + math.sin(PITCH)) / (Q * math.sin(PITCH) - math.cos(PITCH))
xv = S * (math.cos(PITCH) - yv * math.sin(PITCH))
px = (xv / TH + 1) / 2 * W - 0.5
py = (1 - yv / TV) / 2 * H - 0.5
def sample(a, px, py):
    x0 = np.clip(np.floor(px).astype(int), 0, a.shape[1] - 2); y0 = np.clip(np.floor(py).astype(int), 0, a.shape[0] - 2)
    fx = np.clip(px - x0, 0, 1); fy = np.clip(py - y0, 0, 1)
    return (a[y0, x0] * (1 - fx) + a[y0, x0 + 1] * fx) * (1 - fy) + (a[y0 + 1, x0] * (1 - fx) + a[y0 + 1, x0 + 1] * fx) * fy
L = sample(luma, px, py)
tau = Q / Q_MAX
# Brightness that counts as dry sand (lo) and as open water (hi), by distance: far water is
# dimmer. In between lies sand with puddles in it, the more of them the brighter. The photo's own
# glitter is blurred away first: the map holds the lay of the land, the scene adds the glitter.
lo = 0.12
hi = 0.50 + 0.12 * np.clip(tau / 0.25, 0, 1)
wet = np.clip((L - lo) / (hi - lo), 0, 1)
wet = np.asarray(Image.fromarray((wet * 255 + 0.5).astype(np.uint8), 'L').filter(ImageFilter.GaussianBlur(1.0))).astype(np.float32) / 255
out = Image.fromarray((wet * 255 + 0.5).astype(np.uint8), 'L')
out.save(sys.argv[2], optimize=True)
if len(sys.argv) > 3:
    out.resize((COLS * 3, ROWS * 3), Image.BICUBIC).save(sys.argv[3])
print(out.size, 'horizon row px', (1 - (math.sin(PITCH)/-math.cos(PITCH)) / TV) / 2 * H)
