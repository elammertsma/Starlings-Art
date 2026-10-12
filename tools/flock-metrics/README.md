# flock-metrics: headless flock-shape measurements

Drives the real `starlings_gpu.html` in headless Chromium (SwiftShader, no GPU needed), pins the
bird count, steps the physics deterministically, reads the position/velocity textures back once
the flock has settled, and reports shape metrics plus screenshots. Built for the edge-sharpness
research in `docs/FLOCK_EDGES.md`; useful for any "does this knob change the flock?" question.

## Setup

- Node 18+ and Playwright with its Chromium: `npm i -D playwright && npx playwright install chromium`
  (playwright is a devDependency, so `npm i` covers the first half), or point `PLAYWRIGHT_DIR` at
  a global install. If Chromium is already on the box, point `PLAYWRIGHT_CHROMIUM` at the binary
  instead of downloading one; any `chromium-*` under `PLAYWRIGHT_BROWSERS_PATH` is found
  automatically.
- Nothing else. The page is served from a scratch folder with symlinks to `assets/vendor`.

## Run

```bash
cd tools/flock-metrics
node run.mjs --variant baseline --birds 2000 --settle 30 --sample 40
./sweep.sh 2000 3 30 40 baseline lit_kernel pairforce      # three lanes in parallel
node summarize.mjs b2000                                      # comparison table
node montage.mjs results/sheet.png shot_19.png results/b2000/baseline results/b2000/lit_kernel
```

Variants are constants-only text patches in `variants.mjs` (each must match exactly once, so a
renamed or retuned knob fails loudly). `STARLINGS_HTML=/path/to/page.html` measures a different
copy of the page.

Under SwiftShader on a 4-core box, 2,000 birds run at roughly a quarter of real time and 10,000
at about a tenth; three parallel lanes share the cores. Every rAF is exactly one 60 Hz physics
step (a virtual clock replaces `performance.now`), so results do not depend on wall-clock speed,
and the same `--seed` gives the same spawn and the same attractor schedule in every variant.

## The tools

| Tool | Answers |
|---|---|
| `run.mjs` | What SHAPE is the flock? Edge sharpness, spacing, polarisation, sub-flocks. |
| `propagation.mjs` | What do its DYNAMICS do? Do neighbours turn together, and does one bird's turn spread? |
| `distraction.mjs` | Does an INITIATOR fly where it was told? Commanded heading vs. delivered, against a control. |
| `bounce.mjs` | Does the flock WANDER or shuttle wall to wall - on this device? Reversals along x, time spent flying along x. |
| `coldstart.mjs` | Does a cold start fly as a flock from its first second - and down to what count? Shape at fixed times after the go-live. |
| `probe.mjs` | What does the page's device probe decide for a given kind of device? Tier, starting count and ceiling, from a cost model. |

All of them share `boot.mjs` (patch the page, serve it, headless Chromium on SwiftShader, virtual
clock, wait for the ramp). `PLAYWRIGHT_CHROMIUM`, or any `chromium-*` under
`PLAYWRIGHT_BROWSERS_PATH`, is used in preference to downloading a browser.

```bash
node propagation.mjs --variant baseline --birds 1200 --settle 20 --frames 200 --track 250
node propagation.mjs --variant baseline --kick 1 --kickSecs 2      # needs starlingsDebug.distract
node turnlag.mjs --selftest                                        # the estimators, on synthetic data
```

`propagation.mjs` records every tracked bird's yaw rate for a window of physics steps (the
readback stays in the page; only the compact per-bird series is transferred) and reports:

- **turn coherence by pair separation** - correlation of the turn FLUCTUATIONS, i.e. with the
  flock's shared turn subtracted. This is how strongly neighbours at distance r turn together.
  It is not a propagation speed: averaged over unordered pairs the correlation curve is
  symmetric in lag and always peaks at zero. Direction needs a known source.
- **response to an initiator** (`--kick`, once the page has `starlingsDebug.distract`) - mean
  cumulative turn and onset time per distance shell from the bird that was made to turn, plus
  the fitted front speed. This is the directed measurement, and the one to tune against.
- **reversal share** - how often a bird reverses its turn direction between consecutive samples.
  The page's own jitter metric; real starling tracks are smooth arcs, so a high share means the
  flock is chattering rather than flying.
