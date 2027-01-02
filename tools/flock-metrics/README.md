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
| `room.mjs` | How much of the flock is OFF SCREEN - on this device? Past which edge, and where in its box it flies. |
| `turns.mjs` | How TIGHTLY do birds turn, and how much of the time do they fly straight? Also how close together, how well lined up and how level with each other, over several seeds. |
| `reaction.mjs` | How long until a bird ANSWERS a neighbor that breaks away, and how fast does that spread? The same flock flown twice, with and without it. |
| `density.mjs` | How CLOSE TOGETHER do the birds fly at a given count, how many of its true nearest neighbors does a bird see, and does the flock burst? The count can change during the run. |
| `coldstart.mjs` | Does a cold start fly as a flock from its first second, and while it grows - and from what count? Shape at fixed times after the go-live. |
| `probe.mjs` | What does the page's device probe decide for a given kind of device? The tiers it steps through, and any cap, from a cost model. |
| `passes.mjs` | Where does a frame's TIME go, on a device with no GPU? Every pass of the frame, in milliseconds, in real time. |

All of them share `boot.mjs` (patch the page, serve it, headless Chromium on SwiftShader, virtual
clock, wait for the ramp; `passes.mjs` alone runs the page on its own clock, with the tiers as shipped). `PLAYWRIGHT_CHROMIUM`, or any `chromium-*` under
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
quarter, the default tier is High), sizes `PRETTY_BIRDS` from its pixel ratio and the flight box
from the aspect. `boot.mjs` takes `dpr` and `mobile` for that, and `birds = 0` runs pretty mode so
the count is the device's own. The FPS governor is frozen by default (`FREEZE_GOVERNOR`), so the
run measures the screen, not the harness's throttled render rate; `--governor` puts it back.

Reports x-reversals per minute (with hysteresis, so jitter about zero is not a turn-around), the
share of samples where the mean heading is mostly along x, polarisation, how far across the box the
centre swings, and the flock's spread. `--trace` prints the centre's track. One seed of a chaotic
system: differences under ~25% are noise.

### `room.mjs` — how much of the flock is off screen?

```bash
node room.mjs --w 412 --h 915 --dpr 2.625 --mobile --birds 1500 --secs 120 --seed 1   # a phone, upright
STARLINGS_HTML=/path/base.html node room.mjs --w 412 --h 915 --dpr 2.625 --mobile --birds 1500 --secs 120 --seed 1 --name base
```

Puts every bird through the page's own camera once a second and into the flight box's own space. Run
several seeds: one start against another differs by as much as a real change does.

What it found for the box's shape (412x915 phone, 1,500 birds, 120 s, seeds 1 to 3): share of birds off
screen, and share more than 1.5x the half-width out.

| Box | Off screen | Well off |
|---|---|---|
| 0.77.0: straight sides, back wall at the hinge | 23.4% | 6.4% |
| back 30% further, as wide as the front | 12.7% | 2.0% |
| ...1.1x as wide | 15.8% | 3.2% |
| ...1.2x as wide (`BOUNDARY_BACK_WIDEN`, shipped) | 15.4% | 3.2% |
| ...1.3x as wide | 20.6% | 3.9% |

On a 1920x1080 desktop the shipped box takes it from 2.2% to 1.4%.

Widening spends what the distance gains: the flock spreads into the room it is given.

### `density.mjs` — is a large flock denser, and does it burst?

```bash
node density.mjs --birds 1000 --secs 50 --every 2                       # with Ultra's checks
node density.mjs --birds 6000 --secs 50 --every 2 --quality high
node density.mjs --birds 1000 --secs 40 --every 0.25 --steps 14:3000,26:1000   # the count changes at 14 s and 26 s
```

The distance to the 1st, 4th and 7th true nearest bird in wingspans, the share of the six nearest the bird
flies by ("sees"), how far its heading is off theirs, the sorts finished so far and the flock's size. "spread" is how
uneven the spacing is (birds placed at random read 100%), "loose" the share of birds at a soft edge (a
hard-edged ball reads under 1%). "groups" counts the separate flocks with at least 1% of the birds: two birds are in
the same one when they are within `--gap` wingspans (4) and fly within 30 degrees of the same way, or are linked
through others that are. It says so when a bird is
lost or there twice, which only a fault in the sort can do. Counts of
30,000 and up take minutes.

### `coldstart.mjs` — how small can a starting flock be?

```bash
node coldstart.mjs --birds 0 --checks 20                 # what a visitor gets: 250 fading in, growing to the screen's flock
node coldstart.mjs --birds 0 --start 500 --checks 20     # ...going live with 500 instead
node coldstart.mjs --birds 250 --checks 20               # 250 held there
node coldstart.mjs --birds 0 --w 360 --h 800 --dpr 2 --mobile --checks 20
node coldstart.mjs --birds 0 --probe                     # the same start, after the device probe has run
```

Holds the virtual clock (`__stopAt` in `boot.mjs`) so every sample lands on its exact sim time after
the go-live, and reports polarisation, local alignment, nearest-neighbour distance, strays and
sub-flocks at each, while the flock fades in and grows.

What it found while the birds' size and flight still followed the count, up to 0.84.0 (1366x768, Low's 20 checks, seed 1; the screen's pretty count was 3,727):