- **mean turn rate and mean bank.**
- **is the initiator conspicuous?** Two readouts, because they disagree. Its `|bank|` against the
  flock's own bank percentiles is the LEVEL test - "is it manoeuvring hard" - and an initiator
  fails it, sitting below the median bird. Its **oddity** - mean `|its signed bank - the mean
  signed bank of its 7 nearest|` - is the CONTRAST test, and it passes at around the 86th
  percentile: an initiator is not banking hard, it is banking DIFFERENTLY from the birds around
  it. A level test cannot separate the two in a flock where everyone banks hard; a contrast test
  can, which is what any "pay attention to that bird" rule should key off.

### `bounce.mjs` — does it wander, or shuttle wall to wall?

```bash
node bounce.mjs --w 3440 --h 1440                                  # a desktop, Ultra, its pretty count
node bounce.mjs --w 915 --h 412 --dpr 2.625 --mobile --trace       # a phone in landscape
node bounce.mjs --w 412 --h 915 --dpr 2.625 --mobile               # ...and in portrait
STARLINGS_HTML=/path/base.html node bounce.mjs --w 412 --h 915 --dpr 2.625 --mobile --name base
```

A phone is not just a small viewport: the page branches on the user agent (`MAX_BIRDS` is a
quarter, the default tier is High), sizes `PRETTY_BIRDS` from PHYSICAL pixels and `BOUNDARY_X`
from the aspect. `boot.mjs` takes `dpr` and `mobile` for that, and `birds = 0` runs pretty mode so
the count is the device's own. The FPS governor is frozen by default (`FREEZE_GOVERNOR`), so the
run measures the screen, not the harness's throttled render rate; `--governor` puts it back.

Reports x-reversals per minute (with hysteresis, so jitter about zero is not a turn-around), the
share of samples where the mean heading is mostly along x, polarisation, how far across the box the
centre swings, and the flock's spread. `--trace` prints the centre's track. One seed of a chaotic
system: differences under ~25% are noise.

### `coldstart.mjs` — how small can a starting flock be?

```bash
node coldstart.mjs --birds 1500 --checks 20                  # 1366x768, Low's own 20 checks, pivot = 1500
node coldstart.mjs --birds 4000 --old --checks 20            # the start the cold start replaced
node coldstart.mjs --birds 1000 --grow 4000 --checks 20      # start low, let the governor grow it
node coldstart.mjs --birds 1500 --w 360 --h 800 --dpr 2 --mobile --checks 20
node coldstart.mjs --birds 0 --pivot screen --probe          # the screen's own flock, after the device probe
```

Pins the count, holds the virtual clock (`__stopAt` in `boot.mjs`) so every sample lands on its exact
sim time after the go-live, and reports polarisation, local alignment, nearest-neighbour distance,
strays and sub-flocks at each. `--pivot count` (the default) makes the count the COUNT_TUNING pivot
as well, which is what a device whose own ceiling is that count gets; `--pivot screen` keeps the
screen's pretty count as the pivot. `--old` is the yardstick: the flock grown from one bird.

What it found (1366x768, Low's 20 checks, seed 1): every cold start from 250 to 4,000 birds is a
flock within half a second - local alignment 0.93-0.98 and polarisation 0.86-0.99 through the first
4 s, strays at most 4.6% - where the old start measured polarisation 0.28 (1,000 birds) and 0.16
(4,000) at 4 s. Growing from 1,000 or 2,000 to 4,000 at the governor's pace stays as coherent as a
fixed count. So the start-up mess was the ramp from one bird, not the count: a slow device can start
small without it. Later dips (pol 0.4-0.7 around +12 s) appear in every run at the same moment -
the shared attractor and wind schedule, not the start.

### `probe.mjs` — what does the device probe decide?

```bash
node probe.mjs                                   # every scenario, each in a fresh browser (a first run)
node probe.mjs --only chromebook,budget-phone
```

The probe times real frames, which SwiftShader cannot stand in for (its 4x MSAA is software, so its
tiers cost nothing like a GPU's). So each scenario describes a device by its frame cost, fixed + per
bird * n, on every tier, and the probe's timer is patched to return that; everything else runs for
real - the fit, the tier pick, the stored tier, the reload and the second run that sizes the flock.
The scenarios are illustrative device classes, not measurements of particular hardware:

| scenario | screen | tier | starts | ceiling | of |
|---|---|---|---|---|---|
| fast-desktop | 1920x1080 | Ultra | 9,209 | 9,209 | 9,209 |
| mid-laptop | 1920x1080 | Ultra | 7,778 | 9,209 | 9,209 |
| old-laptop | 1366x768 | Ultra | 2,133 | 3,467 | 4,659 |
| chromebook | 1366x768 | Ultra -> Medium (reload) | 2,611 | 3,722 | 4,193 |
| budget-phone | 360x800 @2 | High -> Medium (reload) | 1,870 | 2,796 | 4,605 |
| software-gl | 1366x768 | Ultra -> Low (reload) | 1,000 | 1,000 | 3,727 |

### `distraction.mjs` — does the initiator go where it was sent?

```bash
node distraction.mjs                                   # 10 kicks, the page's own heading pick
node distraction.mjs --azoff 170                       # force the ask dead astern
node distraction.mjs --azoff 90 --pitch 0              # max turn authority, level command
node distraction.mjs --rollin 0.10                     # ...against a different BANK_ROLL_IN_TIME
node distraction.mjs --mode flock --snaps 10           # the whole flock's pitch and speed band
STARLINGS_HTML=/path/base.html node distraction.mjs    # A/B against another copy of the page
```

`propagation.mjs` asks whether the flock FOLLOWS an initiator. This asks the prior question:
does the initiator itself do what it was told? It kicks one bird at a time, records its velocity
every physics step, and compares the heading it was given against the heading it reached.

Two things make the numbers readable:

- **A matched control.** Every kick also tracks an undistracted bird over the same window. The
  flock carries its own vertical churn, so an initiator's pitch means nothing on its own - the
  question is always "steeper than a bird that was NOT distracted?". Skipping this is how a
  flock-wide effect gets mistaken for a distraction-specific one.
- **A forced geometry.** `--azoff` pins the commanded azimuth that many degrees off the bird's
  heading at the moment of the kick, and `--pitch` pins the commanded pitch, both as harness
  patches over the page's random pick. The shipped pick is uniform over the whole circle, so a
  plain run averages over geometries that behave very differently: `--azoff 170` is the case the
  bank split cannot turn out of unaided (no sideways component to become a roll), and `--azoff 90`
  is the one with the most turn authority available.

`--mode flock` skips the kicks and reports the flock's own `|pitch|` distribution and where it
sits in its speed band. It is the yardstick for the initiator numbers, and the regression check:
initiators broadcast their full 3-D heading to everything inside `DISTRACT_FOLLOW_WINGSPANS`
(at `DISTRACT_FOLLOW_ALIGN` 1.0), so an initiator that climbs takes its whole neighbourhood with
it and the flock's pitch tail moves with the initiators'.

`node turnlag.mjs --selftest` runs the estimators against synthetic flocks whose answer is known,
including a pure-noise control. That control matters: a naive median-of-per-pair-argmax estimator
reports a confident lag of maxLag/2 on pure noise, which is how a flock with no propagation at
all can look like one with a travelling front.

## Metrics (per sample; `result.json` keeps all samples and the median/IQR aggregate)

Screen space (what the eye sees; blur sigma is 1.5% of the viewport width):

- `edgeSharpness` = (R20 - R80) / R50, where R_x is the equivalent radius of the area where the
  blurred density exceeds x% of the interior density (80th percentile at bird positions). Lower
  is crisper. `edgeFloor` is what a perfectly hard edge would score at this blur.
- `edgeWidth / nn2Med` (the `edgeSp` column): edge width in median 2D neighbour spacings.
  Real flocks are of order 1-2; the shipped flock measures 20-30.
- `haloFrac`, `looseFrac`: birds sitting below 20% / 50% of the interior density (the wisps).
- `borderDensityRatio`: kNN density of the most one-sided neighbourhoods over the most surrounded
  ones. Real flocks are denser at the border (above 1).
- `roughness`: perimeter of the 50% contour over that of a disc of the same area.

3D: `nnMed`, `nnP10`, `nnP90` (nearest-neighbour distance), `nn7Med`, `r50`/`r90` (distance to
centroid), `polarization` (real flocks 0.96-0.99) and its temporal std, `localAlignment`,
`components` (sub-flocks holding at least 2% of the birds, link distance 2.5x `nnMed`),
`strayFrac` (nearest neighbour beyond 3x `nnMed`), `speedNormP50` (position in the speed band,
live app sits near 0.47), `shape3D` (principal std devs).