| start | local alignment, first 8 s | then |
|---|---|---|
| old: grown from one bird | 0.10-0.24 at 2-6 s (polarisation 0.09-0.37) | organised once past ~1,000 birds |
| 250, tuned for its own size | 0.59-0.93, 0.60 by 3 s | ~0.3 by 20 s if held at 250 |
| 500, tuned for its own size | 0.83-0.94 | 0.54-0.89 while it grows |
| **250, tuned as its target** (shipped until 0.84.0) | **0.91-0.97** | 0.83-0.95 while it grows to 3,727 |

The same on a phone (360x800 @2, mobile user agent; pretty count then 4,093):

| start | local alignment, first 8 s | then |
|---|---|---|
| 250, tuned for its own size | 0.39-0.89 | 0.38-0.59 until it passes ~1,000 birds |
| **250, tuned as its target** (shipped until 0.84.0) | **0.82-0.97** | 0.69-0.93 while it grows, 0.92-0.98 at 4,093 |

So 250 birds are a flock from the first second, but only tuned as the larger flock they were growing
into: the old tuning for a small flock, bigger birds with a fraction of the reach, had them lose each
other within seconds. Since 0.91.0 a flock of any size flies by the same numbers, those of the screen's
pretty flock, so there is nothing left to tune. Dips that land at the same moment in every run (around +12 s) are the shared
attractor and wind schedule, not the start.

### `probe.mjs` — what does the device probe decide?

```bash
node probe.mjs                                   # every scenario, each in a fresh browser (a first run)
node probe.mjs --only chromebook,budget-phone
```

The probe times real frames, which SwiftShader cannot stand in for (its 4x MSAA is software, so its
tiers cost nothing like a GPU's). So each scenario describes a device by its frame cost, fixed + per
bird * n, on every tier, and the probe's timer is patched to return that; everything else runs for
real - the fit, the tiers it steps through (each a live switch, then timed in turn), and the cap
when even Low cannot fly the pretty flock. The scenarios are illustrative device classes, not measurements of particular hardware,
and their lighter tiers deliberately do not cost what the page's DEVICE_PROBE_TIER_COST expects:

| scenario | screen | tiers it timed (each step a live switch) | the pretty flock on the final tier |
|---|---|---|---|
| fast-desktop | 1920x1080 | Low -> Medium -> High -> Ultra | 5,023 birds in 2.5 ms |
| mid-laptop | 1920x1080 | Low -> Medium -> High -> Ultra | 5,023 birds in 10.0 ms |
| old-laptop | 1366x768 | Low -> Medium -> High -> Ultra | 2,541 birds in 14.4 ms |
| chromebook | 1366x768 | Low -> Medium -> High -> Ultra, back to High | 2,541 birds in 17.7 ms |
| budget-phone | 360x800 @2 | Low -> Medium -> High, back to Medium | 2,512 birds in 15.6 ms |
| software-gl | 1366x768 | Low | 2,033 birds in 113 ms: the flock is capped at 250 (`MIN_BIRDS`) |

A software renderer does not climb: the page keeps it on Low (`softwareRenderer()`), so
Low is the only tier it times. This harness is itself a software renderer, so the tool patches that
test per scenario - true for `software-gl`, false for the rest.

### `passes.mjs` - where does a frame's time go?

```bash
node passes.mjs                                            # 1920x1080, Low, 250 birds
node passes.mjs --birds 2000 --quality medium
node passes.mjs --w 960 --h 540 --dpr 2 --mobile --tv      # an Android TV's WebView
```

The one tool here that runs the page in real time: its own clock, its own frames, and the tiers as
shipped (`realClock` and `harness: false` in `boot.mjs`). It holds the flock at a count and prints
`starlingsDebug.profile()`, the page's own table of what each pass of a frame costs. Headless
Chromium on SwiftShader is a computer with no GPU, so these are that device's numbers, give or take
the CPU. Built for "it is very slow on a computer with no GPU, and on an Android TV".

How to read it:

- **pace** is a frame as the loop flew it, with nothing read back. The passes are timed afterwards,
  each made to finish by reading a pixel of its target back, so they add up to a little more than
  the pace, more so where a frame has many small passes.
- **calls** is how often a pass ran in a frame. A frame slower than a physics step (14.7 ms at the
  default speed) carries several steps, up to seven at 10 fps and under, and the flight, position
  and distraction passes run once for each. On a slow device that multiplier is part of the cost.
- The distraction pass runs only while a bird is distracted, so a run can catch it or miss it.

What it measured (4 cores, 1920x1080, Low, 250 birds, a distraction live), and what 0.65.0 changed:

| | 0.64.0 | 0.65.0 |
|---|---|---|
| a frame | 514 ms (1.9 fps) | 163 ms (6.1 fps) |
| distraction state, 7 steps | 244 ms | 7 ms |
| bird blur | 100 ms | 23 ms |
| birds | 54 ms | 31 ms |
| composite to the canvas | 49 ms | 49 ms (33 ms with `?tv=1`) |
| flight, 7 steps | 33 ms | 30 ms |

A software renderer is not a slow GPU. It draws instanced geometry one instance at a time (about
11 microseconds each), and every tier's bird buffer is 4x multisampled on it, Low's and Medium's
too: they ask for 1 sample, and a multisampled target gets the smallest count the renderer supports,
which here is 4. A GPU shades spare instances for almost nothing and may run a tile at a time, so
its shares differ. To see them, run the same profile on the device itself, with DevTools attached
(`chrome://inspect` for an Android WebView):

```js
console.table((await starlingsDebug.profile()).passes)
```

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
